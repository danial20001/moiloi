import { enforceLinhReplyLimit } from './linhControls.js';

export async function generateMock({ prompt, context }) {
  const d = context.destination;
  const w = context.weather;
  const r = context.route;
  const needs = context.userProfile?.length ? context.userProfile.join(', ') : 'general access needs';

  if (/translate/i.test(prompt)) {
    return enforceLinhReplyLimit(`• Vietnamese: Tôi cần giúp đỡ, xin vui lòng.
• Pronunciation: toy kun zyup duh, sin vui long.
• This is a mock translation. Switch AI_PROVIDER to openrouter or gemini for final wording.`);
  }

  const verification = d.stepNotes?.toLowerCase().includes('requires verification')
    ? 'Physical accessibility still needs verification.'
    : `Accessibility note: ${d.stepNotes || 'Use curated accessibility notes.'}`;

  return enforceLinhReplyLimit(`• ${d.name} fits your ${needs} profile best with a paced visit. ${verification}
• Route estimate: ${r.distanceKm} km, about ${r.estimatedMinutes} min. Weather: ${w.temperatureC ?? 'unknown'}°C, ${w.condition || 'check conditions'}.
• Start with shade/rest stops first and keep nearby support points visible before you move.`);
}
