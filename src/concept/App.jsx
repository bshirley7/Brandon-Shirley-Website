import React, { useState, useEffect, useRef } from 'react';
import { useReel } from './useReel';
import { work, approach } from './work';
import { deckFor, fields, groups, order, organizations } from './collection.js';
import { GlassDeck } from './GlassDeck';
import photo from './media/portrait.webp';
import cronkiteColor from './media/cronkite-maroon-gold.svg';
import { Icon } from './Icon';

const accelerator = 'https://na.eventscloud.com/website/96100/';
const emmy = 'https://suncoastchapter.org/files/2019/12/2019_SuncoastWinners.pdf#page=7';
const inbox = 'engage@labellexl.co';
const segments = [
  ['work', 'Work'],
  ['approach', 'Approach'],
  ['background', 'About Brandon'],
];

function Header({ contact }) {
  const [open, setOpen] = useState(false);
  const button = useRef();
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        button.current.focus();
      }
    };
    const outside = (e) => {
      if (!e.target.closest('header')) setOpen(false);
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);
  return (
    <header className="frame">
      <a className="signature" href="#top" onClick={() => setOpen(false)}>
        Brandon Shirley
      </a>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="links"
        className="menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? 'Close' : 'Menu'}
        <Icon name={open ? 'x' : 'list'} />
      </button>
      <nav id="links" aria-label="Site" className={open ? 'opened' : ''}>
        {segments.map(([key, title]) => (
          <a key={key} href={'#' + key} onClick={() => setOpen(false)}>
            {title}
          </a>
        ))}
        <button
          onClick={() => {
            setOpen(false);
            contact();
          }}
        >
          Contact
        </button>
      </nav>
    </header>
  );
}

function AlbatrossReel({ src, poster }) {
  const player = useRef(null);
  useReel(player);
  return (
    <figure className="reel">
      <video
        ref={player}
        src={src}
        poster={poster}
        controls
        muted
        loop
        playsInline
        preload="none"
        aria-label="Albatross35 concept flying over city traffic, storm damage, flooding, a wildfire and a skyline at sunset"
      >
        <a href={src}>Watch the Albatross35 concept film</a>
      </video>
      <figcaption>
        <strong>Albatross35</strong> Concept visualization <span>0:15</span>
      </figcaption>
    </figure>
  );
}

