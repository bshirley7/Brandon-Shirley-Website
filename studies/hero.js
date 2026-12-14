// This viewer is isolated from the website entry point. Open /studies/hero.html in Vite.
// Art is drawn in a fixed 1600 x 900 design space. Each treatment uses a 15-unit loop.
import * as THREE from 'three';
const get = (s) => document.querySelector(s);
const W = 1600,
  H = 900,
  screen = get('canvas');
let c = screen.getContext('2d');
const createCanvas = (width, height) =>
  Object.assign(document.createElement('canvas'), { width, height });
const images = {
  overhead: new URL('./albatross-top.webp', import.meta.url).href,
  huvi: '/images/huvi/hero.jpg',
  set: '/images/scripps-howard/gallery-01.jpg',
  set2: '/images/scripps-howard/gallery-02.jpg',
  triton: '/images/triton/_0023_TRITON-KEYART.png',
  ...Object.fromEntries(
    [
      'portrait',
      'phoenix',
      'news',
      'model',
      'medical',
      'mosaic-compose',
      'mosaic-produce',
      'albatross35',
    ].map((k) => [k, '/src/concept/media/' + k + '.webp']),
  ),
};
const pics = {},
  texs = {};
const movieSource = '/src/concept/media/albatross35.mp4';
const film = document.createElement('video');
film.muted = true;
film.playsInline = true;
film.preload = 'auto';
film.src = movieSource;
const tt = ['inter430', 'inter540', 'inter650', 'serif470', 'italic420'];
const fonts = ['inter', 'inter', 'inter', 'serif', 'italic'];
const options = [18, 20, 28, 50, 45];
async function init() {
  await Promise.all([
    ...Object.entries(images).map(async ([name, src]) => {
      const im = new Image();
      im.src = src;
      await im.decode();
      pics[name] = im;
    }),
    ...tt.map(async (id, j) => {
      const face = new FontFace(id, 'url(/src/concept/media/' + fonts[j] + '.woff2)', {
        variationSettings: '"wght" ' + id.slice(-3) + ', "opsz" ' + options[j],
      });
      document.fonts.add(await face.load());
    }),
  ]);
}
// The original reel opens on traffic and ends over the city. Join these two shots.
function footage(f) {
  if (drawingPoster) return pics.albatross35;
  const pos = (10 + (f - 96) / 24) % 15;
  if (film.error) return pics.albatross35;
  if (film.readyState >= 1 && !film.seeking) {
    const drift = Math.abs(film.currentTime - pos);
    if (drift > (paused ? 0.04 : 0.16)) film.currentTime = pos;
  }
  const speed = mode === 3 ? 0.75 : 1;
  if (film.playbackRate !== speed) film.playbackRate = speed;
  if (!paused && !document.hidden && film.paused && !failedPlayback) {
    film.play().catch((e) => {
      if (e.name === 'NotAllowedError') failedPlayback = true;
    });
  }
  return film.readyState >= 2 ? film : pics.albatross35;
}
const mod = (a, b) => ((a % b) + b) % b,
  rad = Math.PI / 180,
  PI = Math.PI,
  TAU = PI * 2,
  { sin, cos, min, max, abs, floor } = Math;
const clamp = (x) => max(0, min(1, x)),
  ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x)),
  mix = (a, b, p) => a + (b - a) * p,
  outC = (x) => 1 - (1 - clamp(x)) ** 3;
const white = '#fbf8f2',
  muted = '#c6c5c6',
  accent = '#ff643f';
