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
    title: 'Turning written design briefs into editable 3D aircraft models',
    callout: ['Albatross35', 'From brief to 3D'],
    teaser: 'Designers can turn a written brief into a 3D aircraft model and compare revisions.',
    icon: 'airplane-tilt',
    photo: albatross,
    backPlate: sunset,
    reel: albatrossReel,
    position: '50% 28%',
    role: '3D modeling and desktop development',
    overview:
      'Kestrel is Heraklion’s desktop tool for comparing aircraft concepts. A designer describes a mission in plain language, then edits the resulting 3D model and reviews the assumptions behind the estimates.',
    decision:
      'As a partner, I built the desktop prototype that connects a design brief to the 3D model and engineering estimates. Designers can trace each revision back to the settings that changed.',
    result:
      'A team can compare revisions and revisit earlier decisions. Estimates support concept review and still require independent validation.',
  },
  {
    id: 'ai',
    name: 'AI Studio',
    status: 'Working prototype',
    title: 'Scene-by-scene editing for AI-generated newscasts',
    callout: ['One correction', 'One new take'],
    teaser: 'Producers can fix one line without regenerating the entire AI newscast.',
    icon: 'film-strip',
    photo: news,
    position: '50% 35%',
    alt: 'Sample digital anchor segment from the AI Studio presentation',
    role: 'AI video generation and production tools',
    overview:
      'AI Studio lets producers build a newscast scene by scene. If a fact changes after recording, they can replace the affected segment while keeping the rest of the show intact.',
    decision:
      'We built the prototype for the Cronkite School as an ASU vendor. I serve as a technical advisor to the school and designed the storyboard so producers can review a digital anchor’s voice and video takes for each scene.',
    result:
      'A producer can correct one line, review a new take and export the revised program without regenerating every scene.',
  },
  {
    id: 'hom',
    name: 'HOM',
    category: 'Homebuilder software',
    status: 'Internal prototype',
    title: 'Comparing design options inside a virtual home walkthrough',
    callout: ['Try finishes', 'in the same room'],
    teaser: 'Homebuyers can swap cabinets, counters and paint in 3D before placing an order.',
    icon: 'house-line',
    photo: model,
    position: '50% 48%',
    role: 'Browser-based visualization and product design',
    overview:
      'HOM lets homebuyers try finishes inside a virtual walkthrough. A sales consultant can show how a countertop, cabinet or paint color changes the look of the room before a buyer commits.',
    decision:
      'We built a browser walkthrough from a two-story home modeled in Blender. I linked each surface to a set of finishes so buyers can make changes as they move through the house.',
    result:
      'Buyers can compare the original home, their current selections and a proposed change from exactly the same viewpoint.',
    note: 'The architectural model shown here is illustrative.',
  },
  {
    id: 'mosaic',
    name: 'Mosaic',
    category: 'Broadcast software',
    status: 'In development',
    title: 'Live broadcast controls for virtual sets, cameras and graphics',
    callout: ['Preview', 'before going live'],
    teaser: 'Directors can check the next camera angle while the current shot stays on air.',
    icon: 'stack',
    photo: compose,
    position: '50% 48%',
    detail: produce,
    alt: 'Mosaic preview and program monitors with live production controls',
    role: 'Real-time compositing and operator controls',
    overview:
      'Mosaic combines 3D environments, cameras, live video and graphics in one production workspace. A director can prepare the next shot while the audience sees the current one.',
    decision:
      'We’re developing Mosaic around the way a live crew works. I designed the handoff between the artists who prepare a 3D scene and the operators who cue it for broadcast.',
    result:
      'The preview and program monitors keep the proposed shot separate from the active output, giving the operator a chance to catch mistakes before switching.',
  },
  {
    id: 'ariadne',
    name: 'Ariadne',
    status: 'In development',
    title: 'Reconstructing events in 3D from multiple camera recordings',
    callout: ['Many angles', 'One 3D timeline'],
    teaser: 'Investigators can check each moment in a 3D reconstruction against the original video.',
    icon: 'cube-focus',
    photo: garden,
    position: '50% 53%',
    role: 'Scene reconstruction and interactive timelines',
    overview:
      'Heraklion’s Ariadne helps investigators and journalists reconstruct an event from multiple recordings. A viewer can explore the scene, see where cameras were positioned and follow the sequence of events.',
    decision:
      'As a partner, I connected the 3D reconstruction to a timeline editor. Authors can place cameras, trace movement and annotate key moments while keeping each viewpoint tied to its source recording.',
    result:
      'The demonstration lets viewers compare the reconstructed scene with the original camera views, making it easier to see what each recording establishes.',
  },
  {
    id: 'newsletter',
    name: 'Newsletter Studio',
    status: 'In development',
    title: 'A shared editorial workflow for multiple newsletter brands',
    callout: ['One draft', 'Email + web'],
    teaser: 'Editors can correct a story once and publish the approved version to email and the web.',
    icon: 'envelope',
    photo: editor,
    position: '50% 50%',
    detail: issue,
    alt: 'Email preview of a sample transit newsletter in Newsletter Studio',
    role: 'Editorial software and publishing infrastructure',
    overview:
      'Newsletter Studio gives editorial teams one place to review sources, write with AI assistance and publish to email and the web. Each publication has its own audience, editorial rules and visual identity.',
    decision:
      'We’re developing Newsletter Studio for the Cronkite School as an ASU vendor. As a technical advisor to the school, I connected source review, writing, approval and delivery in one document with a revision history.',
    result:
      'Editors can preview both formats from the same revision, correct a story once and recover an earlier draft with its source history intact.',
  },
  {
    id: 'dsi',
    name: 'Decision Super Intelligence',
    status: 'Product concept',
    title: 'Testing AI recommendations against business rules in 31 scenarios',
    callout: ['Test AI advice', 'against your rules'],
    teaser: 'Reviewers can score AI recommendations across 31 sample business decisions.',
    icon: 'tree-structure',
    photo: decision,
    position: '50% 50%',
    role: 'Product strategy and model evaluation',
    overview:
      'Decision Super Intelligence is Heraklion’s concept for evaluating AI recommendations. Reviewers compare examples and explain which business rules each recommendation follows or misses.',
    decision:
      'As a partner, I designed the review process. Teams define the criteria for a good decision, score a recommendation and record examples of what they would approve.',
    result:
      'We built 31 interactive business scenarios to demonstrate the review process. Custom model training and production deployment remain planned.',
  },
];
