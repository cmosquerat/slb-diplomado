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
/* Una cascada. o: {W, H, x0 (donde empieza el gráfico), dom: [min, max], fila (alto de cada fila), pasos (true: barras por pasos)} */
function cascada(host, M, o) {
  const svg = lienzo(host, o.W, o.H), filas = porTam(M), fh = o.fila || 52, top = 76, xr = o.W - 40;
  const X = v => o.x0 + (v - o.dom[0]) / (o.dom[1] - o.dom[0]) * (xr - o.x0), ybase = top + filas.length * fh + 6;
  const cl = k => (o.pasos && k ? { class: 'st' + k } : {});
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
  filas.forEach(([c, v], i) => {
    const k = i === 0 ? 1 : i === 1 ? 2 : 3, g = S('g', cl(k), svg), y = top + i * fh, a = X(acc), b = X(acc + v), col = v >= 0 ? VERDE : ROJO;
    T(g, o.x0 - 150, y + fh / 2 + 9, c, F(700, 27), 'end');
    T(g, o.x0 - 134, y + fh / 2 + 8, valCol(M, c), FM(500, 21, TENUE), 'start');
    S('rect', { x: Math.min(a, b), y: y + 7, width: Math.max(Math.abs(b - a), 3), height: fh - 16, rx: 4, fill: col }, g);
    if (i < filas.length - 1) S('line', { x1: b, x2: b, y1: y + fh - 9, y2: y + fh + 7, stroke: TENUE, 'stroke-width': 1.5 }, g);
    rotulo(g, Math.max(a, b) + 10, y + fh / 2 + 9, s1(v), FM(700, 25, col), 'start');
    acc += v;
  });
  /* la predicción */
  const gf = S('g', cl(4), svg);
  S('line', { x1: X(M.pred), x2: X(M.pred), y1: top - 14, y2: ybase, stroke: UDLA, 'stroke-width': 4 }, gf);
  rotulo(gf, X(M.pred), top - 24, 'predicción ' + n1(M.pred), F(800, 28, UDLA), 'middle');
  return svg;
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

  /* El error de los dos modelos, la pregunta del ingeniero y por qué el bosque no se lee */
  cajaNegra(slide) {
    const svg = lienzo(slide.querySelector('#cnHost'), 1700, 560); puntas(svg);
    const Mt = DS.metricas, J = DS.joven;
    /* izquierda: error medio */
    T(svg, 20, 34, 'Error medio en las mezclas de prueba', F(600, 26, TENUE), 'start');
    const base = 450, esc = 330 / 8;
    [['Regresión lineal', Mt.lin[0], '#9AA4B2', 70], ['Bosque aleatorio', Mt.rf[0], UDLA, 330]].forEach(([n, v, c, x]) => {
      S('rect', { x, y: base - v * esc, width: 190, height: v * esc, rx: 6, fill: c }, svg);
      T(svg, x + 95, base - v * esc - 16, coma(v.toFixed(2)) + ' MPa', FM(700, 32, c === UDLA ? UDLA : TINTA));
      T(svg, x + 95, base + 40, n, F(600, 28));
    });
    S('line', { x1: 40, x2: 560, y1: base, y2: base, stroke: TENUE, 'stroke-width': 2 }, svg);
    S('line', { x1: 640, x2: 640, y1: 20, y2: 540, stroke: '#E2D9DC', 'stroke-width': 3 }, svg);
    /* paso 1: la pregunta */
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
    /* paso 2: la recta se lee, el bosque no */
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

  /* Local y global, con un dibujo pequeño */
  localGlobal(slide) {
    const svg = lienzo(slide.querySelector('#lgHost'), 1700, 540); puntas(svg);
    const M = DS.fuerte, top = porTam(M).slice(0, 4);
    /* local: la mezcla 496 */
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
    /* global: muchas cascadas, un resumen */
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

  /* El juego: tres contratistas, el pago y lo que gana cada grupo */
  juegoTabla(slide) {
    const J = DS.juego, v = J.v, svg = lienzo(slide.querySelector('#jtHost'), 1700, 560); puntas(svg);
    ['A', 'B', 'C'].forEach((p, i) => persona(svg, 110 + i * 170, 90, p));
    S('rect', { x: 40, y: 300, width: 480, height: 150, rx: 18, fill: '#FBF7F8', stroke: UDLA, 'stroke-width': 3 }, svg);
    T(svg, 280, 350, 'Los tres juntos cobran', F(600, 30, TENUE));
    T(svg, 280, 428, v.ABC + ' mil USD', FD(64, UDLA));
    const g = S('g', { class: 'st1' }, svg);
    T(g, 660, 30, 'Lo que cobraría cada grupo sin los demás (mil USD)', F(600, 26, TENUE), 'start');
    const grupos = ['A', 'B', 'C', 'AB', 'AC', 'BC', 'ABC'], x0 = 900, esc = 700 / v.ABC;
    grupos.forEach((k, i) => {
      const y = 56 + i * 68;
      k.split('').forEach((p, j) => ficha(g, 690 + j * 62, y + 26, 25, p, 28));
      S('rect', { x: x0, y: y + 4, width: Math.max(v[k] * esc, 4), height: 44, rx: 6, fill: k.length === 3 ? UDLA : '#9AA4B2' }, g);
      T(g, x0 + Math.max(v[k] * esc, 4) + 14, y + 37, String(v[k]), FM(700, 30, k.length === 3 ? UDLA : TINTA), 'start');
    });
    const g2 = S('g', { class: 'st2' }, svg);
    S('rect', { x: 655, y: 186, width: 1040, height: 62, rx: 10, fill: 'none', stroke: VERDE, 'stroke-width': 4 }, g2);
    const igual = Math.round(v.ABC / 3), solos = v.A + v.B + v.C;
    const caps = slide.querySelectorAll('.caps p');
    caps[0].innerHTML = `Tres contratistas terminan juntos una obra y les pagan <strong>${v.ABC} mil dólares</strong>. ¿Cómo se reparte?`;
    caps[1].innerHTML = `Lo que ganarían solos o de a dos no es igual. A solo gana ${v.A}; C solo no gana nada, pero con A suben de ${v.A} a ${v.AC}.`;
    caps[2].innerHTML = `Por partes iguales, ${igual} a cada uno: injusto con A. Según lo que ganan solos, ${v.A} + ${v.B} + ${v.C} = ${solos}: sobra la mitad.`;
  },

  /* Los 6 órdenes de llegada, uno por paso, con lo que aporta cada uno al llegar */
  juegoOrdenes(slide) {
    const J = DS.juego, v = J.v, svg = lienzo(slide.querySelector('#joHost'), 1700, 600);
    const xb = 330, esc = 1000 / v.ABC, cx = { A: 1440, B: 1530, C: 1620 };
    T(svg, 20, 30, 'Orden de llegada', F(600, 24, TENUE), 'start');
    T(svg, xb, 30, 'Lo que suma cada uno al llegar (mil USD)', F(600, 24, TENUE), 'start');
    Object.entries(cx).forEach(([p, x]) => ficha(svg, x, 22, 22, p, 26));
    J.ordenes.forEach((o, i) => {
      const y = 56 + i * 88, g = S('g', i ? { class: 'st' + i } : {}, svg);
      S('rect', { x: 0, y: y - 6, width: 1700, height: 80, rx: 10, fill: '#FBF1F4', class: 'solo' + i }, svg).parentNode.insertBefore(svg.lastChild, svg.children[0]);
      o.orden.split('').forEach((p, j) => { ficha(g, 40 + j * 96, y + 34, 26, p, 30); if (j < 2) T(g, 88 + j * 96, y + 44, '→', F(700, 30, TENUE)); });
      let x = xb;
      o.orden.split('').forEach(p => {
        const a = o.aporte[p], w = a * esc;
        if (a > 0) { S('rect', { x, y: y + 8, width: w - 4, height: 52, rx: 6, fill: JUG[p] }, g); T(g, x + w / 2, y + 45, p + ' ' + a, F(700, 28, '#fff')); }
        x += w;
      });
      Object.entries(cx).forEach(([p, xx]) => T(g, xx, y + 46, String(o.aporte[p]), FM(700, 32, JUG[p])));
    });
    const caps = slide.querySelectorAll('.caps p'), o0 = J.ordenes[0], a0 = o0.aporte, L = o0.orden.split('');
    caps[0].innerHTML = `${L[0]} llega primero y solo gana ${v[L[0]]}. Llega ${L[1]}: juntos ${v[L[0] + L[1]]}, así que ${L[1]} suma ${a0[L[1]]}. Llega ${L[2]}: los tres ${v.ABC}, ${L[2]} suma ${a0[L[2]]}.`;
    J.ordenes.slice(1).forEach((o, i) => {
      const t = o.orden.split('').map(p => `${p} suma ${o.aporte[p]}`).join(', ');
      caps[i + 1].innerHTML = `Orden ${o.orden.split('').join(', ')}: ${t}.` + (i === 0 ? ' El mismo contratista aporta distinto según cuándo llega.' : i === 4 ? ` Son los 6 órdenes posibles. En cada uno, los aportes suman ${v.ABC}.` : '');
    });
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
        T(svg, x + 19, base - a * esc - 10, String(a), FM(600, 22, TENUE));
      });
      S('line', { x1: x0 - 6, x2: x0 + 6 * 48 - 4, y1: base, y2: base, stroke: TENUE, 'stroke-width': 2 }, svg);
      ficha(svg, x0 + 140, base + 50, 28, p, 32);
      const g = S('g', { class: 'st1' }, svg), ya = base - sh[p] * esc;
      S('line', { x1: x0 - 10, x2: x0 + 6 * 48, y1: ya, y2: ya, stroke: TINTA, 'stroke-width': 4, 'stroke-dasharray': '10 7' }, g);
      rotulo(g, x0 + 140, 110, 'promedio ' + Math.round(sh[p]), F(800, 34, JUG[p]), 'middle');
    });
    /* paso 2: las tres partes suman el pago */
    const g2 = S('g', { class: 'st2' }, svg), e2 = 420 / J.v.ABC;
    let y = 470;
    ['A', 'B', 'C'].forEach(p => {
      const h = sh[p] * e2; y -= h;
      S('rect', { x: 1110, y, width: 120, height: h - 3, rx: 5, fill: JUG[p] }, g2);
      T(g2, 1170, y + h / 2 + 12, p + ' ' + Math.round(sh[p]), F(800, 32, '#fff'));
    });
    T(g2, 1250, 230, '= ' + J.v.ABC, FD(72, UDLA), 'start');
    T(g2, 1250, 275, 'el pago completo', F(600, 26, TENUE), 'start');
    /* paso 3: el nombre */
    const g3 = S('g', { class: 'st3' }, svg);
    S('rect', { x: 1250, y: 400, width: 450, height: 110, rx: 14, fill: UDLA }, g3);
    T(g3, 1475, 448, 'Valor de Shapley', F(800, 38, '#fff'));
    T(g3, 1475, 488, 'Lloyd Shapley · 1953', F(500, 26, '#fff'));
    const caps = slide.querySelectorAll('.caps p');
    caps[0].innerHTML = 'Los 6 aportes de cada contratista, uno por cada orden de llegada.';
    caps[1].innerHTML = `Su parte es el promedio de sus 6 aportes: A recibe ${Math.round(sh.A)}, B ${Math.round(sh.B)} y C ${Math.round(sh.C)} mil dólares.`;
  },

  /* Del juego al modelo, fila por fila */
  juegoModelo(slide) {
    const svg = lienzo(slide.querySelector('#jmHost'), 1700, 560); puntas(svg);
    const M = DS.fuerte, v = DS.juego.v;
    T(svg, 20, 36, 'El juego', F(800, 36, UDLA), 'start');
    T(svg, 900, 36, 'El modelo', F(800, 36, AZUL), 'start');
    const filas = [
      ['Jugadores', 'A, B y C', 'Las 8 columnas', DS.cols.join(', ')],
      ['Lo que se reparte', 'El pago: ' + v.ABC + ' mil USD', 'Predicción menos promedio', 'Mezcla ' + M.fila + ': ' + n1(M.pred) + ' − ' + n1(M.base) + ' = ' + n1(M.pred - M.base) + ' MPa'],
      ['Un grupo sin C', 'C no trabaja', 'El modelo sin una columna', 'Ve en ella valores típicos de los datos'],
      ['La parte de cada uno', 'En mil USD', 'El aporte de cada columna', 'En MPa: lo que la sube o la baja'],
    ];
    filas.forEach(([a, a2, b, b2], i) => {
      const y = 66 + i * 122, g = S('g', i ? { class: 'st' + i } : {}, svg);
      S('rect', { x: 0, y, width: 780, height: 106, rx: 14, fill: '#FBF7F8', stroke: '#E2D9DC', 'stroke-width': 2 }, g);
      T(g, 26, y + 44, a, F(700, 32), 'start'); T(g, 26, y + 86, a2, F(500, 27, TENUE), 'start');
      fl(g, 796, y + 53, 874, y + 53, { id: 'flP' });
      S('rect', { x: 890, y, width: 810, height: 106, rx: 14, fill: '#fff', stroke: AZUL, 'stroke-width': 2 }, g);
      T(g, 916, y + 44, b, F(700, 32, AZUL), 'start'); T(g, 916, y + 86, b2, F(500, 26, TENUE), 'start');
    });
  },

  /* La cascada de la mezcla 496, por pasos */
  cascadaPasos(slide) {
    cascada(slide.querySelector('#caHost'), DS.fuerte, { W: 1700, H: 590, x0: 420, dom: [10, 70], fila: 54, pasos: true });
  },

  /* Promedio + aportes = predicción, con la mezcla 496 */
  sumaCascada(slide) {
    const M = DS.fuerte, svg = lienzo(slide.querySelector('#suHost'), 1700, 560), filas = porTam(M);
    const chip = (g, x, y, w, h, num, txt, col, fondo) => {
      S('rect', { x, y, width: w, height: h, rx: 14, fill: fondo || '#fff', stroke: col, 'stroke-width': 3 }, g);
      T(g, x + w / 2, y + h / 2 + 6, num, FM(700, 40, fondo ? '#fff' : col));
      T(g, x + w / 2, y + h / 2 + 44, txt, F(500, 24, fondo ? '#fff' : TENUE));
    };
    chip(svg, 0, 160, 240, 170, n1(M.base), 'promedio', PIZARRA, PIZARRA);
    const g1 = S('g', { class: 'st1' }, svg);
    T(g1, 275, 262, '+', F(700, 56, TINTA));
    filas.forEach(([c, v], i) => chip(g1, 320 + (i % 4) * 268, 100 + Math.floor(i / 4) * 196, 248, 170, s2(v), c, v >= 0 ? VERDE : ROJO));
    const g2 = S('g', { class: 'st2' }, svg), tot = suma(filas.map(f => f[1]));
    T(g2, 1430, 262, '=', F(700, 56, TINTA));
    chip(g2, 1470, 160, 230, 170, n1(M.pred), 'predicción', UDLA, UDLA);
    S('rect', { x: 0, y: 470, width: 1700, height: 78, rx: 12, fill: '#FBF7F8' }, g2);
    T(g2, 850, 522, 'Los 8 aportes suman ' + s1(tot) + ' MPa = ' + n1(M.pred) + ' − ' + n1(M.base), F(700, 34, TINTA));
  },

  /* La cascada de la mezcla 521, completa */
  cascadaJoven(slide) {
    cascada(slide.querySelector('#cjHost'), DS.joven, { W: 1000, H: 560, x0: 330, dom: [10, 40], fila: 50 });
  },
});