const rect = (x, y, w, h, color) => {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
};
function layer(alpha, draw) {
  if (alpha <= 0) return;
  c.save();
  c.globalAlpha *= clamp(alpha);
  draw();
  c.restore();
}
function grad(x, y, b, d, arr) {
  const g = c.createLinearGradient(x, y, b, d);
  for (let i = 0; i < arr.length; i++) {
    const v = arr[i];
    if (Array.isArray(v)) g.addColorStop(...v);
    else g.addColorStop(i / (arr.length - 1), v);
  }
  return g;
}
function line(x, y, u, v, color, width = 1) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(u, v);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function round(x, y, w, h, r, fill, stroke, l = 1) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = l;
    c.stroke();
  }
}
function circle(x, y, r, color, border, l = 1) {
  round(x - r, y - r, 2 * r, 2 * r, r, color, border, l);
}
function glow(x, y, rx, ry, color, alpha = 1, angle = 0) {
  layer(alpha, () => {
    c.translate(x, y);
    c.rotate(angle);
    c.scale(rx, ry);
    let g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(0.32, color + '84');
    g.addColorStop(1, color + '00');
    rect(-1, -1, 2, 2, g);
  });
}
function type(
  s,
  x,
  y,
  size,
  font = 0,
  color = white,
  spacing = -0.028,
  align = 'left',
  measure = false,
) {
  c.font = size + 'px ' + tt[font];
  c.textAlign = align;
  c.textBaseline = 'alphabetic';
  c.letterSpacing = spacing * size + 'px';
  c.fillStyle = color;
  if (!measure) c.fillText(s, x, y);
  return c.measureText(s).width;
}
function textLines(lines, x, y, size, lead, font = 0, col = white, space = -0.024, align = 'left') {
  lines.forEach((s, i) => type(s, x, y + i * lead, size, font, col, space, align));
}
function label(s, x, y, color = white, align = 'left', size = 15) {
  type(s, x, y, size, 1, color, 0.105, align);
}
function arrow(x, y, r, color, ang = -45, thick = 2) {
  c.save();
  c.translate(x, y);
  c.rotate(ang * rad);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  line(-r, 0, r, 0, color, thick);
  line(r, 0, 0.1 * r, -r * 0.9, color, thick);
  line(r, 0, 0.1 * r, r * 0.9, color, thick);
  c.restore();
}
function button(
  s,
  x,
  y,
  width,
  { dark = false, height = 61, color = white, ink = '#181817', size = 21, r = height / 2 } = {},
) {
  round(x, y, width, height, r, dark ? '#ffffff0d' : color, dark ? '#ffffff80' : null, 1.25);
  type(s, x + 24, y + height * 0.5 + size * 0.34, size, 1, dark ? color : ink, -0.028);
  arrow(x + width - 32, y + 0.5 * height, 11, dark ? color : ink, -45, 1.8);
}
function img(p, x, y, w, h, ox = 0.5, oy = 0.5) {
  let i = typeof p === 'string' ? pics[p] : p;
  const iw = i.videoWidth || i.width,
    ih = i.videoHeight || i.height;
  const s = max(w / iw, h / ih),
    u = w / s,
    v = h / s;
  c.drawImage(i, (iw - u) * ox, (ih - v) * oy, u, v, x, y, w, h);
}
function cropped(name, x, y, w, h, r = 0, ox = 0.5, oy = 0.5) {
  c.save();
  round(x, y, w, h, r);
  c.clip();
  img(name, x, y, w, h, ox, oy);
  c.restore();
}
function stage(spot = 1000, sy = 240, col = '#4f4e52') {
  rect(0, 0, W, H, grad(0, 0, 0, H, ['#222225', '#121215', '#0d0d10']));
  glow(spot, sy, 1050, 720, col, 0.65);
}
function bar({ face = false, logo = 3, x = 70, y = 65, nav = false } = {}) {
  if (face) {
    cropped('portrait', x, y - 27, 56, 56, 28);
    circle(x + 28, y + 1, 28, null, '#ffffff70', 1);
    x += 71;
  }
  type('Brandon Shirley', x, y + 13, logo === 3 ? 41 : 32, logo, white, -0.045);
  if (!nav) {
    type('Work', 1010, y + 7, 20, 0, white, -0.025);
    type('Approach', 1112, y + 7, 20, 0, white, -0.025);
    type('About', 1255, y + 7, 20, 0, white, -0.025);
    button('Let’s talk', 1370, y - 26, 160, { height: 52, dark: true, size: 19 });
  } else {
    type('Menu', 1460, y + 6, 20, 1, white, -0.025, 'right');
    line(1486, y - 4, 1530, y - 4, white, 2);
    line(1486, y + 5, 1530, y + 5, white, 2);
  }
}
function play(x, y, d, t = 0, bg = '#ffffff40', col = white, playing = !paused) {
  circle(x, y, d / 2, null, bg, 1.4);
  c.beginPath();
  c.arc(x, y, d / 2, -0.5 * PI, TAU * t - 0.5 * PI);
  c.lineWidth = 2.3;
  c.strokeStyle = col;
  c.stroke();
  if (playing) {
    rect(x - d * 0.09, y - d * 0.135, d * 0.06, d * 0.27, white);
    rect(x + d * 0.03, y - d * 0.135, d * 0.06, d * 0.27, white);
  } else {
    c.beginPath();
    c.moveTo(x - 5, y - 8);
    c.lineTo(x + 8, y);
    c.lineTo(x - 5, y + 8);
    c.closePath();
    c.fillStyle = white;
    c.fill();
  }
}
function seq(t, length = 5, transition = 1.28, num = 3) {
  let a = mod(t, length * num) / length,
    cur = floor(a),
    s = (a - cur) * length;
  const u = clamp((s - length + transition) / transition);
  return { cur, next: (cur + 1) % num, p: ease(u), u, s };
}
function opacityText(o, fn) {
  const fade = ease((o.u - 0.22) / 0.42);
  layer(1 - fade, () => fn(o.cur));
  layer(ease((o.u - 0.51) / 0.41), () => fn(o.next));
}
function curve(points, r) {
  let path = new Path2D();
  const pt = (a, b) => {
    const f = r / Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [mix(a[0], b[0], f), mix(a[1], b[1], f)];
  };
  points.forEach((p, i) => {
    const a = pt(p, points[(i + 3) % 4]),
      b = pt(p, points[(i + 1) % 4]);
    if (!i) path.moveTo(...a);
    else path.lineTo(...a);
    path.quadraticCurveTo(...p, ...b);
  });
  path.closePath();
  return path;
}
function view({ x, y, z = 0, w, h, ax = 0, ay = 0, az = 0, f = 1450, thick = 13 }) {
  const tr = new THREE.Matrix4().makeRotationFromEuler(
    new THREE.Euler(ax * rad, ay * rad, az * rad, 'YXZ'),
  );
  const screenPoint = (a, b, d) => {
    const v = new THREE.Vector3(a * w, b * h, d).applyMatrix4(tr);
    const sc = f / (f - v.z - z);
    return [x + v.x * sc, y + v.y * sc];
  };
  const plane = (d) => [
    screenPoint(-0.5, -0.5, d),
    screenPoint(0.5, -0.5, d),
    screenPoint(0.5, 0.5, d),
    screenPoint(-0.5, 0.5, d),
  ];
  return { front: plane(0), back: plane(-thick), screenPoint };
}
function coated({ front, back, screenPoint }, source, light, t, opt = {}) {
  let r = opt.radius ?? 23,
    glass = opt.glass ?? true,
    k = opt.k ?? 1;
  const [a, b, z, d] = front,
    rim = curve(front, r),
    bottom = curve(back, r);
  const stroke = (p, col, width = 1) => {
    c.strokeStyle = col;
    c.lineWidth = width;
    c.stroke(p);
  };
  const fill = (p, col) => {
    c.fillStyle = col;
    c.fill(p);
  };
  const pos = (u, v) => screenPoint(u - 0.5, v - 0.5, 0);
  const ld = grad(...a, ...z, [
    [0, '#fffdfb'],
    [0.12, light],
    [0.29, '#fffdff'],
    [0.48, '#736a87'],
    [0.61, light],
    [0.77, '#fff6ed'],
    [0.95, '#a7b9ea'],
    [1, '#ffffff'],
  ]);
  c.save();
  if (glass) {
    c.shadowBlur = 41;
    c.shadowColor = light + '68';
    c.shadowOffsetY = 6;
    fill(bottom, '#15161c');
    c.shadowBlur = 0;
    c.shadowOffsetY = 0;
    const edge = grad(...a, ...d, [
      [0, '#fdf7fc'],
      [0.07, light],
      [0.11, '#efe5f8'],
      [0.19, '#56516a'],
      [0.4, light],
      [0.51, '#1e2037'],
      [0.83, '#65719c'],
      [0.91, '#efdbdb'],
      [0.98, light],
      [1, '#ffffff'],
    ]);
    fill(bottom, edge);
    stroke(bottom, ld, 1.5);
    for (let i = 0; i < 4; i++) {
      let j = (i + 1) % 4;
      const p = new Path2D();
      const near = (a, b, r) => {
        const f = r / Math.hypot(b[0] - a[0], b[1] - a[1]);
        return [mix(a[0], b[0], f), mix(a[1], b[1], f)];
      };
      p.moveTo(...near(back[i], back[j], r * 0.75));
      p.lineTo(...near(back[j], back[i], r * 0.75));
      p.lineTo(...near(front[j], front[i], r * 0.87));
      p.lineTo(...near(front[i], front[j], r * 0.87));
      p.closePath();
      fill(p, edge);
    }
  } else {
    c.shadowBlur = 40;
    c.shadowColor = '#000000aa';
    c.shadowOffsetY = 16;
    fill(bottom, '#111217');
    c.shadowBlur = 0;
    c.shadowOffsetY = 0;
  }
  c.save();
  c.clip(rim);
  fill(rim, '#15161e');
  // Decompose the projected face into narrow strips. Vertices are rotated in world space.
  const horizontal = opt.horizontal ?? false;
  const strips = opt.strips ?? 74;
  for (let i = 0; i < strips; i++) {
    let u = i / strips,
      v = (i + 1) / strips;
    let p = horizontal ? pos(0, u) : pos(u, 0),
      q = horizontal ? pos(1, u) : pos(v, 0),
      l = horizontal ? pos(0, v) : pos(u, 1);
    c.save();
    c.transform(q[0] - p[0], q[1] - p[1], l[0] - p[0], l[1] - p[1], ...p);
    const w = source.videoWidth || source.width,
      h = source.videoHeight || source.height;
    if (horizontal)
      c.drawImage(
        source,
        0,
        h * u,
        w,
        h / strips,
        0,
        0,
        1,
        1 + 1.3 / Math.hypot(l[0] - p[0], l[1] - p[1]),
      );
    else
      c.drawImage(
        source,
        w * u,
        0,
        w / strips,
        h,
        0,
        0,
        1 + 1.15 / Math.hypot(q[0] - p[0], q[1] - p[1]),
        1,
      );
    c.restore();
  }
  if (glass) {
    const v = sin(t * 0.81 + 1) * 0.52;
    fill(
      rim,
      grad(...pos(v, 0), ...pos(1 + v, 0.86), [
        [0, '#d9d8ff09'],
        [0.31, '#d7d6ff08'],
        [0.43, '#f3edff27'],
        [0.49, '#fffafb10'],
        [0.52, '#fffefb02'],
        [1, light + '22'],
      ]),
    );
    glow(...pos(0.12, 0.01), 250, 57, light, 0.33, -0.15);
    glow(...pos(1, 0.8), 37, 170, light, 0.36, -0.01);
    stroke(rim, '#0e0b1f7a', 13);
    stroke(rim, light + '9d', 8);
    stroke(rim, ld, 4.7);
    const inner = curve(
      [pos(0.012, 0.018), pos(0.988, 0.018), pos(0.988, 0.982), pos(0.012, 0.982)],
      r * 0.82,
    );
    stroke(inner, '#ffffff62', 1.22);
  } else if (k < 1) fill(rim, 'rgba(5,5,8,' + (1 - k) + ')');
  c.restore();
  if (glass) {
    c.shadowBlur = 10;
    c.shadowColor = light;
    stroke(rim, ld, 2.3);
    c.shadowBlur = 0;
    stroke(rim, '#fffdfac9', 1.2);
    layer(0.85, () => {
      c.globalCompositeOperation = 'screen';
      for (let [j, x, y] of [
        [0, 0.43 + 0.33 * sin(0.65 * t + 0.4), 0],
        [1, 1, 0.54 + 0.28 * sin(t * 0.8)],
        [2, 0.46 + 0.35 * cos(t * 0.59), 1],
      ]) {
        let p = pos(x, y),
          b = front[j + 1],
          a = front[j],
          ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        glow(...p, 95, 19, light, 0.72, ang);
        glow(...p, 51, 3.4, light, 0.98, ang);
        glow(...p, 19, 2.5, '#ffffff', 0.97, ang);
      }
    });
  } else stroke(rim, '#ffffff61', 1);
  c.restore();
}
function cached(id, w, h, fn) {
  if (texs[id]) return texs[id];
  let cc = c,
    ob = createCanvas(w, h);
  c = ob.getContext('2d');
  fn();
  c = cc;
  return (texs[id] = ob);
}
function darkBand(x, y, w, h) {
  rect(
    x,
    y,
    w,
    h,
    grad(0, y, 0, y + h, [
      [0, '#07070b00'],
      [0.6, '#06070bb7'],
      [1, '#09090bf5'],
    ]),
  );
}

