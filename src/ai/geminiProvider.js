import { enforceLinhReplyLimit, getLinhMaxTokens, getLinhTemperature, linhSystemPrompt } from './linhControls.js';

export async function generateGemini({ prompt, context }) {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key) throw new Error('GEMINI_API_KEY is missing. Add it to .env or use AI_PROVIDER=mock/openrouter.');

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        role: 'user',
        parts: [{ text: `${linhSystemPrompt()}\n\nUser request: ${prompt}\n\nContext JSON:\n${JSON.stringify(context, null, 2)}` }]
      }],
      generationConfig: {
        temperature: getLinhTemperature(),
        maxOutputTokens: getLinhMaxTokens()
      }
    })
  });

  const data = await response.json().catch(async () => ({ raw: await safeText(response) }));
  if (!response.ok) {
    const message = data?.error?.message || data?.raw || `HTTP ${response.status}`;
    throw new Error(`Gemini ${response.status}: ${message}`);
  }

  const text = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text)
    .filter(Boolean)
    .join('\n')
    .trim();

  if (!text) throw new Error(`Gemini returned no text for model=${model}.`);
  return enforceLinhReplyLimit(text);
}


async function safeText(response) {
  try { return await response.text(); } catch { return ''; }
}
