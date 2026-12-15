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
    title: ['More video.', 'Same newsroom.'],
    caption: 'AI Studio · Cronkite School',
    body: 'Newsrooms publish more stories than they can put on screen. I designed AI Studio so one producer can turn existing reporting into a video newscast.',
    action: 'Explore three show formats',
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
    title: ['A new practice’s', 'first heartbeat.'],
    caption: 'Cardiology Radar · Healthcare sales',
    body: 'I built Cardiology Radar to track new cardiology practice filings across all 50 states. It adds names, roles and contact details so sales teams can reach out before opening day.',
    action: 'Open a sample lead',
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
    'What never makes it to video?',
    'I’d start with a story your audience cares about that your crew rarely has time to film. Then I’d build a repeatable show around it and let a producer judge the first cut.',
    'ai',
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
    'How early can we call?',
    'By opening day, a cardiology practice may have picked its suppliers. I started by looking for the first public sign that a new practice was taking shape.',
    'A trigger for sales outreach',
  ],
  [
    'Storyboard',
    'Follow the first filing.',
    'I mapped the path from a state filing to a useful first call. A rep needs to know what changed, whether the practice provides cardiac care and who runs the office.',
    'The questions a rep needs answered',
  ],
  [
    'Prototype',
    'Connect the records.',
    'I built Cardiology Radar to catalog new practice filings across all 50 states. It matches the business to provider records and adds available contact details.',
    'One enriched lead per practice',
  ],
  [
    'Review',
    'Find the right person.',
    'The person on the filing may be a registered agent. I made each name and role traceable to its source so a reviewer can check who actually runs the office.',
    'A contact the team can verify',
  ],
  [
    'Rollout',
    'Start the conversation.',
    'Daily searches surface new prospects. Weekly briefs and Salesforce files give reps a reason to call, a way to reach the office and a question to open with.',
    'A sales brief ready for outreach',
  ],
];
