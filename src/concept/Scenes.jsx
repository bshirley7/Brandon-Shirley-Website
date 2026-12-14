import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { work } from './work';
import { features, featureIndex } from './focus';
import { frames } from './FeatureFrames';
export const findWork = (id) => work.find((p) => p.id === id);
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
export function useClock(active, length, loop, initialTime = 0) {
  const [time, seek] = useState(initialTime);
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

const duration = 14;
// Review links hold one composition until the visitor chooses to resume the reel.
function hold(id) {
  const url = new URL(location.href);
  if (url.searchParams.get('focus') === id) return;
  url.searchParams.set('focus', id);
  history.replaceState(history.state, '', url);
}
export function Hero({ engaged, showWork }) {
  const section = useRef(null),
    start = useRef(null);
  const visible = useVisible(section),
    reduced = useReduced();
  const [initial] = useState(() => featureIndex(location.search));
  const [manual, setManual] = useState(initial >= 0 ? false : null),
    [focus, focusWithin] = useState(false);
  const running = (manual ?? !reduced) && !engaged && !focus && visible;
  const [time, seek] = useClock(
    running,
    duration * features.length,
    true,
    Math.max(0, initial) * duration,
  );
  const index = Math.floor(time / duration),
    p = features[index],
    progress = (time % duration) / duration;
  const Frame = frames[p.id];
  const pause = useCallback(() => {
    setManual(false);
    hold(p.id);
  }, [p.id]);
  function select(n) {
    setManual(false);
    const next = (n + features.length) % features.length;
    seek(next * duration);
    hold(features[next].id);
  }
  function swipe(e) {
    if (!start.current) return;
    const [x, y] = start.current;
    start.current = null;
    if (Math.abs(e.clientX - x) > 48 && Math.abs(e.clientY - y) < Math.abs(e.clientX - x) * 0.7)
      select(index + (e.clientX < x ? 1 : -1));
  }
  function toggle() {
    const url = new URL(location.href);
    if (!playing) url.searchParams.delete('focus');
    else url.searchParams.set('focus', p.id);
    history.replaceState(history.state, '', url);
    setManual(!(manual ?? !reduced));
    focusWithin(false);
  }
  function key(e) {
    if (e.target.matches('input,canvas,video')) return;
    if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault();
      select(index + (e.key === 'ArrowRight' ? 1 : -1));
    }
  }
  const playing = manual ?? !reduced;
  return (
    <section
      id="top"
      data-project={p.id}
      data-tone={p.tone}
      className={'hero' + (running ? ' playing' : ' paused')}
      ref={section}
      aria-label="Featured projects"
      aria-roledescription="carousel"
      onKeyDown={key}
      onPointerDown={(e) => {
        start.current = e.target.closest('canvas,input,button,a,video') ? null : [e.clientX, e.clientY];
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
      <div className="scene" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        <Frame
          key={p.id}
          project={p}
          showWork={showWork}
          pause={pause}
          moving={running}
          suspended={engaged || !visible}
        />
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
