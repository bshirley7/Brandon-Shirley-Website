import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Copy, Mail, Pause, Play, Plus, X } from 'lucide-react';
import { organizations, groups, fields } from './collection';
import { approach, work, creativeWork } from './work';
import { findWork, useReduced } from './Scenes';
import { Kitchen, radarRecords } from './FeatureFrames';
import { studioFormats } from './studio';
import school from './media/cronkite-maroon-gold.svg';

import timeline from './media/studio-edit.webp';
import { Brand, CreativeArtwork } from './Brand';
import { Globe, InvestigationPicker } from './Globe';
import { investigationFor } from './investigations';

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
      ) : project.organization === 'Heraklion' ? (
        <Brand id="heraklion" />
      ) : (
        <span className="credit">{project.audience}</span>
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
        <span>{current.length} {current.length === 1 ? 'project' : 'projects'}</span>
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
            className="preview" data-project={selected.id}
            key={selected.id}
            aria-label={'Explore ' + selected.name}
            onClick={() => showWork(selected.id)}
          >
            {selected.id === 'ai' ? (
              <span className="studio-pair">
                {studioFormats.map(({ id, photo }) => (
                  <img key={id} src={photo} alt="" loading="lazy" />
                ))}
              </span>
            ) : (
              <img
                src={selected.photo}
                alt={selected.alt || ''}
                style={{ objectPosition: selected.position }}
                loading="lazy"
              />
            )}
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
              data-project={p.id}
              className={'work-row' + (p.id === selected.id ? ' highlighted' : '')}
              onClick={() => showWork(p.id)}
              onFocus={() => setFocused(p.id)}
              onPointerEnter={() => setFocused(p.id)}
            >
              <img loading="lazy" src={p.photo} alt="" />
              <span>
                <strong>
                  <Brand id={p.id} />
                  {p.id === 'dsi' && (
                    <span aria-hidden="true" className="full-name">
                      {p.name}
                    </span>
                  )}
                </strong>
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
  // The hero opens the selected frame. Directory and direct links start with the presenter.
  const [format, select] = useState(
    () => studioFormats.find(({ id }) => id === history.state?.sample) ?? studioFormats[0],
  );
  return (
    <div className="demobox newsdemo">
      <div className="takes" role="group" aria-label="Choose a presentation format">
        {studioFormats.map((option) => (
          <button aria-pressed={option === format} key={option.id} onClick={() => select(option)}>
            <img src={option.photo} alt="" />
            {option.name}
          </button>
        ))}
      </div>
      <img className="evidence" width="1920" height="1080" src={format.photo} alt={format.alt} />
      <p className="program-example" aria-live="polite">
        {format.story}
      </p>
      <details className="studio-edit">
        <summary>
          Inside the edit <Plus size={18} aria-hidden="true" />
        </summary>
        <img
          loading="lazy"
          className="evidence"
          src={timeline}
          alt="AI Studio’s weather production with multiple takes, graphics and an editable video timeline"
        />
        <p className="note">
          If a forecast changes, the producer can replace one take and keep the rest of the show.
        </p>
      </details>
    </div>
  );
}
function Radar() {
  const [index, select] = useState(0);
  return (
    <div className="demobox file-demo">
      <div className="file-top">
        <b>New practice in Tampa, FL</b>
        <span>Sample lead</span>
      </div>
      <div className="file-grid">
        <div>
          {radarRecords.map(({ source: k }, i) => (
            <button aria-pressed={i === index} onClick={() => select(i)} key={k}>
              {k}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <small>{['First signal', 'Specialty check', 'Contact research'][index]}</small>
          <h4>{radarRecords[index].finding}</h4>
          <p>{radarRecords[index].evidence}</p>
        </div>
      </div>
      <div className="opening-line">
        <small>A first call could start here</small>
        <p>
          “I saw your practice registered in Tampa. Are you the person looking at equipment for the new
          office?”
        </p>
      </div>
    </div>
  );
}
function MapDemo() {
  const [topic, select] = useState(() => investigationFor(history.state?.sample));
  const reduced = useReduced();
  const [turn, move] = useState(!reduced);
  return (
    <div className="demobox map-demo">
      <InvestigationPicker topic={topic} onSelect={select} />
      <div className="map-illustration">
        <Globe moving={turn && !reduced} layer={topic.id} interact={() => move(false)} />
        <div>
          <span>Sample data</span>
          {!reduced && (
            <button className="quiet" onClick={() => move(!turn)}>
              {turn ? <Pause size={15} /> : <Play size={15} />}
              {turn ? 'Pause' : 'Rotate'}
            </button>
          )}
        </div>
      </div>
      <section className="inquiry" aria-live="polite" aria-atomic="true">
        <h3>{topic.question}</h3>
        <p>{topic.example}</p>
        <small>Sources to compare</small>
        <p>{topic.sources}</p>
      </section>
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
    case 'dead-quiet':
      return (
        <div className="game-poster">
          <img src={item.photo} alt={item.alt} />
          <div>
            <a href={item.playUrl} target="_blank" rel="noopener noreferrer">
              <Play size={18} fill="currentColor" aria-hidden="true" /> Play Dead Quiet
            </a>
            <a href={item.playUrl + '?learn=1'} target="_blank" rel="noopener noreferrer">
              Learn to play
            </a>
          </div>
        </div>
      );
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
          <Brand id="cronkite" inverse />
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
    <div className="project-inner" data-project={item.id}>
      <div className="project-meta">
        {item.id !== 'cronkite' && <Credit project={item} />}
        {item.organization && <span>{item.audience}</span>}
        <span>{item.status}</span>
      </div>
      <h2 id="detail-title" aria-label={item.name} className="case-logo">
        <Brand id={item.id} />
        {item.id === 'dsi' && (
          <span aria-hidden="true" className="full-name">
            {item.name}
          </span>
        )}
      </h2>
      <p className="standfirst">{item.title}</p>
      <ProjectDemo item={item} />
      <div className="case-lines">
        <section>
          <h3>{item.playUrl ? 'The idea' : 'The problem'}</h3>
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
      <CreativeArtwork item={item} detail />
      <div className="creative-lesson">
        <p>{item.lesson}</p>
        <button className="project-link" onClick={() => open(item.project)}>
          See {findWork(item.project).name} <Plus size={16} />
        </button>
      </div>
      <div className="case-footer">
        <button className="quiet" onClick={() => open(index ? 'creative-0' : 'creative-2')}>
          {creativeWork[index ? 0 : 2].name} <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
export function Contact({ origin, draft, setDraft }) {
  const [copy, set] = useState('');
  const demo = origin?.id === 'labyrinth';
  const subject = demo
    ? 'LabyrinthOS guided demo · Heraklion'
    : origin
      ? 'A project like ' + origin.name + ' · LaBelle XL'
      : 'Project inquiry for Brandon Shirley · LaBelle XL';
  const message = [
    'Hi Brandon,',
    origin && !demo && 'I saw your work on ' + origin.name + '.',
    demo && 'I’d like to request a guided demo of LabyrinthOS.',
    draft.trim() || (!demo && 'I’d like to talk about a project with you.'),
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
      <small className="credit contact-credit">
        Brandon Shirley · Principal, <Brand id="labelle" />
      </small>
      <h2 id="detail-title">{demo ? 'Request a guided demo' : 'Work with me'}</h2>
      <p className="standfirst">
        {demo
          ? 'Tell me about a decision your team needs to make. I’ll use that question to guide the LabyrinthOS walkthrough.'
          : origin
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
        placeholder={demo ? 'We need to verify…' : 'We’re trying to…'}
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
