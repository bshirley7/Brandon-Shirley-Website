import React, { useRef, useState, useEffect } from 'react';
import { Menu, X, Plus } from 'lucide-react';
import { Brand, CreativeArtwork } from './Brand';
import { Hero, findWork } from './Scenes';
import { Work, Modal, inbox } from './Cases';
import { Timeline } from './Timeline';
import { perspectives } from './focus';
import { creativeWork, work } from './work';
import { cronkiteSchoolName, organizations } from './collection';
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
            <span>Work with me</span>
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
          <p className="eyebrow">Emmy winner · Forward Deployed Engineer</p>
          <h2>
            Creative director
            <br />
            <span>turned engineer.</span>
          </h2>
          <p>
            Show me the spreadsheet your team keeps open next to the software you bought. I want to know
            what they can do there that the software missed.
          </p>
          <p>
            I’m Brandon Shirley. I lead the team at LaBelle XL. CEOs, COOs and CTOs bring me in to test a
            new product, automate a manual process or decide where AI earns its keep. I work beside the
            people who’ll use the software, from the first prototype through launch.
          </p>
          <p>
            I’m a partner in Heraklion, a company LaBelle XL funds and incubates. Before we fund the next
            stage of a product, I want to see a customer use it to solve a problem they have today.
          </p>
          <div className="bio-links">
            <button className="under" onClick={() => showWork('contact')}>
              Bring me a problem
            </button>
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
          <h3>What I bring to your business</h3>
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
              See the idea in {findWork(id).name}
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
          <p className="eyebrow">Creative direction</p>
          <h2>
            I still start
            <br />
            <span>with a storyboard.</span>
          </h2>
        </div>
        <div>
          <p>
            My first career was in marketing, computer animation and television. I led 360° campaigns
            from pre-production through final delivery. For Verizon’s launch of the Samsung Galaxy 2, I
            was the production manager for a multinational team of 3D artists.
          </p>
          <p>
            A storyboard gives a client a chance to change an expensive shot while it’s still a sketch.
            Today I put a working prototype in a customer’s hands while there’s still time to change the
            product.
          </p>
        </div>
      </div>
      <div className="reel">
        {creativeWork.map((item, i) => (
          <button onClick={() => showWork('creative-' + i)} key={item.name}>
            <CreativeArtwork item={item} />
            <strong>
              {item.name}
              <Plus size={17} />
            </strong>
          </button>
        ))}
      </div>
    </section>
  );
}

const newsroom = [
  [
    'ai',
    'From article to video',
    'One producer can turn the day’s reporting into a video briefing without booking another studio session.',
  ],
  [
    'cronkite',
    'From airtime to on demand',
    'A viewer who missed the newscast can watch the full investigation on a phone or TV.',
  ],
  [
    'newsletter',
    'From the web to the inbox',
    'Editors can put the same reporting in a morning newsletter and on the web from one approved draft.',
  ],
];
function Newsroom({ showWork }) {
  return (
    <section className="newsroom" id="cronkite-school" aria-labelledby="school-title">
      <div className="frame newsroom-layout">
        <div>
          <img
            src={schoolLogo}
            alt={'Arizona State University · ' + cronkiteSchoolName}
            loading="lazy"
          />
          <h2 id="school-title">
            One story.
            <br />
            <span>More ways to reach people.</span>
          </h2>
          <p>
            {organizations.ASU.contribution} I help the newsroom get more from the reporting students
            already do. That means making more stories available as video, keeping them on demand and
            reaching readers by email.
          </p>
          <p className="newsroom-credit">{organizations.ASU.relationship}</p>
        </div>
        <div className="newsroom-cases">
          {newsroom.map(([id, when, benefit]) => {
            const item = findWork(id);
            return (
              <button key={id} onClick={() => showWork(id)}>
                <span className="eyebrow newsroom-brand">
                  <Brand id={item.id} /> {item.status}
                </span>
                <strong>{when}</strong>
                <span>{benefit}</span>
                <Plus size={19} aria-hidden="true" />
              </button>
            );
          })}
          <a
            href={accelerator}
            aria-label="Brandon Shirley, Ignite speaker at the National Journalism + AI Accelerator in January 2027"
            target="_blank"
            rel="noreferrer"
          >
            Ignite speaker · National Journalism + AI Accelerator · January 2027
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
  const [origin, setOrigin] = useState(() => history.state?.contactOrigin);
  const [drafts, setDrafts] = useState({});
  const draftKey = origin || 'general';
  const setDraft = (text) => setDrafts((previous) => ({ ...previous, [draftKey]: text }));
  const [hidden, setHidden] = useState(document.hidden);
  useEffect(() => {
    const sync = () => {
      setActive(activeID());
      setOrigin(history.state?.contactOrigin);
    };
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
  function open(id, sample) {
    const contactOrigin = id === 'contact' ? work.find((p) => p.id === active)?.id : undefined;
    if (active) history.replaceState({ ...history.state, contactOrigin, sample }, '', '#' + id);
    else history.pushState({ focusDetail: true, contactOrigin, sample }, '', '#' + id);
    setOrigin(contactOrigin);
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
        <Newsroom showWork={open} />
        <Work showWork={open} />
        <CreativeSection showWork={open} />
      </main>
      <footer>
        <div className="frame">
          <h2>
            What’s slowing <span>your team down?</span>
          </h2>
          <p className="footer-invite">
            Tell me where work piles up, which product idea you’re weighing or why your AI pilot stalled.
            I’ll help you decide what to test first.
          </p>
          <button onClick={contact} className="white-btn">
            Work with me through LaBelle XL
          </button>
          <div className="foot">
            <span>Brandon Shirley</span>
            <a href={'mailto:' + inbox}>{inbox}</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
      {active && (
        <Modal
          origin={findWork(origin)}
          id={active}
          open={open}
          close={close}
          draft={drafts[draftKey] || ''}
          setDraft={setDraft}
        />
      )}
    </>
  );
}
