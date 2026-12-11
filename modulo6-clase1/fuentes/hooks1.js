/* ===========================================
   MÓDULO 6 · CLASE 1 · DATOS Y AYUDAS
   D sale de preparar_presentacion.py:
     D.o   la onda (datos de ejemplo): los puntos y lo que predice cada red entrenada en Keras
     D.p   la diabetes: la tabla, la red base, la red grande, la parada temprana y los modelos del módulo 3
   Animaciones por pasos: los elementos con clase .stK aparecen en el paso K
   y los .hastaK desaparecen después del paso K (CSS de la plantilla).
   =========================================== */
const GRIS = '#8C7F84', VERDE = '#15803D', AZUL = '#1D4ED8', NAR = '#C2410C', TINTA = '#1C1416', TENUE = '#5E5357', UDLA = '#98002A', APAGADO = '#B9ADB2', BARRA = '#CFC4C8', PIZARRA = '#5F6B7A';
const coma = v => String(v).replace('.', ',').replace('-', '−');
const F = (w, s, c) => `font:${w} ${s}px "IBM Plex Sans";fill:${c || TINTA}`;
const FM = (w, s, c) => `font:${w} ${s}px "IBM Plex Mono";fill:${c || TINTA}`;
const FD = (s, c) => `font:800 ${s}px "Big Shoulders Display";fill:${c || UDLA}`;
const fmm = (v, d) => { const s = fmt(v, d); return /^-0(,0+)?$/.test(s) ? s.slice(1) : s.replace('-', '−'); };
function T(svg, x, y, txt, st, anchor, cls) { const a = { x, y, 'text-anchor': anchor || 'middle', style: st }; if (cls) a.class = cls; const t = S('text', a, svg); t.textContent = txt; return t; }
function lienzo(host, W, H) { host.innerHTML = ''; return S('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'chart' }, host); }
function flecha(svg, id, col) { const defs = S('defs', {}, svg), mk = S('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs); S('path', { d: 'M0 0 L10 5 L0 10 z', fill: col }, mk); }
function leyenda(svg, x, y, items, fs) { fs = fs || 24; let lx = x; items.forEach(([t, col]) => { S('circle', { cx: lx + fs * .45, cy: y - fs * .32, r: fs * .45, fill: col }, svg); const e = T(svg, lx + fs * 1.25, y, t, F(600, fs), 'start'); lx += fs * 1.25 + e.getBBox().width + 30; }); }
/* Un marco con sus ejes: devuelve las escalas X e Y */
function ejes(svg, o) {
  const m = o.m, iw = o.W - m.l - m.r, ih = o.H - m.t - m.b, X = v => m.l + (v - o.x0) / (o.x1 - o.x0) * iw, Y = v => m.t + (1 - (v - o.y0) / (o.y1 - o.y0)) * ih;
  S('rect', { x: m.l, y: m.t, width: iw, height: ih, fill: '#FCFAFA', stroke: '#DCD0D4', 'stroke-width': 2 }, svg);
  (o.yticks || []).forEach(t => { S('line', { x1: m.l, x2: m.l + iw, y1: Y(t), y2: Y(t), stroke: '#EEE6E9', 'stroke-width': 1.5 }, svg); T(svg, m.l - 12, Y(t) + 7, (o.yfmt || coma)(t), FM(500, o.fs || 21, TENUE), 'end'); });
  (o.xticks || []).forEach(t => { S('line', { x1: X(t), x2: X(t), y1: m.t + ih, y2: m.t + ih + 8, stroke: TENUE, 'stroke-width': 2 }, svg); T(svg, X(t), m.t + ih + 34, (o.xfmt || coma)(t), FM(500, o.fs || 21, TENUE)); });
  if (o.xlabel) T(svg, m.l + iw / 2, o.H - 8, o.xlabel, F(500, 23, TENUE));
  if (o.ylabel) T(svg, m.l, m.t - 14, o.ylabel, F(500, 23, TENUE), 'start');
  return { X, Y, iw, ih, m };
}
const camino = (xs, ys, X, Y) => xs.map((x, i) => (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(ys[i]).toFixed(1)).join('');
/* Avisa cada vez que cambia el paso de una lámina, y una vez al empezar */
function alPaso(slide, fn) { let antes = null; const ver = () => { const p = +(slide.dataset.step || 0); if (p !== antes) { const a = antes; antes = p; fn(p, a); } }; new MutationObserver(ver).observe(slide, { attributes: true, attributeFilter: ['data-step'] }); ver(); }
function autoPasos(slide, sel, ms) {
  if (slide._auto) return; slide._auto = true;
  let reloj = null, manual = false, estaba = false;
  const bs = () => Array.from(slide.querySelectorAll(sel + ' button')), activa = () => slide.classList.contains('active');
  slide.addEventListener('click', e => { if (e.isTrusted && e.target.closest(sel)) { manual = true; clearTimeout(reloj); } }, true);
  const correr = () => {
    clearTimeout(reloj); manual = false; let k = 0;
    if (bs()[0]) bs()[0].click();
    const sig = () => { if (manual || !activa()) return; k++; const b = bs(); if (k < b.length) { b[k].click(); reloj = setTimeout(sig, ms); } };
    reloj = setTimeout(sig, ms * .6);
  };
  const ver = () => { const a = activa(); if (a && !estaba) correr(); if (!a) clearTimeout(reloj); estaba = a; };
  new MutationObserver(ver).observe(slide, { attributes: true, attributeFilter: ['class'] });
  setTimeout(ver, 60);
}

/* Llena los elementos con data-v="clave" con el texto de V[clave] */
function llenar(raiz, V) { raiz.querySelectorAll('[data-v]').forEach(e => { if (V[e.dataset.v] !== undefined) e.textContent = V[e.dataset.v]; }); }
const suma = a => a.reduce((s, v) => s + v, 0);

/* ---------- Ayudas de esta clase ---------- */
/* Un grupo recortado al marco de los ejes: lo que se dibuje dentro no se sale del gráfico */
let _clip = 0;
function dentro(svg, e) { const id = 'cl' + (++_clip), cp = S('clipPath', { id }, S('defs', {}, svg)); S('rect', { x: e.m.l, y: e.m.t, width: e.iw, height: e.ih }, cp); return S('g', { 'clip-path': `url(#${id})` }, svg); }
/* Un texto con borde blanco, para que se lea encima de puntos y líneas */
function rotulo(svg, x, y, txt, st, anchor) { const t = T(svg, x, y, txt, st + ';paint-order:stroke;stroke:#fff;stroke-width:7px;stroke-linejoin:round', anchor); return t; }
/* La onda: los 300 puntos de ejemplo sobre sus ejes. Devuelve el lienzo, las escalas y el grupo recortado */
function ondaBase(host, W, H, o) {
  o = o || {};
  const svg = lienzo(host, W, H), e = ejes(svg, { W, H, m: o.m || { l: 70, r: 20, t: 44, b: 72 }, x0: -3.2, x1: 3.2, y0: o.y0 === undefined ? -1.7 : o.y0, y1: o.y1 === undefined ? 1.7 : o.y1, xticks: [-3, -2, -1, 0, 1, 2, 3], yticks: o.yticks || [-1, 0, 1], xlabel: o.xlabel === undefined ? 'x' : o.xlabel, ylabel: o.ylabel === undefined ? 'respuesta' : o.ylabel, fs: o.fs });
  const g = dentro(svg, e);
  D.o.x.forEach((x, i) => S('circle', { cx: e.X(x).toFixed(1), cy: e.Y(D.o.y[i]).toFixed(1), r: o.r || 4.5, fill: o.col || APAGADO, opacity: o.op || .8 }, g));
  return { svg, e, g };
}
const linea = (g, xs, ys, e, col, w, extra) => S('path', Object.assign({ d: camino(xs, ys, e.X, e.Y), stroke: col, 'stroke-width': w || 5, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, extra || {}), g);
/* El R² de unas predicciones contra las respuestas reales */
const r2de = (ys, ps) => { const m = mean(ys); let a = 0, b = 0; ys.forEach((y, i) => { a += (y - ps[i]) ** 2; b += (y - m) ** 2; }); return 1 - a / b; };
/* Recorta un polígono con una recta: deja la parte donde nx·x + ny·y ≥ c. Devuelve el polígono y los puntos del corte */
function recortar(pol, nx, ny, c) {
  const f = q => q[0] * nx + q[1] * ny - c, out = [], corte = [];
  pol.forEach((a, i) => { const b = pol[(i + 1) % pol.length], fa = f(a), fb = f(b); if (fa >= 0) out.push(a); if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb), q = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; out.push(q); corte.push(q); } });
  return { pol: out, corte };
}
/* Llama a fn(segundos) en cada cuadro mientras la lámina esté en pantalla */
function animar(slide, fn) {
  let id = null, t0 = null;
  const tick = now => { if (!slide.classList.contains('active')) { id = null; return; } if (t0 === null) t0 = now; fn((now - t0) / 1000); id = requestAnimationFrame(tick); };
  const ver = () => { if (slide.classList.contains('active') && id === null) id = requestAnimationFrame(tick); };
  new MutationObserver(ver).observe(slide, { attributes: true, attributeFilter: ['class'] }); setTimeout(ver, 60);
}
/* Los controles deslizantes sueltan el foco al terminar, para que las flechas sigan pasando láminas */
function deslizar(ctl, fn) { ctl.oninput = fn; ctl.onchange = () => ctl.blur(); }

/* ===========================================
   HOOKS: lo que se dibuja al entrar a cada lámina (data-hook="nombre").
   Están repartidos en varios archivos; cada uno agrega los suyos.
   =========================================== */
const HOOKS = {};
Object.assign(HOOKS, {
  /* Portada: los puntos de la onda y la curva que aprendió la red de ocho neuronas */
  cover(slide) {
    const W = 1150, H = 290, svg = lienzo(slide.querySelector('#coverChart'), W, H), O = D.o;
    const X = v => 20 + (v + 3) / 6 * (W - 40), Y = v => H / 2 - v * 92;
    O.x.forEach((x, i) => S('circle', { cx: X(x).toFixed(1), cy: Y(O.y[i]).toFixed(1), r: 4.5, fill: APAGADO, class: 'pop', style: `--k:${i}` }, svg));
    S('path', { d: camino(O.rej, O.activ.relu.curva, X, Y), stroke: UDLA, 'stroke-width': 6, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', pathLength: 1, class: 'traza', style: 'animation-delay:1.5s' }, svg);
  },

  /* La onda y la mejor recta */
  ondaRecta(slide) {
    const { svg, e, g } = ondaBase(slide.querySelector('#orHost'), 880, 620), O = D.o;
    linea(g, O.rej, O.recta.curva, e, TINTA, 5, { pathLength: 1, class: 'traza' });
    rotulo(svg, e.X(2.2), e.Y(O.recta.curva[104]) - 30, 'la mejor recta', F(600, 25));
    llenar(slide, { n: fmt(O.x.length), r2: fmt(O.recta.r2, 2) });
  },
});
