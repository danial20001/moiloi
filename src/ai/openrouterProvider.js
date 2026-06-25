import { enforceLinhReplyLimit, getLinhMaxTokens, getLinhTemperature, linhSystemPrompt } from './linhControls.js';

export async function generateOpenRouter({ prompt, context }) {
  const key = (process.env.OPENROUTER_API_KEY || '').trim();
  if (!key) throw new Error('OPENROUTER_API_KEY is missing. Add it to .env or use AI_PROVIDER=mock.');

  const models = getModelQueue();
  const errors = [];

  for (const model of models) {
    try {
      const text = await callOpenRouter({ key, model, prompt, context });
      if (text) return text;
      errors.push(`${model}: returned no text`);
    } catch (error) {
      errors.push(`${model}: ${error.message}`);
    }
  }

  throw new Error(`OpenRouter failed for all configured models. ${errors.join(' | ')}`);
}

function getModelQueue() {
  const primary = process.env.OPENROUTER_MODEL || 'openrouter/free';
  const fallback = (process.env.OPENROUTER_FALLBACK_MODELS || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  return [...new Set([primary, ...fallback])];
}

async function callOpenRouter({ key, model, prompt, context }) {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.OPENROUTER_SITE_URL || 'http://localhost:3000',
      'X-Title': process.env.OPENROUTER_APP_NAME || 'Mo Loi Demo'
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: linhSystemPrompt() },
        { role: 'user', content: `User request: ${prompt}\n\nContext JSON:\n${JSON.stringify(context, null, 2)}` }
      ],
      temperature: getLinhTemperature(),
      max_tokens: getLinhMaxTokens()
    })
  });

  const data = await response.json().catch(async () => ({ raw: await safeText(response) }));
  if (!response.ok) {
    const message = data?.error?.message || data?.raw || `HTTP ${response.status}`;
    throw new Error(`OpenRouter ${response.status}: ${message}`);
  }

  const choice = data.choices?.[0];
  const content = choice?.message?.content;
  const text = normaliseContent(content);
  if (!text) {
    const finishReason = choice?.finish_reason ? ` finish_reason=${choice.finish_reason}` : '';
    const usedModel = data.model ? ` used_model=${data.model}` : '';
    throw new Error(`OpenRouter returned no text for model=${model}.${usedModel}${finishReason}`);
  }

  return enforceLinhReplyLimit(text);
}

function normaliseContent(content) {
  if (typeof content === 'string') return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) => typeof part === 'string' ? part : part?.text || part?.content || '')
      .filter(Boolean)
      .join('\n')
      .trim();
  }
  return '';
}


async function safeText(response) {
  try { return await response.text(); } catch { return ''; }
}
