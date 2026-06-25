import { generateMock } from './mockProvider.js';
import { generateGemini } from './geminiProvider.js';
import { generateOpenRouter } from './openrouterProvider.js';
import { getLinhMaxTokens, getLinhMaxWords, getLinhTemperature } from './linhControls.js';

export function getAiRuntimeConfig() {
  const provider = (process.env.AI_PROVIDER || 'mock').toLowerCase();
  let model = 'mock-local';

  if (provider === 'openrouter') model = process.env.OPENROUTER_MODEL || 'openrouter/free';
  if (provider === 'gemini') model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

  return {
    provider,
    model,
    maxOutputTokens: getLinhMaxTokens(),
    maxWords: getLinhMaxWords(),
    temperature: getLinhTemperature(),
    configured: provider === 'mock'
      || (provider === 'openrouter' && Boolean((process.env.OPENROUTER_API_KEY || '').trim()))
      || (provider === 'gemini' && Boolean((process.env.GEMINI_API_KEY || '').trim()))
  };
}

export async function generateWithProvider({ prompt, context }) {
  const { provider } = getAiRuntimeConfig();

  if (provider === 'gemini') return generateGemini({ prompt, context });
  if (provider === 'openrouter') return generateOpenRouter({ prompt, context });
  if (provider === 'mock') return generateMock({ prompt, context });

  throw new Error(`Unsupported AI_PROVIDER=${provider}. Use mock, openrouter, or gemini.`);
}
