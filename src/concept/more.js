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
    status: 'Working prototype',
    audience: 'Aircraft designers',
    title: 'Compare aircraft concepts before paying for a physical prototype.',
    callout: ['One brief', 'Designs in 3D'],
    teaser: 'Aircraft designers can change a 3D model and see which estimates change with it.',
    icon: 'airplane-tilt',
    photo: albatross,
    backPlate: sunset,
    reel: albatrossReel,
    position: '50% 28%',
    role: '3D modeling and desktop engineering',
    overview:
      'A design team can spend hours debating two versions of an aircraft. The useful question is which change accounts for the difference in the estimates.',
    decision:
      'I built a desktop prototype that turns a written brief into an editable 3D model. I linked each revision to the settings behind it so a designer can explain what changed.',
    result:
      'Designers can compare versions side by side and decide which assumptions to test next. The estimates guide an early design review and still need independent validation.',
    action: 'Discuss a product prototype',
    prompt: 'What would you like your team to see or test before you commit to a full build?',
  },
  {
    id: 'ai',
    name: 'AI Studio',
    status: 'Working prototype',
    audience: 'News producers',
    title: 'Correct a newscast without recording the whole show again.',
    callout: ['One correction', 'One new take'],
    teaser: 'News producers can replace a single AI-generated take and keep every approved scene.',
    icon: 'film-strip',
    photo: news,
    position: '50% 35%',
    alt: 'A digital anchor presenting a sample story in AI Studio',
    role: 'AI video production and editorial tools',
    overview:
      'An editor catches a wrong age in the script just before air. If the newscast was generated as one video, fixing a few words can mean reviewing every scene again.',
    decision:
      'I designed AI Studio around the storyboard I used as a television director. Producers can review the digital anchor’s voice and video one scene at a time and choose which takes to keep.',
    result:
      'In the prototype, a producer can correct the line, review a replacement take and export the revised program. The opening and every other approved segment stay intact.',
    action: 'Discuss your production process',
    prompt: 'Which change sends your team back to the beginning, and who needs to approve the fix?',
  },
  {
    id: 'hom',
    name: 'HOM',
    category: 'Home sales',
    status: 'Internal prototype',
    audience: 'Homebuilders',
    title: 'Help a buyer choose finishes in the room where they’ll live.',
    callout: ['Try a finish', 'See the room'],
    teaser: 'Homebuilders can show buyers how their selections look together before sign-off.',
    icon: 'house-line',
    photo: model,
    position: '50% 48%',
    role: 'Product design and browser-based 3D',
    overview:
      'A buyer likes the cabinets and the countertop separately. Before committing to an upgrade, they want to know how the two will look together in their floor plan.',
    decision:
      'I led development of a browser walkthrough for a two-story home modeled in Blender. I linked each surface to its available finishes so the buyer and consultant can change one choice at a time.',
    result:
      'A buyer can compare the standard package, their current choices and a proposed upgrade from the same viewpoint. The consultant can show exactly what the upgrade changes before asking for a decision.',
    action: 'Discuss your sales experience',
    prompt: 'What do your customers struggle to picture before they feel ready to buy?',
  },
  {
    id: 'mosaic',
    name: 'Mosaic',
    category: 'Broadcast production',
    status: 'In development',
    audience: 'Live production teams',
    title: 'Give a director a look at the next shot while the current one stays on air.',
    callout: ['Preview the set', 'Cue the shot'],
    teaser: 'Live directors can check the camera, set and graphics before switching shots.',
    icon: 'stack',
    photo: compose,
    position: '50% 48%',
    detail: produce,
    alt: 'The next shot beside the current broadcast in Mosaic',
    role: 'Live production tools and 3D compositing',
    overview:
      'An artist can spend days building a virtual set. The operator may have seconds to line up a camera, check the graphics and cue the next shot.',
    decision:
      'I designed how a 3D scene moves from the artist’s workspace to the live controls. Separate monitors show the shot the director is preparing and the one the audience can see.',
    result:
      'The operator can catch a misplaced graphic or a bad camera angle in preview and correct it before the switch. The current shot stays on screen throughout.',
    action: 'Discuss your live workflow',
    prompt: 'What does your crew need to check before the next shot goes live?',
  },
  {
    id: 'ariadne',
    name: 'Ariadne',
    status: 'In development',
    audience: 'Investigators and journalists',
    title: 'Check a 3D reconstruction against the footage behind it.',
    callout: ['Many angles', 'One timeline'],
    teaser: 'Investigators can compare multiple camera views at the same moment in a 3D scene.',
    icon: 'cube-focus',
    photo: garden,
    position: '50% 53%',
    role: 'Scene reconstruction and timeline editing',
    overview:
      'Two cameras can record the same event and show very different things. A reporter needs to know what each camera could see before drawing a conclusion about the sequence.',
    decision:
      'I connected a 3D scene to a timeline editor. An investigator can place cameras, trace movement and annotate a moment while keeping each viewpoint linked to its original recording.',
    result:
      'In the demonstration, reviewers can move from a reconstructed moment back to the source video. They can identify what the footage supports and where a gap remains.',
    action: 'Discuss a visual investigation',
    prompt: 'Which events are hard to reconstruct from the records or footage you have today?',
  },
  {
    id: 'newsletter',
    name: 'Newsletter Studio',
    status: 'In development',
    audience: 'Newsletter editors',
    title: 'Give email and web readers the same approved story.',
    callout: ['One edit', 'Email and web'],
    teaser: 'Editors can correct one draft and preview the change in both email and web layouts.',
    icon: 'envelope',
    photo: editor,
    position: '50% 50%',
    detail: issue,
    alt: 'Email preview of a sample transit newsletter in Newsletter Studio',
    role: 'Editorial software and publishing infrastructure',
    overview:
      'The web story is ready. The email is already laid out. An editor corrects a name in one version and now has to remember everywhere else it appears.',
    decision:
      'I designed a shared draft for the Cronkite School that keeps sources, AI-assisted writing, revisions and approval together. Each newsletter keeps its own audience, visual identity and editorial rules.',
    result:
      'Editors can preview the same approved revision in both formats before sending. If a question comes up, they can recover an earlier draft and see the sources behind it.',
    action: 'Discuss your publishing process',
    prompt: 'Which publications does your team manage, and where do corrections get missed?',
  },
  {
    id: 'dsi',
    name: 'Decision Super Intelligence',
    status: 'Product concept',
    audience: 'Operations and technology leaders',
    title: 'Decide which AI recommendations your business would approve.',
    callout: ['31 scenarios', 'Your criteria'],
    teaser: 'Operations leaders can test AI recommendations against their own business rules.',
    icon: 'tree-structure',
    photo: decision,
    position: '50% 50%',
    role: 'Product strategy and AI evaluation',
    overview:
      'Two managers can disagree about the same AI recommendation. Before a company invests in training a model, it needs to know which rule matters and who can make an exception.',
    decision:
      'I designed a review process that asks people to score a recommendation, point to the rule it met or missed and record what they would approve instead.',
    result:
      'The demo gives reviewers 31 interactive business scenarios to compare judgments. It shows where people disagree before the company invests in training or deploying a model.',
    action: 'Discuss an AI decision',
    prompt: 'Which decision are you considering for AI, and what mistake would be most costly?',
  },
];
