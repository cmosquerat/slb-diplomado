/* ===========================================
   PARTE 1B · LA IDEA DE SHAPLEY Y LA CASCADA
   Todos los números salen de DS (hooks1_datos.js), escrito por cifras.py
   =========================================== */
const ROJO = '#B91C1C';
const JUG = { A: UDLA, B: AZUL, C: VERDE };
const n1 = v => coma(Math.abs(v).toFixed(1));
const s1 = v => (v < 0 ? '−' : '+') + coma(Math.abs(v).toFixed(1));
const s2 = v => (v < 0 ? '−' : '+') + coma(Math.abs(v).toFixed(2));
const UNID = { cemento: ' kg', escoria: ' kg', ceniza: ' kg', agua: ' kg', aditivo: ' kg', grava: ' kg', arena: ' kg', edad: ' días' };
const valCol = (M, c) => coma(String(+M.x[c].toFixed(2))) + UNID[c];
/* Las columnas de una mezcla, de la que más empuja a la que menos */
const porTam = M => Object.entries(M.shap).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
/* Las cifras que van en el texto con data-v */
(() => {
  const J = DS.joven, Fz = DS.fuerte;
  const resto = suma(Object.entries(J.shap).filter(([c]) => c !== 'edad').map(e => e[1]));
  Object.assign(VAL, { j_edad: n1(J.shap.edad), j_resto: n1(resto), f_cemento: n1(Fz.shap.cemento), f_edad: n1(Fz.shap.edad) });
})();
/* Texto partido en renglones de a lo sumo n letras */
function renglones(txt, n) { const out = []; let l = ''; txt.split(' ').forEach(w => { if (l && (l + ' ' + w).length > n) { out.push(l); l = w; } else l = l ? l + ' ' + w : w; }); if (l) out.push(l); return out; }
/* Una ficha redonda con la letra de un contratista */
function ficha(g, x, y, r, p, fs) { S('circle', { cx: x, cy: y, r, fill: JUG[p] }, g); T(g, x, y + (fs || r) * .36, p, F(800, fs || r, '#fff')); }
/* Un contratista: cabeza, cuerpo y su letra */
function persona(g, x, y, p) {
  S('circle', { cx: x, cy: y, r: 34, fill: JUG[p] }, g);
  S('path', { d: `M${x - 62} ${y + 130} q0 -84 62 -84 q62 0 62 84 z`, fill: JUG[p] }, g);
  T(g, x, y + 112, p, F(800, 44, '#fff'));
}
/* Un arbolito: copa y tronco */
function arbolito(g, x, y, s, col) { S('path', { d: `M${x} ${y} l${s * .5} ${s * .8} h${-s} z`, fill: col }, g); S('rect', { x: x - s * .08, y: y + s * .8, width: s * .16, height: s * .25, fill: col }, g); }
/* Lo que cobra cada grupo y los 6 órdenes, del juego de cifras.py */
const cobra = k => DS.juego.v[k.split('').sort().join('') || '-'];
const ordenDe = txt => DS.juego.ordenes.find(o => o.orden === txt);
/* Una cascada. o: {W, H, x0 (donde empieza el gráfico), dom: [min, max], fila (alto de cada fila), vivo (true: grupos que se prenden por paso)} */
function cascada(host, M, o) {
  const svg = lienzo(host, o.W, o.H), filas = porTam(M), fh = o.fila || 52, top = 76, xr = o.W - 40;
  const X = v => o.x0 + (v - o.dom[0]) / (o.dom[1] - o.dom[0]) * (xr - o.x0), ybase = top + filas.length * fh + 6;
  const vivo = o.vivo ? { style: 'transition:opacity .5s' } : {};
  /* ejes */
  for (let t = Math.ceil(o.dom[0] / 10) * 10; t <= o.dom[1]; t += 10) {
    S('line', { x1: X(t), x2: X(t), y1: top - 10, y2: ybase, stroke: '#EEE6E9', 'stroke-width': 1.5 }, svg);
    T(svg, X(t), ybase + 34, String(t), FM(500, 22, TENUE));
  }
  S('line', { x1: o.x0, x2: xr, y1: ybase, y2: ybase, stroke: TENUE, 'stroke-width': 2 }, svg);
  T(svg, (o.x0 + xr) / 2, ybase + 70, 'Resistencia predicha (MPa)', F(500, 23, TENUE));
  /* el promedio */
  S('line', { x1: X(M.base), x2: X(M.base), y1: top - 14, y2: ybase, stroke: PIZARRA, 'stroke-width': 3, 'stroke-dasharray': '8 7' }, svg);
  rotulo(svg, X(M.base), top - 24, 'promedio ' + n1(M.base), F(700, 26, PIZARRA), 'middle');
  /* las barras */
  let acc = M.base;
  const grupos = [], nombres = [];
  filas.forEach(([c, v], i) => {
    const g = S('g', vivo, svg), y = top + i * fh, a = X(acc), b = X(acc + v), col = v >= 0 ? VERDE : ROJO;
    nombres.push(T(g, o.x0 - 150, y + fh / 2 + 9, c, F(700, 27), 'end'));
    T(g, o.x0 - 134, y + fh / 2 + 8, valCol(M, c), FM(500, 21, TENUE), 'start');
    S('rect', { x: Math.min(a, b), y: y + 7, width: Math.max(Math.abs(b - a), 3), height: fh - 16, rx: 4, fill: col }, g);
    if (i < filas.length - 1) S('line', { x1: b, x2: b, y1: y + fh - 9, y2: y + fh + 7, stroke: TENUE, 'stroke-width': 1.5 }, g);
    rotulo(g, Math.max(a, b) + 10, y + fh / 2 + 9, s1(v), FM(700, 25, col), 'start');
    acc += v; grupos.push(g);
  });
  /* la predicción */
  const gf = S('g', vivo, svg);
  S('line', { x1: X(M.pred), x2: X(M.pred), y1: top - 14, y2: ybase, stroke: UDLA, 'stroke-width': 4 }, gf);
  rotulo(gf, X(M.pred), top - 24, 'predicción ' + n1(M.pred), F(800, 28, UDLA), 'middle');
  return { svg, grupos, nombres, gf, X, top, ybase, filas };
}
/* Una obra en construcción: el edificio a medio hacer y su grúa */
function obra(g, x, y) {
  S('rect', { x, y: y + 300, width: 360, height: 14, rx: 4, fill: PIZARRA }, g);
  [0, 1, 2].forEach(k => S('rect', { x: x + 40, y: y + 214 - k * 86, width: 220, height: 80, fill: k === 2 ? 'none' : '#E7DCD3', stroke: PIZARRA, 'stroke-width': 4, 'stroke-dasharray': k === 2 ? '10 8' : 'none' }, g));
  [0, 1].forEach(k => [0, 1, 2].forEach(j => S('rect', { x: x + 64 + j * 64, y: y + 236 - k * 86, width: 40, height: 36, fill: '#fff', stroke: PIZARRA, 'stroke-width': 2 }, g)));
  S('line', { x1: x + 310, x2: x + 310, y1: y + 300, y2: y - 10, stroke: NAR, 'stroke-width': 8 }, g);
  S('line', { x1: x + 150, x2: x + 360, y1: y, y2: y, stroke: NAR, 'stroke-width': 8 }, g);
  S('line', { x1: x + 190, x2: x + 190, y1: y, y2: y + 60, stroke: TENUE, 'stroke-width': 3 }, g);
  S('rect', { x: x + 172, y: y + 60, width: 36, height: 26, fill: NAR }, g);
}
/* Llegan uno por uno, en el orden dado: la barra crece con lo que suma cada uno. antes: otro orden, ya visto, en gris */
function llegada(slide, host, orden, antes) {
  const v = DS.juego.v, o = ordenDe(orden), L = orden.split(''), H = antes ? 560 : 430;
  const svg = lienzo(slide.querySelector(host), 1700, H), x0 = 20, esc = 1640 / v.ABC;
  /* la fila de llegada */
  T(svg, 20, 34, 'Orden de llegada', F(600, 26, TENUE), 'start');
  L.forEach((p, k) => {
    const cx = 80 + k * 170;
    S('circle', { cx, cy: 110, r: 50, fill: 'none', stroke: '#D9CED2', 'stroke-width': 3, 'stroke-dasharray': '8 7' }, svg);
    ficha(paso(svg, k + 1), cx, 110, 50, p, 54);
    if (k < 2) T(svg, cx + 85, 124, '→', F(700, 40, TENUE));
  });
  /* lo que cobran los que ya llegaron */
  T(svg, 1680, 34, 'Cobran los que ya llegaron', F(600, 26, TENUE), 'end');
  ['', ...L].forEach((p, k) => {
    const g = S('g', { class: 'solo' + k }, svg), quien = L.slice(0, k).join('');
    T(g, 1680, 170, (k ? cobra(quien) : 0) + ' mil USD', FD(110, k ? UDLA : APAGADO), 'end');
  });
  /* la barra */
  const yb = 230, hb = 110;
  S('rect', { x: x0, y: yb, width: 1640, height: hb, rx: 10, fill: '#F7F2F3', stroke: '#D9CED2', 'stroke-width': 2, 'stroke-dasharray': '10 8' }, svg);
  T(svg, x0 + 1640, yb + hb + 40, v.ABC + ' mil, el pago completo', F(600, 26, TENUE), 'end');
  let x = x0;
  L.forEach((p, k) => {
    const a = o.aporte[p], w = a * esc, g = paso(svg, k + 1);
    if (a > 0) { S('rect', { x: x + 2, y: yb + 4, width: w - 4, height: hb - 8, rx: 8, fill: JUG[p] }, g); T(g, x + w / 2, yb + hb / 2 + 16, p + ' suma ' + a, F(800, 42, '#fff')); }
    else T(g, x + 10, yb - 18, p + ' suma 0', F(800, 36, JUG[p]), 'start');
    x += w;
  });
  /* el orden que ya vimos, en pequeño */
  if (antes) {
    const oa = ordenDe(antes), ya = 440;
    T(svg, 20, ya - 14, 'El orden de antes: ' + antes.split('').join(', '), F(600, 26, TENUE), 'start');
    let xa = x0;
    antes.split('').forEach(p => {
      const a = oa.aporte[p], w = a * esc;
      if (a > 0) { S('rect', { x: xa + 2, y: ya, width: w - 4, height: 70, rx: 6, fill: JUG[p], opacity: .35 }, svg); T(svg, xa + w / 2, ya + 47, p + ' suma ' + a, F(700, 32, TINTA)); }
      xa += w;
    });
  }
  /* lo que dice cada paso */
  const caps = slide.querySelectorAll('.caps p');
  caps[0].innerHTML = `Orden ${L.join(', ')}. Aún no llega nadie: cobran 0.`;
  L.forEach((p, k) => {
    const antes_ = L.slice(0, k).join(''), con = L.slice(0, k + 1).join(''), a = o.aporte[p];
    caps[k + 1].innerHTML = k === 0
      ? `Llega ${p}. Solo, cobra ${cobra(con)}: <strong>${p} suma ${a}</strong>.`
      : `Llega ${p}. Con ${antes_.split('').join(' y ')} cobran ${cobra(con)}: <strong>${p} suma ${cobra(con)} − ${cobra(antes_)} = ${a}</strong>.`;
  });
  return { o, L };
}

