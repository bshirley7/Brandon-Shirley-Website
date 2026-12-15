import { more } from './more';
import phoenix from './media/phoenix.webp';
import earth from './media/labyrinthos-earth.webp';
import port from './media/labyrinthos-port.webp';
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
    status: 'In development',
    audience: 'Port operators',
    title: 'See which vessels and terminals a weather warning could affect.',
    callout: ['Storm path', 'Ships and ports'],
    teaser: 'Port operators can check which ships and terminals lie in a storm’s path.',
    icon: 'globe-hemisphere-west',
    photo: earth,
    detail: port,
    position: '50% 46%',
    role: 'Data engineering and product architecture',
    overview:
      'A weather warning covers an area. A ship reports a position at a particular time. A port operator has to work out whether the two overlap and whether the position is still current.',
    decision:
      'I’m building the part of LabyrinthOS that connects reports by place and time. Each observation keeps its source and timestamp so an analyst can check it against the original report.',
    result:
      'The prototype brings weather, vessel traffic and facilities into one view. An operator can decide which terminal to call first and which vessel positions need an update.',
    action: 'Discuss your operations map',
    prompt: 'Which reports does your team have to piece together before it can act?',
  },
  {
    id: 'radar',
    name: 'Cardiology Radar',
    category: 'Healthcare sales',
    status: 'In use internally',
    audience: 'Healthcare sales teams',
    title: 'Find cardiology practices that may be opening or expanding.',
    callout: ['Weekly leads', 'Linked evidence'],
    teaser: 'Sales teams get one research file per practice, with links to the original filings.',
    icon: 'file-magnifying-glass',
    photo: medical,
    position: '50% 42%',
    role: 'Sales research and data engineering',
    overview:
      'A new filing can signal a clinic opening, a move or a change in paperwork. Calling every name on every form sends sales reps after duplicate leads and people who have no say in purchasing.',
    decision:
      'I led development of a weekly research brief that groups filings by practice and links each one to its source. I designed checks that flag registered agents and send uncertain matches to a researcher before sales follows up.',
    result:
      'Each week, the team gets a research packet for each prospect and a file ready for Salesforce. A rep can see why the practice made the list and what still needs confirmation.',
    action: 'Discuss your sales research',
    prompt:
      'What tells your sales team a prospect is worth a call, and where do they look for that evidence?',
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
    question: 'Why do we do this twice?',
    example: 'Follow three public records as they become one sales lead.',
    project: 'radar',
  },
  {
    question: 'When can we trust AI?',
    example: 'See how managers test a recommendation against their own rules.',
    project: 'dsi',
  },
];

export const creativeWork = [
  {
    name: 'HUVI',
    photo: '/images/huvi/hero.jpg',
    alt: 'Product rendering of the HUVI robotic vacuum',
    caption:
      'I led the launch campaign for HUVI’s robotic vacuum, from brand strategy through post-production. The creative challenge was to show what owning it would feel like in an ordinary home.',
    lesson:
      'I still start a product demo with the moment the customer gets something done. For a homebuyer using HOM, that’s seeing the whole kitchen change when they choose a cabinet finish.',
    project: 'hom',
  },
  {
    name: 'Triton Digital',
    photo: '/images/triton/_0023_TRITON-KEYART.png',
    alt: 'White headphones on yellow in Triton Digital’s office graphics',
    caption:
      'I designed a bilingual presentation and office graphics for Triton Digital’s Montréal team. The same story had to make sense in two languages, on a slide and across a room.',
    lesson:
      'That question of what stays consistent across formats came back in Newsletter Studio. An editor can review the same story in an email and on the web before it goes out.',
    project: 'newsletter',
  },
  {
    name: 'Scripps Howard Awards',
    photo: '/images/scripps-howard/gallery-01.jpg',
    alt: 'The virtual stage for the Scripps Howard Awards',
    caption:
      'I led creative direction for the 68th Scripps Howard Awards. With eight weeks to move the show to a remote production, I worked with WXYZ engineers to set up interviews with more than 50 judges.',
    lesson:
      'The director needs to know what’s ready before a shot goes live. In Mosaic, I designed the handoff from the artist building the scene to the operator who puts it on air.',
    project: 'mosaic',
  },
];