const story = [
  [
    'huvi',
    'HUVI',
    'Product launch',
    'Creative direction',
    '#9aabff',
    [
      'I led creative direction for the HUVI robotic',
      'vacuum launch. We used 3D imagery to show',
      'shoppers how it worked.',
    ],
  ],
  [
    'set',
    'Scripps Howard Awards',
    'Virtual production',
    'Production systems',
    '#ffaf6e',
    [
      'We had eight weeks to adapt the awards show.',
      'I worked with WXYZ engineers to bring more',
      'than 50 judges into a remote production.',
    ],
  ],
  [
    'mosaic-compose',
    'Mosaic',
    'In development',
    'Software engineering',
    '#7af0d4',
    [
      'At LaBelle XL, we’re building controls that let',
      'directors preview a virtual set and camera angle',
      'while the current shot stays on air.',
    ],
  ],
];
function crystalTexture(j, a) {
  const [p, n, q, b, l] = story[j];
  return cached('cr' + j + '_' + a, 1080, 740, () => {
    img(p, 0, 0, 1080, 740);
    c.globalAlpha = a;
    darkBand(0, 380, 1080, 360);
    rect(0, 0, 1080, 154, grad(0, 0, 0, 154, ['#080812b0', '#08081200']));
    label('0' + (j + 1) + '    /    ' + q.toUpperCase(), 53, 82, white, 'left', 25);
    type(n, 50, 670, j == 1 ? 74 : 93, 1, white, -0.055);
    arrow(978, 630, 34, white, -45, 4);
  });
}
function glassStory(t) {
  const o = seq(t, 5, 1.58);
  stage(1140, 175, '#464549');
  const a = (TAU * t) / 15;
  glow(1150, 475, 510, 324, story[o.cur][4], 0.09 * (1 - o.p));
  glow(1150, 475, 510, 324, story[o.next][4], 0.09 * o.p);
  glow(1203, 811, 398, 46, '#000000', 0.99);
  for (let i = 0; i < 3; i++) {
    let p = (i % 3) * 1.8;
    glow(1146 + 120 * cos(p + a), 800 + 4 * sin(i + a), 230, 22, story[i][4], 0.16, p * 0.03);
  }
  let plates = [];
  for (let i = 0; i < 3; i++) {
    const d = mod(i - o.cur, 3);
    const getY = (z) => [540, 434, 333][z],
      getX = (z) => [1260, 1136, 1016][z];
    const to = mod(d - 1, 3),
      r = i * 2.61 + a;
    const softness = sin(PI * o.p);
    let x = mix(getX(d), getX(to), o.p) + 9 * cos(r * 2),
      y = mix(getY(d), getY(to), o.p) + 14 * sin(r * 2);
    if (d === 0) {
      x += 224 * softness;
      y += 52 * softness;
    }
    if (d === 1) {
      x -= 94 * softness;
      y -= 57 * softness;
    }
    const z = mix(-d * 135, -to * 135, o.p) - 110 * (d == 0) * softness + 17 * sin(r * 2);
    const rot = 32 + 6 * cos(2 * r) + (d === 0 ? 41 : -7) * softness;
    const ax = -6 + 4 * sin(2 * r),
      az = -10 + 3.6 * sin(r * 2) + (d === 0 ? 9 : 0) * softness;
    let v = view({ x, y, z, w: 540, h: 354, ax, ay: rot, az, thick: 21, f: 1550 });
    plates.push({ v, i, z, k: mix(1 - d * 0.24, 1 - to * 0.24, o.p) });
  }
  plates
    .sort((x, y) => x.z - y.z)
    .forEach(({ v, i, k, z }) => {
      let amt = i === o.cur ? 1 - ease(o.u / 0.4) : i === o.next ? ease((o.u - 0.42) / 0.46) : 0;
      coated(v, crystalTexture(i, Math.round(amt * 18) / 18), story[i][4], t + i * 2, { radius: 28 });
      layer((1 - k) * 0.6, () => {
        c.fillStyle = '#101118';
        c.fill(curve(v.front, 28));
      });
    });
  bar({ face: true });
  label('PRINCIPAL, LABELLE XL      /      FORWARD DEPLOYED ENGINEER', 73, 209, '#cbc9c8', 'left', 14.5);
  type('From storyboards', 68, 328, 87, 1, white, -0.061);
  type('to software.', 68, 438, 126, 4, white, -0.047);
  opacityText(o, (j) => {
    const v = story[j];
    line(74, 509, 112, 509, v[4], 2.5);
    label(v[3].toUpperCase() + '   /   ' + v[1].toUpperCase(), 127, 515, v[4], 'left', 15);
    textLines(v[5], 71, 566, 27.4, 36, 0, '#e8e6e3', -0.02);
  });
  button('Discuss a challenge', 72, 693, 268, { size: 21 });
  type('Explore the work', 386, 731, 21, 1, white, -0.03);
  line(386, 740, 547, 740, '#fdf9f580', 1);
  play(96, 833, 46, t / 15);
  for (let i = 0; i < 3; i++) {
    const x = 142 + i * 65;
    line(x, 833, x + 54, 833, '#55555a', 2.4);
    line(x, 833, x + 54 * clamp(t / 5 - i), 833, white, 2.4);
  }
  type('0' + (o.u < 0.5 ? o.cur + 1 : o.next + 1) + '   /   03', 357, 840, 17.5, 1, '#cccaca', 0.04);
  label('REGIONAL EMMY WINNER     /     IGNITE SPEAKER, ASU 2027', 1529, 842, '#c1bfc0', 'right', 14.5);
}
const cuts = [
  [
    'portrait',
    'Creative director',
    'I directed',
    'campaigns.',
    'REGIONAL EMMY WINNER',
    [
      'I led creative teams in marketing, animation',
      'and television. A storyboard let us test an idea',
      'before we committed to a shoot.',
    ],
  ],
  [
    'set',
    'Virtual production',
    'I designed',
    'virtual sets.',
    'SCRIPPS HOWARD AWARDS',
    [
      'We had eight weeks to adapt an awards show.',
      'I worked with engineers to set up remote',
      'interviews with more than 50 judges.',
    ],
  ],
  [
    'mosaic-produce',
    'Engineering',
    'Now I build',
    'software.',
    'PRINCIPAL & ENGINEER, LABELLE XL',
    [
      'I use prototypes the way I used storyboards.',
      'Your team can test a new way of working',
      'before you invest in a full rollout.',
    ],
  ],
];
function portraitFrame(j, dt, x, y, w, h) {
  const shot = cuts[j][0],
    p = sin(dt * 0.61 + j * 0.4),
    v = 0.5 + 0.5 * p;
  const margin = j === 0 ? 18 + 17 * v : 14 + 22 * v;
  img(
    shot,
    x - margin,
    y - margin,
    w + margin * 2,
    h + margin * 2,
    j === 0 ? 0.48 : j === 1 ? 0.51 : 0.32 + 0.35 * v,
    j === 0 ? 0.3 : 0.5,
  );
}
function editorial(t) {
  const o = seq(t, 5, 1.1),
    k = '#171716',
    verm = '#ca4029',
    bg = '#f2eee6';
  rect(0, 0, W, H, bg);
  let split = 795 + 10 * sin((t * TAU) / 15);
  const frame = (j, x, w) => {
    c.save();
    rect(x, 0, w, 780, '#232222');
    c.beginPath();
    c.rect(x, 0, w + 0.65, 784);
    c.clip();
    const dt = mod(t - j * 5 + 1.3, 15);
    portraitFrame(j, dt, split, 0, W - split, 778);
    if (j === 2) rect(split, 0, 828, 778, '#00000023');
    rect(split, 0, 828, 184, grad(0, 0, 0, 184, ['#0d0c0cdb', '#0d0c0c00']));
    rect(split, 587, 828, 191, grad(0, 587, 0, 776, ['#0d0c0c00', '#0d0c0cdb']));
    c.restore();
  };
  frame(o.cur, split, W - split);
  for (let l = 0; l < 5; l++) {
    let slice = (W - split) / 5,
      prop = ease((o.u - 0.06 * l) / 0.76),
      xx = split + l * slice;
    if (prop > 0) {
      frame(o.next, xx + slice * (1 - prop), slice * prop);
      if (prop < 1) rect(xx + slice * (1 - prop), 0, 3, 778, '#f2eee6');
    }
  }
  rect(0, 0, split, 778, bg);
  type('Brandon Shirley', 66, 82, 39, 3, k, -0.042);
  type('Forward Deployed Engineer', 724, 60, 18, 1, k, -0.02, 'right');
  type('Principal, LaBelle XL', 724, 85, 18, 0, '#615e5c', -0.02, 'right');
  type('Work', 1084, 75, 21, 1);
  type('Approach', 1183, 75, 21, 1);
  type('About', 1327, 75, 21, 1);
  type('Contact', 1436, 75, 21, 1);
  arrow(1535, 68, 10, white);
  line(69, 119, split - 64, 119, '#302e292e', 1.5);
  opacityText(o, (j) => {
    const part = cuts[j];
    circle(76, 189, 6.3, verm);
    label(part[4], 99, 195, k, 'left', 16);
    type(part[2], 57, 338, j == 1 ? 121 : 123, 2, k, -0.072);
    type(part[3], 56, 465, j == 0 ? 150 : 151, 4, verm, -0.052);
    textLines(part[5], 69, 534, 25.5, 34, 0, '#383732', -0.027);
    label(
      ['BRANDON SHIRLEY', 'VIRTUAL SET DESIGN', 'MOSAIC    /    IN DEVELOPMENT'][j],
      1526,
      732,
      '#f2eee6',
      'right',
      14,
    );
  });
  button('Discuss a challenge', 69, 653, 262, { height: 61, color: k, ink: bg, r: 5, size: 20 });
  rect(0, 778, W, 122, '#19191b');
  play(93, 841, 52, 0);
  type('My story', 146, 839, 23, 1);
  label('0' + (o.u < 0.5 ? 1 + o.cur : 1 + o.next) + '    /    03', 147, 863, '#ccc7be', 'left', 12);
  const pos = 307 + (t / 15) * 1224;
  for (let j = 0; j < 3; j++) {
    const x = 307 + 408 * j,
      top = 815;
    let act = (o.u < 0.5 ? o.cur : o.next) === j;
    let cards = [
      ['huvi', 'triton', 'portrait'],
      ['set', 'set2', 'phoenix'],
      ['mosaic-compose', 'mosaic-produce', 'news'],
    ][j];
    for (let b = 0; b < 3; b++) img(cards[b], x + 131 * b, top, 131, 64);
    rect(x, top, 393, 64, act ? '#08080b66' : '#08080bc6');
    rect(x, top, 393, 64, grad(x, 0, x + 366, 0, ['#08080be5', '#08080b12']));
    type(cuts[j][1], x + 17, 854, 21, 1, act ? white : '#cbc9c9', -0.02);
    for (let b = 0; b < 25; b++)
      line(x + b * 16.2, 804, x + b * 16.2, 804 - (b % 6 === 0 ? 9 : 4), '#918e8d', 1.1);
  }
  rect(pos, 794, 2.8, 92, accent);
  c.beginPath();
  c.moveTo(pos - 6, 790);
  c.lineTo(pos + 9, 790);
  c.lineTo(pos + 9, 798);
  c.lineTo(pos + 1.5, 807);
  c.lineTo(pos - 6, 798);
  c.closePath();
  c.fillStyle = accent;
  c.fill();
}
const collection = [
  [
    'huvi',
    'HUVI',
    'Creative direction',
    'I used 3D imagery to show shoppers how a robotic vacuum worked.',
    '#8072fc',
  ],
  [
    'set',
    'Scripps Howard Awards',
    'Virtual production',
    'I worked with engineers to bring more than 50 judges into a remote production.',
    '#fee4b7',
  ],
  [
    'mosaic-compose',
    'Mosaic',
    'Broadcast software  /  In development',
    'Now we’re building the tools that let directors preview a shot before it airs.',
    '#b4e7ee',
  ],
  [
    'model',
    'HOM',
    'Homebuilder software  /  Prototype',
    'With our HOM prototype, buyers can compare finishes in the same virtual room.',
    '#ffc591',
  ],
  [
    'medical',
    'Cardiology Radar',
    'LaBelle XL  /  Illustrative example',
    'Our software groups filings by clinic so a salesperson can check the evidence behind each lead.',
    '#9de8cc',
  ],
  [
    'albatross35',
    'Kestrel',
    'Heraklion  /  Prototype',
    'At Heraklion, I built a prototype that turns a written brief into an editable 3D model.',
    '#fea666',
  ],
];
function pointAt(s, cX, cY) {
  circle(cX, cY, 32, '#ffffff04', '#ffffff62', 1.3);
  arrow(cX, cY, 12, white, s * 180, 1.8);
}
function orbit(t) {
  const o = seq(t, 2.5, 0.84, 6),
    at = (TAU * t) / 15;
  stage(800, 75, '#39393d');
  const k0 = collection[o.cur][4],
    k1 = collection[o.next][4];
  glow(800, 410, 728, 358, k0, 0.13 * (1 - o.p));
  glow(800, 410, 728, 358, k1, 0.13 * o.p);
  glow(800, 628, 451, 55, '#000000', 0.92);
  glow(805, 599, 440, 48, k0, 0.22 * (1 - o.p));
  glow(805, 599, 440, 48, k1, 0.22 * o.p);
  bar({ face: true });
  let a = 'Creative director',
    b = 'turned engineer.';
  let w = type(a, 0, 0, 83, 1, white, -0.061, 'left', true),
    u = type(b, 0, 0, 99, 4, white, -0.04, 'left', true);
  let start = (1600 - w - u - 22) / 2;
  type(a, start, 217, 83, 1, white, -0.061);
  type(b, start + w + 22, 217, 99, 4, white, -0.04);
  let set = [];
  for (let j = -3; j <= 3; j++) {
    let i = mod(o.cur + j, 6),
      dx = j - o.p,
      r = abs(dx);
    if (r > 2.62) continue;
    let q = clamp(r),
      v = r - q;
    let x = 800 + Math.sign(dx) * (q * 508 + v * 304 - 63 * v * v);
    const y = 435 - 38 * r + 11 * cos(at * 2 + i * 1.22) + v * 3;
    let z = 22 - 213 * q - 210 * v + 17 * sin(at * 2 + i);
    const ay = (dx * (44 - 5 * min(1, r))) / (1 + v * 0.63) + 3 * sin(at * 2 + i * 2.1);
    let frame = view({
      x: x + 9 * sin(at * 2 + i),
      y,
      z,
      w: 567,
      h: 315,
      ay,
      ax: -3 + sin(at * 2 + i) * 3,
      az: -dx * 3.4 + 1.6 * sin(at * 2 + i),
      thick: 14,
    });
    set.push({ i, frame, x, y, r, z });
  }
  set.sort((a, b) => a.z - b.z);
  for (let { i, frame, x, y, r, z } of set) {
    let cur = collection[i];
    let surf =
      cur[0] === 'albatross35' && t > 11.65
        ? footage(Math.round(max(0, t - 11.85) * 48) + 96)
        : pics[cur[0]];
    if (i === 4) surf = radar(t);
    let tint = cur[4];
    let kk = min(1, r),
      alpha = clamp(1.13 - kk * 0.34 - max(r - 1, 0) * 0.36);
    glow(x, y + 160, 235, 25, tint, 0.09 * alpha);
    layer(1, () => {
      coated(frame, surf, tint, t + i, {
        glass: false,
        k: 1 - 0.42 * kk - 0.35 * max(0, r - 1),
        radius: 19,
        strips: 47,
      });
      const [a, b, z, d] = frame.front;
      const rim = curve(frame.front, 19);
      layer(1 - kk, () => {
        c.shadowBlur = 15;
        c.shadowColor = tint;
        c.strokeStyle = grad(...a, ...z, [tint, '#ffffff', '#ffffff52', tint]);
        c.lineWidth = 1.9;
        c.stroke(rim);
        c.shadowBlur = 0;
        const corner = frame.screenPoint(0.424, -0.373, 3);
        circle(...corner, 21, '#10101691', '#ffffff99', 1);
        arrow(...corner, 8, white, -45, 1.6);
        if (i === 5) {
          type('Albatross35   /   Visualization', d[0] + 22, d[1] - 18, 14, 1, white, -0.01);
        }
      });
    });
  }
  rect(0, 220, 220, 430, grad(0, 0, 220, 0, ['#11111477', '#11111400']));
  rect(1380, 220, 220, 430, grad(1380, 0, 1600, 0, ['#11111400', '#11111477']));
  opacityText(o, (i) => {
    const item = collection[i];
    label('0' + (i + 1) + '    /    ' + item[2].toUpperCase(), 800, 660, item[4], 'center', 15);
    type(item[1], 800, 719, 48, 1, white, -0.045, 'center');
    type(item[3], 800, 762, 24, 0, '#e5e2e0', -0.024, 'center');
  });
  pointAt(1, 186, 707);
  pointAt(0, 1414, 707);
  play(89, 838, 39, t / 15);
  for (let j = 0; j < 6; j++) {
    line(125 + 48 * j, 838, 165 + 48 * j, 838, '#606062', 2);
    line(125 + 48 * j, 838, 125 + 48 * j + 40 * clamp(t / 2.5 - j), 838, white, 2.3);
  }
  type('Principal, LaBelle XL', 1532, 846, 20, 1, white, -0.02, 'right');
  button('Discuss a challenge', 673, 807, 254, { height: 56, size: 20 });
}
const rScreen = createCanvas(960, 540);
function radar(t) {
  let old = c;
  c = rScreen.getContext('2d');
  const g = '#acffe1',
    k = '#102e29',
    b = '#effbf4';
  img('medical', 0, 0, 960, 540, 0.5, 0.47);
  rect(0, 0, 960, 540, grad(0, 0, 910, 530, ['#051915c9', '#0f252e71', '#062e2bd8']));
  const q = ease((t - 10.03) / 0.9);
  for (let i = 0; i < 3; i++) {
    let y = 109 + 150 * i;
    const p = new Path2D();
    p.moveTo(351, y);
    p.bezierCurveTo(471, y, 435, 259, 552, 259);
    c.strokeStyle = '#bfeadbb8';
    c.lineWidth = 3;
    c.stroke(p);
    let m = ease((t - 10.03 - i * 0.115) / 0.86),
      h = 1 - m;
    let x = h * h * h * 351 + 3 * h * h * m * 471 + 3 * h * m * m * 435 + m * m * m * 552;
    circle(x, y * h * h * (1 + 2 * m) + 259 * m * m * (3 - 2 * m), 7, g);
    round(61, y - 48, 302, 98, 12, '#0b2828e6', '#eafff48f', 1.45);
    for (let n = 0; n < 3; n++)
      line(90, y - 14 + n * 12, 90 + (n === 2 ? 20 : 31), y - 14 + n * 12, g, 3);
    type('Filing  0' + (i + 1), 145, y + 12, 36, 1, b);
  }
  glow(665, 260, 333, 218, g, q * 0.55);
  round(532, 155, 359, 211, 14, b);
  label('SALES REVIEW', 567, 210, k, 'left', 20);
  type('1 clinic', 564, 279, 61, 2, k, -0.05);
  type('3 source links', 567, 332, 28, 1, k);
  c = old;
  return rScreen;
}
function movie(t) {
  const f = Math.floor((216 * t) / 15 + 0.00001);
  const source = footage(96 + Math.floor(f * 0.75));
  img(source, 0, 0, 1600, 900);

  if (f > 200) {
    let fade = pics.albatross35;
    layer(ease((f - 200) / 16), () => img(fade, 0, 0, 1600, 900));
  }
  rect(
    0,
    0,
    1600,
    900,
    grad(0, 0, 0, 900, [
      [0, '#0d0c0caf'],
      [0.23, '#0d0c0c08'],
      [0.4, '#0d0c0c0c'],
      [0.65, '#08080996'],
      [1, '#050506fa'],
    ]),
  );
  bar({ face: true, nav: true });
  const sun = '#f9d582';
  const size = 136;
  const title = 'What’s worth';
  let w = type(title, 60, 608, size, 1, white, -0.064);
  type('building?', 86 + w, 608, 163, 4, sun, -0.047);
  textLines(
    [
      'I’m an Emmy-winning creative director turned engineer. I lead LaBelle XL,',
      'where we build prototypes your team can test before you fund a rollout.',
    ],
    70,
    695,
    27,
    37,
    0,
    white,
    -0.019,
  );
  button('Discuss a challenge', 1257, 669, 270, { height: 65, size: 21, color: sun });
  line(70, 790, 1530, 790, '#ffffff70', 1.4);
  line(70, 790, 70 + (1460 * t) / 15, 790, sun, 2.4);
  play(96, 845, 47, 0);
  type('Kestrel', 152, 854, 26, 1);
  type('Heraklion    /    Albatross35 concept visualization', 272, 852, 20, 0, '#e8e5de', -0.018);
  type('Explore the work', 1481, 853, 22, 1, white, -0.025, 'right');
  arrow(1516, 845, 11, white, 90);
}
// Keep the camera square to the wing. Pull back to reveal the complete silhouette.
const focusStories = [
  [
    'Creative director',
    'turned engineer.',
    'Principal, LaBelle XL',
    [
      'I used storyboards to test ideas before a',
      'shoot. Now I lead LaBelle XL, where we',
      'build software your team can try before',
      'you commit to a rollout.',
    ],
  ],
  [
    'A brief becomes',
    'a 3D model.',
    'Heraklion  /  Kestrel',
    [
      'At Heraklion, I built the Kestrel prototype',
      'to turn a written brief into an editable',
      'aircraft model. Designers can compare',
      'revisions before a physical build.',
    ],
  ],
  [
    'What’s worth',
    'building?',
    'Forward Deployed Engineer',
    [
      'I work alongside your team to find the',
      'part of the process that costs you time.',
      'We test a fix in your workflow, then use',
      'what we learn to plan the investment.',
    ],
  ],
];
function focusStudy(t) {
  const ink = '#1b1c1f',
    quiet = '#747577',
    bright = '#fdfdfd';
  const o = seq(t, 5, 1.63);
  const turn = (t * TAU) / 15;
  rect(0, 0, 1600, 900, bright);
  const size = [2040, 1072, 2330],
    height = [274, 396, 240];
  const transition = o.p;
  const w = mix(size[o.cur], size[o.next], transition) + 25 * cos(turn);
  const y = mix(height[o.cur], height[o.next], transition) + 4.5 * sin(turn);
  const h = w / 2,
    x = 800 - w / 2,
    top = y - h * 0.544;
  // Penumbra shifts with the optical scale, keeping the product above the page.
  c.save();
  const soft = sin(o.p * PI);
  if (soft > 0.025) c.filter = 'blur(' + (soft * 7).toFixed(2) + 'px)';
  c.shadowColor = '#25354a20';
  c.shadowOffsetY = 16;
  c.shadowBlur = 29;
  c.drawImage(pics.overhead, x, top, w, h);
  c.restore();
  layer(soft, () =>
    rect(
      0,
      0,
      1600,
      145,
      grad(0, 0, 0, 145, [
        [0, '#fdfdfdd0'],
        [0.55, '#fdfdfda3'],
        [1, '#fdfdfd00'],
      ]),
    ),
  );
  type('Brandon Shirley', 66, 76, 33, 1, ink, -0.056);
  round(631, 32, 338, 56, 14, '#f0f0f0');
  type('Work', 689, 67, 18.5, 0, ink, -0.035, 'center');
  type('Approach', 799, 67, 18.5, 0, ink, -0.035, 'center');
  type('About', 910, 67, 18.5, 0, ink, -0.035, 'center');
  type('Discuss a project', 1496, 71, 21, 1, ink, -0.038, 'right');
  arrow(1522, 64, 11, ink, -45, 1.85);
  opacityText(o, (i) => {
    let [s, b, l, lines] = focusStories[i];
    const rise = 6 * (i === o.cur ? -o.p : 1 - o.p);
    type(s, 60, 611 + rise, 80, 1, ink, -0.065);
    type(b, 60, 692 + rise, 80, 1, '#6f7073', -0.065);
    textLines(lines, 1060, 573 + rise, 25.6, 34.5, 0, '#353538', -0.033);
  });
  const mutedInk = '#6b6b70';
  type('Regional Emmy winner', 68, 838, 18, 0, mutedInk, -0.03);
  circle(270, 832, 1.9, mutedInk);
  type('Forward Deployed Engineer', 286, 838, 18, 0, mutedInk, -0.03);
  type('Albatross35', 1240, 838, 18, 1, ink, -0.025, 'right');
  type('/   Kestrel concept render', 1251, 838, 18, 0, mutedInk, -0.025);
  circle(1507, 831, 25, null, '#c3c4c9', 1.2);
  if (typeof paused !== 'undefined' && paused) {
    c.beginPath();
    c.moveTo(1502, 824);
    c.lineTo(1514, 831);
    c.lineTo(1502, 838);
    c.closePath();
    c.fillStyle = ink;
    c.fill();
  } else {
    rect(1502, 824, 3, 14, ink);
    rect(1509, 824, 3, 14, ink);
  }
  c.beginPath();
  c.arc(1507, 831, 25, -PI / 2, (TAU * t) / 15 - PI / 2);
  c.lineWidth = 1.8;
  c.strokeStyle = ink;
  c.stroke();
}

