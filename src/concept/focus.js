// Each chapter pairs a business decision with one action the visitor can try.
export const features = [
  {
    id: 'kestrel',
    tone: 'light',
    title: ['I build businesses', 'and the software\nthat runs them.'],
    caption: 'Kestrel',
    body: 'I help you test the most expensive assumption first. I built Kestrel so aircraft designers can compare ideas in 3D before they order a single part.',
    action: 'See how Kestrel works',
  },
  {
    id: 'ai',
    tone: 'dark',
    title: ['Fix one line.', 'Keep the cut.'],
    caption: 'AI Studio · Cronkite School',
    body: 'Minutes to air. A source calls with a correction. I designed AI Studio so a producer can replace one AI-generated take and keep the rest of the newscast intact.',
    action: 'Make the correction',
  },
  {
    id: 'hom',
    tone: 'dark',
    title: ['The kitchen,', 'before it’s built.'],
    caption: 'HOM · Home sales',
    body: 'Will that stone work with those cabinets? I built a virtual showroom where buyers can try finishes together before they sign off on an upgrade.',
    action: 'Compare the finishes',
  },
  {
    id: 'labyrinth',
    tone: 'dark',
    title: ['See the storm.', 'See what’s at risk.'],
    caption: 'LabyrinthOS · Heraklion',
    body: 'A storm changes course. Which terminal needs a call? I’m building a map that lets port operators check weather alerts against vessel positions and facilities.',
    action: 'Explore the map layers',
  },
  {
    id: 'radar',
    tone: 'light',
    title: ['Three records.', 'One prospect.'],
    caption: 'Cardiology Radar · Healthcare sales',
    body: 'Three filings about the same clinic can look like three leads. I built a weekly brief that gives sales reps one prospect to review, with the evidence behind it.',
    action: 'Check the evidence',
  },
];

export function featureIndex(search) {
  const requested = new URLSearchParams(search).get('focus');
  return features.findIndex((p) => p.id === requested);
}

// The last chapter whose marker has crossed the activation line owns the view.
export function chapterAt(tops, line) {
  return Math.max(
    0,
    tops.findLastIndex((y) => y <= line),
  );
}

// These examples show how Brandon would apply his experience to a buyer's decision.
export const perspectives = [
  [
    'Green energy',
    'Which sites should we inspect first?',
    'A weather alert might cover a whole county. For a solar operator, I’d put the forecast, site locations and expected output on one map so the field team can decide where to go first.',
    'labyrinth',
  ],
  [
    'Private equity',
    'Would the savings survive a busy week?',
    'If a deal depends on automation, I’d run a week of real work through a prototype. Then I’d count the cases people still have to fix before putting a savings estimate in the investment memo.',
    'dsi',
  ],
  [
    'Marketing',
    'What’s keeping a buyer from saying yes?',
    'A buyer who keeps asking for samples may be trying to picture the whole room. I’d put the choices side by side in their floor plan and let the sales team see which questions remain.',
    'hom',
  ],
  [
    'News',
    'Where else did that correction need to go?',
    'One fact can appear in a web story, an email and a newscast. I’d trace it back to the source and give editors a way to see which versions still need attention.',
    'newsletter',
  ],
  [
    'Broadcast television',
    'Can we change a live service safely?',
    'A director checks the next shot while the audience watches the current one. I’d give your operators that same preview before a price change, a release or a customer message goes live.',
    'mosaic',
  ],
  [
    'Advertising',
    'What should we test before we spend?',
    'An ad has seconds to make a promise someone understands. I’d ask a customer to explain what the prototype does after one look. Their answer tells us what to clarify before launch.',
    'kestrel',
  ],
  [
    'Computer animation',
    'What can a model show that a report can’t?',
    'Two recordings of the same moment can seem to disagree. I’d place both cameras in a 3D scene so a reviewer can see what each one could actually capture.',
    'ariadne',
  ],
  [
    'Video games',
    'Can a new user learn by trying?',
    'A player learns when a choice has an immediate, visible effect. I’d let a first-time buyer try a change, see the result and undo it without losing the design they liked.',
    'hom',
  ],
  [
    'Interactive media',
    'When is an audience ready to respond?',
    'A question about a scene makes sense while the scene is still on screen. I’d let viewers answer right there, even if they watch days apart.',
    'tempest',
  ],
];

export const process = [
  [
    'Brief',
    'Which clinic do we call?',
    'For Cardiology Radar, I started with a sales decision. Which filings point to a clinic opening, and which just mean an existing practice changed its address?',
    'A definition of a qualified lead',
  ],
  [
    'Storyboard',
    'Follow one practice.',
    'I traced a registration, a permit and a facility listing through the research process. Three people could end up researching the same practice.',
    'A map of duplicate work',
  ],
  [
    'Prototype',
    'Put the records together.',
    'I grouped the filings by practice and kept a link to every source. A researcher could now check a possible opening in one place.',
    'A working research file',
  ],
  [
    'Review',
    'Who’s on the filing?',
    'A registered agent may handle paperwork for dozens of clinics. I flagged uncertain contacts so a reviewer could check who actually runs the practice.',
    'A check before outreach',
  ],
  [
    'Rollout',
    'Give sales a weekly brief.',
    'Each week, Cardiology Radar prepares research packets and a Salesforce file. The team can review the evidence and choose which practices to pursue.',
    'Weekly research and a Salesforce export',
  ],
];
