import React, { useEffect, useRef, useState } from 'react';
import { useReel } from './useReel';
import { W, H, makeTexture, paint } from './optics';
import { work } from './work';
import { cronkiteSchoolName } from './collection.js';
import { Icon, iconUrl } from './Icon';
import cronkiteWhite from './media/cronkite-white.svg';

function load(src) {
  const img = new Image();
  img.src = src;
  return img;
}
function create(canvas) {
  const ctx = canvas.getContext('2d', { alpha: true });
  const frost = document.createElement('canvas');
  frost.width = 285;
  frost.height = 214;
  canvas.frost = frost.getContext('2d');
  const pref = matchMedia('(prefers-reduced-motion: reduce)');
  const play = load(iconUrl('play-fill')),
    wave = load(iconUrl('waveform'));
  const schoolMark = load(cronkiteWhite);
  const assets = work.map((p, i) => ({ index: i, labels: [] }));
  // Keep the current and adjacent photo preloaded. Lazily bake lettering on demand.
  function prepare(n) {
    const item = assets[n];
    if (!item.image) {
      const project = work[n];
      item.image = load(project.backPlate || project.photo);
      item.image.onload = schedule;
      if (project.backPlate) {
        item.cover = load(project.photo);
        item.cover.onload = () => {
          item.labels = [];
          schedule();
        };
      }
      item.icon = load(iconUrl(work[n].icon));
      item.icon.onload = () => {
        item.labels = [];
        schedule();
      };
    }
    return item;
  }
  function getTextured(n) {
    const s = prepare(n);
    if (!s.labels.length) {
      const imgs = { play, wave, icon: s.icon, schoolMark, cover: s.cover };
      s.labels = [null, makeTexture(work[n], imgs, 1), makeTexture(work[n], imgs, 2)];
    }
    return s;
  }
  const zero = [0, 0, 0];
  let target = 0,
    shown = 0,
    old = 0,
    dir = 1,
    start = 0,
    draw = 0,
    last = 0,
    alive = true;
  let x = 0,
    y = 0,
    xTo = 0,
    yTo = 0,
    k = 0,
    kTo = 0,
    glint = 0;
  function schedule() {
    // The reel already pauses offscreen. Always draw a pending project change
    // or resize, even if a viewport change delayed the intersection notification.
    if (!draw && alive && !document.hidden) draw = requestAnimationFrame(update);
  }
  function update(t) {
    draw = 0;
    if (!alive || document.hidden) return;
    let dt = Math.min(t - last || 16, 48);
    last = t;
    const amt = pref.matches ? 1 : 1 - Math.exp(-dt / 94);
    x += (xTo - x) * amt;
    y += (yTo - y) * amt;
    k += (kTo - k) * amt;
    const pos = pref.matches || !start ? 1 : Math.max(0, Math.min((t - start) / 760, 1));
    const phase = Math.sin(pos * Math.PI);
    shown = pos >= 0.46 ? target : old;
    glint += (x - glint) * amt;
    const m =
      pos === 1
        ? zero
        : zero.map(
            (_, i) =>
              Math.sin(pos * Math.PI) *
              Math.cos((pos - 0.45) * 1.25 + (i - 1) * 0.28) *
              (i - 1) *
              0.94 *
              dir,
          );
    paint(ctx, getTextured(shown), x, y, k + phase, m, glint + phase * dir * 0.72);
    if (
      pos < 1 ||
      Math.abs(xTo - x) + Math.abs(yTo - y) + Math.abs(kTo - k) + Math.abs(glint - x) > 0.002
    )
      schedule();
  }
  function resize() {
    const scale = Math.max(
      1.16,
      Math.min(2.3, ((devicePixelRatio || 1) * canvas.getBoundingClientRect().width) / W),
    );
    const width = Math.round(W * scale);
    const height = Math.round(H * scale);
    if (canvas.width === width && canvas.height === height) return;
    canvas.width = width;
    canvas.height = height;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    schedule();
  }
  function visible() {
    if (!document.hidden) schedule();
  }
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  document.addEventListener('visibilitychange', visible);
  function redrawLetters() {
    if (!alive) return;
    assets.forEach((s) => {
      s.labels = [];
    });
    schedule();
  }
  prepare(0);
  prepare(1);
  play.onload = redrawLetters;
  wave.onload = redrawLetters;
  schoolMark.onload = redrawLetters;
  document.fonts.load('700 30px Inter').then(redrawLetters, redrawLetters);
  resize();
  return {
    showFrame(n, video) {
      assets[n].video = video;
      schedule();
    },
    select(n) {
      if (n === target) return;
      old = shown;
      dir = (n - target + work.length) % work.length <= work.length / 2 ? 1 : -1;
      target = n;
      prepare(n);
      prepare((n + dir + work.length) % work.length);
      for (let i = 0; i < assets.length; i++) if (i !== n && i !== old) assets[i].labels = [];
      start = performance.now();
      schedule();
    },
    point(nx, ny, raised) {
      if (pref.matches) return;
      xTo = Math.max(-1, Math.min(1, nx));
      yTo = Math.max(-1, Math.min(1, ny));
      kTo = raised;
      schedule();
    },
    remove() {
      alive = false;
      cancelAnimationFrame(draw);
      size.disconnect();
      document.removeEventListener('visibilitychange', visible);
    },
  };
}