const studies = [glassStory, editorial, orbit, movie, focusStudy];
const durations = [18, 18, 30, 9, 18];
const buttons = Array.from(document.querySelectorAll('nav button'));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const scrub = get('input'),
  toggle = get('#pause');
const chapters = [
  story.map((v) => [v[3], v[1], v[5].join(' ')]),
  cuts.map((v) => [v[4], v[2] + ' ' + v[3], v[5].join(' ')]),
  collection.map((v) => [v[2], v[1], v[3]]),
  [
    [
      'Heraklion / Kestrel',
      'What’s worth building?',
      'I’m an Emmy-winning creative director turned engineer. I lead LaBelle XL, where we build prototypes your team can test before you fund a rollout. The film shows the Albatross35 concept.',
    ],
  ],
  focusStories.map(([one, two, theme, body]) => [theme, one + ' ' + two, body.join(' ')]),
];
let mode = 4,
  elapsed = 0,
  paused = motion.matches,
  dirty = true,
  previous = 0,
  lastChapter = '',
  failedPlayback = false;
const compare = get('#compare');
const sheet = get('#sheet');
const heroNav = get('nav');
const panel = get('main');
const samples = [1, 1, 10.6, 12.3, 1];
const names = ['Floating Glass', 'Director’s Cut', 'Project Orbit', 'Worth Building', 'In Focus'];
let comparing = false,
  drawingPoster = false,
  ready = false;
