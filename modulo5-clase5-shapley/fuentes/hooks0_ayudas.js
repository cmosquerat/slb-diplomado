/* ===========================================
   AYUDAS DE DIBUJO DE ESTA CLASE
   =========================================== */
/* Con ?rapido en la dirección, lo que se escribe solo aparece de una vez (para revisar las láminas) */
const RAPIDO = location.search.includes('rapido');
const COLOR_MARCA = { claude: '#D97757', anthropic: '#191919', openai: '#111111', googlegemini: '#4E7FE8', github: '#181717', visualstudiocode: '#007ACC', linux: '#1C1416', googlecolab: '#E8A200', streamlit: '#FF4B4B', python: '#3776AB', tensorflow: '#FF6F00', keras: '#D00000', githubcopilot: '#111111', cursor: '#111111', google: '#4285F4', stackoverflow: '#F58025', html5: '#E34F26', microsoft: '#5E5E5E', ubuntu: '#E95420', gnubash: '#3E474A', alibabacloud: '#FF6A00', gradio: '#F97316', fastapi: '#009688', docker: '#2496ED', mlflow: '#0194E2' };
/* Una caja con texto centrado. o: {x, y, w, h, lineas, fs, fill, stroke, titulo (la primera línea en negrita), color, cls} */
function caja(g, o) {
  const a = o.cls ? { class: o.cls } : {}, grp = S('g', a, g), fs = o.fs || 28, n = o.lineas.length;
  S('rect', { x: o.x, y: o.y, width: o.w, height: o.h, rx: o.rx === undefined ? 14 : o.rx, fill: o.fill || '#fff', stroke: o.stroke || PIZARRA, 'stroke-width': o.sw || 3 }, grp);
  const y0 = o.y + o.h / 2 - (n - 1) * fs * 0.62 + fs * 0.36;
  o.lineas.forEach((t, i) => {
    const neg = i === 0 && o.titulo !== false;
    T(grp, o.x + o.w / 2, y0 + i * fs * 1.24, t, F(neg ? 700 : 500, neg ? fs : fs - 3, neg ? (o.color || TINTA) : TENUE));
  });
  return grp;
}
/* Una flecha recta. o: {col, w, cls, dash, sin (sin punta)} */
function fl(g, x1, y1, x2, y2, o) {
  o = o || {};
  const a = { x1, y1, x2, y2, stroke: o.col || PIZARRA, 'stroke-width': o.w || 4 };
  if (!o.sin) a['marker-end'] = mk(g, o.id || 'flP');
  if (o.cls) a.class = o.cls;
  if (o.dash) a['stroke-dasharray'] = o.dash;
  return S('line', a, g);
}
/* Un grupo que aparece en el paso k (k = 0: siempre visible) */
const paso = (svg, k) => S('g', k ? { class: 'st' + k } : {}, svg);
/* Una ventana: terminal (fondo oscuro) o navegador/editor (fondo claro). lineas: [texto, color, paso] */
function ventana(g, x, y, w, h, titulo, tipo, lineas, fs) {
  fs = fs || 26;
  const osc = tipo === 'term', grp = S('g', {}, g);
  S('rect', { x, y, width: w, height: h, rx: 12, fill: osc ? '#1E2430' : '#fff', stroke: osc ? '#1E2430' : PIZARRA, 'stroke-width': 3 }, grp);
  S('rect', { x, y, width: w, height: 46, rx: 12, fill: osc ? '#2E3544' : '#EEF2F5' }, grp);
  S('rect', { x, y: y + 30, width: w, height: 16, fill: osc ? '#2E3544' : '#EEF2F5' }, grp);
  [0, 1, 2].forEach(i => S('circle', { cx: x + 26 + i * 26, cy: y + 23, r: 8, fill: ['#E06C75', '#E5C07B', '#98C379'][i] }, grp));
  T(grp, x + w / 2, y + 31, titulo, (osc ? FM(500, 20, '#C9D1DC') : F(600, 21, TENUE)));
  (lineas || []).forEach(([t, c, k], i) => {
    const e = T(grp, x + 22, y + 46 + 22 + fs + i * fs * 1.45, t, (osc ? FM(500, fs, c || '#E6EDF3') : F(500, fs, c || TINTA)) + ';white-space:pre', 'start');
    if (k) e.setAttribute('class', 'st' + k);
  });
  return grp;
}
/* Las puntas de flecha de cada lámina */
function puntas(svg) { const p = '_' + (++_clip); svg.dataset.p = p; flecha(svg, 'flP' + p, PIZARRA); flecha(svg, 'flR' + p, UDLA); flecha(svg, 'flA' + p, AZUL); flecha(svg, 'flV' + p, VERDE); flecha(svg, 'flN' + p, NAR); }
/* La punta de flecha de la lámina: cada dibujo tiene las suyas, para que no se mezclen entre láminas */
const mk = (g, id) => `url(#${id}${(g.ownerSVGElement || g).dataset.p || ''})`;
/* Un logo de LOGOS dentro de un dibujo: esquina (x, y) y lado tam */
function logo(g, nombre, x, y, tam, color, cls) {
  const a = { d: LOGOS[nombre], fill: color || COLOR_MARCA[nombre] || TINTA, transform: `translate(${x} ${y}) scale(${tam / 24})` };
  if (cls) a.class = cls;
  return S('path', a, g);
}
/* Una carpeta y un archivo dibujados (en vez de emojis, que cambian de un computador a otro) */
function icoCarpeta(g, x, y, s, col) {
  col = col || '#E0A93B';
  S('path', { d: `M${x} ${y + s * .18} h${s * .36} l${s * .1} ${s * .12} h${s * .54} v${s * .58} a${s * .05} ${s * .05} 0 0 1 ${-s * .05} ${s * .05} h${-s * .9} a${s * .05} ${s * .05} 0 0 1 ${-s * .05} ${-s * .05} z`, fill: col }, g);
  S('rect', { x, y: y + s * .36, width: s, height: s * .57, rx: s * .05, fill: col, stroke: '#fff', 'stroke-width': 2, opacity: .92 }, g);
}
function icoArchivo(g, x, y, s, col) {
  col = col || PIZARRA;
  S('path', { d: `M${x + s * .16} ${y} h${s * .44} l${s * .24} ${s * .24} v${s * .76} h${-s * .68} z`, fill: '#fff', stroke: col, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  S('path', { d: `M${x + s * .6} ${y} v${s * .24} h${s * .24}`, fill: 'none', stroke: col, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  [0.46, 0.6, 0.74].forEach(k => S('line', { x1: x + s * .28, x2: x + s * .72, y1: y + s * k, y2: y + s * k, stroke: col, 'stroke-width': 2.5, opacity: .6 }, g));
}
/* Un guion que se escribe solo, como en una terminal. lineas: [texto, color, paso]. Las del paso actual se teclean;
   las de pasos anteriores quedan escritas y las de pasos siguientes, vacías. o: {fs, alto, vel, claro} */
function guion(slide, g, x, y, lineas, o) {
  o = o || {};
  const fs = o.fs || 26, alto = o.alto || fs * 1.5;
  const els = lineas.map(([t, c], i) => T(g, x, y + i * alto, '', (o.claro ? FM(500, fs, c || TINTA) : FM(500, fs, c || '#E6EDF3')) + ';white-space:pre', 'start'));
  let turno = 0;
  alPaso(slide, (p, antes) => {
    const mio = ++turno, cola = [];
    lineas.forEach(([t, c, k], i) => { k = k || 0; if (k < p || (k === p && antes !== null && antes > p)) els[i].textContent = t; else if (k > p) els[i].textContent = ''; else cola.push(i); });
    if (RAPIDO) { cola.forEach(i => { els[i].textContent = lineas[i][0]; }); return; }
    cola.forEach(i => { els[i].textContent = ''; });
    let n = 0, c = 0;
    const tic = () => {
      if (mio !== turno || n >= cola.length) return;
      const i = cola[n], t = lineas[i][0];
      c += 2; els[i].textContent = t.slice(0, c) + (c < t.length ? '▌' : '');
      if (c >= t.length) { n++; c = 0; setTimeout(tic, o.pausa || 320); } else setTimeout(tic, o.vel || 16);
    };
    setTimeout(tic, 350);
  });
}
/* Un número que sube hasta su valor cuando llega su paso. el: elemento de texto; k: el paso */
function contar(slide, el, hasta, k, fmtv) {
  fmtv = fmtv || (v => Math.round(v));
  alPaso(slide, p => {
    if (p < k) { el.textContent = fmtv(0); return; }
    if (p > k || RAPIDO) { el.textContent = fmtv(hasta); return; }
    const t0 = performance.now(), dur = 900;
    const tic = now => { const u = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - u, 3); el.textContent = fmtv(hasta * e); if (u < 1) requestAnimationFrame(tic); };
    requestAnimationFrame(tic);
  });
}

/* ===========================================
   HOOKS · PARTES 1 A 3
   =========================================== */
