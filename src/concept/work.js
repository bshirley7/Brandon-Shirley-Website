import { more } from './more';
import phoenix from './media/phoenix.webp';
import earth from './media/labyrinthos-earth.webp';
import port from './media/labyrinthos-port.webp';
import medical from './media/medical.webp';
import { order } from './collection.js';
export { groups } from './collection.js';
import streaming from './media/library.webp';
import player from './media/player.webp';

const original = [
  {
    id: 'cronkite',
    name: 'Cronkite+',
    client: 'Arizona State University',
    status: 'Live platform',
    title: 'Launch and ongoing support for ASU’s streaming service',
    cronkiteSchool: true,
    callout: ['ASU', 'OTT platform'],
    icon: 'broadcast',
    photo: phoenix,
    position: '50% 60%',
    role: 'OTT launch and ongoing platform support',
    overview:
      'Cronkite+ is Arizona State University’s streaming home for student journalism. Viewers can watch news, sports and investigative reporting on the web, mobile devices and connected TVs.',
    decision:
      'I supported the launch of Cronkite+ and continue to help the Cronkite School maintain the platform. I work with the team on publishing and distribution through Lightcast and document how to resolve common issues.',
    result:
      'Producers have a repeatable process for preparing video, checking captions, scheduling releases and troubleshooting playback across devices.',
    links: [['Visit Cronkite+', 'https://cronkiteplus.com/']],
  },
  {
    id: 'labyrinth',
    name: 'LabyrinthOS',
    client: 'Operations software',
    status: 'In development',
    title: 'A live map of weather, transport and infrastructure risks',
    callout: ['Geospatial', 'Intelligence'],
    icon: 'globe-hemisphere-west',
    photo: earth,
    detail: port,
    position: '50% 46%',
    role: 'Data engineering and product architecture',
    overview:
      'LabyrinthOS helps operations teams see how events overlap. A port operator, for example, can compare a weather warning with vessel activity and nearby infrastructure in the same view.',
    decision:
      'I’m building the data layer around location and time. Each observation retains its source and timestamp so an analyst can check what a map layer represents and when it last changed.',
    result:
      'Analysts can inspect several feeds together and trace an observation back to its source before deciding how to respond.',
  },
  {
    id: 'radar',
    name: 'Cardiology Radar',
    client: 'Healthcare software',
    status: 'Internal product',
    title: 'Market research on new and expanding cardiology practices',
    callout: ['Market', 'Intelligence'],
    icon: 'file-magnifying-glass',
    photo: medical,
    position: '50% 42%',
    role: 'Data pipelines and Salesforce integration',
    overview:
      'Cardiology Radar helps healthcare sales teams spot potential practice openings in public filings. Researchers need to know whether a filing represents a proposal, an operating facility or an administrative change.',
    decision:
      'I built a system that groups filings by business, preserves the source links and distinguishes filing representatives from potential buyers. It flags details that still need review.',
    result:
      'Each week the team gets a set of research packets and Salesforce-ready files. A reviewer checks the evidence and decides which leads to pursue.',
  },
  {
    id: 'tempest',
    name: 'Tempest',
    client: 'Interactive video',
    status: 'Hackathon prototype',
    title: 'An interactive video platform built in 30 days for a hackathon',
    callout: ['30 days', 'Hackathon build'],
    icon: 'monitor-play',
    photo: streaming,
    detail: player,
    position: '50% 52%',
    role: 'Full-stack product development',
    overview:
      'Tempest brings live-style audience participation to on-demand video. A producer can place a poll or quiz at a specific moment and every viewer sees it at that point in playback.',
    decision:
      'For a 30-day hackathon, designer Nicholas Alexander and I focused on interactions inside the player. I connected Video.js playback markers to real-time responses in Convex.',
    result:
      'In 30 days we built a working prototype that lets viewers answer a question without leaving the video, even when everyone starts watching at a different time.',
    links: [['Watch the demo', 'https://www.youtube.com/watch?v=DU5wovu2nJM']],
  },
];
const records = [...original, ...more];
export const work = order.map((id) => records.find((p) => p.id === id));
export const approach = [
  [
    'Decide what needs to change.',
    'I sit with the people who do the work and trace one real case across teams, software and vendors. We agree on a measurable outcome, the constraints and who owns each decision.',
    'A scoped first release and a measure of success.',
  ],
  [
    'Test the hardest assumption.',
    'I build the riskiest part first, whether that’s connecting a legacy system, evaluating AI against real examples or testing a handoff between teams. Your engineers review the working version with me.',
    'A working integration and a decision about what to fund next.',
  ],
  [
    'Put the system into use.',
    'We roll out in stages with the people who will operate it. I work with your team on monitoring, rollback and support, then check the result against the starting point.',
    'A production system with a named owner and a support plan.',
  ],
];
