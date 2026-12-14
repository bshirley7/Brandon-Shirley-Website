// Small software renderer for the three beveled optical plates. 3D vertices are
// projected through a perspective camera, so the scene works without WebGL.
import { Vector3, PerspectiveCamera, Matrix4, Euler } from 'three';
export const W = 760,
  H = 574;
const depth = 1800;
const camera = new PerspectiveCamera((2 * Math.atan(H / (depth * 2)) * 180) / Math.PI, W / H, 1, 5000);
camera.position.z = depth;
camera.updateMatrixWorld();
const mix = (a, b, t) => a + (b - a) * t;
const point = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const m = (a, f) => [a[0] * f, a[1] * f];
const unit = (a, b, t) => m([b[0] - a[0], b[1] - a[1]], t / Math.hypot(b[0] - a[0], b[1] - a[1]));
const palettes = [
  ['#ff863f', '#ff71ce', '#576bff'],
  ['#10dbc9', '#9c83ff', '#4892ff'],
  ['#69d9ff', '#7ef4ee', '#5d72ff'],
  ['#ffd088', '#ff8e45', '#bfa5ff'],
  ['#ea5aaf', '#b57aff', '#547cff'],
];
// The original camera framing determines the four corners in world space.
// Shared depth slope keeps the cards parallel in the three-quarter view.
const frames = [
  [
    [78, 128],
    [474, 36],
    [474, 377],
    [78, 465],
  ],
  [
    [240, 222],
    [572, 106],
    [572, 358],
    [240, 472],
  ],
  [
    [410, 278],
    [705, 162],
    [705, 401],
    [410, 530],
  ],
];
function unproject(x, y, z) {
  const k = 1 - z / depth;
  return new Vector3((x - W / 2) * k, (H / 2 - y) * k, z);
}
const plates = frames.map((points, i) => {
  const z = (i - 1) * 205;
  const vertices = points.map(([x, y], j) => unproject(x, y, z + (j === 0 || j === 3 ? 104 : -104)));
  const center = vertices.reduce((v, p) => v.add(p), new Vector3()).multiplyScalar(0.25);
  const edge = new Vector3(-[22, 13, 10][i], 4, -8);
  return { vertices, center, back: vertices.map((v) => v.clone().add(edge)) };
});
function project(plate, rx, ry, offset, lift, twist) {
  const rotate = new Matrix4().makeRotationFromEuler(new Euler(rx, ry, twist, 'YXZ'));
  const projectPoint = (v) => {
    const s = v.clone().sub(plate.center).applyMatrix4(rotate).add(plate.center);
    s.x += offset;
    s.y += lift;
    s.project(camera);
    return [((s.x + 1) * W) / 2, ((1 - s.y) * H) / 2];
  };
  return [plate.vertices.map(projectPoint), plate.back.map(projectPoint)];
}
function shape(p, r) {
  const path = new Path2D();
  for (let i = 0; i < 4; i++) {
    const a = p[i],
      b = p[(i + 1) % 4],
      l = p[(i + 3) % 4];
    const q = add(a, unit(a, l, r)),
      s = add(a, unit(a, b, r));
    i ? path.lineTo(...q) : path.moveTo(...q);
    path.quadraticCurveTo(...a, ...s);
  }
  path.closePath();
  return path;
}
function linear(c, p, q, stops) {
  const g = c.createLinearGradient(...p, ...q);
  stops.forEach(([t, color]) => g.addColorStop(t, color));
  return g;
}
function tint(c, path, g) {
  c.fillStyle = g;
  c.fill(path);
}
function rim(c, path, g, w) {
  c.lineWidth = w;
  c.strokeStyle = g;
  c.stroke(path);
}
function glow(c, [x, y], rx, ry, color, a, rot = 0) {
  c.save();
  c.globalCompositeOperation = 'screen';
  c.globalAlpha *= a;
  c.translate(x, y);
  c.rotate(rot);
  c.scale(rx, ry);
  const light = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  light.addColorStop(0, color);
  light.addColorStop(0.28, color + '95');
  light.addColorStop(1, color + '00');
  c.fillStyle = light;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}
function flare(c, p, q, t, col, size) {
  const a = point(p, q, t),
    angle = Math.atan2(q[1] - p[1], q[0] - p[0]);
  glow(c, a, 57 * size, 22 * size, col, 0.65, angle);
  glow(c, a, 36 * size, 4.2 * size, col, 1, angle);
  glow(c, a, 16 * size, 2.9 * size, '#ffffff', 0.96, angle);
}

