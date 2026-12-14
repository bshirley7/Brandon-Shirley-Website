import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Plus, Check, FileText, ScanLine } from 'lucide-react';
import { Globe } from './Globe';
import { work } from './work';
import { features } from './focus';
import aircraft from '../../studies/albatross-top.webp';
import walnut from './media/walnut.webp';
import forest from './media/forest.webp';
import city from './media/phoenix.webp';
import earth from './media/labyrinthos-earth.webp';
import news from './media/news.webp';
import port from './media/labyrinthos-port.webp';
import medical from './media/medical.webp';

export const findWork = (id) => work.find((p) => p.id === id);
const frames = [earth, city, news, port, medical];
export function useVisible(ref) {
  const [visible, set] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => set(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return visible;
}
export function useReduced() {
  const [reduced, set] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)'),
      change = () => set(media.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);
  return reduced;
}
// Advance by visible, foreground time only. The range and playhead share this clock.
export function useClock(active, length, loop) {
  const [time, seek] = useState(0);
  useEffect(() => {
    if (!active) return;
    let frame, prev;
    function run(now) {
      if (!prev) prev = now;
      if (now - prev >= 32) {
        const step = Math.min(now - prev, 120) / 1000;
        prev = now;
        setTime(step);
      }
      frame = requestAnimationFrame(run);
    }
    function setTime(step) {
      seek((current) => (loop ? (current + step) % length : Math.min(length, current + step)));
    }
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [active, length, loop]);
  return [time, seek];
}

export function Kitchen({ interact = () => {}, initial = 54 }) {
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
    </div>
  );
}
function NewsStrip() {
  return (
    <div className="film-stage" aria-hidden="true">
      <div className="film-strip">
        {frames.map((image, i) => (
          <div className="exposure" key={image}>
            <img draggable="false" alt="" src={image} />
            {i === 2 && <div className="scan" />}
          </div>
        ))}
      </div>
    </div>
  );
}
export const filings = [
  [
    'Business registration',
    'New entity',
    'A name on a filing may belong to a registered agent. Confirm who operates the practice before making contact.',
  ],
  [
    'Building permit',
    'Site work',
    'The project address matches the practice address. A permit shows proposed work. The opening date still needs verification.',
  ],
  [
    'Facility listing',
    'Address match',
    'Check the practice name and suite against the filing. A reviewer decides whether this is a new location or an update.',
  ],
];
function Paperwork() {
  return (
    <div
      className="paperwork"
      aria-label="Example of three public records grouped into a single research file"
    >
      {filings.map(([key, status], i) => (
        <div className="paper" key={key}>
          <div className="paper-title">
            <FileText size={25} />
            <span>Sample record</span>
          </div>
          <strong>{key}</strong>
          <span>{status}</span>
          <div className="fineprint" />
          <div className="fineprint" />
          <div className="fineprint" />
          <span className="paper-mark">
            <Check size={15} /> Address match
          </span>
        </div>
      ))}
      <div className="folder">
        <span>
          <ScanLine />
          Cardiology Radar
        </span>
        <span>1 lead for review</span>
      </div>
    </div>
  );
}
function Art({ id, interact, moving }) {
  if (id === 'kestrel')
    return (
      <img
        className="aircraft"
        draggable="false"
        fetchPriority="high"
        src={aircraft}
        alt="Albatross35 aircraft concept, viewed from above"
      />
    );
  if (id === 'ai') return <NewsStrip />;
  if (id === 'hom') return <Kitchen interact={interact} />;
  if (id === 'labyrinth') return <Globe moving={moving} interact={interact} />;
  return <Paperwork />;
}
const duration = 12;
export function Hero({ engaged, showWork }) {
  const section = useRef(null),
    start = useRef(null);
  const visible = useVisible(section),
    reduced = useReduced();
  const [manual, setManual] = useState(null),
    [focus, focusWithin] = useState(false);
  const running = (manual ?? !reduced) && !engaged && !focus && visible;
  const [time, seek] = useClock(running, duration * features.length, true);
  const index = Math.floor(time / duration),
    p = features[index],
    progress = (time % duration) / duration;
  function pause() {
    setManual(false);
  }
  function select(n) {
    pause();
    seek(((n + features.length) % features.length) * duration);
  }
  function swipe(e) {
    if (!start.current) return;
    const [x, y] = start.current;
    start.current = null;
    if (Math.abs(e.clientX - x) > 48 && Math.abs(e.clientY - y) < Math.abs(e.clientX - x) * 0.7)
      select(index + (e.clientX < x ? 1 : -1));
  }
  function toggle() {
    setManual(!(manual ?? !reduced));
    focusWithin(false);
  }
  function key(e) {
    if (e.target.matches('input,canvas')) return;
    if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault();
      select(index + (e.key === 'ArrowRight' ? 1 : -1));
    }
  }
  const playing = manual ?? !reduced;
  return (
    <section
      id="top"
      className={'hero' + (running ? ' playing' : ' paused')}
      ref={section}
      aria-label="Featured projects"
      aria-roledescription="carousel"
      onKeyDown={key}
      onPointerDown={(e) => {
        start.current = e.target.closest('canvas,input,button,a') ? null : [e.clientX, e.clientY];
      }}
      onPointerUp={swipe}
      onPointerCancel={() => {
        start.current = null;
      }}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) focusWithin(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) focusWithin(false);
      }}
    >
      <div key={p.id} className={'scene scene-' + p.id}>
        <div className="visual">
          <Art id={p.id} interact={pause} moving={running} />
        </div>
        <div className="frame pitch" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <div className="headline">
            <h1>
              {p.title[0]}
              <br />
              <span>{p.title[1]}</span>
            </h1>
          </div>
          <div className="proof">
            <p className="project-caption">{p.caption}</p>
            <p>{p.body}</p>
            <button className="project-link" onClick={() => showWork(p.id)}>
              {p.action}
              <Plus size={17} />
            </button>
          </div>
        </div>
      </div>
      <div className="frame hero-controls">
        <div className="slide-transport">
          <button
            className="round switch"
            aria-label={playing ? 'Pause projects' : 'Play projects'}
            onClick={toggle}
          >
            {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
            <svg viewBox="0 0 46 46" className="ring" aria-hidden="true">
              <circle cx="23" cy="23" r="22" pathLength="1" strokeDasharray={progress + ' 1'} />
            </svg>
          </button>
          <span className="counter" aria-hidden="true">
            0{index + 1}
            <span> / {String(features.length).padStart(2, '0')}</span>
          </span>
        </div>
        <div className="feature-picks" role="group" aria-label="Choose a project">
          {features.map((item, i) => (
            <button
              key={item.id}
              className={i === index ? 'selected' : ''}
              aria-label={'Show ' + findWork(item.id).name}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <span>{findWork(item.id).name}</span>
            </button>
          ))}
        </div>
        <div className="steppers">
          <button aria-label="Previous project" onClick={() => select(index - 1)}>
            <ChevronLeft />
          </button>
          <button aria-label="Next project" onClick={() => select(index + 1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
