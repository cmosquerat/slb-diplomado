/* ===========================================
   BLOQUE 6a · PROYECTO FINAL: LOS VECTORES (EMBEDDINGS)
   D6A sale de cifras_6a.py: seis frases y una pregunta medidas con gemini-embedding-001, su mapa
   (PCA a 2 de las seis frases; la pregunta se proyecta), dos pares por significado y por palabras,
   y lo que pesa pegar los cinco manuales de la demo en cada pregunta.
   =========================================== */
const D6A = {"modelo": "gemini-embedding-001", "dim": 3072, "frases": [{"k": "g1", "t": "Hay una fuga de gas en la válvula.", "grupo": "gas", "x": -0.3459, "y": 0.3432}, {"k": "g2", "t": "Se escapa gas por el cabezal del pozo.", "grupo": "gas", "x": -0.3465, "y": 0.2799}, {"k": "c1", "t": "El trabajador se cayó de la torre.", "grupo": "caida", "x": -0.1162, "y": -0.4421}, {"k": "c2", "t": "Un obrero resbaló desde lo alto de la plataforma.", "grupo": "caida", "x": -0.1213, "y": -0.4243}, {"k": "a1", "t": "El almuerzo de la cuadrilla llega a las doce.", "grupo": "comida", "x": 0.4778, "y": 0.1107}, {"k": "a2", "t": "La comida del equipo llega al mediodía.", "grupo": "comida", "x": 0.452, "y": 0.1326}], "pregunta": {"t": "¿Qué hago si huele a gas cerca del pozo?", "x": -0.2447, "y": 0.2533, "sim": [0.712, 0.843, 0.537, 0.55, 0.529, 0.53]}, "sim": [[1.0, 0.827, 0.6, 0.603, 0.555, 0.584], [0.827, 1.0, 0.624, 0.645, 0.572, 0.582], [0.6, 0.624, 1.0, 0.859, 0.598, 0.604], [0.603, 0.645, 0.859, 1.0, 0.607, 0.607], [0.555, 0.572, 0.598, 0.607, 1.0, 0.854], [0.584, 0.582, 0.604, 0.607, 0.854, 1.0]], "primeros": [0.011, -0.019, 0.017, -0.079], "pares": [{"a": "El pozo dejó de producir.", "b": "Ya no sale petróleo.", "comunes": [], "p": 0.838}, {"a": "El banco del parque está mojado.", "b": "El banco me cobró una comisión.", "comunes": ["el", "banco"], "p": 0.603}], "manual": {"paginas": 204, "docs": 5, "tok_todo": 74964, "tok_pag": 603, "seg_todo": 2.6, "seg_pag": 0.8, "usd_todo": 22.49, "usd_pag": 0.18, "pregunta": "¿Puedo confiar en el olfato para saber si hay H2S?"}};
const G6A = { gas: NAR, caida: AZUL, comida: VERDE };
/* Un alfiler de mapa con la punta en (x, y) */
function alfiler6a(g, x, y, col) {
  S('path', { d: `M${x} ${y} C${x - 6} ${y - 12} ${x - 17} ${y - 20} ${x - 17} ${y - 32} A17 17 0 1 1 ${x + 17} ${y - 32} C${x + 17} ${y - 20} ${x + 6} ${y - 12} ${x} ${y} Z`, fill: col, stroke: '#fff', 'stroke-width': 2 }, g);
  S('circle', { cx: x, cy: y - 32, r: 6, fill: '#fff' }, g);
}
/* Una frase palabra por palabra; las que están en comunes llevan fondo amarillo */
function frase6a(g, x, y, texto, comunes, fs) {
  let xx = x;
  texto.split(' ').forEach(w => {
    const limpia = w.toLowerCase().replace(/[^a-záéíóúñü]/g, '');
    const t = T(g, xx, y, w, F(600, fs), 'start'), ww = t.getBBox().width;
    if (comunes.includes(limpia)) g.insertBefore(S('rect', { x: xx - 5, y: y - fs * 0.86, width: ww + 10, height: fs * 1.18, rx: 6, fill: '#FDE68A' }, g), t);
    xx += ww + fs * 0.28;
  });
}
/* Tres cifras en fila: [valor, rótulo] */
function cifras6a(g, x, y, items, col) {
  [0, 290, 500].forEach((dx, i) => {
    T(g, x + dx, y, items[i][0], FM(800, 40, col), 'start');
    T(g, x + dx, y + 36, items[i][1], F(500, 24, TENUE), 'start');
  });
}
/* Las páginas de los manuales, en una grilla de 34 por 6 */
function paginas6a(g, x, y, n, col) {
  let d = '';
  for (let i = 0; i < n; i++) d += `M${x + (i % 34) * 16} ${y + Math.floor(i / 34) * 20}h12v16h-12z`;
  S('path', { d, fill: col }, g);
}

