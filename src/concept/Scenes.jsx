import React, { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { work } from './work';
import { chapterAt, features, featureIndex } from './focus';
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

// All five chapters remain mounted. Their native scroll destinations double as
// landmarks for the motion sequence, without intercepting wheel, touch or page keys.
function Chapter({ project, phase, reduced, engaged, showWork, onEnter, first }) {
  const current = phase === 'current';
  const Frame = frames[project.id];
  const [still, setStill] = useState(false);
  const playing = current && !engaged && !still && !reduced;
  return (
    <section
      className={'hero ' + (playing ? 'playing' : 'paused')}
      data-project={project.id}
      data-phase={phase}
      data-tone={project.tone}
      aria-label={findWork(project.id).name}
      onFocusCapture={onEnter}
    >
      <div className="scene">
        <Frame
          project={project}
          showWork={showWork}
          pause={() => setStill(true)}
          moving={playing}
          suspended={engaged || !current}
        />
        {first && (
          <a className="explore-next" href="#chapter-ai">
            <ArrowDown size={17} />
            Next up · AI Studio
          </a>
        )}
      </div>
    </section>
  );
}

export function Hero({ engaged, showWork }) {
  const stack = useRef(null);
  const reduced = useReduced();
  const [current, setCurrent] = useState(() => Math.max(0, featureIndex(location.search)));
  const initial = useRef(true);
  useLayoutEffect(() => {
    const root = stack.current;
    const markers = Array.from(root.querySelectorAll('.chapter-mark'));
    const panels = Array.from(root.querySelectorAll('.hero'));
    const compact = matchMedia('(max-height: 654px), (min-aspect-ratio: 19/10)');
    let frame = 0,
      last = -1,
      active = null;
    function track() {
      frame = 0;
      const flat = reduced || compact.matches;
      const windowSize = window.innerHeight;
      const tops = markers.map((node) => node.getBoundingClientRect().top);
      const step = tops[1] - tops[0];
      const end = root.getBoundingClientRect().bottom;
      const index = chapterAt(tops, flat ? windowSize * 0.35 : step * 0.6);
      if (last !== index || active !== flat) {
        last = index;
        active = flat;
        setCurrent(index);
      }
      const tone = end > 80 && !flat ? features[index].tone : 'paper';
      if (root.dataset.surface !== tone) root.dataset.surface = tone;
      if (!flat && end > 0) {
        // Track the scroll within each scene so the outgoing composition also moves.
        const advance = Math.min(1, Math.max(0, -tops[index] / (0.4 * step)));
        panels[index].style.setProperty('--advance', advance.toFixed(4));
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(track);
    };
    if (initial.current) {
      const start = featureIndex(location.search);
      const explicit = location.hash.slice(1);
      if (start > 0 && (!explicit || !document.getElementById(explicit))) {
        // Use this window only so an embedded review does not move its host page.
        window.scrollTo({
          top: window.scrollY + markers[start].getBoundingClientRect().top,
          behavior: 'instant',
        });
      }
      initial.current = false;
    }
    track();

    // Do not wipe through hidden chapters during the first paint or when
    // opening a direct link. Only subsequent changes animate the masks.
    let ready = requestAnimationFrame(() => {
      ready = requestAnimationFrame(() => (root.dataset.ready = 'true'));
    });
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      cancelAnimationFrame(ready);
      delete root.dataset.ready;
      cancelAnimationFrame(frame);
    };
  }, [reduced]);
  return (
    <div id="top" className="chapters" ref={stack}>
      {features.map((project, i) => (
        <React.Fragment key={project.id}>
          <div
            className="chapter-mark"
            aria-hidden="true"
            id={'chapter-' + project.id}
            style={{ '--order': i }}
          />
          <Chapter
            project={project}
            showWork={showWork}
            first={i === 0}
            phase={i === current ? 'current' : i < current ? 'past' : 'future'}
            engaged={engaged}
            reduced={reduced}
            onEnter={() => {
              if (i !== current)
                document.getElementById('chapter-' + project.id).scrollIntoView({ behavior: 'instant' });
            }}
          />
        </React.Fragment>
      ))}
    </div>
  );
}