// Subdivide only along the direction in which depth changes. Each strip is
// texture-mapped in its own tangent frame; adjacent strips share a subpixel.
function texture(c, img, p, transparent = false, height = 1) {
  if (!img || !(img.videoWidth || img.width)) return;
  const [a, b, br, l] = p;
  const n = 40;
  const top = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (transparent) {
    // Use the averaged tangents at the center to keep the lettering crisp.
    const rise = point([l[0] - a[0], l[1] - a[1]], [br[0] - b[0], br[1] - b[1]], 0.5);
    const run = point([b[0] - a[0], b[1] - a[1]], [br[0] - l[0], br[1] - l[1]], 0.5);
    const center = point(point(a, b, 0.5), point(l, br, 0.5), 0.5);
    c.save();
    c.transform(...run, ...rise, ...center);
    c.drawImage(img, -0.5, -0.5, 1, height);
    c.restore();
    return;
  }
  const aspect = top / (l[1] - a[1]);
  const iw = img.naturalWidth || img.width,
    ih = img.naturalHeight || img.height;
  const sw = Math.min(iw, ih * aspect),
    sh = Math.min(ih, iw / aspect);
  const px = (iw - sw) / 2,
    py = (ih - sh) / 2;
  for (let i = 0; i < n; i++) {
    const u = i / n,
      v = (i + 1) / n,
      t = point(a, b, u),
      k = point(a, b, v),
      s = point(l, br, u);
    c.save();
    c.transform(k[0] - t[0], k[1] - t[1], s[0] - t[0], s[1] - t[1], ...t);
    c.drawImage(img, px + sw * u, py, sw / n, sh, 0, 0, 1 + (0.95 * n) / top, 1.003);
    c.restore();
  }
}
function drawFloor(c, pts, col, shift) {
  const [hot, pink, blue] = col;
  pts.forEach((pair, i) => {
    const [a, b, z, d] = pair[0],
      angle = Math.atan2(z[1] - d[1], z[0] - d[0]);
    const center = point(d, z, 0.52);
    glow(c, add(center, [0, 16]), 235, 56, i ? blue : hot, 0.23, angle);
    glow(c, add(d, [7, 28]), 61, 41, i ? pink : hot, 0.28, angle);
    glow(c, add(d, [6, 24]), 17, 52, i ? pink : hot, 0.68, 0.15);
    glow(c, add(d, [7, 10]), 12, 10, i ? pink : hot, 0.85);
    const s = point(d, z, (i === 0 ? 0.27 : 0.45) + shift * 0.1);
    glow(c, add(s, [4, 30]), 61, 48, i ? blue : hot, 0.53);
    glow(c, add(s, [0, 21]), 24, 27, i ? blue : hot, 0.93);
    glow(c, add(s, [2, 12]), 11, 12, '#fff1e5', 0.46);
    if (i === 2) {
      glow(c, add(z, [-10, 24]), 20, 51, blue, 0.76, 0.1);
      glow(c, add(z, [-9, 12]), 21, 10, blue, 1);
    }
    c.save();
    c.translate(center[0], center[1] + 6);
    c.rotate(angle);
    c.shadowColor = '#000';
    c.shadowBlur = 14;
    c.beginPath();
    c.ellipse(0, 0, (z[0] - d[0]) * 0.51, 4, 0, 0, Math.PI * 2);
    c.fillStyle = '#00000046';
    c.fill();
    c.restore();
  });
}
function glass(c, pts, i, photo, stencil, col, shine, cover) {
  const [p, back] = pts,
    [a, b, z, d] = p,
    r = [29, 21, 18][i];
  const [ap, bp, zp, dp] = back;
  const [hot, pink, blue] = col;
  const outline = shape(p, r),
    outer = shape(back, r);
  const insetPath = (amount) =>
    shape(
      p.map((v, j) => point(v, p[(j + 2) % 4], amount)),
      r - 2,
    );
  const side = linear(c, ap, dp, [
    [0, '#281f57'],
    [0.05, hot],
    [0.088, '#fff0ea'],
    [0.138, '#583856'],
    [0.32, '#252632'],
    [0.51, hot],
    [0.63, '#443952'],
    [0.72, '#202033'],
    [0.84, i ? blue : '#784444'],
    [0.932, '#ffe5df'],
    [0.96, i ? pink : hot],
    [1, '#362541'],
  ]);
  const top = linear(c, ap, bp, [
    [0, '#ffcab8'],
    [0.1, pink],
    [0.28, '#757fe6'],
    [0.45, '#e7e5ff'],
    [0.57, blue],
    [0.78, '#20206b'],
    [0.93, blue],
    [1, '#ffe5ff'],
  ]);
  const colors = linear(c, a, z, [
    [0, '#ffe6df'],
    [0.15, hot],
    [0.235, '#fffada'],
    [0.48, pink],
    [0.7, blue],
    [0.82, '#d4cfff'],
    [1, '#ffffff'],
  ]);
  c.save();
  // Beveled edges are separate surfaces, leaving the optical center transparent.
  const sideShape = shape([ap, bp, z, d], [29, 22, 19][i]);
  const shell = new Path2D();
  shell.addPath(outer);
  shell.addPath(outline);
  c.save();
  c.clip(shell, 'evenodd');
  tint(c, outer, side);
  tint(c, sideShape, side);
  const cap = new Path2D();
  cap.moveTo(...ap);
  cap.lineTo(...bp);
  cap.lineTo(...b);
  cap.lineTo(...a);
  cap.closePath();
  tint(c, cap, top);
  rim(c, outer, colors, 1.7);
  c.restore();
  // Refract and soften only objects already drawn behind this plane.
  c.save();
  c.clip(outline);
  if (i === 0) {
    tint(c, outline, '#252636');
    texture(c, photo, p);
    tint(
      c,
      outline,
      linear(c, a, d, [
        [0, '#2024403c'],
        [0.25, '#35184605'],
        [0.75, '#19081102'],
        [1, '#140d2444'],
      ]),
    );
  } else {
    const down = c.canvas.frost;
    down.clearRect(0, 0, down.canvas.width, down.canvas.height);
    down.drawImage(c.canvas, 0, 0, down.canvas.width, down.canvas.height);
    c.clearRect(0, 0, W, H);
    c.drawImage(down.canvas, 3, -1, W, H);
    const surfaceTint = linear(c, b, d, [
      [0, '#34324663'],
      [0.32, '#14142a75'],
      [0.66, i === 1 ? '#19172c62' : '#22203495'],
      [1, '#31243b9c'],
    ]);
    tint(c, outline, surfaceTint);
    glow(c, point(b, z, 0.4), 118, 108, hot, 0.15);
    glow(c, point(d, z, 0.68), 235, 91, blue, i === 2 ? 0.65 : 0.23, -0.28);
    glow(c, d, 151, 88, pink, 0.31, -0.24);
    glow(c, point(a, b, 0.51), 146, 36, blue, 0.45, -0.35);
    if (i === 1) tint(c, outline, '#16142336');
    if (i === 2 && cover) texture(c, cover, p, true, (9 / 16) * (1000 / 800));
    texture(c, stencil, p, true);
  }
  const skew = shine * 0.075;
  const transmission = linear(c, point(a, b, skew), point(d, z, 0.46 + skew), [
    [0, '#fff4ff23'],
    [0.18, '#a498ff04'],
    [0.38, '#edeaff16'],
    [0.53, '#dde0ff00'],
    [0.82, '#fafbff03'],
    [1, '#aab6ff20'],
  ]);
  tint(c, outline, transmission);
  rim(c, outline, '#0c0823af', 6);
  rim(c, insetPath(0.006), '#fff2ff32', 1.25);
  c.restore();
  c.save();
  c.shadowColor = blue;
  c.shadowBlur = 9;
  rim(c, outline, colors, 2.4);
  c.restore();
  rim(c, outline, '#ffffffd9', 1.22);
  const rail = linear(c, a, b, [
    [0, '#ffd0ac'],
    [0.21, pink],
    [0.4, '#e8ebff'],
    [0.73, blue],
    [0.91, '#edf5ff'],
    [1, '#8a98ff'],
  ]);
  c.beginPath();
  c.moveTo(...point(a, b, 0.064));
  c.lineTo(...point(a, b, 0.93));
  c.strokeStyle = rail;
  c.lineWidth = 2.1;
  c.stroke();
  flare(c, a, b, [0.42, 0.22, 0.69][i] + shine * 0.11, i === 1 ? pink : blue, 1.09);
  flare(c, d, z, [0.27, 0.19, 0.44][i] + shine * 0.14, i === 0 ? hot : i === 1 ? pink : blue, 1.28);
  flare(c, a, d, 0.089, hot, 0.67);
  flare(c, a, d, 0.91, i === 0 ? hot : pink, 0.68);
  if (i === 2) {
    flare(c, b, z, 0.91, blue, 0.57);
    flare(c, a, b, 0.85 + shine * 0.08, blue, 0.75);
  }
  glow(c, point(ap, a, 0.5), 24, 14, hot, 0.32);
  c.restore();
}

