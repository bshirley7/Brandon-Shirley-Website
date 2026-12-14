import React, { useState, useEffect, useRef } from 'react';
import { useReel } from './useReel';
import { work, approach, creativeWork } from './work';
import { cronkiteSchoolName, deckFor, fields, groups, order, organizations } from './collection.js';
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
          <p>{p.caption || alt}</p>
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
                alt={cronkiteSchoolName + ', Arizona State University'}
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
    (text || 'We’d like to discuss a business challenge with you and your team at LaBelle XL.') +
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
        <h2 id="contact-title">Discuss a challenge</h2>
        <label htmlFor="goal">What’s getting in the way?</label>
        <p id="hint">
          Tell me what you’re trying to change, what the problem costs you and how you’d recognize a
          good result.
        </p>
        <textarea
          id="goal"
          maxLength={1200}
          placeholder="Our team spends too much time on…"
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
  function showDetails(project) {
    if (!groups[filter].includes(project)) changeFilter('All projects');
    const index = order.indexOf(project);
    setIdx(index);
    setActive(index);
    focus('toggle-' + project, project);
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
                I help CEOs, COOs and CTOs decide where software and AI are worth the investment. Then I
                lead the team at LaBelle XL from prototype to rollout.
              </p>
              <div className="actions">
                <button className="primary" onClick={contact}>
                  Discuss a challenge
                </button>
                <a className="textLink" href="#work">
                  Explore the work
                </a>
              </div>
            </div>
            <GlassDeck index={idx} deck={deck} step={rotate} choose={() => showDetails(work[idx].id)} />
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
            <h2 className="eyebrow">Working with me at LaBelle XL</h2>
            <div className="split">
              <h3>
                What’s worth <em>building?</em>
              </h3>
              <p>
                I trace a stalled order or a slow approval through your systems with the people who
                handle it. We agree on what improvement would justify the cost. I write code alongside
                your engineers to test the idea, then lead integration and rollout if the results
                support it.
              </p>
            </div>
            <div className="steps">
              {approach.map(({ question, example, project }) => (
                <div key={project}>
                  <h4>{question}</h4>
                  <p>{example}</p>
                  <button className="textLink output" onClick={() => showDetails(project)}>
                    See {work[order.indexOf(project)].name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="frame background" id="background">
          <div className="portrait">
            <img src={photo} alt="Brandon Shirley, Principal at LaBelle XL" loading="lazy" />
            <div className="creativeWork" role="group" aria-label="Selected creative work">
              {creativeWork.map((p) => (
                <figure key={p.name}>
                  <Preview p={p} />
                  <figcaption>{p.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="bio">
            <h2 className="eyebrow">About Brandon Shirley</h2>
            <h3>
              From storyboards <em>to software.</em>
            </h3>
            <p>
              I came to engineering through marketing, computer animation and television. I’ve led 360°
              campaigns from pre-production through launch for consumer brands, energy companies and
              media organizations.
            </p>
            <p>
              For Verizon’s launch of the Samsung Galaxy 2, I worked as production manager with a
              multinational team of 3D artists. As creative director for the Scripps Howard Awards, I
              had eight weeks to adapt the show for remote production. I worked with WXYZ engineers to
              set up remote interviews with more than 50 judges.
            </p>
            <p>
              I use a prototype the way I used a storyboard. Your team gets to try a new way of working
              and catch expensive mistakes while they’re still easy to fix.
            </p>
            <p>
              LaBelle XL is a vendor for{' '}
              <button className="inlineLink" onClick={() => showOrganization('ASU')}>
                Arizona State University
              </button>
              . I serve as a technical advisor to the {cronkiteSchoolName}. I’m also a partner at{' '}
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
                2019 Suncoast Regional Emmy <Icon name="arrow-up-right" />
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
                What’s holding <em>your business back?</em>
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
