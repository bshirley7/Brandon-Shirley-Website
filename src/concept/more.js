import news from './media/news.webp';
import editor from './media/newsletter2.webp';
import issue from './media/newsletter1.webp';
import sunset from './media/albatross35-sunset.webp';
import albatross from './media/albatross35.webp';
import albatrossReel from './media/albatross35.mp4';
import model from './media/model.webp';
import garden from './media/garden.webp';
import compose from './media/mosaic-compose.webp';
import produce from './media/mosaic-produce.webp';
import decision from './media/decision.svg';

export const more = [
  {
    id: 'kestrel',
    name: 'Kestrel',
    client: 'Engineering software',
    status: 'Prototype',
    title: 'A design tool that turns a written brief into a 3D aircraft',
    callout: ['Albatross35', '3D aircraft design'],
    icon: 'airplane-tilt',
    photo: albatross,
    backPlate: sunset,
    reel: albatrossReel,
    position: '50% 28%',
    role: '3D modeling and desktop development',
    overview:
      'Kestrel helps aircraft designers compare early concepts. A designer describes a mission in plain language, then edits the resulting 3D model and reviews the assumptions behind the estimates.',
    decision:
      'I built the application to run locally. I connected the brief, design parameters and engineering estimates so a change to the model leaves a traceable record.',
    result:
      'A team can compare revisions and revisit earlier decisions. Estimates support concept review and still require independent validation.',
  },
  {
    id: 'ai',
    name: 'AI Studio',
    client: 'Newsroom software',
    status: 'Working prototype',
    title: 'A newsroom tool for producing AI-assisted newscasts',
    cronkiteSchool: true,
    callout: ['AI Studio', 'AI newscasts'],
    icon: 'film-strip',
    photo: news,
    position: '50% 35%',
    alt: 'Sample digital anchor segment from the AI Studio presentation',
    role: 'AI video generation and production tools',
    overview:
      'AI Studio lets producers build a newscast scene by scene. If a fact changes after recording, they can replace the affected segment while keeping the rest of the show intact.',
    decision:
      'I built a storyboard that connects each script segment to a digital anchor’s voice and video takes. Producers select the takes they want and the application assembles the newscast with FFmpeg.',
    result:
      'A producer can correct one line, review a new take and export the revised program without regenerating every scene.',
  },
  {
    id: 'hom',
    name: 'HOM',
    client: 'Homebuilder software',
    status: 'Internal prototype',
    title: 'A 3D home configurator for builders and buyers',
    callout: ['3D', 'Home configuration'],
    icon: 'house-line',
    photo: model,
    position: '50% 48%',
    role: 'Browser-based visualization and product design',
    overview:
      'HOM lets homebuyers try finishes inside a virtual walkthrough. A sales consultant can show how a countertop, cabinet or paint color changes the look of the room before a buyer commits.',
    decision:
      'I turned a two-story Blender model into an interactive browser experience and connected individual surfaces to selectable finishes.',
    result:
      'Buyers can compare the original home, their current selections and a proposed change from exactly the same viewpoint.',
    note: 'The architectural model shown here is illustrative.',
  },
  {
    id: 'mosaic',
    name: 'Mosaic',
    client: 'Broadcast software',
    status: 'In development',
    title: 'A virtual production system for live broadcast teams',
    callout: ['Virtual', 'Production'],
    icon: 'stack',
    photo: compose,
    position: '50% 48%',
    detail: produce,
    alt: 'Mosaic preview and program monitors with live production controls',
    role: 'Real-time compositing and operator controls',
    overview:
      'Mosaic combines 3D environments, cameras, live video and graphics in one production workspace. A director can prepare the next shot while the audience sees the current one.',
    decision:
      'I designed the software around the crew’s handoffs. Artists prepare a 3D environment, designers position cameras and graphics, and operators cue the finished composition.',
    result:
      'The preview and program monitors keep the proposed shot separate from the active output, giving the operator a chance to catch mistakes before switching.',
  },
  {
    id: 'ariadne',
    name: 'Ariadne',
    client: 'Spatial computing',
    status: 'In development',
    title: 'Multi-camera footage reconstructed in space and time',
    callout: ['4D', 'Reconstruction'],
    icon: 'cube-focus',
    photo: garden,
    position: '50% 53%',
    role: 'Scene reconstruction and interactive timelines',
    overview:
      'Ariadne helps investigators and journalists reconstruct an event from multiple recordings. A viewer can explore the scene, see where cameras were positioned and follow the sequence of events.',
    decision:
      'I connected video-based 3D reconstruction to a timeline editor. Authors can place cameras, trace movement and annotate key moments while keeping each viewpoint tied to its source.',
    result:
      'The demonstration lets viewers compare the reconstructed scene with the original camera views, making it easier to see what each recording establishes.',
  },
  {
    id: 'newsletter',
    name: 'Newsletter Studio',
    client: 'Editorial software',
    status: 'In development',
    title: 'A publishing platform for teams running multiple newsletters',
    cronkiteSchool: true,
    callout: ['Newsletter Studio', 'Multi-brand publishing'],
    icon: 'envelope',
    photo: editor,
    position: '50% 50%',
    detail: issue,
    alt: 'Email preview of a sample transit newsletter in Newsletter Studio',
    role: 'Editorial software and publishing infrastructure',
    overview:
      'Newsletter Studio gives editorial teams one place to review sources, write with AI assistance and publish to email and the web. Each publication has its own audience, editorial rules and visual identity.',
    decision:
      'I connected source review, writing, approval and delivery to the same versioned document. A team can reuse a research library while keeping each publication’s settings separate.',
    result:
      'Editors can preview both formats from the same revision, correct a story once and recover an earlier draft with its source history intact.',
  },
  {
    id: 'dsi',
    name: 'Decision Super Intelligence',
    client: 'Enterprise AI',
    status: 'Product concept',
    title: 'A framework for evaluating AI recommendations against business rules',
    callout: ['Decision', 'Scoring'],
    icon: 'tree-structure',
    photo: decision,
    position: '50% 50%',
    role: 'Product strategy and model evaluation',
    overview:
      'Decision Super Intelligence helps business teams define what makes an AI recommendation useful. A reviewer can explain why one example meets the team’s standards and another falls short.',
    decision:
      'I designed a review process that connects scoring criteria, human feedback and approved examples. A team can use that record to define how it would compare a specialized model with its current approach.',
    result:
      'I built 31 interactive business scenarios for exploring the process. Custom model training and production deployment remain planned.',
  },
];
