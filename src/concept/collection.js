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
export const fields = {
  'AI & data': ['ai', 'radar', 'dsi', 'labyrinth'],
  'Spatial computing': ['kestrel', 'hom', 'mosaic', 'ariadne'],
  'Media & publishing': ['cronkite', 'newsletter', 'tempest'],
};

// These relationships are independent of the software's field and maturity.
export const organizations = {
  ASU: {
    label: 'ASU · Cronkite School',
    projects: ['cronkite', 'ai', 'newsletter'],
    relationship: 'LaBelle XL is a technology vendor for Arizona State University.',
    contribution:
      'Brandon Shirley serves as a technical advisor to ASU’s Walter Cronkite School of Journalism and Mass Communication.',
  },
  Heraklion: {
    label: 'Heraklion',
    projects: ['kestrel', 'ariadne', 'labyrinth'],
    relationship: 'LaBelle XL funds and incubates Heraklion.',
    contribution:
      'As a partner, Brandon Shirley works on Kestrel’s 3D modeling tools, Ariadne’s timeline editor and the data layer behind LabyrinthOS.',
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
