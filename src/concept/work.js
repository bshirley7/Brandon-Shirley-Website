import deadQuiet from './media/dead-quiet.webp';
import { more } from './more';
import phoenix from './media/phoenix.webp';
import earth from './media/labyrinthos-earth.webp';
import medical from './media/medical.webp';
import { order, organizations, organizationFor } from './collection.js';
import streaming from './media/library.webp';
import player from './media/player.webp';

const original = [
  {
    id: 'cronkite',
    name: 'Cronkite+',
    status: 'Live service',
    audience: 'Newsroom leaders',
    title: 'Give student reporting an audience beyond the evening broadcast.',
    callout: ['After airtime', 'Watch on demand'],
    teaser: 'Viewers can catch student reporting after airtime on phones, TVs and the web.',
    icon: 'broadcast',
    photo: phoenix,
    alt: 'Phoenix at sunset, home of the Cronkite School',
    position: '50% 60%',
    role: 'Streaming launch and operations',
    overview:
      'Students can spend months on an investigation. If the only chance to see it is the evening newscast, people who work that shift miss the story entirely.',
    decision:
      'I supported the Cronkite School’s launch of Cronkite+ and continue to help maintain its streaming platform. I help producers prepare video, check captions, schedule releases and resolve playback issues.',
    result:
      'Viewers can watch student investigations, sports and local news on demand across the web, mobile devices and connected TVs.',
    action: 'Discuss your streaming service',
    prompt: 'Where does your team run into trouble getting programming to viewers?',
    links: [['Watch Cronkite+', 'https://cronkiteplus.com/']],
  },
  {
    id: 'labyrinth',
    name: 'LabyrinthOS',
    status: 'Guided demo',
    audience: 'Investigators, journalists and risk teams',
    title:
      'Investigate global events in real time. See where reports agree, where they conflict and who could be affected.',
    callout: ['Global events', 'Real-time investigation'],
    teaser: 'Compare live observations with public records and trace each report to its source.',
    icon: 'globe-hemisphere-west',
    photo: earth,
    alt: 'Earth at night seen from orbit',
    position: '50% 46%',
    role: 'Product leadership and data engineering',
    overview:
      'A supplier goes offline. Your team sees a storm warning, a local power outage and reports of a cyberattack. Which came first? What can you tell customers about their orders?',
    decision:
      'In a newsroom, I learned to ask “How do we know?” As a partner at Heraklion, I brought that question into the design of LabyrinthOS. I connected live observations, public records and local reporting by place and time so investigators can trace a claim to its source.',
    result:
      'Teams can replay earlier observations and share the exact map, time window and sources they reviewed. A colleague can retrace the investigation and challenge a conclusion before it reaches leadership.',
    action: 'Request a guided demo',
    prompt:
      'What event would you want to investigate, and what would your team need to verify before acting?',
  },
  {
    id: 'radar',
    name: 'Cardiology Radar',
    category: 'Healthcare sales',
    status: 'In use internally',
    audience: 'Healthcare sales teams',
    title: 'Reach new cardiology practices while they’re still choosing suppliers.',
    callout: ['All 50 states', 'New practice leads'],
    teaser: 'Reps get early leads from filings in all 50 states, with office contacts when available.',
    icon: 'file-magnifying-glass',
    photo: medical,
    alt: 'Exterior of a medical office building',
    position: '50% 42%',
    role: 'Sales intelligence and data engineering',
    overview:
      'A new practice can start buying equipment and choosing software long before it sees a patient. By the time a sales rep spots the sign on the building, the shortlist may already be set.',
    decision:
      'I led development of Cardiology Radar to catalog new practice filings across all 50 states. It checks for cardiology services, matches public records and enriches each lead with available names, roles, phone numbers and email addresses.',
    result:
      'Daily searches feed a weekly sales brief and Salesforce review files. Reps can tailor cold outreach to the new office, with a name to ask for and a reason to call. Timing depends on when each registry makes its records available.',
    action: 'Discuss your sales pipeline',
    prompt:
      'What’s the earliest sign a business might need what you sell, and when does your team usually hear about it?',
  },
  {
    id: 'tempest',
    name: 'Tempest',
    category: 'Interactive video',
    status: 'Hackathon prototype',
    audience: 'Video publishers',
    title: 'Let on-demand viewers vote at the same moment in a story, even days apart.',
    callout: ['In-video polls', 'Right on cue'],
    teaser: 'Video producers can ask a question at the exact moment a viewer reaches a scene.',
    icon: 'monitor-play',
    photo: streaming,
    detail: player,
    position: '50% 52%',
    role: 'Interactive video development',
    overview:
      'A live host can ask a question while everyone is watching. On demand, one viewer might be halfway through the program before the next viewer presses play.',
    decision:
      'Designer Nicholas Alexander and I built Tempest in 30 days for a hackathon. I tied each poll to a playback cue and collected responses inside the video player.',
    result:
      'In the working demo, a viewer can answer a question without leaving the show. The next viewer gets that same question at the same point in the story.',
    action: 'Discuss interactive video',
    prompt:
      'Where in your video would you like viewers to take part, and what would you ask them to do?',
    links: [['Watch the hackathon demo', 'https://www.youtube.com/watch?v=DU5wovu2nJM']],
  },
  {
    id: 'dead-quiet',
    name: 'Dead Quiet',
    category: 'Game development',
    status: 'Playable prototype',
    audience: 'Just for fun',
    title: 'You’re trapped in a grocery store with zombies. How quietly can you get out?',
    callout: ['3D stealth game', 'Bumble Bay'],
    teaser: 'Sneak through Bite Mart, distract the zombies and get out with your groceries.',
    icon: 'cube-focus',
    photo: deadQuiet,
    alt: 'A kid in a yellow raincoat shushes a purple zombie above the Dead Quiet logo.',
    role: 'Game design and development',
    overview:
      'I wanted players to stop halfway through a getaway and think, “Wait. Can I use that noise to my advantage?”',
    decision:
      'I built a touch-first 3D game in PlayCanvas. Zombies turn toward sounds, investigate and look around when they lose you. Watch one do it and you’ve learned how to set a trap.',
    result:
      'Take a locked service gate. Line up three pins and the click carries one meter. Shove it open and zombies five meters away can hear you. Either way, the patrol keeps moving.',
    action: 'Discuss a game idea',
    prompt: 'What would you like players to discover for themselves?',
    playUrl: 'https://dead-quiet.vercel.app/',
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

// Each starting question points to a case a buyer can inspect.
export const approach = [
  {
    question: 'What’s holding up the sale?',
    example: 'Let buyers try a finish in their own kitchen while the house is still on paper.',
    project: 'hom',
  },
  {
    question: 'How do we get there first?',
    example: 'See how a new practice filing can give sales a reason to call before opening day.',
    project: 'radar',
  },
  {
    question: 'When can we trust AI?',
    example: 'See how managers test a recommendation against their own rules.',
    project: 'dsi',
  },
];

export const creativeWork = {
  0: {
    name: 'HUVI',
    photo: '/images/huvi/hero.jpg',
    alt: 'Product rendering of the HUVI robotic vacuum',
    caption:
      'I led the launch campaign for HUVI’s robotic vacuum, from brand strategy through post-production. The creative challenge was to show what owning it would feel like in an ordinary home.',
    lesson:
      'I still start a product demo with the moment the customer gets something done. For a homebuyer using hôm, that’s seeing the whole kitchen change when they choose a cabinet finish.',
    project: 'hom',
  },
  2: {
    name: 'Scripps Howard Awards',
    photo: '/images/scripps-howard/gallery-01.jpg',
    alt: 'The virtual stage for the Scripps Howard Awards',
    caption:
      'I led creative direction for the 68th Scripps Howard Awards. With eight weeks to move the show to a remote production, I worked with WXYZ engineers to set up interviews with more than 50 judges.',
    lesson:
      'The director needs to know what’s ready before a shot goes live. In Mosaic, I designed the handoff from the artist building the scene to the operator who puts it on air.',
    project: 'mosaic',
  },
};