function FilmControl({ src, index, canvas, scene }) {
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  useReel(player, canvas);
  useEffect(() => {
    const video = player.current;
    const deck = scene.current;
    // Draw only decoded frames. Pointer movement still uses the renderer's own clock.
    const update = () => deck.showFrame(index, video);
    let frame;
    if (video.requestVideoFrameCallback) {
      const draw = () => {
        update();
        frame = video.requestVideoFrameCallback(draw);
      };
      frame = video.requestVideoFrameCallback(draw);
    } else {
      video.addEventListener('timeupdate', update);
    }
    return () => {
      if (frame !== undefined) video.cancelVideoFrameCallback(frame);
      video.removeEventListener('timeupdate', update);
      deck.showFrame(index, null);
    };
  }, [index, scene]);
  const label = (playing ? 'Pause' : 'Play') + ' Albatross35 on the card';
  return (
    <>
      <video
        ref={player}
        muted
        loop
        playsInline
        hidden
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        className="cycle filmControl"
        aria-label={label}
        title={label}
        onClick={() => {
          const video = player.current;
          if (video.paused) video.play().catch(() => setPlaying(false));
          else video.pause();
        }}
      >
        {playing ? <span aria-hidden="true" /> : <Icon name="play-fill" />}
      </button>
    </>
  );
}

export function GlassDeck({ index, deck, step, choose }) {
  const canvas = useRef(null),
    scene = useRef(null),
    down = useRef(null),
    swiped = useRef(false);
  const item = work[index];
  useEffect(() => {
    scene.current = create(canvas.current);
    return () => scene.current.remove();
  }, []);
  useEffect(() => {
    scene.current.select(index);
  }, [index]);
  function move(e) {
    if (e.pointerType === 'touch' && !down.current) return;
    const r = canvas.current.getBoundingClientRect();
    scene.current.point(
      ((e.clientX - r.left) / r.width - 0.5) * 2,
      ((e.clientY - r.top) / r.height - 0.5) * 2,
      down.current ? 1.27 : 0.63,
    );
  }
  function release(e) {
    if (!down.current) return;
    const dx = e.clientX - down.current.x,
      dy = e.clientY - down.current.y;
    if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true;
      step(dx < 0 ? 1 : -1);
    }
    reset();
  }
  function reset() {
    down.current = null;
    scene.current.point(0, 0, 0);
  }
  return (
    <div
      className="stage"
      role="region"
      aria-label="Brandon Shirley’s selected work"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          step(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      <button
        id="model"
        className="art"
        onPointerMove={move}
        onPointerLeave={() => {
          if (!down.current) reset();
        }}
        onPointerCancel={reset}
        onPointerDown={(e) => {
          if (!e.isPrimary) return;
          down.current = { x: e.clientX, y: e.clientY };
          swiped.current = false;
          e.currentTarget.setPointerCapture(e.pointerId);
          move(e);
        }}
        onPointerUp={release}
        onClick={(e) => {
          if (!swiped.current || e.detail === 0) choose();
          swiped.current = false;
        }}
        aria-label={'Open ' + item.name + ' case study. ' + item.callout.join(' ')}
      >
        <canvas aria-hidden="true" ref={canvas} width={W} height={H} />
      </button>
      {item.reel && <FilmControl src={item.reel} index={index} canvas={canvas} scene={scene} />}
      <div className="deckNav">
        <button className="cycle" aria-label="Previous project" onClick={() => step(-1)}>
          <Icon name="caret-left" />
        </button>
        <span className="caption" aria-live="polite" aria-atomic="true">
          <button className="projectTitle" onClick={choose}>
            <span className="byline">
              <strong>{item.name}</strong>
              <i aria-hidden="true">/</i>
              {item.organization === 'ASU' ? (
                <>
                  <span aria-hidden="true">{item.credit}</span>
                  <span className="sr">{cronkiteSchoolName}, Arizona State University.</span>
                </>
              ) : (
                <span>{item.credit}</span>
              )}
            </span>
            <span className="teaser">{item.teaser}</span>
            <span className="sr">
              {item.status + '. Project ' + (deck.indexOf(item.id) + 1) + ' of ' + deck.length}
            </span>
          </button>
        </span>
        <button className="cycle" aria-label="Next project" onClick={() => step(1)}>
          <Icon name="caret-right" />
        </button>
      </div>
    </div>
  );
}
