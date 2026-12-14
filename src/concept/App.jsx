import React, { useRef, useState, useEffect } from 'react';
import { Menu, X, Plus } from 'lucide-react';
import { Hero, findWork } from './Scenes';
import { Work, Modal, inbox } from './Cases';
import { Timeline } from './Timeline';
import { perspectives } from './focus';
import { creativeWork, work } from './work';
import { cronkiteSchoolName } from './collection';
import photo from './media/portrait.webp';
import schoolLogo from './media/cronkite-maroon-gold.svg';

const accelerator = 'https://na.eventscloud.com/website/96100/';
const emmy = 'https://suncoastchapter.org/files/2019/12/2019_SuncoastWinners.pdf#page=7';
const links = [
  ['work', 'Work'],
  ['approach', 'How I work'],
  ['background', 'About'],
];
function Header({ contact }) {
  const [menu, setMenu] = useState(false),
    [pinned, pin] = useState(false);
  const toggler = useRef(null);
  useEffect(() => {
    const check = () => pin(window.scrollY > 32);
    const handle = (e) => {
      if (e.key === 'Escape' && menu) {
        setMenu(false);
        toggler.current?.focus();
      }
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('keydown', handle);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('keydown', handle);
    };
  }, [menu]);
  return (
    <header
      className={'mast' + (pinned || menu ? ' pinned' : '')}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
      }}
    >
      <div className="frame mast-inner">
        <a className="signature" href="#top" onClick={() => setMenu(false)}>
          Brandon Shirley
          <span>Serial entrepreneur · Principal, LaBelle XL</span>
        </a>
        <nav className={menu ? 'menu opened' : 'menu'} aria-label="Main navigation" id="nav">
          {links.map(([id, name]) => (
            <a href={'#' + id} key={id} onClick={() => setMenu(false)}>
              {name}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <button
            onClick={() => {
              setMenu(false);
              contact();
            }}
            className="talk"
          >
            <span>Discuss a project</span>
            <span>Contact</span>
          </button>
          <button
            className="hamburger"
            ref={toggler}
            aria-expanded={menu}
            aria-controls="nav"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Background({ showWork }) {
  const [field, pick] = useState(1);
  const [name, question, insight, id] = perspectives[field];
  return (
    <section className="background" id="background">
      <div className="frame founder">
        <div className="headshot">
          <img
            src={photo}
            loading="lazy"
            alt="Brandon Shirley, Regional Emmy winner and principal of LaBelle XL"
          />
        </div>
        <div className="bio">
          <p className="eyebrow">Principal, LaBelle XL · Forward Deployed Engineer</p>
          <h2>
            Creative director
            <br />
            <span>turned engineer.</span>
          </h2>
          <p>
            I’m Brandon Shirley, an Emmy-winning creative director and serial entrepreneur. I lead the
            team at LaBelle XL. We help CEOs, COOs and CTOs decide where software or AI can save time,
            cut costs or open a new market. I work alongside the people doing the job to build and test
            the product, then put it into daily use.
          </p>
          <p>
            I’m also a partner in Heraklion, a venture LaBelle XL funds and incubates. That means I face
            the same decision as my clients. What does the prototype need to prove before we invest more?
          </p>
          <div className="bio-links">
            <a
              className="under"
              href={emmy}
              aria-label="Brandon Shirley, Regional Emmy winner"
              target="_blank"
              rel="noreferrer"
            >
              2019 Regional Emmy
            </a>
            <a
              className="under"
              href={accelerator}
              aria-label="Brandon Shirley, Ignite speaker"
              target="_blank"
              rel="noreferrer"
            >
              Ignite speaker · ASU 2027
            </a>
            <a
              className="under"
              href="https://www.linkedin.com/in/brandonshirley/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="frame experience">
        <div>
          <h3>What I bring from each industry</h3>
          <div className="lenses" role="group" aria-label="Explore Brandon’s experience">
            {perspectives.map(([label], i) => (
              <button key={label} aria-pressed={i === field} onClick={() => pick(i)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="insight">
          <div key={name}>
            <h4>{question}</h4>
            <p>{insight}</p>
            <button className="project-link" onClick={() => showWork(id)}>
              Related work · {findWork(id).name}
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
function CreativeSection({ showWork }) {
  return (
    <section className="roots frame" id="creative">
      <div className="origin">
        <div>
          <p className="eyebrow">Creative leadership</p>
          <h2>
            Before the code,
            <br />
            <span>the storyboard.</span>
          </h2>
        </div>
        <div>
          <p>
            I came to engineering through marketing, computer animation and television. I led 360°
            campaigns from pre-production through launch. For Verizon’s launch of the Samsung Galaxy 2, I
            worked as production manager with a multinational team of 3D artists.
          </p>
          <p>
            For the Scripps Howard Awards, I had eight weeks to adapt the show for remote production. I
            worked with WXYZ engineers to set up interviews with more than 50 judges.
          </p>
          <p>
            That’s still how I approach an unfamiliar problem. A storyboard let us test an idea before a
            shoot. A working prototype lets your team test it before a rollout.
          </p>
        </div>
      </div>
      <div className="reel">
        {creativeWork.map(({ name, photo, alt }, i) => (
          <button onClick={() => showWork('creative-' + i)} key={name}>
            <span>
              <img alt={alt} src={photo} loading="lazy" />
            </span>
            <strong>
              {name}
              <Plus size={17} />
            </strong>
          </button>
        ))}
      </div>
      <div className="event">
        <img src={schoolLogo} alt={'ASU · ' + cronkiteSchoolName} loading="lazy" />
        <div>
          <h3>National Journalism + AI Accelerator</h3>
          <p>
            LaBelle XL is a vendor for Arizona State University. I serve as a technical advisor to the{' '}
            {cronkiteSchoolName}.
          </p>
          <a href={accelerator} target="_blank" rel="noreferrer" className="under">
            Ignite speaker · January 2027
          </a>
        </div>
      </div>
    </section>
  );
}
function activeID() {
  const id = location.hash.slice(1);
  return work.some((item) => id === item.id) || /^creative-[012]$/.test(id) || id === 'contact'
    ? id
    : null;
}
export function App() {
  const [active, setActive] = useState(activeID);
  const [draft, setDraft] = useState('');
  const [hidden, setHidden] = useState(document.hidden);
  useEffect(() => {
    const sync = () => setActive(activeID());
    const change = () => setHidden(document.hidden);
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    document.addEventListener('visibilitychange', change);
    if (!activeID() && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
      document.removeEventListener('visibilitychange', change);
    };
  }, []);
  function open(id) {
    if (active) history.replaceState(history.state, '', '#' + id);
    else history.pushState({ focusDetail: true }, '', '#' + id);
    setActive(id);
  }
  function close() {
    if (history.state?.focusDetail) history.back();
    else {
      history.replaceState(null, '', location.pathname + location.search);
      setActive(null);
    }
  }
  const contact = () => open('contact');
  return (
    <>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <Header contact={contact} />
      <main>
        <Hero engaged={!!active || hidden} showWork={open} />
        <Background showWork={open} />
        <Timeline engaged={!!active || hidden} showWork={open} />
        <Work showWork={open} />
        <CreativeSection showWork={open} />
      </main>
      <footer>
        <div className="frame">
          <h2>
            What’s worth <span>building?</span>
          </h2>
          <button onClick={contact} className="white-btn">
            Work with LaBelle XL
          </button>
          <div className="foot">
            <span>Brandon Shirley · Principal, LaBelle XL</span>
            <a href={'mailto:' + inbox}>{inbox}</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
      {active && <Modal id={active} open={open} close={close} draft={draft} setDraft={setDraft} />}
    </>
  );
}