Object.assign(HOOKS, {
  /* El problema: Gemini no leyó tus manuales; pegarlos todos o buscar la página que sirve */
  v6aProblema(slide) {
    const M = D6A.manual, svg = lienzo(slide.querySelector('#v6aPrHost'), 1760, 560); puntas(svg);
    S('rect', { x: 0, y: 6, width: 1760, height: 70, rx: 35, fill: '#F3EDEF' }, svg);
    T(svg, 36, 51, 'Pregunta', F(700, 26, TENUE), 'start');
    T(svg, 170, 53, '«' + M.pregunta + '»', F(700, 34), 'start');
    /* paso 0: Gemini y tus manuales, sin conexión */
    const g0 = S('g', { class: 'hasta0' }, svg);
    caja(g0, { x: 100, y: 190, w: 470, h: 220, lineas: ['Gemini', 'aprendió de textos', 'públicos de internet'], fs: 38, stroke: AZUL, color: AZUL });
    logo(g0, 'googlegemini', 307, 122, 56);
    [0, 1, 2, 3, 4].forEach(i => icoArchivo(g0, 1130 + i * 120, 215, 110, PIZARRA));
    T(g0, 1410, 380, 'Tus manuales: ' + M.paginas + ' páginas', F(700, 32), 'middle');
    S('line', { x1: 590, y1: 300, x2: 1100, y2: 300, stroke: '#CFC4C8', 'stroke-width': 5, 'stroke-dasharray': '14 12' }, g0);
    S('circle', { cx: 845, cy: 300, r: 44, fill: '#fff', stroke: UDLA, 'stroke-width': 5 }, g0);
    T(g0, 845, 318, '✗', F(800, 52, UDLA), 'middle');
    T(g0, 845, 395, 'nunca los leyó', F(700, 30, UDLA), 'middle');
    /* paso 1: pegar todo en cada pregunta */
    const g1 = paso(svg, 1);
    T(g1, 0, 132, 'Pegar los ' + M.docs + ' manuales en cada pregunta', F(800, 30), 'start');
    paginas6a(g1, 0, 152, M.paginas, '#B9ADB2');
    fl(g1, 560, 211, 640, 211, {});
    caja(g1, { x: 650, y: 166, w: 240, h: 92, lineas: ['Gemini'], fs: 34, stroke: AZUL, color: AZUL });
    fl(g1, 900, 211, 960, 211, {});
    cifras6a(g1, 990, 206, [[fmt(M.tok_todo), 'tokens'], [coma(M.seg_todo) + ' s', 'por pregunta'], [coma(M.usd_todo.toFixed(2)) + ' USD', 'cada 1.000 preguntas']], UDLA);
    /* paso 2: buscar primero la página que sirve */
    const g2 = paso(svg, 2);
    T(g2, 0, 336, 'Buscar primero la página que sirve', F(800, 30, VERDE), 'start');
    paginas6a(g2, 0, 356, M.paginas, '#E9E2E5');
    const px = 22 * 16, py = 356 + 3 * 20;
    S('rect', { x: px, y: py, width: 12, height: 16, rx: 2, fill: VERDE }, g2);
    S('circle', { cx: px + 6, cy: py + 8, r: 26, fill: 'none', stroke: VERDE, 'stroke-width': 5 }, g2);
    S('line', { x1: px + 25, y1: py - 11, x2: px + 42, y2: py - 28, stroke: VERDE, 'stroke-width': 7, 'stroke-linecap': 'round' }, g2);
    fl(g2, 560, 415, 640, 415, { col: VERDE, id: 'flV' });
    caja(g2, { x: 650, y: 370, w: 240, h: 92, lineas: ['Gemini'], fs: 34, stroke: AZUL, color: AZUL });
    fl(g2, 900, 415, 960, 415, { col: VERDE, id: 'flV' });
    cifras6a(g2, 990, 410, [[fmt(M.tok_pag), 'tokens'], [coma(M.seg_pag) + ' s', 'por pregunta'], [coma(M.usd_pag.toFixed(2)) + ' USD', 'cada 1.000 preguntas']], VERDE);
    /* paso 3: el nombre */
    const g3 = paso(svg, 3);
    S('rect', { x: 0, y: 494, width: 1760, height: 64, rx: 14, fill: UDLA }, g3);
    T(g3, 34, 538, 'RAG: buscar primero, responder después', F(800, 34, '#fff'), 'start');
    T(g3, 1726, 537, 'Retrieval-Augmented Generation', F(500, 27, '#FFE4EA'), 'end');
  },

  /* Como un GPS: dos números ubican un lugar; una frase recibe 3.072 */
  v6aGps(slide) {
    const svg = lienzo(slide.querySelector('#v6aGpHost'), 1760, 540); puntas(svg);
    const X = lon => 110 + (lon + 80.6) / 3.2 * 620, Y = lat => 40 + (0.6 - lat) / 3.4 * 420;
    S('rect', { x: 60, y: 10, width: 700, height: 480, rx: 18, fill: '#EEF5EE', stroke: '#C9D9CB', 'stroke-width': 3 }, svg);
    [-80, -79, -78].forEach(v => { S('line', { x1: X(v), x2: X(v), y1: 14, y2: 486, stroke: '#D5E3D7', 'stroke-width': 2 }, svg); T(svg, X(v), 524, coma(v), FM(600, 24, TENUE)); });
    [0, -1, -2].forEach(v => { S('line', { x1: 64, x2: 756, y1: Y(v), y2: Y(v), stroke: '#D5E3D7', 'stroke-width': 2 }, svg); T(svg, 50, Y(v) + 8, coma(v), FM(600, 24, TENUE), 'end'); });
    T(svg, 756, 524, 'longitud', F(600, 24, TENUE), 'end'); T(svg, 74, 42, 'latitud', F(600, 24, TENUE), 'start');
    /* [nombre, latitud, longitud, anclaje, dx, dy] */
    const L = [['Quito', -0.2, -78.5, 'end', -66, -40], ['Cumbayá', -0.2, -78.4, 'start', 16, 38], ['Guayaquil', -2.2, -79.9, 'start', 26, -40]];
    L.forEach(([n, lat, lon]) => alfiler6a(svg, X(lon), Y(lat), UDLA));
    L.forEach(([n, lat, lon, an, dx, dy]) => {
      rotulo(svg, X(lon) + dx, Y(lat) + dy, n, F(800, 30), an);
      rotulo(svg, X(lon) + dx, Y(lat) + dy + 32, '(' + coma(lat) + ' ; ' + coma(lon) + ')', FM(600, 24, TENUE), an);
    });
    const g1 = paso(svg, 1), cxq = (X(-78.5) + X(-78.4)) / 2;
    S('ellipse', { cx: cxq, cy: Y(-0.2) - 22, rx: 50, ry: 42, fill: 'none', stroke: VERDE, 'stroke-width': 5, 'stroke-dasharray': '10 8' }, g1);
    rotulo(g1, cxq + 40, Y(-0.2) - 80, 'cerca: números parecidos', F(800, 28, VERDE), 'middle');
    S('line', { x1: X(-78.5) - 8, y1: Y(-0.2) + 14, x2: X(-79.9) + 8, y2: Y(-2.2) - 50, stroke: UDLA, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, g1);
    rotulo(g1, 510, 300, 'lejos: números distintos', F(800, 28, UDLA), 'middle');
    /* la frase y sus números */
    const g2 = paso(svg, 2);
    S('rect', { x: 840, y: 30, width: 916, height: 96, rx: 16, fill: '#fff', stroke: PIZARRA, 'stroke-width': 3 }, g2);
    T(g2, 1300, 92, '«' + D6A.frases[0].t + '»', F(700, 34), 'middle');
    fl(g2, 1300, 136, 1300, 214, { w: 5 });
    logo(g2, 'googlegemini', 1330, 150, 40);
    T(g2, 1384, 182, 'Gemini', F(700, 30, AZUL), 'start');
    S('rect', { x: 840, y: 226, width: 916, height: 96, rx: 16, fill: '#1E2430' }, g2);
    T(g2, 1300, 288, '[ ' + D6A.primeros.map(v => coma(v.toFixed(3))).join('  ') + '  … ]', FM(700, 34, '#E6EDF3'), 'middle');
    T(g2, 1300, 382, fmt(D6A.dim) + ' números', F(800, 44, UDLA), 'middle');
    const g3 = paso(svg, 3);
    T(g3, 1300, 448, 'Esa lista es el vector de la frase.', F(700, 34), 'middle');
    T(g3, 1300, 496, 'El GPS usa 2 números. Gemini usa ' + fmt(D6A.dim) + '.', F(500, 30, TENUE), 'middle');
  },

  /* Las seis frases en el mapa: PCA a 2 de sus vectores reales */
  v6aMapa(slide) {
    const Fr = D6A.frases, svg = lienzo(slide.querySelector('#v6aMaHost'), 1760, 540);
    const X = v => 260 + (v + 0.40) * 1500, Y = v => 250 - v * 440;
    S('rect', { x: 0, y: 0, width: 1760, height: 540, rx: 18, fill: '#FBF8F9', stroke: '#E8DFE2', 'stroke-width': 2 }, svg);
    const pasoDe = { g1: 0, g2: 1, c1: 2, c2: 2, a1: 3, a2: 3 };
    /* dónde va el texto de cada punto: [dx, dy, anclaje] */
    const lab = { g1: [26, -14, 'start'], g2: [26, 32, 'start'], c1: [26, 44, 'start'], c2: [26, -26, 'start'], a1: [-26, 48, 'end'], a2: [-26, -26, 'end'] };
    [['gas', 1], ['caida', 2], ['comida', 3]].forEach(([gr, k]) => {
      const pts = Fr.filter(f => f.grupo === gr), cx = (X(pts[0].x) + X(pts[1].x)) / 2, cy = (Y(pts[0].y) + Y(pts[1].y)) / 2;
      S('ellipse', { cx, cy, rx: Math.abs(X(pts[0].x) - X(pts[1].x)) / 2 + 52, ry: Math.abs(Y(pts[0].y) - Y(pts[1].y)) / 2 + 46, fill: G6A[gr], 'fill-opacity': .13, class: 'st' + k }, svg);
    });
    Fr.forEach(f => {
      const g = paso(svg, pasoDe[f.k]), x = X(f.x), y = Y(f.y), [dx, dy, an] = lab[f.k];
      S('circle', { cx: x, cy: y, r: 15, fill: G6A[f.grupo], stroke: '#fff', 'stroke-width': 3 }, g);
      rotulo(g, x + dx, y + dy, f.t, F(600, 28), an);
    });
    const g4 = paso(svg, 4);
    caja(g4, { x: 30, y: 400, w: 470, h: 120, lineas: [fmt(D6A.dim) + ' números por frase', 'aplanados a 2 con PCA'], fs: 32, stroke: PIZARRA, sw: 2 });
  },

  /* La pregunta cae en el mapa: su parecido con cada frase y las dos más cercanas */
  v6aPregunta(slide) {
    const Fr = D6A.frases, Q = D6A.pregunta, svg = lienzo(slide.querySelector('#v6aPqHost'), 1760, 540); puntas(svg);
    const X = v => 110 + (v + 0.40) * 800, Y = v => 260 - v * 440, qx = X(Q.x), qy = Y(Q.y);
    const corto = { g1: 'fuga en la válvula', g2: 'gas por el cabezal', c1: 'cayó de la torre', c2: 'resbaló de la plataforma', a1: 'almuerzo a las doce', a2: 'comida al mediodía' };
    const lab = { g1: [20, -16, 'start'], g2: [-34, 58, 'start'], c1: [24, 18, 'start'], c2: [22, -24, 'start'], a1: [-20, 46, 'end'], a2: [-20, -40, 'end'] };
    const orden = Fr.map((f, i) => i).sort((a, b) => Q.sim[b] - Q.sim[a]), top = orden.slice(0, 2);
    S('rect', { x: 0, y: 0, width: 860, height: 540, rx: 18, fill: '#FBF8F9', stroke: '#E8DFE2', 'stroke-width': 2 }, svg);
    const g1 = paso(svg, 1), g2 = paso(svg, 2);
    Fr.forEach((f, i) => {
      S('line', { x1: qx, y1: qy, x2: X(f.x), y2: Y(f.y), stroke: '#B9ADB2', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, g1);
      if (top.includes(i)) S('line', { x1: qx, y1: qy, x2: X(f.x), y2: Y(f.y), stroke: UDLA, 'stroke-width': 6 }, g2);
    });
    Fr.forEach(f => {
      const x = X(f.x), y = Y(f.y), [dx, dy, an] = lab[f.k];
      S('circle', { cx: x, cy: y, r: 13, fill: G6A[f.grupo], stroke: '#fff', 'stroke-width': 3 }, svg);
      rotulo(svg, x + dx, y + dy, corto[f.k], F(600, 26), an);
    });
    const est = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? 9 : 22, a = -Math.PI / 2 + k * Math.PI / 5; est.push((qx + r * Math.cos(a)).toFixed(1) + ' ' + (qy + r * Math.sin(a)).toFixed(1)); }
    S('path', { d: 'M' + est.join(' L') + ' Z', fill: UDLA, stroke: '#fff', 'stroke-width': 2 }, svg);
    rotulo(svg, qx + 30, qy - 4, 'tu pregunta', F(800, 28, UDLA), 'start');
    T(svg, 24, 522, '«' + Q.t + '»', F(700, 26, UDLA), 'start');
    /* las barras del parecido */
    T(g1, 900, 28, 'Parecido con la pregunta, de 0 a 1', F(700, 28, TENUE), 'start');
    const x0 = 900, ancho = 660;
    orden.forEach((i, r) => {
      const f = Fr[i], y = 52 + r * 80, p = Q.sim[i], esTop = r < 2;
      if (esTop) S('rect', { x: x0 - 14, y: y - 6, width: 874, height: 76, rx: 12, fill: '#FBEFF2', class: 'st2' }, g1);
      T(g1, x0, y + 24, f.t, F(600, 25), 'start');
      S('rect', { x: x0, y: y + 36, width: ancho, height: 24, rx: 5, fill: '#F1ECEE' }, g1);
      S('rect', { x: x0, y: y + 36, width: p * ancho, height: 24, rx: 5, fill: G6A[f.grupo], opacity: .55 }, g1);
      if (esTop) S('rect', { x: x0, y: y + 36, width: p * ancho, height: 24, rx: 5, fill: UDLA }, g2);
      T(g1, x0 + ancho + 14, y + 57, coma(p.toFixed(2)), FM(800, 28, esTop ? UDLA : TINTA), 'start');
    });
  },

  /* Por significado y no por palabras: un par sin palabras en común y otro que repite cinco */
  v6aSignificado(slide) {
    const svg = lienzo(slide.querySelector('#v6aSiHost'), 1760, 540);
    D6A.pares.forEach((par, i) => {
      const y0 = i * 276, g = paso(svg, 2 * i), gm = paso(svg, 2 * i + 1), col = i ? UDLA : VERDE;
      S('rect', { x: 0, y: y0, width: 1760, height: 252, rx: 18, fill: '#fff', stroke: '#E2D9DC', 'stroke-width': 2 }, g);
      frase6a(g, 40, y0 + 92, par.a, par.comunes, 38);
      frase6a(g, 40, y0 + 172, par.b, par.comunes, 38);
      T(g, 1160, y0 + 62, 'Palabras en común', F(600, 28, TENUE), 'start');
      T(g, 1700, y0 + 64, String(par.comunes.length), FM(800, 40, i ? '#B45309' : TINTA), 'end');
      T(gm, 1160, y0 + 140, 'Parecido', F(600, 28, TENUE), 'start');
      S('rect', { x: 1160, y: y0 + 160, width: 420, height: 40, rx: 8, fill: '#F1ECEE' }, gm);
      S('rect', { x: 1160, y: y0 + 160, width: par.p * 420, height: 40, rx: 8, fill: col }, gm);
      T(gm, 1700, y0 + 194, coma(par.p.toFixed(2)), FM(800, 40, col), 'end');
    });
  },
});
