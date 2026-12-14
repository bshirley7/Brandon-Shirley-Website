// The hero is deliberately shorter than the full, owner-reviewed portfolio.
export const features = [
  {
    id: 'kestrel',
    tone: 'light',
    title: ['I build businesses', 'and the software\nthat runs them.'],
    caption: 'Heraklion · Kestrel',
    body: 'I brought my animation experience to aircraft design. Kestrel turns a brief into an editable 3D model so teams can compare ideas before funding a prototype.',
    action: 'Explore Kestrel',
  },
  {
    id: 'ai',
    tone: 'dark',
    title: ['Fix one line.', 'Keep the cut.'],
    caption: 'Cronkite School · AI Studio',
    body: 'Minutes before air, a fact changes. In LaBelle XL’s newsroom prototype, producers can replace one AI-generated segment and keep the rest of the newscast.',
    action: 'Try the edit',
  },
  {
    id: 'hom',
    tone: 'dark',
    title: ['A showroom', 'in the browser.'],
    caption: 'LaBelle XL · HOM',
    body: 'We built a virtual walkthrough so buyers can see how their choices work together before they place an order.',
    action: 'Explore HOM',
  },
  {
    id: 'labyrinth',
    tone: 'dark',
    title: ['See the storm.', 'See what’s at risk.'],
    caption: 'Heraklion · LabyrinthOS',
    body: 'Which ships and terminals are in a storm’s path? At Heraklion, we’re bringing weather alerts, vessel traffic and port locations onto one map.',
    action: 'Explore the map',
  },
  {
    id: 'radar',
    tone: 'light',
    title: ['Three filings.', 'One sales lead.'],
    caption: 'LaBelle XL · Cardiology Radar',
    body: 'LaBelle XL groups public records by cardiology practice. Sales teams can verify a potential opening before they call.',
    action: 'Follow a sample lead',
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

// Distinguish the business judgment a field informs from a project or client credit.
export const perspectives = [
  [
    'Green energy',
    'Which sites need attention first?',
    'A storm forecast covers a whole region. For a solar operator, I’d match that forecast to site locations and production schedules so a team can prioritize inspections.',
    'labyrinth',
  ],
  [
    'Private equity',
    'Which investment deserves another dollar?',
    'Suppose an acquisition depends on reducing back-office costs. I’d test automation on one repetitive task, count the exceptions and measure the time saved before projecting savings across the portfolio.',
    'dsi',
  ],
  [
    'Marketing',
    'Where do customers hesitate?',
    'A buyer can love a product and still hesitate over the details. I use interactive previews to let them compare options in context, while a sales rep can still answer questions.',
    'hom',
  ],
  [
    'News',
    'Can the team correct a story in time?',
    'Editors need to know where information came from and which version went out. I put source review, approval and revision history into the same workflow.',
    'newsletter',
  ],
  [
    'Broadcast television',
    'What happens if the next shot fails?',
    'Live production taught me to give an operator a safe place to preview a change. That principle applies anywhere a team has to keep an existing service running while it introduces something new.',
    'mosaic',
  ],
  [
    'Advertising',
    'Will the idea survive production?',
    'A storyboard makes expensive choices visible while changes are still cheap. I use the same discipline to show a buyer or a stakeholder what an idea will actually do before funding a full build.',
    'kestrel',
  ],
  [
    'Computer animation',
    'What would be easier to see in space?',
    'A model can expose a relationship that a spreadsheet hides. I connect 3D views to the evidence behind them so a reviewer can move between the picture and its source.',
    'ariadne',
  ],
  [
    'Video games',
    'How quickly can someone learn by trying?',
    'Games teach through action and immediate feedback. I use that pattern in complex tools, where a person needs to see what a change does, compare alternatives and go back safely.',
    'hom',
  ],
  [
    'Interactive media',
    'Where should the audience have a say?',
    'The most useful moment to ask a question can be in the middle of a story. I bring the interaction into the experience and let people respond without losing their place.',
    'tempest',
  ],
];

export const process = [
  [
    'Brief',
    'What warrants a call?',
    'Start with a decision the business needs to make. A sales team sees dozens of filings. Which ones actually point to a cardiology practice opening or expanding?',
    'A decision and an owner',
  ],
  [
    'Storyboard',
    'Follow the work.',
    'I map how a researcher moves from a filing to a sales record. That makes a costly handoff visible. Three documents can send three people after the same clinic.',
    'A map of the current workflow',
  ],
  [
    'Prototype',
    'Test one change.',
    'We group the filings under one practice and preserve each source. The team can try the new workflow before we connect it to their other systems.',
    'A working prototype',
  ],
  [
    'Review',
    'Find the exceptions.',
    'A registered agent can appear in a filing without being a buyer. I flag uncertain matches so a reviewer can check the person’s role.',
    'Review rules and a human decision',
  ],
  [
    'Rollout',
    'Make it routine.',
    'Cardiology Radar prepares weekly research packets and Salesforce-ready files. The reviewer checks the evidence, then chooses which leads the sales team should pursue.',
    'A repeatable weekly handoff',
  ],
];
