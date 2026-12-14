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
      'Kestrel is Heraklion’s desktop tool for comparing aircraft concepts. A designer describes a mission in plain language, then edits the resulting 3D model and reviews the assumptions behind the estimates.',
    decision:
      'As a partner in the business, Brandon Shirley built the prototype that links a design brief to the 3D model and engineering estimates. Designers can trace each revision back to the settings that changed.',
    result:
      'A team can compare revisions and revisit earlier decisions. Estimates support concept review and still require independent validation.',
  },
  {
    id: 'ai',
    name: 'AI Studio',
    status: 'Working prototype',
    title: 'A newsroom tool for producing AI-assisted newscasts',
    callout: ['AI Studio', 'AI newscasts'],
    icon: 'film-strip',
    photo: news,
    position: '50% 35%',
    alt: 'Sample digital anchor segment from the AI Studio presentation',
    role: 'AI video generation and production tools',
    overview:
      'AI Studio lets producers build a newscast scene by scene. If a fact changes after recording, they can replace the affected segment while keeping the rest of the show intact.',
    decision:
      'We built the prototype for the Cronkite School as an ASU vendor. Brandon Shirley, a technical advisor to the school, linked each scene in the storyboard to a digital anchor’s voice and video takes. Producers choose the takes and the software assembles the newscast.',
    result:
      'A producer can correct one line, review a new take and export the revised program without regenerating every scene.',
  },
  {
    id: 'hom',
    name: 'HOM',
    category: 'Homebuilder software',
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
      'We turned a two-story home modeled in Blender into an interactive browser walkthrough. We linked individual surfaces to the finishes a buyer can select.',
    result:
      'Buyers can compare the original home, their current selections and a proposed change from exactly the same viewpoint.',
    note: 'The architectural model shown here is illustrative.',
  },
  {
    id: 'mosaic',
    name: 'Mosaic',
    category: 'Broadcast software',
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
      'We designed the software around the crew’s handoffs. Artists prepare a 3D environment, designers position cameras and graphics, and operators cue the finished composition.',
    result:
      'The preview and program monitors keep the proposed shot separate from the active output, giving the operator a chance to catch mistakes before switching.',
  },
  {
    id: 'ariadne',
    name: 'Ariadne',
    status: 'In development',
    title: 'Multi-camera footage reconstructed in space and time',
    callout: ['4D', 'Reconstruction'],
    icon: 'cube-focus',
    photo: garden,
    position: '50% 53%',
    role: 'Scene reconstruction and interactive timelines',
    overview:
      'Heraklion’s Ariadne helps investigators and journalists reconstruct an event from multiple recordings. A viewer can explore the scene, see where cameras were positioned and follow the sequence of events.',
    decision:
      'Brandon Shirley, a partner in the venture, connected the 3D reconstruction to a timeline editor. Authors can place cameras, trace movement and annotate key moments while keeping each viewpoint tied to its source recording.',
    result:
      'The demonstration lets viewers compare the reconstructed scene with the original camera views, making it easier to see what each recording establishes.',
  },
  {
    id: 'newsletter',
    name: 'Newsletter Studio',
    status: 'In development',
    title: 'A publishing platform for teams running multiple newsletters',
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
      'We’re developing Newsletter Studio for the Cronkite School as an ASU vendor. With Brandon Shirley as technical advisor to the school, we connected source review, writing, approval and delivery in one document with a revision history.',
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
      'We designed a review process that connects scoring criteria, human feedback and approved examples. A team can use that record to define how it would compare a specialized model with its current approach.',
    result:
      'We built 31 interactive business scenarios to demonstrate the review process. Custom model training and production deployment remain planned.',
  },
];
