// Entries share one order across the interactive deck and the project directory.
export const order = [
  'cronkite',
  'ai',
  'kestrel',
  'newsletter',
  'mosaic',
  'radar',
  'hom',
  'ariadne',
  'dsi',
  'labyrinth',
  'tempest',
];
export const groups = {
  Featured: order.slice(0, 6),
  'All projects': order,
  'AI & data': ['ai', 'radar', 'dsi', 'labyrinth'],
  'Spatial computing': ['kestrel', 'hom', 'mosaic', 'ariadne'],
  'Media & publishing': ['cronkite', 'newsletter', 'tempest'],
};
