import React, { useState, useRef, useEffect } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, Mail, Pause, Play, Plus, X } from 'lucide-react';
import { organizations, groups, fields } from './collection';
import { approach, work, creativeWork } from './work';
import { findWork, useReduced } from './Scenes';
import { Kitchen, filings } from './FeatureFrames';
import school from './media/cronkite-maroon-gold.svg';
import whiteSchool from './media/cronkite-white.svg';
import sunset from './media/phoenix.webp';
import sea from './media/labyrinthos-port.webp';
import anchor from './media/news.webp';
import { Globe } from './Globe';

const sources = [sunset, anchor, sea];
const shots = ['Opening', 'Anchor', 'Closing'];
const categories = ['All projects', ...Object.keys(fields), 'ASU', 'Heraklion'];
export const inbox = 'engage@labellexl.co';
function Credit({ project }) {
  return (
    <>
      {project.organization === 'ASU' ? (
        <img
          className="school-logo"
          src={school}
          alt="Arizona State University, Walter Cronkite School of Journalism and Mass Communication"
        />
      ) : (
        <span className="credit">{project.organization || project.audience}</span>
      )}
    </>
  );
}
export function Work({ showWork }) {
  const [filter, setFilter] = useState('All projects');
  const [focused, setFocused] = useState(null);
  const current = groups[filter].map(findWork);
  const selected = current.find((item) => item.id === focused) || current[0];
  const organization = organizations[filter];
  return (
    <section className="work frame" id="work">
      <div className="section-title">
        <h2>Explore the work</h2>
        <span>{current.length} projects</span>
      </div>
      <div className="buyer-questions">
        {approach.map(({ question, example, project }) => (
          <button key={project} onClick={() => showWork(project)}>
            <strong>{question}</strong>
            <span>{example}</span>
            <span className="project-link">
              {findWork(project).name} <Plus size={15} />
            </span>
          </button>
        ))}
      </div>
      <div className="filters" role="group" aria-label="Filter the work">
        {categories.map((k) => (
          <button
            key={k}
            aria-pressed={k === filter}
            onClick={() => {
              setFilter(k);
              setFocused(null);
            }}
          >
            {k === 'ASU' ? 'ASU · Cronkite School' : k}
          </button>
        ))}
      </div>
      {organization && (
        <p className="organization">
          {filter === 'ASU' ? (
            <a className="under" href="#cronkite-school">
              How these projects serve one newsroom
            </a>
          ) : (
            organization.contribution
          )}
        </p>
      )}
      <div className="work-browser">
        <div className="stage">
          <button
            className="preview"
            key={selected.id}
            aria-label={'Explore ' + selected.name}
            onClick={() => showWork(selected.id)}
          >
            <img
              src={selected.photo}
              alt={selected.alt || ''}
              style={{ objectPosition: selected.position }}
              loading="lazy"
            />
            <span>
              {selected.name}
              <Plus />
            </span>
          </button>
          <div className="stage-foot">
            <Credit project={selected} />
            <span>{selected.status}</span>
          </div>
        </div>
        <div className="work-list">
          {current.map((p) => (
            <button
              key={p.id}
              className={'work-row' + (p.id === selected.id ? ' highlighted' : '')}
              onClick={() => showWork(p.id)}
              onFocus={() => setFocused(p.id)}
              onPointerEnter={() => setFocused(p.id)}
            >
              <img loading="lazy" src={p.photo} alt="" />
              <span>
                <strong>{p.name}</strong>
                <small>{p.teaser}</small>
              </span>
              <Plus strokeWidth={1.5} size={21} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
function DemoAI() {
  const [scene, choose] = useState(1);
  const [changed, revise] = useState(false);
  const copy = [
    'Today’s local headlines.',
    changed ? 'Free camp for ages four and up.' : 'Free camp for ages five and up.',
    'Full reports follow the break.',
  ];
  return (
    <div className="demobox newsdemo">
      <div className="show-screen">
        <img src={sources[scene]} alt="News sequence example" />
        <span>{copy[scene]}</span>
      </div>
      <div className="takes">
        {shots.map((name, i) => (
          <button aria-pressed={i === scene} key={name} onClick={() => choose(i)}>
            <img src={sources[i]} alt="" />
            {name} {i === 1 && changed && <Check size={15} />}
          </button>
        ))}
      </div>
      <div className="demo-buttons">
        <span aria-live="polite">
          {changed
            ? 'The opening and closing stayed intact.'
            : 'The producer confirmed that four-year-olds can attend.'}
        </span>
        <button
          className="small-btn"
          onClick={() => {
            choose(1);
            revise(!changed);
          }}
        >
          {changed ? 'Restore line' : 'Correct anchor line'}
        </button>
      </div>
      <p className="note">Try the correction with sample captions. This demo doesn’t generate video.</p>
    </div>
  );
}
function Radar() {
  const [index, select] = useState(0);
  return (
    <div className="demobox file-demo">
      <div className="file-top">
        <b>Possible clinic opening</b>
        <span>3 records</span>
      </div>
      <div className="file-grid">
        <div>
          {filings.map(([k], i) => (
            <button aria-pressed={i === index} onClick={() => select(i)} key={k}>
              {k}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <small>What to verify</small>
          <h4>{filings[index][1]}</h4>
          <p>{filings[index][2]}</p>
        </div>
      </div>
      <p className="note">Choose a sample record to see what a sales rep still needs to confirm.</p>
    </div>
  );
}
function MapDemo() {
  const [active, set] = useState('Weather');
  const [turn, move] = useState(!useReduced());
  return (
    <div className="demobox map-demo">
      <Globe moving={turn} layer={active} interact={() => move(false)} />
      <div>
        <div className="map-control">
          {['Weather', 'Vessels', 'Facilities'].map((k) => (
            <button aria-pressed={k === active} onClick={() => set(k)} key={k}>
              {k}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {
            {
              Weather:
                'Check when the warning takes effect and whether the affected area includes the port.',
              Vessels:
                'Compare reported positions with the warning area. Check the age of each position before acting.',
              Facilities:
                'Identify which terminals overlap the same area and share the source with the local team.',
            }[active]
          }
        </p>
        <button className="quiet" onClick={() => move(!turn)}>
          {turn ? <Pause size={15} /> : <Play size={15} />}
          {turn ? 'Pause' : 'Rotate'}
        </button>
      </div>
      <p className="note">Drag to rotate the globe. Routes and markers use sample data.</p>
    </div>
  );
}
function ImageCompare({ item }) {
  const [second, set] = useState(false);
  let labels = {
    mosaic: ['Compose', 'Produce'],
    newsletter: ['Editor', 'Email preview'],
    tempest: ['Library', 'Player'],
  }[item.id];
  return (
    <div className="demobox">
      <img
        className="evidence"
        src={second ? item.detail : item.photo}
        alt={second ? item.alt || item.name + ' ' + labels[1] : item.name + ' ' + labels[0]}
      />
      <div className="map-control">
        {labels.map((label, i) => (
          <button key={label} aria-pressed={+second === i} onClick={() => set(i === 1)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
function ProjectDemo({ item }) {
  switch (item.id) {
    case 'kestrel':
      return (
        <>
          <video
            className="evidence"
            controls
            playsInline
            muted
            loop
            preload="none"
            poster={item.photo}
            src={item.reel}
            aria-label="Albatross35 concept film"
          />
          <p className="note">Albatross35 concept film. This is a rendering of the proposed aircraft.</p>
        </>
      );
    case 'ai':
      return <DemoAI />;
    case 'hom':
      return (
        <div className="demobox finishes">
          <Kitchen />
          <p className="note">Drag to compare green and walnut cabinets in the same kitchen.</p>
        </div>
      );
    case 'labyrinth':
      return <MapDemo />;
    case 'radar':
      return <Radar />;
    case 'newsletter':
    case 'tempest':
    case 'mosaic':
      return <ImageCompare item={item} />;
    case 'cronkite':
      return (
        <div className="client-art">
          <img className="evidence" src={item.photo} alt="Phoenix skyline at sunset" />
          <img src={whiteSchool} alt="ASU · Cronkite School" />
        </div>
      );
    default:
      return (
        <img className="evidence" src={item.photo} alt={item.alt || item.name + ' project preview'} />
      );
  }
}
function Project({ item, open }) {
  const index = work.indexOf(item),
    next = work[(index + 1) % work.length];
  return (
    <div className="project-inner">
      <div className="project-meta">
        <Credit project={item} />
        {item.organization && <span>{item.audience}</span>}
        <span>{item.status}</span>
      </div>
      <h2 id="detail-title">{item.name}</h2>
      <p className="standfirst">{item.title}</p>
      <ProjectDemo item={item} />
      <div className="case-lines">
        <section>
          <h3>The problem</h3>
          <p>{item.overview}</p>
        </section>
        <section>
          <h3>{item.id === 'cronkite' ? 'What I supported' : 'What I led'}</h3>
          <p>{item.decision}</p>
        </section>
        <section>
          <h3>{item.status === 'Product concept' ? 'What the demo shows' : 'In practice'}</h3>
          <p>{item.result}</p>
        </section>
      </div>
      {item.links?.map(([name, url]) => (
        <a className="under" key={name} href={url} target="_blank" rel="noreferrer">
          {name}
        </a>
      ))}
      <div className="case-footer">
        <button className="black-btn" onClick={() => open('contact')}>
          {item.action}
        </button>
        <button className="quiet" onClick={() => open(next.id)}>
          Next · {next.name}
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
function Creative({ index, open }) {
  const item = creativeWork[index];
  return (
    <div className="project-inner">
      <span className="credit">Creative direction</span>
      <h2 id="detail-title">{item.name}</h2>
      <p className="standfirst">{item.caption}</p>
      <img className="evidence" src={item.photo} alt={item.alt} />
      <div className="creative-lesson">
        <p>{item.lesson}</p>
        <button className="project-link" onClick={() => open(item.project)}>
          See {findWork(item.project).name} <Plus size={16} />
        </button>
      </div>
      <div className="case-footer">
        <button className="quiet" onClick={() => open('creative-' + ((index + 2) % 3))}>
          <ChevronLeft size={18} /> Previous
        </button>
        <button className="quiet" onClick={() => open('creative-' + ((index + 1) % 3))}>
          Next <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
export function Contact({ origin, draft, setDraft }) {
  const [copy, set] = useState('');
  const subject = origin
    ? 'A project like ' + origin.name + ' · LaBelle XL'
    : 'Project inquiry for Brandon Shirley · LaBelle XL';
  const message = [
    'Hi Brandon,',
    origin && 'I saw your work on ' + origin.name + '.',
    draft.trim() || 'I’d like to talk about a project with you.',
    'Could we schedule a conversation?',
  ]
    .filter(Boolean)
    .join('\n\n');
  const url =
    'mailto:' +
    inbox +
    '?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(message);
  return (
    <div className="project-inner contact">
      <small className="credit">Brandon Shirley · Principal, LaBelle XL</small>
      <h2 id="detail-title">Work with me</h2>
      <p className="standfirst">
        {origin
          ? 'I’ll use ' + origin.name + ' as a starting point. Tell me what’s different for your team.'
          : 'I lead client projects through LaBelle XL. Start with the part of the job that’s harder than it should be.'}
      </p>
      <label htmlFor="challenge">
        {origin?.prompt || 'What would you like to change, and who would benefit?'}
      </label>
      <textarea
        id="challenge"
        value={draft}
        maxLength={900}
        onChange={(e) => {
          setDraft(e.target.value);
          set('');
        }}
        placeholder="We’re trying to…"
      />
      <div className="contact-tools">
        <a href={url} className="black-btn">
          <Mail size={17} />
          Open email draft
        </a>
        <button
          className="quiet"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(draft.trim() ? message : inbox);
              set(draft.trim() ? 'Draft copied' : 'Address copied');
            } catch {
              set('Select and copy the text below.');
            }
          }}
        >
          <Copy size={16} />
          {draft.trim() ? 'Copy draft' : 'Copy email address'}
        </button>
      </div>
      <p role="status">{copy}</p>
      {copy.startsWith('Select') && (
        <textarea
          readOnly
          aria-label="Copy this text"
          onFocus={(e) => e.target.select()}
          value={draft.trim() ? message : inbox}
        />
      )}
      <p className="note">
        Your email app opens a draft for you to review and send to{' '}
        <a href={'mailto:' + inbox}>{inbox}</a>.
      </p>
    </div>
  );
}
export function Modal({ origin, id, close, open, draft, setDraft }) {
  const dialog = useRef(null),
    dismiss = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    const prev = document.activeElement;
    node.showModal();
    document.documentElement.classList.add('modal-open');
    return () => {
      node.close();
      document.documentElement.classList.remove('modal-open');
      prev?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    dialog.current.scrollTop = 0;
    dismiss.current.focus({ preventScroll: true });
  }, [id]);
  return (
    <dialog
      ref={dialog}
      className={'detail ' + (id === 'contact' ? 'is-contact' : '')}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      aria-labelledby="detail-title"
    >
      <div className="modal-surface">
        <div className="close-wrap">
          <button ref={dismiss} className="round" onClick={close} aria-label="Close">
            <X size={19} />
          </button>
        </div>
        {id === 'contact' ? (
          <Contact origin={origin} draft={draft} setDraft={setDraft} />
        ) : id.startsWith('creative-') ? (
          <Creative index={Number(id.slice(-1))} open={open} />
        ) : (
          <Project key={id} item={findWork(id)} open={open} />
        )}
      </div>
    </dialog>
  );
}
