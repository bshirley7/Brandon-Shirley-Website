import React, { useRef, useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Check,
  Play,
  ScanLine,
  FileCheck2,
  Building2,
  MapPin,
  Wind,
  Ship,
  Warehouse,
} from 'lucide-react';
import { Globe } from './Globe';
import detail from './media/albatross35-detail.webp';
import film from './media/albatross35.mp4';
import poster from './media/albatross35.webp';
import aircraft from './media/albatross35-r28-top.jpg';
import forest from './media/forest.webp';
import walnut from './media/walnut.webp';
import weather from './media/studio-weather.webp';
import sports from './media/studio-sports.webp';
import studio from './media/news.webp';
import clinic from './media/medical.webp';
export function Kitchen({ interact = () => {}, initial = 54, hero = false }) {
  const [split, set] = useState(initial);
  return (
    <div className="kitchen" style={{ '--cut': split + '%' }} onPointerDown={interact}>
      <img
        draggable="false"
        src={walnut}
        alt="Illustrative kitchen with walnut cabinetry and light marble"
      />
      <img draggable="false" src={forest} alt="The same kitchen with green cabinetry and dark stone" />
      <div className="divider">
        <span>
          <ChevronLeft size={16} />
          <ChevronRight size={16} />
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={split}
        aria-label="Compare kitchen finishes"
        aria-valuetext={split + '% green, ' + (100 - split) + '% walnut'}
        onChange={(e) => {
          interact();
          set(+e.target.value);
        }}
      />
      {hero && (
        <div className="frame materials" role="group" aria-label="Choose a kitchen finish">
          {Object.entries({ Forest: 100, Compare: 50, Walnut: 0 }).map(([name, value]) => (
            <button
              key={name}
              aria-pressed={split === value}
              onClick={() => {
                interact();
                set(value);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export const filings = [
  [
    'Business registration',
    'New entity',
    'The practice registered a business. Check whether the person on the form runs the clinic or handles its paperwork.',
  ],
  [
    'Building permit',
    'Site work',
    'The address matches. A permit tells you about planned work at the site. Check separately when the clinic expects to open.',
  ],
  [
    'Facility listing',
    'Address match',
    'The listing puts a cardiology office at this address. Compare the suite number and previous listings to see if the practice moved.',
  ],
];

function StoryTitle({ project }) {
  const Title = project.id === 'kestrel' ? 'h1' : 'h2';
  return (
    <Title>
      {project.title[0]} <span>{project.title[1]}</span>
    </Title>
  );
}
function ReadMore({ project, showWork }) {
  return (
    <button className="project-link" onClick={() => showWork(project.id)}>
      {project.action}
      <Plus size={17} />
    </button>
  );
}

// Original plan rendering from page 6 of the r28 manual. Clip its gray surround
// in the rendering's native coordinate system so the aircraft sits on the page.
function AlbatrossPlan() {
  return (
    <svg
      className="orthographic"
      viewBox="100 40 1300 640"
      role="img"
      aria-label="Albatross35, revision 28. Top view with double rows of solar cells inboard and four cells at each square wingtip."
    >
      <defs>
        <clipPath id="albatross-plan">
          <path d="M120 296H1380V399H120Z M729 296V77H732C733 54 767 54 768 77H771V296Z" />
          <path d="M594 295V251H598V295Z M902 295V251H906V295Z M590 399H595V590H590Z M905 399H910V590H905Z" />
          <path d="M581 605L590 582H596V589H904V582H910L918 605V648H914V661H586V648H581Z" />
          <path d="M738 399H762L757 413V424L809 426L760 429L750 426L740 429L691 426L743 424V413Z" />
        </clipPath>
      </defs>
      <image href={aircraft} width="1500" height="720" clipPath="url(#albatross-plan)" />
    </svg>
  );
}

function Aircraft({ project, showWork, pause, suspended }) {
  const [angle, setAngle] = useState('Detail');
  const video = useRef(null);
  useEffect(() => {
    if (suspended) video.current?.pause();
  }, [suspended]);
  return (
    <article className="air-study">
      <div className="air-view" key={angle}>
        {angle === 'Detail' ? (
          <div
            className="cutaway"
            role="img"
            aria-label="Albatross35 concept illustration. Clear nose cone and square wingtip with four navy solar cells."
          >
            <img src={detail} alt="" draggable="false" />
            <img src={detail} alt="" draggable="false" />
          </div>
        ) : angle === 'Top view' ? (
          <AlbatrossPlan />
        ) : (
          <video
            ref={video}
            src={film}
            poster={poster}
            playsInline
            autoPlay
            controls
            loop
            muted
            aria-label="Albatross35 concept film"
          />
        )}
      </div>
      <div className="angle-picker" role="group" aria-label="Albatross35 views">
        {['Detail', 'Top view', 'Film'].map((label) => (
          <button
            key={label}
            aria-pressed={angle === label}
            onClick={() => {
              pause();
              setAngle(label);
            }}
          >
            {label === 'Film' && <Play size={12} fill="currentColor" />}
            {label}
          </button>
        ))}
      </div>
      <div className="frame air-lockup">
        <StoryTitle project={project} />
        <div>
          <p className="byline">
            {project.caption} <span> / </span> Albatross35
          </p>
          <p className="story">{project.body}</p>
          <ReadMore project={project} showWork={showWork} />
        </div>
      </div>
    </article>
  );
}

// The hero and case study use the same three example frames from the AI Studio deck.
export const programs = [
  {
    name: 'Weather',
    photo: weather,
    alt: 'AI Studio sample forecast with a digital anchor and day and night temperatures',
    story:
      'A local forecast becomes a video update. The producer reviews the numbers, the graphic and the anchor’s delivery together.',
  },
  {
    name: 'News',
    photo: studio,
    alt: 'AI Studio sample newscast presenting a school district update',
    story:
      'A school district update becomes a short news segment. The source stays on screen alongside the details families need.',
  },
  {
    name: 'Sports',
    photo: sports,
    alt: 'AI Studio sample sports recap with a scoreboard beside the digital anchor',
    story:
      'A set of final scores becomes a sports recap. A producer checks the results before the digital anchor presents them.',
  },
];
function Broadcast({ project, showWork, pause }) {
  const [shot, select] = useState(1);
  return (
    <article className="broadcast">
      <div className="frame on-air">
        <p className="byline">{project.caption}</p>
        <StoryTitle project={project} />
      </div>
      <div className="rundown" role="group" aria-label="Preview sample show formats">
        {programs.map(({ name, photo, alt }, i) => {
          const offset = ((i - shot + 4) % 3) - 1;
          return (
            <button
              className="monitor-shot"
              key={name}
              data-slot={offset}
              aria-label={'Preview ' + name}
              aria-pressed={i === shot}
              onClick={() => {
                pause();
                select(i);
              }}
            >
              <img src={photo} draggable="false" alt={alt} />
              <span>{name}</span>
            </button>
          );
        })}
        <div className="sound-track" aria-hidden="true">
          {Array.from({ length: 100 }, (_, i) => (
            <i
              key={i}
              style={{
                height:
                  Math.round(
                    9 + 84 * Math.abs(Math.sin(i * 0.19) * Math.sin(i * 2.1 + 0.8) * Math.cos(0.67 * i)),
                  ) + '%',
              }}
            />
          ))}
          <b key={shot} />
        </div>
      </div>
      <div className="frame news-copy">
        <p className="story" aria-live="polite">
          {shot === 1 ? project.body : programs[shot].story}
        </p>
        <ReadMore project={project} showWork={showWork} />
      </div>
    </article>
  );
}

function Interiors({ project, showWork, pause }) {
  return (
    <article className="interiors">
      <Kitchen initial={50} interact={pause} hero />
      <div className="frame lookbook">
        <p className="byline">{project.caption}</p>
        <StoryTitle project={project} />
        <div className="hom-copy">
          <p className="story">{project.body}</p>
          <ReadMore project={project} showWork={showWork} />
        </div>
      </div>
    </article>
  );
}

const layers = [
  ['Weather', Wind],
  ['Vessels', Ship],
  ['Facilities', Warehouse],
];
function Atlas({ project, showWork, moving, pause }) {
  const [layer, choose] = useState('Vessels');
  return (
    <article className="atlas">
      <div className="planet">
        <Globe moving={moving} interact={pause} layer={layer} />
      </div>
      <div className="frame atlas-grid">
        <div className="atlas-copy">
          <p className="byline">{project.caption}</p>
          <StoryTitle project={project} />
          <p className="story">{project.body}</p>
          <ReadMore project={project} showWork={showWork} />
        </div>
        <div className="layer-tray">
          <div role="group" aria-label="Sample map layers">
            {layers.map(([name, Icon]) => (
              <button
                key={name}
                aria-pressed={name === layer}
                onClick={() => {
                  pause();
                  choose(name);
                }}
              >
                <Icon size={17} />
                {name}
              </button>
            ))}
          </div>
          <p>Drag to rotate · Sample data</p>
        </div>
      </div>
    </article>
  );
}

const documentData = [
  {
    icon: Building2,
    type: 'Registration',
    detail: 'Business registration',
    attribute: 'Entity type',
    value: 'Medical practice',
    proof: 'New entity',
    summary:
      'The registration names a practice. Is the person listed a buyer or the agent who filed the paperwork?',
  },
  {
    icon: FileCheck2,
    type: 'Permit',
    detail: 'Building permit',
    attribute: 'Scope of work',
    value: 'Clinic interior',
    proof: 'Proposed work',
    summary:
      'The permit shows plans for a clinic at the same address. When does the practice expect to open?',
  },
  {
    icon: MapPin,
    type: 'Location',
    detail: 'Facility listing',
    attribute: 'Location',
    value: 'Cardiology office',
    proof: 'Address match',
    summary:
      'The listing confirms a cardiology office at this address. A rep still needs to check whether the practice is moving or expanding.',
  },
];
function Research({ project, showWork, pause }) {
  const [source, pick] = useState(null);
  const active = source ?? 2;
  return (
    <article className="research frame">
      <div className="research-copy">
        <p className="byline">{project.caption}</p>
        <StoryTitle project={project} />
        <p className="story" aria-live="polite">
          {source === null ? project.body : documentData[source].summary}
        </p>
        <ReadMore project={project} showWork={showWork} />
      </div>
      <div className="evidence-desk">
        <div className="dossier" aria-hidden="true">
          <div className="jacket-back" />
          {documentData.map(({ icon: Icon, detail, proof, attribute, value }, i) => (
            <div key={detail} className="record" data-order={(i - active + 3) % 3}>
              <div className="document-header">
                <Icon size={19} />
                Sample record
              </div>
              <strong>{detail}</strong>
              {i === 2 ? <img src={clinic} alt="" /> : <div className={'record-lines lines-' + i} />}
              <div className="entry">
                <span>{attribute}</span>
                <b>{value}</b>
              </div>
              <span className="imprint">
                <Check size={15} />
                {proof}
              </span>
            </div>
          ))}
          <div className="jacket-front">
            <div className="folder-label">
              <ScanLine />
              <span>Cardiology Radar</span>
            </div>
            <div className="folder-id">
              Review pending
              <i />
            </div>
          </div>
        </div>
        <div role="group" aria-label="Inspect a sample record" className="record-picker">
          {documentData.map(({ type }, i) => (
            <button
              key={type}
              aria-pressed={source === i}
              onClick={() => {
                pause();
                pick(i === source ? null : i);
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

export const frames = {
  kestrel: React.memo(Aircraft),
  ai: React.memo(Broadcast),
  hom: React.memo(Interiors),
  labyrinth: React.memo(Atlas),
  radar: React.memo(Research),
};