function drawPosters() {
  // Render one representative frame with each scene's own layout and fonts.
  const previousContext = c;
  const wasPaused = paused;
  drawingPoster = true;
  paused = true;
  try {
    for (const [index, renderer] of studies.entries()) {
      const thumb = createCanvas(1120, 630);
      c = thumb.getContext('2d');
      c.scale(0.7, 0.7);
      renderer(samples[index]);
      const item = document.createElement('button');
      item.setAttribute('aria-label', 'View ' + names[index] + ' in motion');
      const name = document.createElement('span');
      name.textContent = '0' + (index + 1) + '    ' + names[index];
      const go = document.createElement('span');
      go.textContent = 'View →';
      name.append(go);
      item.append(name, thumb);
      item.addEventListener('click', () => {
        change(index);
        stop(motion.matches);
        showStills(false);
        toggle.focus({ preventScroll: true });
      });
      sheet.appendChild(item);
    }
  } finally {
    c = previousContext;
    paused = wasPaused;
    drawingPoster = false;
  }
}
function showStills(value) {
  comparing = value;
  if (value) {
    film.pause();
    if (!sheet.childElementCount) drawPosters();
  }
  heroNav.hidden = panel.hidden = value;
  sheet.hidden = !value;
  compare.setAttribute('aria-expanded', String(value));
  get('#compareText').textContent = value ? 'Back to motion' : 'Compare stills';
  previous = 0;
  dirty = true;
  window.scrollTo({ top: 0, behavior: 'instant' });
}
compare.addEventListener('click', () => {
  if (ready) showStills(!comparing);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && comparing) {
    showStills(false);
    compare.focus();
  }
});
function change(i) {
  mode = i;
  elapsed = 0;
  previous = 0;
  dirty = true;
  buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(j === mode)));
  get('#prev').setAttribute('aria-label', i === 3 ? 'Back three seconds' : 'Previous chapter');
  get('#next').setAttribute('aria-label', i === 3 ? 'Forward three seconds' : 'Next chapter');
  film.pause();
}
function stop(value) {
  paused = value;
  toggle.textContent = paused ? 'Play' : 'Pause';
  previous = 0;
  dirty = true;
  if (paused) film.pause();
  else failedPlayback = false;
}
// The caption changes at the midpoint of the visual dissolve, including the wrap to frame one.
function chapterAt(progress) {
  if (mode === 3) return 0;
  const n = chapters[mode].length;
  const transition = [1.58, 1.1, 0.84, 0, 1.63][mode];
  const state = seq(progress * 15, 15 / n, transition, n);
  return state.u < 0.5 ? state.cur : state.next;
}
function move(direction) {
  const length = durations[mode];
  const n = chapters[mode].length;
  const step = length / n;
  elapsed =
    n === 1
      ? mod(elapsed + direction * 3, length)
      : mod(chapterAt(elapsed / length) + direction, n) * step;
  dirty = true;
}
function tick(now) {
  const length = durations[mode];
  const delta = previous ? now - previous : 0;
  if (!paused && delta > 32) dirty = true;
  if (dirty && !document.hidden && !comparing) {
    if (!paused) elapsed = (elapsed + Math.min(delta, 130) / 1000) % length;
    previous = now;
    dirty = false;
    const progress = elapsed / length;
    const index = chapterAt(progress);
    if (lastChapter !== mode + '-' + index) {
      const [eyebrow, name, body] = chapters[mode][index];
      get('.eyebrow').textContent = eyebrow;
      get('h2').textContent = name;
      get('#blurb').textContent = body;
      lastChapter = mode + '-' + index;
    }
    scrub.value = Math.round(1000 * progress);
    const stamp = (t) => '0:' + String(Math.floor(t)).padStart(2, '0');
    get('output').textContent = stamp(elapsed) + ' / ' + stamp(length);
    c.save();
    studies[mode](Math.min(progress * 15, 14.999));
    c.restore();
    if (mode < 2 || mode === 4 || (mode === 2 && progress < 0.78)) film.pause();
  }
  requestAnimationFrame(tick);
}
buttons.forEach((b, i) => b.addEventListener('click', () => change(i)));
toggle.addEventListener('click', () => stop(!paused));
get('#prev').addEventListener('click', () => move(-1));
get('#next').addEventListener('click', () => move(1));
scrub.addEventListener('input', () => {
  stop(true);
  elapsed = (Number(scrub.value) * durations[mode]) / 1000;
});
let start;
screen.onpointerdown = (e) => {
  start = e.clientX;
  screen.setPointerCapture(e.pointerId);
};
screen.onpointerup = (e) => {
  if (start == null) return;
  const d = e.clientX - start;
  if (Math.abs(d) > 42) move(d < 0 ? 1 : -1);
  else stop(!paused);
  start = null;
};
screen.onpointercancel = () => {
  start = null;
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) film.pause();
  previous = 0;
  dirty = true;
});
motion.addEventListener('change', () => {
  if (motion.matches) stop(true);
});
film.addEventListener('seeked', () => {
  if (paused) dirty = true;
});
film.addEventListener('loadeddata', () => {
  dirty = true;
});
init()
  .then(() => {
    get('#loading').remove();
    ready = true;
    compare.disabled = false;
    stop(paused);
    change(mode);
    requestAnimationFrame(tick);
  })
  .catch((e) => {
    get('#loading').textContent = 'Could not load the portfolio media. Please reload this page.';
    console.error(e);
  });
