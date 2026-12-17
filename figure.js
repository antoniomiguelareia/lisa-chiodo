// Draws the figure from a pose. No UI in here, so the real website can reuse it later.
(() => {
  const f = (n) => Math.round(n * 10) / 10;
  const rad = (d) => (d * Math.PI) / 180;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const len = (a) => Math.hypot(a[0], a[1]) || 1e-6;

  // ---- Limbs: straight tapered pieces with chopped corners, like folded paper ----
  const poly = (pts) => {
    let area = 0;
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; });
    if (area < 0) pts = [...pts].reverse(); // same direction everywhere, so overlaps stay solid
    return 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z';
  };
  const disc = ([x, y], r) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`;

  // Where the two outer edges of a bend would cross (null on the inside of the bend, or if it would be a long spike)
  function meet(a, u, b, v, w) {
    const k = u[0] * v[1] - u[1] * v[0]; if (Math.abs(k) < 1e-6) return null;
    const t = ((b[0] - a[0]) * v[1] - (b[1] - a[1]) * v[0]) / k;
    return t > 0 && t * len(u) < w * 1.5 ? [a[0] + u[0] * t, a[1] + u[1] * t] : null;
  }

  // corner: 0 = chopped bend, 1 = sharp point. start: 'round' or 'square' cap.
  function limb(pts, widths, { start = 'round', roundEnd = false, corner = 0 } = {}) {
    const d = [], sides = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], v = sub(b, a), l = len(v), n = [-v[1] / l, v[0] / l];
      const at = (p, w, s) => [p[0] + (n[0] * w * s) / 2, p[1] + (n[1] * w * s) / 2];
      const s = { a1: at(a, widths[i], 1), a2: at(a, widths[i], -1), b1: at(b, widths[i + 1], 1), b2: at(b, widths[i + 1], -1) };
      sides.push(s);
      d.push(poly([s.a1, s.b1, s.b2, s.a2]));
    }
    for (let i = 1; i < pts.length - 1; i++) {
      for (const [o1, o2] of [[sides[i - 1].b1, sides[i].a1], [sides[i - 1].b2, sides[i].a2]]) {
        const tip = corner && meet(o1, sub(pts[i], pts[i - 1]), o2, sub(pts[i], pts[i + 1]), widths[i]);
        const to = (o) => [o[0] + (tip[0] - o[0]) * corner, o[1] + (tip[1] - o[1]) * corner];
        d.push(poly(tip ? [pts[i], o1, to(o1), to(o2), o2] : [pts[i], o1, o2]));
      }
    }
    if (start === 'round') d.push(disc(pts[0], widths[0] / 2));
    if (start === 'square') {
      const v = sub(pts[0], pts[1]), k = widths[0] / 2 / len(v), s = sides[0], off = (q) => [q[0] + v[0] * k, q[1] + v[1] * k];
      d.push(poly([s.a1, off(s.a1), off(s.a2), s.a2]));
    }
    if (roundEnd) d.push(disc(pts.at(-1), widths.at(-1) / 2));
    return d.join('');
  }

  // A thin sliver of background by each bend, like the creases in the original drawing
  function crease(a, k, b, w) {
    const u = sub(a, k), v = sub(b, k), lu = len(u), lv = len(v);
    const m = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv], lm = len(m);
    if (lm < 0.35) return '';
    const s = [m[0] / lm, m[1] / lm], p = (dist, along, d, l) => [k[0] + s[0] * dist * w + (d[0] / l) * along * w, k[1] + s[1] * dist * w + (d[1] / l) * along * w];
    return poly([p(0.12, 0, u, lu), p(0.06, 0.75, u, lu), p(0.2, 0.1, u, lu)]);
  }

  // ---- Lettering: an alphabet in the style of the original trouser text and logo ----
  // Each letter is a list of strokes in a 0-1 box. "o" closes a stroke, "s" keeps its corners sharp.
  const G = {
    A: [['s', [.78, 1], [0, 1], [.5, 0], [1, 1]]], B: [['o', [0, 0], [.92, 0], [.92, .5], [0, .5]], ['o', [0, .5], [1, .5], [1, 1], [0, 1]]],
    C: [['', [1, 0], [0, 0], [0, 1], [1, 1]]], D: [['', [0, 0], [1, 0], [1, 1], [0, 1]]],
    E: [['', [1, 0], [0, 0], [0, 1], [1, 1]], ['', [0, .5], [.9, .5]]], F: [['', [1, 0], [0, 0], [0, 1]], ['', [0, .5], [.9, .5]]],
    G: [['', [1, 0], [0, 0], [0, 1], [1, 1], [1, .5], [.45, .5]]], H: [['', [0, 0], [0, 1]], ['', [1, 0], [1, 1]], ['', [0, .5], [1, .5]]],
    I: [['', [.5, 0], [.5, 1]]], J: [['', [1, 0], [1, 1], [0, 1], [0, .65]]], K: [['', [0, 0], [0, 1]], ['s', [1, 0], [.25, .5], [1, 1]], ['', [0, .5], [.3, .5]]],
    L: [['', [0, 0], [0, 1], [1, 1]]], M: [['', [0, 1], [0, 0], [1, 0], [1, 1]], ['', [.5, 0], [.5, 1]]], N: [['', [0, 1], [0, 0], [1, 0], [1, 1]]],
    O: [['o', [0, 0], [1, 0], [1, 1], [0, 1]]], P: [['', [0, 1], [0, 0], [1, 0], [1, .6], [0, .6]]], Q: [['o', [0, 0], [1, 0], [1, 1], [0, 1]], ['', [.65, .65], [1.05, 1.15]]],
    R: [['', [0, 1], [0, 0], [1, 0], [1, .55], [0, .55]], ['', [.55, .55], [1, 1]]], S: [['', [1, 0], [0, 0], [0, .5], [1, .5], [1, 1], [0, 1]]],
    T: [['', [0, 0], [1, 0]], ['', [.5, 0], [.5, 1]]], U: [['', [0, 0], [0, 1], [1, 1], [1, 0]]], V: [['s', [0, 0], [.5, 1], [1, 0]]],
    W: [['', [0, 0], [0, 1], [1, 1], [1, 0]], ['', [.5, 0], [.5, 1]]], X: [['', [0, 0], [1, 1]], ['', [1, 0], [0, 1]]],
    Y: [['', [0, 0], [0, .5], [1, .5]], ['', [1, 0], [1, 1], [0, 1]]], Z: [['s', [0, 0], [1, 0], [0, 1], [1, 1]]],
    0: [['o', [0, 0], [1, 0], [1, 1], [0, 1]], ['', [.4, .5], [.6, .5]]], 1: [['s', [.2, .2], [.5, 0], [.5, 1]]], 2: [['', [0, 0], [1, 0], [1, .5], [0, .5], [0, 1], [1, 1]]],
    3: [['', [0, 0], [1, 0], [1, 1], [0, 1]], ['', [.2, .5], [1, .5]]], 4: [['', [0, 0], [0, .6], [1, .6]], ['', [1, 0], [1, 1]]], 5: [['', [1, 0], [0, 0], [0, .5], [1, .5], [1, 1], [0, 1]]],
    6: [['', [1, 0], [0, 0], [0, 1], [1, 1], [1, .5], [0, .5]]], 7: [['', [0, 0], [1, 0], [1, 1]]], 8: [['o', [0, 0], [1, 0], [1, 1], [0, 1]], ['', [0, .5], [1, .5]]],
    9: [['', [0, 1], [1, 1], [1, 0], [0, 0], [0, .5], [1, .5]]], '!': [['', [.5, 0], [.5, .65]], ['', [.5, .85], [.5, 1.05]]], '?': [['', [0, 0], [1, 0], [1, .5], [.5, .5], [.5, .7]], ['', [.5, .87], [.5, 1.05]]],
    '.': [['', [.5, .85], [.5, 1.05]]], '-': [['', [.1, .5], [.9, .5]]], "'": [['', [.5, 0], [.5, .25]]], '/': [['', [0, 1], [1, 0]]],
  };
  const narrow = new Set(['I', '1', '!', '.', "'"]);

  function stroke([mode, ...raw], w, h) {
    const p = raw.map(([x, y]) => [x * w, y * h]), o = mode === 'o', r0 = mode === 's' ? 0 : Math.min(w, h) * 0.36;
    const n = p.length, cut = [];
    for (let i = 0; i < n; i++) {
      const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n];
      if (!o && (i === 0 || i === n - 1)) { cut.push([b, b, b]); continue; }
      const u = sub(a, b), v = sub(c, b), r = Math.min(r0, len(u) / 2, len(v) / 2);
      cut.push([[b[0] + (u[0] / len(u)) * r, b[1] + (u[1] / len(u)) * r], b, [b[0] + (v[0] / len(v)) * r, b[1] + (v[1] / len(v)) * r]]);
    }
    const P = (q) => `${f(q[0])} ${f(q[1])}`;
    return cut.map(([s, c, e], i) => `${i ? 'L' : 'M'}${P(s)}Q${P(c)} ${P(e)}`).join('') + (o ? 'Z' : '');
  }

  function lettering(word, a, b, wa, wb, size, flip, skip) {
    const chars = [...(word || '').toUpperCase()].filter((c) => G[c] || c === ' ');
    if (!chars.length) return '';
    if (skip) { const t = skip / len(sub(b, a)); a = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
    const v = sub(b, a), l = len(v), h = ((wa + wb) / 2) * 0.46 * size, gap = h * 0.3;
    const units = chars.reduce((t, c) => t + (c === ' ' ? 0.5 : narrow.has(c) ? 0.2 : 1), 0);
    const w = Math.max(h * 0.35, Math.min(h * 1.45, (l * 0.86 - gap * (chars.length - 1)) / units));
    let x = -(w * units + gap * (chars.length - 1)) / 2, d = '';
    for (const c of chars) {
      const cw = w * (c === ' ' ? 0.5 : narrow.has(c) ? 0.2 : 1);
      if (c !== ' ') d += G[c].map((s) => `<path d="${stroke(s, cw, h)}" transform="translate(${f(x)} ${f(-h / 2)})"/>`).join('');
      x += cw + gap;
    }
    const ang = (Math.atan2(v[1], v[0]) * 180) / Math.PI + (flip ? 180 : 0);
    return `<g fill="none" stroke="#000" stroke-width="${f(h * 0.17)}" transform="translate(${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}) rotate(${f(ang)})">${d}</g>`;
  }

  // ---- Original artwork pieces ----
  const place = (name, p, q) => { // where a point of the artwork lands on the stage
    const A = window.PARTS[name].anchor, x = (q[0] - A[0]) * p.s * (p.flip ? -1 : 1), y = (q[1] - A[1]) * p.s, c = Math.cos(rad(p.r)), s = Math.sin(rad(p.r));
    return [p.x + x * c - y * s, p.y + x * s + y * c];
  };
  const image = (name, p, src) => {
    const P = window.PARTS[name];
    return `<image data-part="${name}" href="${src ?? P.src}" width="${P.w}" height="${P.h}" transform="translate(${f(p.x)} ${f(p.y)}) rotate(${f(p.r)}) scale(${p.flip ? -p.s : p.s} ${p.s}) translate(${-P.anchor[0]} ${-P.anchor[1]})"/>`;
  };

  // The rotation at which a piece continues its limb in a straight line, as in the original drawing
  const GRAIN = { hand: -29, bootA: 90, bootB: 135 }, PREV = { hand: 'elbow', bootA: 'kneeA', bootB: 'kneeB' };
  function straight(p, n) {
    const a = p[PREV[n]], b = p[n], dir = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI, r = dir - (b.flip ? 180 - GRAIN[n] : GRAIN[n]);
    return Math.round((((r + 180) % 360) + 360) % 360 - 180);
  }

  // Returns SVG markup for two layers: "back" goes behind the content panel, "front" goes over it.
  function drawFigure(p, id = 'fig') {
    const xy = (o) => [o.x, o.y], shoulder = place('bust', p.bust, window.PARTS.bust.shoulder);
    const arm = limb([shoulder, xy(p.elbow), xy(p.hand)], p.arm.w, { roundEnd: true, corner: p.arm.corner });
    const torso = limb([xy(p.bust), xy(p.waist), xy(p.hip)], p.torso.w, { corner: p.torso.corner });
    const legPts = (k) => [xy(p.hip), xy(p['knee' + k]), xy(p['boot' + k])];
    const A = legPts('A'), B = legPts('B'), legA = limb(A, p.legA.w, { start: p.squareHip ? 'square' : 'round', corner: p.legA.corner }), legB = limb(B, p.legB.w, { corner: p.legB.corner });
    const word = (l, pts) => [0, 1].map((i) => lettering(l.words[i], pts[i], pts[i + 1], l.w[i], l.w[i + 1], l.size, l.flip, i ? 0 : l.w[0] * 0.55)).join(''); // [thigh, shin]
    const line = p.line ?? 8, cut = (d) => (line ? `<path d="${d}"/>` : ''); // line 0: one solid body, no gaps or creases
    const gap = (d) => !line ? '' : `<path d="${d}" fill="#000" stroke="#000" stroke-width="${line * 2}" stroke-linejoin="round"/>`;
    const R = `x="-2000" y="-2000" width="${p.w + 4000}" height="${p.h + 4000}"`;
    const mask = (n, inner) => `<mask id="${id}-${n}" maskUnits="userSpaceOnUse" ${R}><rect ${R} fill="#fff"/>${inner}</mask>`;
    // the artwork is black; any other ink colour is laid over its shape
    const ink = p.ink ?? '#000000', tint = ink === '#000000' ? '' : `<filter id="${id}-ink" filterUnits="userSpaceOnUse" x="0" y="0" width="${p.w}" height="${p.h}" color-interpolation-filters="sRGB"><feFlood flood-color="${ink}"/><feComposite in2="SourceAlpha" operator="in"/></filter>`;
    const inked = (g) => (tint ? `<g filter="url(#${id}-ink)">${g}</g>` : g);
    const defs = `<defs>${tint}${mask('b', gap(legA) + gap(torso) + (line ? '' : word(p.legA, A)))}${mask('bw', word(p.legB, B) + cut(crease(...B, p.legB.w[1])))}${mask('a', gap(torso))}${mask('aw', word(p.legA, A) + cut(crease(...A, p.legA.w[1])))}${mask('arm', cut(crease(shoulder, xy(p.elbow), xy(p.hand), p.arm.w[1])))}</defs>`;
    return {
      defs,
      // her solid outline (front layer only), to put the background colour behind her. The limbs are a hair smaller, so no seam shows where they cross the back leg
      behind: `<path d="${legB}"/>${image('bootB', p.bootB, window.SHAPES.bootB)}`, // the back leg's outline
      solid: `<path d="${legA}${torso}${arm}" stroke="#000" stroke-width="3"/>${['bootA', 'bust', 'hand'].map((n) => image(n, p[n], window.SHAPES[n])).join('')}`,
      back: inked(`<g mask="url(#${id}-b)"><g mask="url(#${id}-bw)"><path d="${legB}"/></g>${image('bootB', p.bootB)}</g>`),
      front: inked(`<g mask="url(#${id}-a)"><g mask="url(#${id}-aw)"><path d="${legA}"/></g>${image('bootA', p.bootA)}</g><path d="${torso}"/><g mask="url(#${id}-arm)"><path d="${arm}"/></g>${image('bust', p.bust)}${image('hand', p.hand)}`),
    };
  }
  // The space between her limbs below "top", as a polygon whose edges run parallel to them, "gap" away.
  // Where no limb closes the bottom (the phone pose), it ends at "bottom". Returns null if there isn't enough room.
  function inside(p, top, bottom, gap) {
    const xy = (o) => [o.x, o.y], hip = xy(p.hip), c = [p.w / 2, (top + bottom) / 2];
    const limbs = [[xy(p.waist), hip, p.torso.w[1], p.torso.w[2]]];
    for (const k of ['A', 'B']) { const w = p['leg' + k].w, knee = xy(p['knee' + k]); limbs.push([hip, knee, w[0], w[1]], [knee, xy(p['boot' + k]), w[1], w[2]]); }
    const used = limbs.filter(([a, b]) => (a[1] + b[1]) / 2 > top);
    const floor = used.some(([a, b]) => Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) && (a[1] + b[1]) / 2 > c[1]);
    let out = [[0, top], [p.w, top], [p.w, floor ? p.h : bottom], [0, floor ? p.h : bottom]];
    for (const [a, b, wa, wb] of used) {
      const v = sub(b, a), l = len(v); let n = [-v[1] / l, v[0] / l];
      if (n[0] * (c[0] - a[0]) + n[1] * (c[1] - a[1]) < 0) n = [-n[0], -n[1]]; // towards the middle
      const q = [a[0] + n[0] * (wa / 2 + gap), a[1] + n[1] * (wa / 2 + gap)], e = [b[0] + n[0] * (wb / 2 + gap), b[1] + n[1] * (wb / 2 + gap)], d = sub(e, q);
      const s = Math.sign(d[0] * (c[1] - q[1]) - d[1] * (c[0] - q[0])), side = (z) => s * (d[0] * (z[1] - q[1]) - d[1] * (z[0] - q[0]));
      out = out.flatMap((z, i) => { // keep the part on the inner side of this limb
        const y = out[(i + 1) % out.length], f0 = side(z), f1 = side(y), x = [z[0] + (y[0] - z[0]) * f0 / (f0 - f1), z[1] + (y[1] - z[1]) * f0 / (f0 - f1)];
        return f0 >= 0 ? (f1 >= 0 ? [z] : [z, x]) : f1 >= 0 ? [x] : [];
      });
    }
    if (out.length < 3) return null;
    const m = measure(out);
    return m.box.r - m.box.x < p.w * .3 || m.box.b - m.box.y < p.h * .2 ? null : m;
  }
  // A window shape placed by hand: the four corners, then (optionally) the point where the bottom edge bends
  const byHand = ([tl, tr, br, bl, bend]) => measure(bend ? [tl, tr, br, bend, bl] : [tl, tr, br, bl], [tl, tr, br, bl]);
  // Corners (top left, top right, bottom right, bottom left), the bend in the bottom edge if there is one, bounding box, and how far each side leans into it
  function measure(points, known) {
    const X = points.map((z) => z[0]), Y = points.map((z) => z[1]), box = { x: Math.min(...X), y: Math.min(...Y), r: Math.max(...X), b: Math.max(...Y) };
    const most = (f) => points.reduce((m, z) => (f(z) > f(m) ? z : m));
    const corners = known ?? [most((z) => -z[0] - z[1]), most((z) => z[0] - z[1]), most((z) => z[0] + z[1]), most((z) => z[1] - z[0])], [tl, tr, br, bl] = corners;
    const bend = points.filter((z) => !corners.includes(z) && z[1] > (box.y + box.b) / 2)[0] ?? null;
    const top = box.r - tr[0], end = box.r - br[0], right = Math.max(top, end);
    return { points, corners, bend, box, lean: { l: Math.max(tl[0], bl[0]) - box.x, r: right, b: box.b - Math.min(br[1], bl[1], bend ? bend[1] : Infinity), u: Math.max(tl[1], tr[1]) - box.y, head: top * .88 + end * .12 - right, slant: Math.max(0, (end - top) * .88) } };
  }
  window.Figure = { drawFigure, place, straight, inside, byHand };
})();
