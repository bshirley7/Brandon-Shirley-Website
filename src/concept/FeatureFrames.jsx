import React, { useRef, useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Check,
  Play,
  UserRound,
  FileCheck2,
  Building2,
  Wind,
  Ship,
  Warehouse,
} from 'lucide-react';
import { Brand, ProjectLabel } from './Brand';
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
          <ProjectLabel project={project} />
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
        <ProjectLabel project={project} />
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
        <ProjectLabel project={project} />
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
          <ProjectLabel project={project} />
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

// A fictional prospect illustrates the progression without exposing a live lead.
export const radarRecords = [
  {
    icon: FileCheck2,
    type: 'Filing',
    source: 'State filing',
    detail: 'New registration',
    attribute: 'Location',
    value: 'Tampa, FL',
    proof: 'New entity',
    summary:
      'A new business filing in Tampa gives a rep an early lead. The person on the form is a registered agent. The next step is to check what the practice does.',
    finding: 'A new business in Tampa',
    evidence:
      'A Florida registration gives the legal name and address. The registered agent handles paperwork, so the rep still needs an office contact.',
  },
  {
    icon: Building2,
    type: 'Specialty',
    source: 'Provider registry',
    detail: 'Provider record',
    attribute: 'Specialty',
    value: 'Cardiology',
    proof: 'Address match',
    summary:
      'The provider registry lists cardiology at the same Tampa address. The rep now has a reason to ask about the office’s equipment plans.',
    finding: 'A cardiology match',
    evidence:
      'A provider record links the address to a cardiology practice. A rep selling cardiac equipment can now prioritize the lead and check whether the office is new.',
  },
  {
    icon: UserRound,
    type: 'Contact',
    source: 'Practice website',
    detail: 'Office contact',
    attribute: 'Ask for',
    value: 'Practice manager',
    proof: 'Office line listed',
    summary:
      'The practice lists a manager and an office number. A sales rep can ask who’s choosing equipment for the new office while plans are still taking shape.',
    finding: 'A way into the office',
    evidence:
      'The practice website lists a manager and an office number. The rep has someone to ask for and can check who makes purchasing decisions.',
  },
];

const heartbeatLine =
  'M0 54 H95 Q102 54 109 46 T123 46 Q128 54 136 54 H151 L162 64 176 10 192 83 206 54 H231 C244 54 246 36 263 36 S281 54 298 54 H500';

function Research({ project, showWork, pause }) {
  const [source, pick] = useState(null);
  const active = source ?? 1;
  return (
    <article className="research frame">
      <div className="research-copy">
        <ProjectLabel project={project} />
        <StoryTitle project={project} />
        <p className="story" aria-live="polite">
          {source === null ? project.body : radarRecords[source].summary}
        </p>
        <ReadMore project={project} showWork={showWork} />
      </div>
      <div className="evidence-desk">
        <div className="dossier" aria-hidden="true">
          <div className="jacket-back" />
          {radarRecords.map(({ icon: Icon, detail, proof, attribute, value }, i) => (
            <div key={detail} className="record" data-order={(i - active + 3) % 3}>
              <div className="document-header">
                <Icon size={19} />
                Sample record
              </div>
              <strong>{detail}</strong>
              {i === 1 ? <img src={clinic} alt="" /> : <div className={'record-lines lines-' + i} />}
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
            <svg className="heartbeat" viewBox="0 0 500 95" aria-hidden="true" fill="none">
              <path d={heartbeatLine} opacity=".48" />
              <path pathLength="1" d={heartbeatLine} />
            </svg>
            <Brand id="radar" inverse />
            <div className="folder-id">
              50 states
              <i />
            </div>
          </div>
        </div>
        <div role="group" aria-label="Explore a sample sales lead" className="record-picker">
          {radarRecords.map(({ type }, i) => (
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
