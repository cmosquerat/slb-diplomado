/* ===========================================
   MÓDULO 5 · CLASE 1 · AYUDAS DE DIBUJO
   Esta clase no usa cifras calculadas: D queda vacío.
   =========================================== */
if (!D.out) D.out = {};
const GRIS = '#8C7F84', VERDE = '#15803D', AZUL = '#1D4ED8', NAR = '#C2410C', TINTA = '#1C1416', TENUE = '#5E5357', UDLA = '#98002A', APAGADO = '#B9ADB2', BARRA = '#CFC4C8', PIZARRA = '#5F6B7A';
/* Diez colores para diez clases: se distinguen entre sí sobre fondo claro */
const DIEZ = ['#1D4ED8', '#C2410C', '#15803D', '#98002A', '#7C3AED', '#0E7490', '#B45309', '#DB2777', '#4D7C0F', '#475569'];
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
/* Avisa cada vez que cambia el paso de una lámina, y una vez al empezar */
function alPaso(slide, fn) { let antes = null; const ver = () => { const p = +(slide.dataset.step || 0); if (p !== antes) { const a = antes; antes = p; fn(p, a); } }; new MutationObserver(ver).observe(slide, { attributes: true, attributeFilter: ['data-step'] }); ver(); }
/* Llena los elementos con data-v="clave" con el texto de V[clave] */
function llenar(raiz, V) { raiz.querySelectorAll('[data-v]').forEach(e => { if (V[e.dataset.v] !== undefined) e.textContent = V[e.dataset.v]; }); }
const suma = a => a.reduce((s, v) => s + v, 0);
/* Un grupo recortado al marco de los ejes: lo que se dibuje dentro no se sale del gráfico */
let _clip = 0;
function dentro(svg, e) { const id = 'cl' + (++_clip), cp = S('clipPath', { id }, S('defs', {}, svg)); S('rect', { x: e.m.l, y: e.m.t, width: e.iw, height: e.ih }, cp); return S('g', { 'clip-path': `url(#${id})` }, svg); }
/* Un texto con borde blanco, para que se lea encima de puntos y líneas */
function rotulo(svg, x, y, txt, st, anchor) { return T(svg, x, y, txt, st + ';paint-order:stroke;stroke:#fff;stroke-width:7px;stroke-linejoin:round', anchor); }
/* Llama a fn(segundos) en cada cuadro mientras la lámina esté en pantalla */
function animar(slide, fn) {
  let id = null, t0 = null;
  const tick = now => { if (!slide.classList.contains('active')) { id = null; t0 = null; return; } if (t0 === null) t0 = now; fn((now - t0) / 1000); id = requestAnimationFrame(tick); };
  const ver = () => { if (slide.classList.contains('active') && id === null) id = requestAnimationFrame(tick); };
  new MutationObserver(ver).observe(slide, { attributes: true, attributeFilter: ['class'] }); setTimeout(ver, 60);
}
/* Los controles deslizantes sueltan el foco al terminar, para que las flechas sigan pasando láminas */
function deslizar(ctl, fn) { ctl.oninput = fn; ctl.onchange = () => ctl.blur(); }
/* Barras horizontales: una por fila [nombre, valor, color, nota]. o.max es el tope de la escala */
function barrasH(host, W, filas, o) {
  o = o || {};
  const paso = o.paso || 92, alto = o.alto || 44, fs = o.fs || 28, x0 = o.x0 === undefined ? 380 : o.x0, H = (o.t || 10) + filas.length * paso, svg = lienzo(host, W, H), ancho = W - x0 - (o.r || 150), tope = o.max || Math.max(...filas.map(f => f[1]));
  filas.forEach(([nom, v, col, nota], i) => {
    const y = (o.t || 10) + i * paso, w = Math.max(v / tope * ancho, 4);
    T(svg, x0 - 18, y + alto / 2 + fs * .34, nom, F(600, fs), 'end');
    if (nota) T(svg, x0 - 18, y + alto / 2 + fs * .34 + 30, nota, F(500, fs - 7, TENUE), 'end');
    S('rect', { x: x0, y, width: ancho, height: alto, rx: 6, fill: '#F3EDEF' }, svg);
    S('rect', { x: x0, y, width: w, height: alto, rx: 6, fill: col || BARRA, class: 'crece', style: `--k:${i}` }, svg);
    T(svg, x0 + w + 14, y + alto / 2 + fs * .36, (o.vfmt || (q => fmt(q, 3)))(v), FM(700, fs + 2, col && col !== BARRA ? col : TINTA), 'start', 'entra');
  });
  if (o.marca !== undefined) { const x = x0 + o.marca / tope * ancho; S('line', { x1: x, x2: x, y1: 0, y2: H - 6, stroke: TINTA, 'stroke-width': 3, 'stroke-dasharray': '8 7' }, svg); rotulo(svg, x + 10, H - 10, o.marcaTxt || '', F(600, 22, TINTA), 'start'); }
  return svg;
}

/* ===========================================
   HOOKS: lo que se dibuja al entrar a cada lámina (data-hook="nombre").
   Están repartidos en varios archivos; cada uno agrega los suyos.
   =========================================== */
const HOOKS = {};

