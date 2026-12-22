// Entries share one order across the interactive deck and the project directory.
export const order = [
  'cronkite',
  'radar',
  'kestrel',
  'ai',
  'hom',
  'dsi',
  'newsletter',
  'ariadne',
  'labyrinth',
  'mosaic',
  'tempest',
  'dead-quiet',
];
export const fields = {
  'AI & data': ['ai', 'radar', 'dsi', 'labyrinth'],
  'Spatial computing': ['kestrel', 'hom', 'mosaic', 'ariadne'],
  'Media & publishing': ['cronkite', 'newsletter', 'tempest'],
  Games: ['dead-quiet'],
};

export const cronkiteSchoolName = 'Walter Cronkite School of Journalism and Mass Communication';

// These relationships are independent of the software's field and maturity.
export const organizations = {
  ASU: {
    label: 'ASU · Cronkite School',
    projects: ['cronkite', 'ai', 'newsletter'],
    relationship: 'LaBelle XL is a technology vendor for Arizona State University.',
    contribution:
      'I serve as a technical advisor to Arizona State University’s ' + cronkiteSchoolName + '.',
  },
  Heraklion: {
    label: 'Heraklion',
    projects: ['kestrel', 'dsi', 'ariadne', 'labyrinth'],
    relationship: 'LaBelle XL funds and incubates Heraklion.',
    contribution:
      'As a Heraklion partner, I help engineers test designs in Kestrel and investigators reconstruct scenes in Ariadne. Decision Super Intelligence lets teams evaluate AI recommendations. LabyrinthOS helps them investigate global events in real time.',
  },
};

export const organizationFor = (id) =>
  Object.keys(organizations).find((name) => organizations[name].projects.includes(id));

export const groups = {
  Featured: order.slice(0, 6),
  'All projects': order,
  ...fields,
  ...Object.fromEntries(Object.entries(organizations).map(([name, org]) => [name, org.projects])),
};

// Featured shortens the directory. Explicit filters narrow both it and the carousel.
export function deckFor(filter) {
  return filter === 'Featured' ? order : order.filter((id) => groups[filter].includes(id));
}