function Preview({ p }) {
  const viewer = useRef(null);
  const alt =
    p.alt ||
    {
      tempest: 'The Tempest interaction panel and video player',
      labyrinth: 'An aerial view of port infrastructure',
      ariadne: 'Source camera controls in the Ariadne garden demonstration',
    }[p.id];
  if (!alt) return null;
  return (
    <>
      <button
        className="zoomIn"
        onClick={() => viewer.current.showModal()}
        aria-label={'Enlarge ' + p.name + ' preview'}
      >
        <img src={p.detail || p.photo} loading="lazy" className="detail" alt={alt} />
        <span>
          <Icon name="plus" />
        </span>
      </button>
      <dialog
        ref={viewer}
        className="viewer"
        aria-label={p.name + ' preview'}
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current.close();
        }}
      >
        <div>
          <button className="close" onClick={() => viewer.current.close()} aria-label="Close preview">
            <Icon name="x" />
          </button>
          <img src={p.detail || p.photo} loading="lazy" alt={alt} />
          <p>{alt}</p>
        </div>
      </dialog>
    </>
  );
}
function WorkFilters({ filter, setFilter }) {
  const value = fields[filter] || organizations[filter] ? filter : '';
  return (
    <div className="workHead">
      <h2 className="eyebrow" id="worktitle" tabIndex={-1}>
        Selected work
      </h2>
      <div className="filters" role="group" aria-label="Show projects">
        <button aria-pressed={filter === 'Featured'} onClick={() => setFilter('Featured')}>
          Featured
        </button>
        <button aria-pressed={filter === 'All projects'} onClick={() => setFilter('All projects')}>
          All {work.length} projects
        </button>
        <label className={'byField ' + (value ? 'selected' : '')}>
          <span>{value || 'Filter'}</span>
          <Icon name="caret-down" />
          <select
            aria-label="Filter projects by organization or field"
            value={value}
            onChange={(e) => setFilter(e.target.value || 'All projects')}
          >
            <option value="">All projects</option>
            <optgroup label="Organization">
              {Object.entries(organizations).map(([key, org]) => (
                <option value={key} key={key}>
                  {org.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Field">
              {Object.keys(fields).map((f) => (
                <option value={f} key={f}>
                  {f}
                </option>
              ))}
            </optgroup>
          </select>
        </label>
      </div>
      <span className="sr" role="status">
        {groups[filter].length} projects shown. {filter}.
      </span>
    </div>
  );
}
function Project({ p, open, toggle, showCard }) {
  return (
    <article className={'item ' + (open ? 'expanded' : '')} id={p.id}>
      <h3>
        <button
          id={'toggle-' + p.id}
          aria-expanded={open}
          aria-controls={'case-' + p.id}
          className="itemBtn"
          onClick={toggle}
        >
          <img alt="" className="thumb" src={p.photo} style={{ objectPosition: p.position }} />
          <span className="caseName">
            {p.name}
            <span className="caseCredit">{p.credit}</span>
          </span>
          <span className="summary">{p.title}</span>
          <span className="expand">
            <Icon name={open ? 'minus' : 'plus'} />
          </span>
        </button>
      </h3>
      <div hidden={!open} id={'case-' + p.id} aria-labelledby={'toggle-' + p.id} role="region">
        <div className={'caseBody' + (p.reel ? ' filmCase' : '')}>
          <aside>
            {p.organization === 'ASU' && (
              <img
                className="schoolLogo"
                src={cronkiteColor}
                width="768"
                height="261"
                alt="Walter Cronkite School of Journalism and Mass Communication, Arizona State University"
              />
            )}
            <div className="eyebrow">{p.status}</div>
            <p className="project-role">{p.role}</p>
            {p.reel ? open && <AlbatrossReel src={p.reel} poster={p.photo} /> : <Preview p={p} />}
            {p.note && <p className="imageNote">{p.note}</p>}
            <button className="textLink" onClick={showCard}>
              View 3D card
            </button>
          </aside>
          <div className="story">
            <h4>What it does</h4>
            <p>{p.overview}</p>
            <h4>{p.organization === 'Heraklion' ? 'My role at Heraklion' : 'LaBelle XL’s role'}</h4>
            <p>
              {p.organization === 'Heraklion' && organizations.Heraklion.relationship + ' '}
              {p.decision}
            </p>
            <h4>
              {p.status === 'In development'
                ? 'Progress'
                : p.status === 'Product concept'
                  ? 'What exists today'
                  : 'The result'}
            </h4>
            <p>{p.result}</p>
            {p.links && (
              <div className="sources">
                {p.links.map(([name, url]) => (
                  <a className="textLink" key={url} target="_blank" href={url} rel="noreferrer">
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function Contact({ dialog }) {
  const [prompt, setPrompt] = useState('');
  const [copied, setCopied] = useState('');
  const [fallback, setFallback] = useState(false);
  const text = prompt.trim();
  const message =
    'Hi Brandon,\n\n' +
    (text || 'We’d like to discuss a project with LaBelle XL.') +
    '\n\nCould we set up a time to talk?\n\n';
  const email =
    'mailto:' +
    inbox +
    '?subject=' +
    encodeURIComponent('Project discussion with LaBelle XL') +
    '&body=' +
    encodeURIComponent(message);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text ? message : inbox);
      setCopied(text ? 'Draft copied' : 'Address copied');
      setTimeout(() => setCopied(''), 2200);
    } catch {
      setFallback(true);
    }
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby="contact-title"
      onClose={() => {
        setFallback(false);
        setCopied('');
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current.close();
      }}
    >
      <div className="dialogInner">
        <button
          className="close"
          onClick={() => dialog.current.close()}
          aria-label="Close contact dialog"
        >
          <Icon name="x" />
        </button>
        <p className="eyebrow">Brandon Shirley at LaBelle XL</p>
        <h2 id="contact-title">Discuss a project</h2>
        <label htmlFor="goal">What needs to work better?</label>
        <p id="hint">
          Tell us where your team gets stuck, which systems are involved and what a good result would
          look like.
        </p>
        <textarea
          id="goal"
          maxLength={1200}
          placeholder="We need to…"
          rows="5"
          aria-describedby="hint"
          value={prompt}
          onChange={(e) => {
            setPrompt(e.target.value);
            setFallback(false);
            setCopied('');
          }}
        />
        <div className="actions">
          <a className="primary dark" href={email}>
            Open email draft
          </a>
          <button className="textLink" onClick={copy} aria-live="polite">
            {copied || (text ? 'Copy draft' : 'Copy email address')}
          </button>
        </div>
        {fallback && (
          <textarea
            aria-label="Select and copy"
            readOnly
            onFocus={(e) => e.target.select()}
            value={text ? message : inbox}
            rows={text ? 6 : 1}
          />
        )}
        <p className="hint">
          Review and send from your email app. You can also reach us at{' '}
          <a href={'mailto:' + inbox}>{inbox}</a>.
        </p>
      </div>
    </dialog>
  );
}
export function App() {
  const [idx, setIdx] = useState(0);
  const [active, setActive] = useState(-1);
  const [filter, changeFilter] = useState('Featured');
  const deck = deckFor(filter);
  const setFilter = (f) => {
    if (f !== filter) {
      if (!groups[f].includes(order[idx])) setIdx(order.indexOf(deckFor(f)[0]));
      changeFilter(f);
      setActive(-1);
    }
  };
  const contactRef = useRef(null);
  const contact = () => contactRef.current.showModal();
  function focus(id, scrollTo) {
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      el.focus({ preventScroll: true });
      document.getElementById(scrollTo || id).scrollIntoView({ block: 'start' });
    });
  }
  function showDetails() {
    if (!groups[filter].includes(work[idx].id)) changeFilter('All projects');
    setActive(idx);
    focus('toggle-' + work[idx].id, work[idx].id);
  }
  function showOrganization(name) {
    setFilter(name);
    focus('worktitle', 'work');
  }
  function rotate(n) {
    setIdx((i) => {
      const next = (deck.indexOf(order[i]) + n + deck.length) % deck.length;
      return order.indexOf(deck[next]);
    });
  }
  return (
    <>
      <a className="skip" href="#work">
        Skip to selected work
      </a>
      <main id="top">
        <div className="hero">
          <Header contact={contact} />
          <section className="intro frame" aria-labelledby="intro-title">
            <div className="pitch">
              <div className="profile">
                <img src={photo} alt="Brandon Shirley" />
                <div>
                  <a className="principal" href="#background">
                    Forward Deployed Engineer
                  </a>
                  <div>Principal, LaBelle XL</div>
                  <div className="recognition">
                    <a
                      href={emmy}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Brandon Shirley, Regional Emmy winner"
                    >
                      <span className="regional">Regional </span>Emmy winner
                    </a>
                    <span aria-hidden="true">/</span>
                    <a
                      href={accelerator}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Brandon Shirley, Ignite speaker, National Journalism + AI Accelerator at ASU, January 2027"
                    >
                      Ignite speaker, ASU 2027 <Icon name="arrow-up-right" />
                    </a>
                  </div>
                </div>
              </div>
              <h1 id="intro-title">
                Creative director
                <br />
                <em>turned engineer.</em>
              </h1>
              <p>
                I lead LaBelle XL, where we build enterprise software, connect existing systems and put
                AI into production.
              </p>
              <div className="actions">
                <button className="primary" onClick={contact}>
                  Discuss a project
                </button>
                <a className="textLink" href="#work">
                  Explore the work
                </a>
              </div>
            </div>
            <GlassDeck index={idx} deck={deck} step={rotate} choose={showDetails} />
          </section>
        </div>
        <section className="work frame" id="work" aria-labelledby="worktitle">
          <WorkFilters filter={filter} setFilter={setFilter} />
          {organizations[filter] && (
            <p className="relationship">
              {organizations[filter].relationship} {organizations[filter].contribution}
            </p>
          )}
          {work.map(
            (p, i) =>
              groups[filter].includes(p.id) && (
                <Project
                  key={p.id}
                  p={p}
                  open={i === active}
                  toggle={() => {
                    if (i !== active) {
                      setIdx(i);
                      if (active >= 0 && active < i) focus('toggle-' + p.id, p.id);
                    }
                    setActive(i === active ? -1 : i);
                  }}
                  showCard={() => {
                    setIdx(i);
                    focus('model', 'top');
                  }}
                />
              ),
          )}
          <div className="collectionEnd">
            <button
              className="textLink"
              onClick={() => {
                setFilter(filter === 'All projects' ? 'Featured' : 'All projects');
                focus('worktitle', 'work');
              }}
            >
              {filter === 'All projects'
                ? 'Back to featured work'
                : 'Browse all ' + work.length + ' projects'}
            </button>
            <span>
              {groups[filter].length} of {work.length}
            </span>
          </div>
        </section>
        <section id="approach" className="approach">
          <div className="frame">
            <h2 className="eyebrow">My approach at LaBelle XL</h2>
            <div className="split">
              <h3>
                From prototype <em>to production.</em>
              </h3>
              <p>
                When you work with LaBelle XL, I lead the technical work. I sit down with your engineers
                and operators, help decide what to build and write code alongside your team. We stay
                involved through rollout and support.
              </p>
            </div>
            <div className="steps">
              {approach.map(([title, text, outcome]) => (
                <div key={title}>
                  <h4>{title}</h4>
                  <p>{text}</p>
                  <p className="output">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="frame background" id="background">
          <div className="portrait">
            <img src={photo} alt="Brandon Shirley, Principal at LaBelle XL" loading="lazy" />
          </div>
          <div className="bio">
            <h2 className="eyebrow">About Brandon Shirley</h2>
            <h3>
              What television <em>taught me.</em>
            </h3>
            <p>
              I led creative teams in television and earned a Suncoast Regional Emmy in 2019. Working on
              virtual sets drew me into engineering. For a shot to work on air, the cameras, software
              and crew had to move together, down to the frame.
            </p>
            <p>
              Today I lead product development and engineering at LaBelle XL. I still start by watching
              people work. Take a newsroom correction. If a single line changes just before air, a
              producer needs to replace that line without rebuilding the whole show. That’s how we
              designed AI Studio.
            </p>
            <p>
              LaBelle XL is a vendor to Arizona State University. I serve as a technical advisor to its{' '}
              <button className="inlineLink" onClick={() => showOrganization('ASU')}>
                Walter Cronkite School
              </button>
              . I’m also a partner at{' '}
              <button className="inlineLink" onClick={() => showOrganization('Heraklion')}>
                Heraklion
              </button>
              , a business LaBelle XL funds and incubates.
            </p>
            <a className="speaking" href={accelerator} target="_blank" rel="noreferrer">
              <span className="eyebrow">Ignite speaker &nbsp; / &nbsp; January 2027</span>
              <strong>
                National Journalism + AI Accelerator <Icon name="arrow-up-right" />
              </strong>
              <span>Arizona State University, Phoenix</span>
            </a>
            <div className="sources">
              <a className="textLink" href={emmy} target="_blank" rel="noreferrer">
                Emmy credit
              </a>
              <a
                className="textLink"
                href="https://www.linkedin.com/in/brandonshirley/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
        <footer>
          <div className="frame">
            <div className="end">
              <h2>
                What’s holding up <em>your project?</em>
              </h2>
              <button className="primary" onClick={contact}>
                Work with LaBelle XL
              </button>
            </div>
            <div className="colophon">
              <span>Brandon Shirley &nbsp; / &nbsp; Principal, LaBelle XL</span>
              <a href={'mailto:' + inbox}>{inbox}</a>
              <a href="#top">Back to top</a>
            </div>
          </div>
        </footer>
      </main>
      <Contact dialog={contactRef} />
    </>
  );
}