Object.assign(HOOKS, {
  /* La ruta de la clase */
  rutaShap(slide) {
    const svg = lienzo(slide.querySelector('#ruHost'), 1700, 640); puntas(svg);
    const P = [['El caso', 'Mezclas de concreto y un bosque que predice su resistencia'], ['Por qué una predicción', 'La pregunta de quien firma la mezcla'], ['Shapley', 'Un reparto justo, pensado para un juego'], ['Lo que usa el modelo', 'Qué columnas pesan en todas las mezclas'], ['Letra chica', 'Lo que los valores no dicen'], ['Tu tablero', 'Mueves la mezcla y ves el porqué']];
    const dx = 1700 / P.length, y = 150;
    S('line', { x1: dx / 2, x2: 1700 - dx / 2, y1: y, y2: y, stroke: '#E2D9DC', 'stroke-width': 8 }, svg);
    P.forEach(([t, d], i) => {
      const x = dx / 2 + i * dx, fin = i === P.length - 1, col = fin ? UDLA : i === 2 ? AZUL : PIZARRA;
      S('circle', { cx: x, cy: y, r: 62, fill: col }, svg);
      T(svg, x, y + 24, String(i + 1), FD(68, '#fff'));
      renglones(t, 13).forEach((l, j) => T(svg, x, y + 130 + j * 44, l, F(700, 36, fin ? UDLA : TINTA)));
      renglones(d, 19).forEach((l, j) => T(svg, x, y + 248 + j * 36, l, F(500, 27, TENUE)));
    });
  },

  /* (Sin uso en esta versión: la sección de por qué interpretar va antes.) El error de los dos modelos y por qué el bosque no se lee */
  cajaNegra(slide) {
    const svg = lienzo(slide.querySelector('#cnHost'), 1700, 560); puntas(svg);
    const Mt = DS.metricas, J = DS.joven;
    T(svg, 20, 34, 'Error medio en las mezclas de prueba', F(600, 26, TENUE), 'start');
    const base = 450, esc = 330 / 8;
    [['Regresión lineal', Mt.lin[0], '#9AA4B2', 70], ['Bosque aleatorio', Mt.rf[0], UDLA, 330]].forEach(([n, v, c, x]) => {
      S('rect', { x, y: base - v * esc, width: 190, height: v * esc, rx: 6, fill: c }, svg);
      T(svg, x + 95, base - v * esc - 16, coma(v.toFixed(2)) + ' MPa', FM(700, 32, c === UDLA ? UDLA : TINTA));
      T(svg, x + 95, base + 40, n, F(600, 28));
    });
    S('line', { x1: 40, x2: 560, y1: base, y2: base, stroke: TENUE, 'stroke-width': 2 }, svg);
    S('line', { x1: 640, x2: 640, y1: 20, y2: 540, stroke: '#E2D9DC', 'stroke-width': 3 }, svg);
    const g1 = S('g', { class: 'solo1' }, svg);
    S('rect', { x: 700, y: 60, width: 330, height: 250, rx: 16, fill: '#fff', stroke: '#E2D9DC', 'stroke-width': 2 }, g1);
    T(g1, 726, 104, 'Mezcla de la fila ' + J.fila, F(800, 28, TINTA), 'start');
    ['edad', 'cemento', 'agua', 'aditivo'].forEach((c, i) => {
      T(g1, 726, 152 + i * 40, c, F(500, 26, TENUE), 'start');
      T(g1, 1004, 152 + i * 40, valCol(J, c), FM(600, 24), 'end');
    });
    fl(g1, 1040, 185, 1110, 185, { id: 'flP' });
    S('rect', { x: 1120, y: 120, width: 200, height: 130, rx: 16, fill: '#fff', stroke: PIZARRA, 'stroke-width': 3 }, g1);
    [0, 1, 2].forEach(i => arbolito(g1, 1170 + i * 50, 140, 44, VERDE));
    T(g1, 1220, 230, 'Bosque', F(700, 26));
    fl(g1, 1330, 185, 1400, 185, { id: 'flP' });
    T(g1, 1410, 205, n1(J.pred) + ' MPa', FD(76, UDLA), 'start');
    S('path', { d: 'M760 380 h900 a16 16 0 0 1 16 16 v90 a16 16 0 0 1 -16 16 h-860 l-40 34 v-34 a16 16 0 0 1 -16 -16 v-90 a16 16 0 0 1 16 -16 z', fill: '#FBF7F8', stroke: UDLA, 'stroke-width': 3 }, g1);
    T(g1, 790, 432, '“¿Por qué solo ' + n1(J.pred) + '? ¿Está mal la mezcla,', F(600, 32), 'start');
    T(g1, 790, 474, 'o le faltan días?”', F(600, 32), 'start');
    T(g1, 830, 548, 'Quien firma la mezcla', F(500, 24, TENUE), 'start');
    const g2 = S('g', { class: 'st2' }, svg);
    S('rect', { x: 700, y: 40, width: 440, height: 480, rx: 16, fill: '#fff', stroke: '#E2D9DC', 'stroke-width': 2 }, g2);
    T(g2, 730, 92, 'Regresión lineal', F(800, 32, TINTA), 'start');
    ['resistencia =', '   a · cemento', ' + b · escoria', ' + c · ceniza', ' + …', ' + h · edad'].forEach((l, i) => T(g2, 730, 150 + i * 44, l, FM(600, 27) + ';white-space:pre', 'start'));
    T(g2, 730, 445, '8 números: uno', F(700, 28, VERDE), 'start');
    T(g2, 730, 482, 'por columna. Se lee.', F(700, 28, VERDE), 'start');
    S('rect', { x: 1180, y: 40, width: 520, height: 480, rx: 16, fill: '#fff', stroke: '#E2D9DC', 'stroke-width': 2 }, g2);
    T(g2, 1210, 92, 'Bosque aleatorio', F(800, 32, TINTA), 'start');
    for (let i = 0; i < 300; i++) arbolito(g2, 1222 + (i % 25) * 18.4, 118 + Math.floor(i / 25) * 24, 14, i % 7 ? '#7FA88E' : VERDE);
    T(g2, 1210, 445, '300 árboles, miles de cortes.', F(700, 28, UDLA), 'start');
    T(g2, 1210, 482, 'Nadie los lee.', F(700, 28, UDLA), 'start');
  },

  /* (Sin uso en esta versión.) Local y global, con un dibujo pequeño */
  localGlobal(slide) {
    const svg = lienzo(slide.querySelector('#lgHost'), 1700, 540); puntas(svg);
    const M = DS.fuerte, top = porTam(M).slice(0, 4);
    T(svg, 20, 44, 'Local · una predicción', F(800, 38, UDLA), 'start');
    T(svg, 20, 90, 'Mezcla de la fila ' + M.fila + ': ¿por qué ' + n1(M.pred) + ' MPa?', F(500, 28, TENUE), 'start');
    const x0 = 330, esc = 36;
    S('line', { x1: x0, x2: x0, y1: 120, y2: 480, stroke: TENUE, 'stroke-width': 2 }, svg);
    top.forEach(([c, v], i) => {
      const y = 140 + i * 82, col = v >= 0 ? VERDE : ROJO, w = Math.abs(v) * esc;
      T(svg, x0 - 18, y + 36, c, F(700, 30), 'end');
      S('rect', { x: v >= 0 ? x0 : x0 - w, y: y + 6, width: w, height: 44, rx: 5, fill: col }, svg);
      T(svg, x0 + (v >= 0 ? w + 12 : -w - 12), y + 38, s1(v) + ' MPa', FM(700, 26, col), v >= 0 ? 'start' : 'end');
    });
    T(svg, 20, 520, 'Las 4 columnas que más la empujaron', F(500, 24, TENUE), 'start');
    S('line', { x1: 860, x2: 860, y1: 20, y2: 520, stroke: '#E2D9DC', 'stroke-width': 3 }, svg);
    const g = S('g', { class: 'st1' }, svg);
    T(g, 920, 44, 'Global · todo el modelo', F(800, 38, AZUL), 'start');
    T(g, 920, 90, 'Todas las mezclas: ¿qué columnas pesan más?', F(500, 28, TENUE), 'start');
    for (let k = 5; k >= 0; k--) {
      const x = 930 + k * 16, y = 140 + k * 16;
      S('rect', { x, y, width: 230, height: 250, rx: 10, fill: '#fff', stroke: '#CFC4C8', 'stroke-width': 2 }, g);
      if (k === 0) [80, 140, 50, 110, 30].forEach((w, j) => S('rect', { x: x + 30, y: y + 30 + j * 40, width: w, height: 24, rx: 4, fill: j % 2 ? ROJO : VERDE }, g));
    }
    T(g, 1035, 470, 'una cascada', F(600, 26, TENUE)); T(g, 1035, 502, 'por mezcla', F(600, 26, TENUE));
    fl(g, 1250, 280, 1330, 280, { id: 'flA', col: AZUL });
    [300, 240, 150, 120, 90].forEach((w, j) => {
      S('rect', { x: 1380, y: 150 + j * 62, width: w, height: 40, rx: 5, fill: AZUL, opacity: 1 - j * .13 }, g);
      T(g, 1366, 180 + j * 62, '?', F(800, 30, AZUL), 'end');
    });
    T(g, 1380, 490, 'un resumen por columna', F(600, 26, TENUE), 'start');
  },

  /* El juego: tres contratistas, la obra y el pago */
  juegoObra(slide) {
    const v = DS.juego.v, svg = lienzo(slide.querySelector('#joHost'), 1700, 560); puntas(svg);
    obra(svg, 30, 150);
    T(svg, 210, 520, 'La obra', F(700, 30, TENUE));
    ['A', 'B', 'C'].forEach((p, i) => persona(svg, 560 + i * 170, 290, p));
    T(svg, 730, 520, 'Tres contratistas', F(700, 30, TENUE));
    const g1 = paso(svg, 1);
    fl(g1, 1000, 340, 1090, 340, { id: 'flR', col: UDLA, w: 5 });
    S('rect', { x: 1110, y: 200, width: 570, height: 280, rx: 22, fill: '#FBF7F8', stroke: UDLA, 'stroke-width': 4 }, g1);
    T(g1, 1395, 262, 'Les pagan, a los tres juntos', F(600, 32, TENUE));
    T(g1, 1395, 400, String(v.ABC), FD(150, UDLA));
    T(g1, 1395, 452, 'mil dólares', F(700, 34, UDLA));
    const g2 = paso(svg, 2);
    ['A', 'B', 'C'].forEach((p, i) => {
      const x = 560 + i * 170;
      S('rect', { x: x - 58, y: 120, width: 116, height: 96, rx: 16, fill: '#fff', stroke: JUG[p], 'stroke-width': 4 }, g2);
      T(g2, x, 190, '¿?', FD(64, JUG[p]));
    });
    slide.querySelector('.caps .c1').innerHTML = `Terminan juntos la obra y les pagan <strong>${v.ABC} mil dólares</strong>.`;
  },

  /* Lo que cobraría cada grupo sin los demás, una barra por paso */
  juegoSolos(slide) {
    const v = DS.juego.v, svg = lienzo(slide.querySelector('#jsHost'), 1700, 560);
    const filas = [['A', 0], ['B', 1], ['C', 2], ['AB', 3], ['AC', 3], ['BC', 3], ['ABC', 4]], x0 = 300, esc = 1180 / v.ABC;
    T(svg, x0, 28, 'Lo que les pagarían, en miles de dólares', F(600, 26, TENUE), 'start');
    filas.forEach(([k, st], i) => {
      const y = 46 + i * 73, g = paso(svg, st), todos = k.length === 3, w = Math.max(v[k] * esc, 6);
      k.split('').forEach((p, j) => ficha(g, 50 + j * 74, y + 32, 30, p, 34));
      S('rect', { x: x0, y: y + 4, width: w, height: 56, rx: 8, fill: todos ? UDLA : '#9AA4B2' }, g);
      T(g, x0 + w + 18, y + 48, String(v[k]), FD(54, todos ? UDLA : TINTA), 'start');
    });
    const caps = slide.querySelectorAll('.caps p');
    caps[0].innerHTML = `Si A trabajara solo, haría una parte de la obra: le pagarían <strong>${v.A} mil</strong>.`;
    caps[1].innerHTML = `B solo cobraría <strong>${v.B} mil</strong>.`;
    caps[2].innerHTML = `C solo cobraría <strong>${v.C}</strong>: sin los otros, su parte no sirve.`;
    caps[3].innerHTML = `En pareja rinden más. A y B juntos cobrarían ${v.AB}, más que ${v.A} + ${v.B}.`;
    caps[4].innerHTML = `Los tres juntos: <strong>${v.ABC} mil</strong>. Con esta tabla ya se puede repartir.`;
  },

  /* Primer orden de llegada: A, B, C */
  juegoLlegada1(slide) { llegada(slide, '#l1Host', 'ABC'); },

  /* Segundo orden: B, C, A. A llega último y suma más */
  juegoLlegada2(slide) {
    const { o, L } = llegada(slide, '#l2Host', 'BCA', 'ABC'), oa = ordenDe('ABC'), p = L[2];
    slide.querySelector('.caps .c3').innerHTML = `Llega ${p}. Cobran ${DS.juego.v.ABC}: <strong>${p} suma ${o.aporte[p]}</strong>. Antes, llegando primero, sumó ${oa.aporte[p]}.`;
  },

  /* Los 6 órdenes de llegada: los dos que ya vimos y luego los otros cuatro */
  juegoOrdenes(slide) {
    const J = DS.juego, v = J.v, svg = lienzo(slide.querySelector('#jrHost'), 1700, 590);
    const xb = 330, esc = 1000 / v.ABC, cx = { A: 1440, B: 1540, C: 1640 }, vistos = ['ABC', 'BCA'];
    T(svg, 20, 30, 'Orden', F(600, 26, TENUE), 'start');
    T(svg, xb, 30, 'Lo que suma cada uno al llegar (mil USD)', F(600, 26, TENUE), 'start');
    Object.entries(cx).forEach(([p, x]) => ficha(svg, x, 22, 24, p, 28));
    J.ordenes.forEach((o, i) => {
      const y = 56 + i * 88, visto = vistos.includes(o.orden), g = paso(svg, visto ? 0 : 1);
      o.orden.split('').forEach((p, j) => { ficha(g, 40 + j * 96, y + 34, 28, p, 32); if (j < 2) T(g, 88 + j * 96, y + 46, '→', F(700, 30, TENUE)); });
      let x = xb;
      o.orden.split('').forEach(p => {
        const a = o.aporte[p], w = a * esc;
        if (a > 0) { S('rect', { x, y: y + 8, width: w - 4, height: 56, rx: 6, fill: JUG[p] }, g); T(g, x + w / 2, y + 47, p + ' ' + a, F(700, 30, '#fff')); }
        x += w;
      });
      Object.entries(cx).forEach(([p, xx]) => T(g, xx, y + 48, String(o.aporte[p]), FD(46, JUG[p])));
    });
    const caps = slide.querySelectorAll('.caps p');
    caps[0].innerHTML = `Ya vimos dos órdenes: ${vistos.map(t => t.split('').join(', ')).join(' y ')}.`;
    caps[1].innerHTML = `Los ${J.ordenes.length} órdenes. En cada uno, los aportes suman <strong>${v.ABC}</strong>.`;
  },

  /* El promedio de los 6 aportes de cada uno: el valor de Shapley */
  juegoPromedio(slide) {
    const J = DS.juego, sh = J.shapley, svg = lienzo(slide.querySelector('#jpHost'), 1700, 580); puntas(svg);
    const base = 470, esc = 300 / 24;
    ['A', 'B', 'C'].forEach((p, k) => {
      const x0 = 30 + k * 350, vals = J.ordenes.map(o => o.aporte[p]);
      vals.forEach((a, i) => {
        const x = x0 + i * 48;
        S('rect', { x, y: base - Math.max(a * esc, 2), width: 38, height: Math.max(a * esc, 2), rx: 4, fill: JUG[p], opacity: .75 }, svg);
        T(svg, x + 19, base - a * esc - 10, String(a), FM(600, 24, TENUE));
      });
      S('line', { x1: x0 - 6, x2: x0 + 6 * 48 - 4, y1: base, y2: base, stroke: TENUE, 'stroke-width': 2 }, svg);
      ficha(svg, x0 + 140, base + 50, 30, p, 34);
      const g = paso(svg, 1), ya = base - sh[p] * esc;
      S('line', { x1: x0 - 10, x2: x0 + 6 * 48, y1: ya, y2: ya, stroke: TINTA, 'stroke-width': 4, 'stroke-dasharray': '10 7' }, g);
      rotulo(g, x0 + 140, 100, 'promedio ' + Math.round(sh[p]), F(800, 36, JUG[p]), 'middle');
    });
    /* paso 2: las tres partes suman el pago */
    const g2 = paso(svg, 2), e2 = 420 / J.v.ABC;
    let y = 470;
    ['A', 'B', 'C'].forEach(p => {
      const h = sh[p] * e2; y -= h;
      S('rect', { x: 1110, y, width: 130, height: h - 3, rx: 5, fill: JUG[p] }, g2);
      T(g2, 1175, y + h / 2 + 13, p + ' ' + Math.round(sh[p]), F(800, 34, '#fff'));
    });
    T(g2, 1270, 230, '= ' + J.v.ABC, FD(96, UDLA), 'start');
    T(g2, 1270, 278, 'el pago completo', F(600, 28, TENUE), 'start');
    /* paso 3: el nombre */
    const g3 = paso(svg, 3);
    S('rect', { x: 1270, y: 380, width: 430, height: 110, rx: 14, fill: UDLA }, g3);
    T(g3, 1485, 428, 'Valor de Shapley', F(800, 38, '#fff'));
    T(g3, 1485, 470, 'Lloyd Shapley · 1953', F(500, 26, '#fff'));
    const caps = slide.querySelectorAll('.caps p');
    caps[0].innerHTML = 'Los 6 aportes de cada contratista, uno por cada orden de llegada.';
    caps[1].innerHTML = `Su parte justa es el promedio: A recibe <strong>${Math.round(sh.A)}</strong>, B <strong>${Math.round(sh.B)}</strong> y C <strong>${Math.round(sh.C)}</strong> mil.`;
    caps[2].innerHTML = `Las tres partes suman ${J.v.ABC}, el pago completo. Nada sobra y nada falta.`;
  },

  /* Del juego al modelo, una fila por paso */
  juegoModelo(slide) {
    const svg = lienzo(slide.querySelector('#jmHost'), 1700, 560); puntas(svg);
    const M = DS.fuerte, J = DS.juego, cols = DS.cols;
    T(svg, 20, 34, 'En el juego', F(800, 34, UDLA), 'start');
    T(svg, 900, 34, 'En el bosque, con la mezcla ' + M.fila, F(800, 34, AZUL), 'start');
    const fila = (i, izq, der) => {
      const y = 56 + i * 124, g = paso(svg, i);
      S('rect', { x: 0, y, width: 790, height: 108, rx: 14, fill: '#FBF7F8', stroke: '#E2D9DC', 'stroke-width': 2 }, g);
      fl(g, 806, y + 54, 878, y + 54, { id: 'flP' });
      S('rect', { x: 890, y, width: 810, height: 108, rx: 14, fill: '#fff', stroke: AZUL, 'stroke-width': 2 }, g);
      izq(g, y); der(g, y);
    };
    /* 1: jugadores */
    fila(0, (g, y) => { ['A', 'B', 'C'].forEach((p, j) => ficha(g, 50 + j * 70, y + 54, 28, p, 32)); T(g, 270, y + 66, 'Los contratistas', F(700, 34), 'start'); },
      (g, y) => {
        T(g, 916, y + 42, 'Las 8 columnas de la mezcla', F(700, 34, AZUL), 'start');
        let x = 916; cols.forEach(c => { const w = c.length * 13.3 + 14; S('rect', { x, y: y + 60, width: w, height: 38, rx: 8, fill: '#EEF3FF' }, g); T(g, x + w / 2, y + 87, c, FM(600, 22, AZUL)); x += w + 5; });
      });
    /* 2: lo que se reparte */
    fila(1, (g, y) => { T(g, 26, y + 42, 'El pago', F(700, 34), 'start'); T(g, 26, y + 94, J.v.ABC + ' mil USD', FD(44, UDLA), 'start'); },
      (g, y) => { T(g, 916, y + 46, 'Predicción menos el promedio', F(700, 34, AZUL), 'start'); T(g, 916, y + 92, n1(M.pred) + ' − ' + n1(M.base) + ' = ' + n1(M.pred - M.base) + ' MPa', FM(700, 32, TINTA), 'start'); });
    /* 3: un grupo sin alguien */
    fila(2, (g, y) => {
      ['A', 'B'].forEach((p, j) => ficha(g, 50 + j * 70, y + 54, 28, p, 32));
      S('circle', { cx: 190, cy: y + 54, r: 28, fill: 'none', stroke: APAGADO, 'stroke-width': 3, 'stroke-dasharray': '6 5' }, g);
      T(g, 270, y + 66, 'Un grupo sin C', F(700, 34), 'start');
    }, (g, y) => {
      S('rect', { x: 916, y: y + 22, width: 110, height: 40, rx: 8, fill: '#F3EDEF', stroke: APAGADO, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, g);
      T(g, 971, y + 50, 'agua', FM(600, 24, TENUE));
      T(g, 1046, y + 52, 'El bosque sin la columna agua', F(700, 32, AZUL), 'start');
      T(g, 916, y + 94, 'La llena con valores típicos de otras mezclas', F(500, 28, TENUE), 'start');
    });
    /* 4: la parte de cada uno */
    fila(3, (g, y) => { T(g, 26, y + 42, 'La parte justa de A', F(700, 34), 'start'); T(g, 26, y + 94, Math.round(J.shapley.A) + ' mil USD', FD(44, UDLA), 'start'); },
      (g, y) => { T(g, 916, y + 46, 'El valor de Shapley de una columna', F(700, 34, AZUL), 'start'); T(g, 916, y + 92, 'cemento: ' + s1(M.shap.cemento) + ' MPa', FM(700, 32, VERDE), 'start'); });
  },

  /* Quitar columnas a la mezcla 496: botones para el instructor y cuatro pasos guiados */
  quitarCols(slide) {
    const M = DS.fuerte, cols = DS.cols, Q = DS.quitar, TODAS = (1 << cols.length) - 1, ja = cols.indexOf('agua'), bA = 1 << ja;
    const host = slide.querySelector('#qcHost');
    host.innerHTML = ''; host.style.cssText = 'display:grid;grid-template-columns:800px 1fr;gap:50px;align-items:start';
    const izq = document.createElement('div'), der = document.createElement('div');
    izq.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:16px'; host.append(izq, der);
    let mask = TODAS;
    const botones = cols.map((c, j) => {
      const b = document.createElement('button');
      b.style.cssText = 'display:flex;justify-content:space-between;align-items:baseline;height:92px;padding:0 22px;border-radius:14px;border:3px solid;cursor:pointer;transition:all .3s;text-align:left';
      b.innerHTML = `<span style="font:700 34px/1 'IBM Plex Sans'">${c}</span><small style="font:600 24px/1 'IBM Plex Mono'">${valCol(M, c)}</small>`;
      b.onclick = () => { mask ^= 1 << j; pintar(); b.blur(); };
      izq.appendChild(b); return b;
    });
    const atajo = (txt, m) => { const b = document.createElement('button'); b.textContent = txt; b.style.cssText = `height:70px;border-radius:14px;border:3px solid ${PIZARRA};background:#fff;color:${PIZARRA};font:700 28px/1 'IBM Plex Sans';cursor:pointer`; b.onclick = () => { mask = m; pintar(); b.blur(); }; izq.appendChild(b); };
    atajo('Poner todas', TODAS); atajo('Quitar todas', 0);
    const nota = document.createElement('p'); nota.style.cssText = `grid-column:1/3;margin:4px 0 0;font-size:27px;color:${TENUE}`; nota.textContent = 'Toca una columna para quitarla o devolverla.'; izq.appendChild(nota);
    /* a la derecha: la predicción y dónde cae */
    const svg = lienzo(der, 850, 560), x0 = 40, x1 = 810, d0 = 30, d1 = 70, X = v => x0 + (v - d0) / (d1 - d0) * (x1 - x0), ya = 420;
    T(svg, 0, 40, 'Predicción del bosque', F(600, 30, TENUE), 'start');
    const num = T(svg, 0, 190, '', FD(160, UDLA), 'start'), uni = T(svg, 0, 190, 'MPa', F(700, 44, UDLA), 'start');
    const dif = T(svg, 0, 240, '', F(600, 30, TINTA), 'start'), dif2 = T(svg, 0, 280, '', F(600, 30, TENUE), 'start');
    for (let t = d0; t <= d1; t += 10) { S('line', { x1: X(t), x2: X(t), y1: ya - 6, y2: ya + 10, stroke: TENUE, 'stroke-width': 2 }, svg); T(svg, X(t), ya + 44, String(t), FM(500, 24, TENUE)); }
    S('line', { x1: x0, x2: x1, y1: ya, y2: ya, stroke: TENUE, 'stroke-width': 3 }, svg);
    S('line', { x1: X(M.base), x2: X(M.base), y1: ya - 70, y2: ya, stroke: PIZARRA, 'stroke-width': 3, 'stroke-dasharray': '8 7' }, svg);
    rotulo(svg, X(M.base), ya - 80, 'promedio ' + n1(Q[0]), F(700, 26, PIZARRA), 'middle');
    S('line', { x1: X(Q[TODAS]), x2: X(Q[TODAS]), y1: ya - 70, y2: ya, stroke: '#D9CED2', 'stroke-width': 3 }, svg);
    rotulo(svg, X(Q[TODAS]), ya - 80, 'completa ' + n1(Q[TODAS]), F(700, 26, TENUE), 'middle');
    const punto = S('circle', { cx: 0, cy: ya, r: 22, fill: UDLA, stroke: '#fff', 'stroke-width': 4, style: 'transition:transform .6s' }, svg);
    const cuantas = T(svg, 0, 530, '', F(600, 30, TENUE), 'start');
    function pintar() {
      const p = Q[mask], n = cols.filter((c, j) => mask >> j & 1).length;
      num.textContent = n1(p); uni.setAttribute('x', num.getComputedTextLength() + 16);
      const dd = p - Q[TODAS], d0_ = p - Q[0];
      dif.textContent = Math.abs(d0_) < .05 ? 'Igual al promedio' : s1(d0_) + ' MPa sobre el promedio';
      dif2.textContent = Math.abs(dd) < .05 ? 'Igual a la mezcla completa' : s1(dd) + ' MPa frente a la mezcla completa';
      punto.style.transform = `translateX(${X(p)}px)`;
      cuantas.textContent = n === cols.length ? 'Están las 8 columnas' : n === 0 ? 'Ninguna columna: solo el promedio' : `Están ${n} de 8 columnas`;
      botones.forEach((b, j) => {
        const on = mask >> j & 1;
        b.style.background = on ? '#EEF3FF' : '#F7F3F4'; b.style.borderColor = on ? AZUL : '#E2D9DC'; b.style.color = on ? AZUL : APAGADO;
        b.querySelector('span').style.textDecoration = on ? 'none' : 'line-through';
        b.querySelector('small').textContent = on ? valCol(M, cols[j]) : 'valor típico';
      });
    }
    /* los pasos guiados: el agua llega última y luego primera */
    const ult = Q[TODAS] - Q[TODAS & ~bA], pri = Q[bA] - Q[0];
    const caps = slide.querySelectorAll('.caps p');
    caps[0].innerHTML = `La mezcla completa: el bosque dice <strong>${n1(Q[TODAS])} MPa</strong>.`;
    caps[1].innerHTML = `Sin el agua, ${n1(Q[TODAS & ~bA])}. Llegando última, el agua suma <strong>${n1(ult)}</strong>.`;
    caps[2].innerHTML = `Sin ninguna columna, el bosque solo sabe el promedio: <strong>${n1(Q[0])}</strong>.`;
    caps[3].innerHTML = `Solo con el agua, ${n1(Q[bA])}. Llegando primera, el agua suma <strong>${n1(pri)}</strong>.`;
    caps[4].innerHTML = `Su valor de Shapley promedia todos los órdenes: <strong>${s1(M.shap.agua)} MPa</strong>.`;
    alPaso(slide, p => { mask = [TODAS, TODAS & ~bA, 0, bA, bA][p]; pintar(); });
  },

  /* La cascada de la mezcla 496: una barra por paso */
  cascadaPasos(slide) {
    const M = DS.fuerte, C = cascada(slide.querySelector('#caHost'), M, { W: 1700, H: 600, x0: 420, dom: [20, 70], fila: 56, vivo: true });
    const va = S('line', { x1: 0, x2: 0, y1: C.top - 14, y2: C.ybase + 8, stroke: UDLA, 'stroke-width': 3, 'stroke-dasharray': '4 6', style: 'transition:transform .5s' }, C.svg);
    C.svg.insertBefore(va, C.svg.firstChild);
    const txt = slide.querySelector('#caTxt'), accs = [M.base];
    C.filas.forEach(([c, v]) => accs.push(accs[accs.length - 1] + v));
    alPaso(slide, p => {
      C.grupos.forEach((g, i) => { g.style.opacity = p >= i + 1 ? 1 : 0; C.nombres[i].style.fill = p === i + 1 ? UDLA : TINTA; });
      C.gf.style.opacity = p >= C.grupos.length + 1 ? 1 : 0;
      const k = Math.min(p, C.grupos.length);
      va.style.transform = `translateX(${C.X(accs[k])}px)`; va.style.opacity = p >= 1 && p <= C.grupos.length ? 1 : 0;
      if (p === 0) txt.innerHTML = `Mezcla de la fila ${M.fila}. Arranca en el promedio del bosque: <strong>${n1(M.base)} MPa</strong>.`;
      else if (p <= C.grupos.length) { const [c, v] = C.filas[p - 1]; txt.innerHTML = `<strong>${c}</strong>, ${valCol(M, c)}: ${v >= 0 ? 'sube' : 'baja'} <strong style="color:${v >= 0 ? VERDE : ROJO}">${n1(v)} MPa</strong>. Va en ${n1(accs[p])}.`; }
      else txt.innerHTML = `Llega justo a la predicción: <strong>${n1(M.pred)} MPa</strong>. Nada sobra y nada falta.`;
    });
  },

  /* La cascada de la mezcla 521, completa */
  cascadaJoven(slide) {
    cascada(slide.querySelector('#cjHost'), DS.joven, { W: 1000, H: 560, x0: 330, dom: [10, 40], fila: 50 });
  },
});
