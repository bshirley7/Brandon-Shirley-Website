import React, { useEffect, useRef, useState } from 'react';
import { Radio, Landmark, ShieldCheck, Plane, CloudSun, Orbit } from 'lucide-react';
import { investigations } from './investigations';
import { rows } from './earth-dots';
const rad = Math.PI / 180;
const dots = rows.flatMap(([lat, ...lon]) =>
  lon.map((x) => [
    Math.cos(lat * rad) * Math.cos(x * rad),
    Math.sin(lat * rad),
    Math.cos(lat * rad) * Math.sin(x * rad),
  ]),
);
const icons = {
  security: Radio,
  economy: Landmark,
  cyber: ShieldCheck,
  travel: Plane,
  weather: CloudSun,
  orbit: Orbit,
};

export function InvestigationPicker({ topic, onSelect }) {
  return (
    <div className="map-control" role="group" aria-label="Sample investigations">
      {investigations.map((option) => {
        const Icon = icons[option.id];
        return (
          <button key={option.id} aria-pressed={topic.id === option.id} onClick={() => onSelect(option)}>
            <Icon size={17} aria-hidden="true" />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

// Illustrative geography only. None of the plotted marks represent current events.
const signals = [
  [-74, 40],
  [-81, 26],
  [-90, 30],
  [-10, 38],
  [-5, 51],
  [-118, 33],
  [13, 42],
  [29, 41],
  [36, -1],
  [77, 29],
  [18, -34],
  [-99, 19],
  [104, 1],
  [121, 31],
  [146, -32],
  [-43, -23],
];
const routes = [
  [-75, 38, -11, 38],
  [-82, 24, -90, 28],
  [-43, -24, -10, 37],
  [120, 29, 104, 1],
  [146, -32, 121, 30],
];
const bearing = (deg) => Math.round(((deg % 360) + 360) % 360) % 360;
function draw(ctx, angle, t, layer) {
  const size = ctx.canvas.width,
    r = size / 2,
    theta = angle * rad;
  const ct = Math.cos(theta),
    st = Math.sin(theta),
    tilt = 0.43,
    ca = Math.cos(tilt),
    sa = Math.sin(tilt);
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(r, r);
  ctx.scale(r / 500, r / 500);
  ctx.beginPath();
  ctx.arc(0, 0, 499, 0, 2 * Math.PI);
  ctx.clip();
  const sea = ctx.createRadialGradient(-165, -255, 50, -68, -100, 630);
  sea.addColorStop(0, '#35495a');
  sea.addColorStop(0.65, '#142735');
  sea.addColorStop(1, '#08101a');
  ctx.fillStyle = sea;
  ctx.fillRect(-500, -500, 1000, 1000);
  function project(lon, lat) {
    const u = (lon + angle) * rad,
      v = lat * rad;
    const x = Math.sin(u) * Math.cos(v),
      z = Math.cos(u) * Math.cos(v);
    return [x * 500, (sa * z - ca * Math.sin(v)) * 500, z * ca + Math.sin(v) * sa];
  }
  function arc(constant, isLat) {
    ctx.beginPath();
    let seen = false;
    for (let a = -180; a <= 180; a += 3) {
      if (!isLat && Math.abs(a) > 90) continue;
      const [x, y, z] = isLat ? project(a, constant) : project(constant, a);
      if (z > 0) {
        if (seen) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      seen = z > 0;
    }
    ctx.stroke();
  }
  ctx.strokeStyle = '#d0e0e82c';
  ctx.lineWidth = 1;
  for (let a = -180; a < 180; a += 15) {
    arc(a, false);
    if (Math.abs(a) < 90) arc(a, true);
  }
  ctx.fillStyle = '#deebec';
  ctx.beginPath();
  for (const [x, y, z] of dots) {
    const b = x * ct - z * st,
      d = b * ca + y * sa;
    if (d <= 0) continue;
    const px = (z * ct + x * st) * 500,
      py = (sa * b - ca * y) * 500,
      pr = 1.1 + 2.25 * d;
    ctx.moveTo(px + pr, py);
    ctx.arc(px, py, pr, 0, 2 * Math.PI);
  }
  ctx.fill();
  const edge = ctx.createRadialGradient(0, 0, 400, 0, 0, 500);
  edge.addColorStop(0, '#91dcff00');
  edge.addColorStop(0.93, '#88c6ec2a');
  edge.addColorStop(1, '#e8fbffbb');
  ctx.fillStyle = edge;
  ctx.fillRect(-500, -500, 1000, 1000);

  if (layer === 'orbit') {
    // Draw the visible portions of three illustrative ground tracks.
    for (const [i, inclination] of [28, 53, 76].entries()) {
      const node = i * 64 + 15;
      const at = (phase) => {
        const longitude =
          node + Math.atan2(Math.sin(phase) * Math.cos(inclination * rad), Math.cos(phase)) / rad;
        const latitude = Math.asin(Math.sin(inclination * rad) * Math.sin(phase)) / rad;
        return project(longitude, latitude);
      };
      ctx.beginPath();
      let visible = false;
      for (let n = 0; n <= 240; n++) {
        const [x, y, z] = at((n * Math.PI) / 120);
        if (z > 0) {
          if (visible) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        visible = z > 0;
      }
      ctx.strokeStyle = ['#ffcd80', '#b0eeff', '#a1b2ff'][i];
      ctx.lineWidth = 3;
      ctx.stroke();
      for (let j = 0; j < 4; j++) {
        const [x, y, z] = at(t / 15600 + i * 0.5 + (j * Math.PI) / 2);
        if (z <= 0) continue;
        ctx.fillStyle = '#101829';
        ctx.beginPath();
        ctx.arc(x, y, 9, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
    return;
  }
  if (layer === 'travel') {
    for (const [a, b, c, d] of routes) {
      const at = (f) => project(a + (c - a) * f, b + (d - b) * f + 7 * Math.sin(Math.PI * f));
      ctx.strokeStyle = '#69d4e8';
      ctx.lineWidth = 2.7;
      ctx.beginPath();
      let visible = false;
      for (let n = 0; n <= 55; n++) {
        const [x, y, z] = at(n / 55);
        if (z > 0) {
          if (visible) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        visible = z > 0;
      }
      ctx.stroke();
      const [x, y, z] = at((t / 11000 + 0.28) % 1);
      if (z > 0) {
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  for (const [i, [lon, lat]] of signals.entries()) {
    const [x, y, z] = project(lon, lat);
    if (z < 0.05) continue;

    if (layer === 'weather') {
      if (i % 3 === 0) continue;
      const area = ctx.createRadialGradient(x, y, 2, x, y, 82);
      area.addColorStop(0, '#ffae4488');
      area.addColorStop(1, '#ff6f492b');
      ctx.beginPath();
      ctx.arc(x, y, 82, 0, Math.PI * 2);
      ctx.fillStyle = area;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ff9944';
      ctx.stroke();
    }
    if (layer === 'economy') {
      const height = 26 + ((i * 37) % 69);
      ctx.fillStyle = '#083a33';
      ctx.fillRect(x - 8, y - height, 16, height);
      ctx.strokeStyle = '#8ef1c1';
      ctx.lineWidth = 3;
      ctx.strokeRect(x - 8, y - height, 16, height);
      ctx.fillStyle = '#8ef1c1';
      ctx.fillRect(x - 8, y - height, 16, 8);
      continue;
    }
    if (layer === 'cyber') {
      ctx.fillStyle = '#172430';
      ctx.fillRect(x - 11, y - 11, 22, 22);
      ctx.strokeStyle = '#c1acff';
      ctx.lineWidth = 5;
      ctx.strokeRect(x - 11, y - 11, 22, 22);
      continue;
    }
    let f = (t / 2200 + i * 0.36) % 1;
    ctx.globalAlpha = (1 - f) * 0.85;
    ctx.beginPath();
    ctx.arc(x, y, 10 + 40 * f, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = layer === 'travel' ? '#69d4e8' : '#ffaa66';
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = layer === 'travel' ? '#39c0d9' : '#ff6532';
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = layer === 'travel' ? '#dffaff' : '#ffe6cb';
    ctx.stroke();
  }
  ctx.restore();
}
export function Globe({ moving, interact, layer }) {
  const canvas = useRef(null),
    rot = useRef(52),
    down = useRef(null),
    last = useRef(0);
  const [drag, setDrag] = useState(false);
  useEffect(() => {
    const c = canvas.current.getContext('2d');
    let frame,
      prev = 0;
    function tick(now) {
      if (!prev || now - prev > 40) {
        const delta = prev ? Math.min(80, now - prev) : 0;
        prev = now;
        if (moving && !drag) {
          rot.current += delta * 0.004;
          last.current += delta;
        }
        draw(c, rot.current, last.current, layer);
        c.canvas.setAttribute('aria-valuenow', bearing(rot.current));
      }
      if (moving && !drag) frame = requestAnimationFrame(tick);
    }
    tick(performance.now());
    return () => cancelAnimationFrame(frame);
  }, [moving, drag, layer]);
  function spin(deg) {
    rot.current += deg;
    draw(canvas.current.getContext('2d'), rot.current, last.current, layer);
  }
  return (
    <canvas
      ref={canvas}
      width="1100"
      height="1100"
      className="globe"
      role="slider"
      tabIndex={0}
      aria-label="Rotate the illustrative globe"
      aria-description="Sample data. Drag horizontally or use the left and right arrow keys."
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={bearing(rot.current)}
      onPointerDown={(e) => {
        interact();
        down.current = e.clientX;
        setDrag(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (down.current === null) return;
        spin((e.clientX - down.current) * 0.28);
        down.current = e.clientX;
        e.currentTarget.setAttribute('aria-valuenow', bearing(rot.current));
      }}
      onLostPointerCapture={() => {
        down.current = null;
        setDrag(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          interact();
          e.preventDefault();
          e.stopPropagation();
          spin(e.key === 'ArrowRight' ? 12 : -12);
          e.currentTarget.setAttribute('aria-valuenow', bearing(rot.current));
        }
      }}
    />
  );
}