export function makeTexture(item, { play, wave, icon, schoolMark, cover }, face) {
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 800;
  const c = canvas.getContext('2d');
  c.fillStyle = '#fffaf6';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  if (face === 2) {
    // Fit the two lines as a typographic unit without stretching wide labels.
    const [heading, description] = item.callout;
    function fitLine(label, weight, cap, width, tracking) {
      const setSize = (size) => {
        c.font = weight + ' ' + size + 'px Inter, sans-serif';
        c.letterSpacing = tracking * size + 'px';
      };
      setSize(cap);
      const actual = Math.min(cap, (cap * width) / c.measureText(label).width);
      setSize(actual);
      return actual;
    }
    if (item.organization === 'ASU' && schoolMark.naturalWidth) {
      const height = (canvas.width * schoolMark.naturalHeight) / schoolMark.naturalWidth;
      c.drawImage(schoolMark, 0, 39, canvas.width, height);
      // Give both lines the same type size below the full school lockup.
      const size = Math.min(
        fitLine(heading, 690, 133, 846, -0.038),
        fitLine(description, 600, 133, 846, -0.038),
      );
      fitLine(heading, 690, size, 846, -0.038);
      c.fillText(heading, 500, 531 - size * 0.58);
      fitLine(description, 600, size, 846, -0.038);
      c.fillText(description, 500, 531 + size * 0.58);
      return canvas;
    }
    if (cover?.naturalWidth) {
      // Keep the aircraft's full wingspan visible on the front plate.
      const height = (canvas.width * cover.naturalHeight) / cover.naturalWidth;
      const shade = c.createLinearGradient(0, height * 0.55, 0, height);
      shade.addColorStop(0, 'rgba(11,16,31,0)');
      shade.addColorStop(1, 'rgba(11,16,31,0.96)');
      c.fillStyle = shade;
      c.fillRect(0, 0, canvas.width, canvas.height);
      c.fillStyle = '#fff';
      fitLine(heading, 680, 158, 846, -0.045);
      c.fillText(heading, 500, 526);
      fitLine(description, 510, 85, 845, -0.025);
      c.fillText(description, 500, 665);
      return canvas;
    }
    const top = fitLine(heading, 720, 312, 854, -0.046);
    const bottom = fitLine(description, 630, 160, 832, -0.029);
    const mid = 420 + (top - bottom) * 0.07;
    const gap = 30;
    fitLine(heading, 720, 312, 854, -0.046);
    c.fillText(heading, 500, mid - bottom * 0.4 - gap);
    fitLine(description, 630, 160, 832, -0.029);
    c.fillText(description, 500, mid + top * 0.4 + gap);
  } else {
    c.filter = 'brightness(0) invert(1)';
    if (item.id === 'cronkite') {
      if (play.naturalWidth) c.drawImage(play, 71, 449, 98, 98);
      if (wave.naturalWidth) c.drawImage(wave, 177, 401, 186, 186);
      if (wave.naturalWidth) c.drawImage(wave, 333, 429, 126, 126);
    } else if (icon.naturalWidth) c.drawImage(icon, 116, 291, 262, 262);
  }
  return canvas;
}
export function paint(c, item, rx, ry, separation, transition, shine) {
  c.clearRect(0, 0, W, H);
  const points = plates.map((p, i) => {
    const s = transition[i];
    return project(
      p,
      -ry * 0.076 + s * 0.13,
      rx * 0.118 + s * 0.4,
      (i - 1) * (separation * 20 + rx * 10) + s * 72,
      ry * (i - 1) * 11 + separation * 5 - s * s * 22,
      s * 0.048,
    );
  });
  const colors = palettes[item.index % palettes.length];
  drawFloor(c, points, colors, shine);
  const cover = item.video?.readyState >= 2 ? item.video : item.cover;
  for (let i = 0; i < 3; i++) glass(c, points[i], i, item.image, item.labels[i], colors, shine, cover);
}
