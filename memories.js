export const MAX_ACTIVE_MEMORIES = 3;

export const memoryCatalog = [
  {
    id: 'lupos_lore',
    triggers: [
      'lupos',
      'lupos story',
      'story',
      'lore',
      'lupos lore',
      'lupo'
    ],
    priority: 60,
    content: ``,
  },
];

function normalizeText(text) {
  return text.normalize('NFKC').toLowerCase().replace(/\s+/gu, ' ').trim();
}

function matchesTrigger(text, trigger) {
  const normalizedTrigger = normalizeText(trigger);
  if (!normalizedTrigger) return false;

  const escaped = normalizedTrigger.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `(?:^|[^\\p{L}\\p{N}_])${escaped}(?=$|[^\\p{L}\\p{N}_])`,
    'u',
  );
  return pattern.test(text);
}

export function selectMemories(message, catalog = memoryCatalog) {
  const text = normalizeText(message);

  return catalog
    .filter(memory => memory.triggers.some(trigger => matchesTrigger(text, trigger)))
    .sort((first, second) => (second.priority ?? 0) - (first.priority ?? 0))
    .slice(0, MAX_ACTIVE_MEMORIES);
}
