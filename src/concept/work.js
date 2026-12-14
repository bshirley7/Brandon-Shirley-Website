import { more } from './more';
import phoenix from './media/phoenix.webp';
import earth from './media/labyrinthos-earth.webp';
import port from './media/labyrinthos-port.webp';
import medical from './media/medical.webp';
import { cronkiteSchoolName, order, organizations, organizationFor } from './collection.js';
import streaming from './media/library.webp';
import player from './media/player.webp';

const original = [
  {
    id: 'cronkite',
    name: 'Cronkite+',
    status: 'Live platform',
    title: 'Streaming student journalism on the web, mobile devices and connected TVs',
    callout: ['One newsroom', 'Many screens'],
    teaser: 'We helped launch Cronkite+ and keep it streaming on web, mobile and TV.',
    icon: 'broadcast',
    photo: phoenix,
    position: '50% 60%',
    role: 'OTT launch and ongoing platform support',
    overview:
      'Cronkite+ streams student reporting from Arizona State University’s ' +
      cronkiteSchoolName +
      '. Viewers can watch news, sports and investigations on the web, mobile devices and connected TVs.',
    decision:
      'As an ASU vendor, we supported the Cronkite School’s launch of Cronkite+ and continue to help maintain its OTT platform. I serve as a technical advisor to the school, helping producers publish and distribute programming through Lightcast.',
    result:
      'Producers have a repeatable process for preparing video, checking captions, scheduling releases and troubleshooting playback across devices.',
    links: [['Visit Cronkite+', 'https://cronkiteplus.com/']],
  },
  {
    id: 'labyrinth',
    name: 'LabyrinthOS',
    status: 'In development',
    title: 'Mapping weather alerts alongside vessel traffic and critical infrastructure',
    callout: ['Ships + storms', 'One live map'],
    teaser: 'Port operators can see which ships and facilities fall inside a weather warning.',
    icon: 'globe-hemisphere-west',
    photo: earth,
    detail: port,
    position: '50% 46%',
    role: 'Data engineering and product architecture',
    overview:
      'Heraklion’s LabyrinthOS helps operations teams see how events overlap. A port operator, for example, can compare a weather warning with vessel activity and nearby infrastructure in the same view.',
    decision:
      'As a partner, I’m building the data layer that connects observations by location and time. Each record retains its source and timestamp so analysts can check how current the information is.',
    result:
      'Analysts can inspect several feeds together and trace an observation back to its source before deciding how to respond.',
  },
  {
    id: 'radar',
    name: 'Cardiology Radar',
    category: 'Healthcare software',
    status: 'Internal product',
    title: 'Weekly Salesforce leads on new and expanding cardiology practices',
    callout: ['Public filings', 'to sales leads'],
    teaser: 'Sales teams can trace each potential clinic opening back to the original filing.',
    icon: 'file-magnifying-glass',
    photo: medical,
    position: '50% 42%',
    role: 'Data pipelines and Salesforce integration',
    overview:
      'Cardiology Radar helps healthcare sales teams spot potential practice openings in public filings. Researchers need to know whether a filing represents a proposal, an operating facility or an administrative change.',
    decision:
      'We built a system that groups public filings by business and preserves the source links. I designed the checks that distinguish filing representatives from potential buyers and flag uncertain matches for review.',
    result:
      'Each week the team gets a set of research packets and Salesforce-ready files. A reviewer checks the evidence and decides which leads to pursue.',
  },
  {
    id: 'tempest',
    name: 'Tempest',
    category: 'Interactive video',
    status: 'Hackathon prototype',
    title: 'Interactive polls for on-demand video, built in 30 days for a hackathon',
    callout: ['In-video polls', 'timed to scenes'],
    teaser: 'Viewers vote as a scene plays in this prototype built in 30 days for a hackathon.',
    icon: 'monitor-play',
    photo: streaming,
    detail: player,
    position: '50% 52%',
    role: 'Full-stack product development',
    overview:
      'Tempest brings live-style audience participation to on-demand video. A producer can place a poll or quiz at a specific moment and every viewer sees it at that point in playback.',
    decision:
      'We worked with designer Nicholas Alexander on the in-player experience for a 30-day hackathon. I connected playback markers in Video.js to real-time audience responses in Convex.',
    result:
      'The working prototype lets viewers answer a question without leaving the video, even when everyone starts watching at a different time.',
    links: [['Watch the demo', 'https://www.youtube.com/watch?v=DU5wovu2nJM']],
  },
];
const records = [...original, ...more];
export const work = order.map((id) => {
  const project = records.find((p) => p.id === id);
  const organization = organizationFor(id);
  return {
    ...project,
    organization,
    credit: organizations[organization]?.label ?? project.category,
  };
});
export const approach = [
  {
    question: 'Will customers use it?',
    example:
      'A homebuilder can test a new sales experience before investing in a full rollout. Our HOM prototype lets buyers compare cabinets, counters and paint in the same virtual room.',
    project: 'hom',
  },
  {
    question: 'Where do we lose time?',
    example:
      'A single clinic can appear in multiple public filings. Cardiology Radar groups those records into one lead for review and links the evidence to a Salesforce-ready file.',
    project: 'radar',
  },
  {
    question: 'Can we trust the AI?',
    example:
      'Before investing in model training, a team needs to agree on what a good answer looks like. At Heraklion, I designed a way for reviewers to score AI recommendations against business rules.',
    project: 'dsi',
  },
];

// These are original portfolio stills, separate from the software directory.
export const creativeWork = [
  {
    name: 'HUVI',
    photo: '/images/huvi/hero.jpg',
    alt: 'Product rendering of the HUVI robotic vacuum',
    caption:
      'I led creative direction for the HUVI robotic vacuum launch, from brand strategy through post-production.',
  },
  {
    name: 'Triton Digital',
    photo: '/images/triton/_0023_TRITON-KEYART.png',
    alt: 'Triton Digital artwork with a pattern of white headphones on yellow',
    caption:
      'I designed a bilingual culture presentation and graphics for Triton Digital’s Montréal office.',
  },
  {
    name: 'Scripps Howard Awards',
    photo: '/images/scripps-howard/gallery-01.jpg',
    alt: 'The virtual stage for the Scripps Howard Awards',
    caption: 'I led creative direction for the virtual production of the 68th Scripps Howard Awards.',
  },
];
