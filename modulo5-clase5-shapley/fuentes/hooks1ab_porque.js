/* ===========================================
   POR QUÉ HACE FALTA ENTENDER AL MODELO (p1ab_porque.html)
   Los casos reales van dibujados, sin cifras inventadas. Las del concreto salen de DS.
   Todo va dentro de una función para no chocar con los nombres de otras partes.
   =========================================== */
(() => {
  const RJ = '#B91C1C', AMA = '#E0A100', NIEVE = '#D5DEE7';
  let nclip = 0;
  const n1 = v => coma(Math.abs(v).toFixed(1));
  const UN = { cemento: ' kg', escoria: ' kg', ceniza: ' kg', agua: ' kg', aditivo: ' kg', grava: ' kg', arena: ' kg', edad: ' días' };
  const val = (M, c) => coma(String(+M.x[c].toFixed(2))) + UN[c];
  /* Un bocadillo de diálogo con la punta hacia abajo, en px */
  function bocadillo(g, x, y, w, h, txt, o) {
    o = o || {};
    const r = 16, px = o.px === undefined ? x + 50 : o.px, col = o.col || UDLA, fs = o.fs || 30;
    S('path', { d: `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${px + 34} L${px + 6} ${y + h + 32} L${px} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`, fill: o.fill || '#FBF7F8', stroke: col, 'stroke-width': 3 }, g);
    return T(g, x + w / 2, y + h / 2 + fs * .36, txt, F(700, fs, o.tcol || TINTA));
  }
  /* Una persona: cabeza en (x, y). o: {casco, corbata} */
  function gente(g, x, y, col, o) {
    o = o || {};
    S('circle', { cx: x, cy: y, r: 30, fill: col }, g);
    S('path', { d: `M${x - 58} ${y + 140} q0 -92 58 -92 q58 0 58 92 z`, fill: col }, g);
    if (o.casco) { S('path', { d: `M${x - 34} ${y - 8} a34 32 0 0 1 68 0 z`, fill: AMA }, g); S('rect', { x: x - 42, y: y - 12, width: 84, height: 10, rx: 5, fill: AMA }, g); }
    if (o.corbata) S('path', { d: `M${x} ${y + 50} l-9 12 l9 54 l9 -54 z`, fill: '#fff' }, g);
  }
  const bien = (g, x, y, s) => S('path', { d: `M${x} ${y + s * .5} l${s * .35} ${s * .35} l${s * .65} ${-s * .8}`, fill: 'none', stroke: VERDE, 'stroke-width': s * .18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const mal = (g, x, y, s) => S('path', { d: `M${x} ${y} l${s} ${s} M${x + s} ${y} l${-s} ${s}`, stroke: RJ, 'stroke-width': s * .18, 'stroke-linecap': 'round' }, g);
  /* Un arbolito: copa y tronco */
  function arbol(g, x, y, s, col) { S('path', { d: `M${x} ${y} l${s * .5} ${s * .8} h${-s} z`, fill: col }, g); S('rect', { x: x - s * .08, y: y + s * .8, width: s * .16, height: s * .25, fill: col }, g); }
  /* La cabeza de un lobo o de un husky, mirando a la derecha, en una caja de 200 × 220 */
  function canino(g, x, y, s, tipo) {
    const t = S('g', { transform: `translate(${x} ${y}) scale(${s})` }, g), lobo = tipo === 'lobo';
    S('path', { d: 'M0 220 L8 120 L22 70 L30 6 L60 52 L72 12 L98 64 L140 86 L186 104 L188 118 L178 127 L140 133 L120 150 L112 220 Z', fill: lobo ? '#7A706A' : '#3B4048' }, t);
    S('path', { d: 'M33 24 L52 52 L34 58 z M75 22 L90 58 L76 60 z', fill: lobo ? '#5C534E' : '#5A6170' }, t);
    S('path', { d: 'M94 72 L140 92 L182 108 L178 126 L140 132 L120 148 L104 152 L90 118 Z', fill: lobo ? '#B3AAA2' : '#F5F5F5' }, t);
    if (!lobo) S('path', { d: 'M74 60 l16 4 l-6 9 z', fill: '#F5F5F5' }, t);
    S('circle', { cx: 86, cy: 82, r: 7, fill: lobo ? '#D9A425' : '#3B82F6' }, t);
    S('circle', { cx: 184, cy: 111, r: 8, fill: '#1C1416' }, t);
  }
  /* Una foto dibujada: fondo de nieve o de pasto y el animal. Devuelve el recorte y el suelo para dibujar encima */
  function foto(g, x, y, w, h, fondo, animal, s) {
    const id = 'pqf' + (++nclip), cp = S('clipPath', { id }, S('defs', {}, g));
    S('rect', { x, y, width: w, height: h, rx: 10 }, cp);
    const f = S('g', { 'clip-path': `url(#${id})` }, g), hz = y + h * .66, nieve = fondo === 'nieve';
    const suelo = `M${x} ${hz} q${w * .25} ${-h * .07} ${w * .5} 0 t${w * .5} 0 V${y + h} H${x} z`;
    S('rect', { x, y, width: w, height: h, fill: nieve ? NIEVE : '#CFE5F3' }, f);
    S('path', { d: suelo, fill: nieve ? '#FFFFFF' : '#86B86F' }, f);
    if (nieve) for (let i = 0; i < Math.round(w * h / 2400); i++) S('circle', { cx: x + azar(i * 7 + nclip * 31) * w, cy: y + azar(i * 13 + nclip * 17) * (hz - y), r: 2 + azar(i * 5 + nclip) * 4 * Math.max(s, .5), fill: '#fff' }, f);
    else for (let i = 0; i < Math.round(w / 12); i++) { const gx = x + azar(i * 11 + nclip * 7) * w, gy = hz + 12 + azar(i * 17 + nclip * 5) * (y + h - hz - 14); S('path', { d: `M${gx} ${gy} l-4 -12 M${gx} ${gy} l3 -14`, stroke: '#5E9A4E', 'stroke-width': 2.5 }, f); }
    canino(f, x + w * .5 - 104 * s, y + h - 218 * s, s, animal);
    S('rect', { x, y, width: w, height: h, rx: 10, fill: 'none', stroke: GRIS, 'stroke-width': 3 }, g);
    return { id, suelo, hz };
  }
  /* Una red neuronal chiquita: tres capas de puntos unidas */
  function red(g, x, y, w, h) {
    const capas = [3, 4, 2], xs = capas.map((_, i) => x + i * w / 2), pts = capas.map((n, i) => Array.from({ length: n }, (_, j) => [xs[i], y + (j + .5) * h / n]));
    for (let i = 0; i < 2; i++) pts[i].forEach(a => pts[i + 1].forEach(b => S('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#B9ADB2', 'stroke-width': 1.5 }, g)));
    pts.flat().forEach(([px, py]) => S('circle', { cx: px, cy: py, r: 8, fill: PIZARRA }, g));
  }
  /* Una gota de agua centrada en (cx, cy) */
  const gota = (g, cx, cy, r) => S('path', { d: `M${cx} ${cy - r * 1.6} C${cx + r * .25} ${cy - r} ${cx + r} ${cy - r * .3} ${cx + r} ${cy + r * .25} A${r} ${r} 0 0 1 ${cx - r} ${cy + r * .25} C${cx - r} ${cy - r * .3} ${cx - r * .25} ${cy - r} ${cx} ${cy - r * 1.6} Z`, fill: '#3B82F6' }, g);

  Object.assign(HOOKS, {
    /* 1 · El bosque acierta más, pero es una caja negra con 300 árboles */
    pqAcierta(slide) {
      const svg = lienzo(slide.querySelector('#pqH1'), 1700, 480); puntas(svg);
      const Mt = DS.metricas, M = DS.fuerte, base = 400, esc = 270 / Math.max(Mt.lin[0], Mt.rf[0]);
      T(svg, 10, 34, 'Error medio en mezclas que no vio', F(600, 27, TENUE), 'start');
      [['Regresión lineal', Mt.lin[0], '#9AA4B2', 50], ['Bosque aleatorio', Mt.rf[0], UDLA, 310]].forEach(([n, v, c, x]) => {
        S('rect', { x, y: base - v * esc, width: 200, height: v * esc, rx: 6, fill: c }, svg);
        T(svg, x + 100, base - v * esc - 16, coma(v.toFixed(2)) + ' MPa', FM(700, 32, c === UDLA ? UDLA : TINTA));
        T(svg, x + 100, base + 42, n, F(600, 28));
      });
      S('line', { x1: 20, x2: 570, y1: base, y2: base, stroke: TENUE, 'stroke-width': 2 }, svg);
      S('line', { x1: 630, x2: 630, y1: 10, y2: 470, stroke: '#E2D9DC', 'stroke-width': 3 }, svg);
      /* paso 1: entra una mezcla, sale un número */
      const g1 = S('g', { class: 'st1' }, svg);
      S('rect', { x: 670, y: 40, width: 270, height: 240, rx: 16, fill: '#fff', stroke: '#CFC4C8', 'stroke-width': 2 }, g1);
      T(g1, 694, 86, 'Una mezcla', F(800, 28), 'start');
      ['cemento', 'agua', 'edad'].forEach((c, i) => { T(g1, 694, 138 + i * 42, c, F(500, 26, TENUE), 'start'); T(g1, 918, 138 + i * 42, val(M, c), FM(600, 24), 'end'); });
      T(g1, 694, 260, 'y cinco columnas más', F(500, 22, TENUE), 'start');
      fl(g1, 950, 160, 1006, 160, { id: 'flP' });
      S('rect', { x: 1016, y: 40, width: 280, height: 240, rx: 16, fill: '#2E3544' }, g1);
      T(g1, 1156, 82, 'Bosque aleatorio', F(700, 26, '#fff'));
      T(g1, 1156, 210, '?', FD(120, '#fff') + ';fill:#fff', 'middle', 'hasta1');
      fl(g1, 1306, 160, 1362, 160, { id: 'flP' });
      T(g1, 1374, 186, n1(M.pred) + ' MPa', FD(72, UDLA), 'start');
      /* paso 2: adentro hay 300 árboles; uno de ellos, de cerca */
      const g2 = S('g', { class: 'st2' }, svg);
      for (let i = 0; i < 300; i++) arbol(g2, 1036 + (i % 20) * 12.6 + 6, 100 + Math.floor(i / 20) * 11.6, 9, i % 7 ? '#8FC39E' : '#C7E6CF');
      S('path', { d: 'M1016 280 L900 312 M1296 280 L1420 312', stroke: GRIS, 'stroke-width': 2, 'stroke-dasharray': '6 6' }, g2);
      S('rect', { x: 900, y: 312, width: 520, height: 162, rx: 14, fill: '#F6FAF7', stroke: '#B9D8C2', 'stroke-width': 2 }, g2);
      const nodo = (x, y, t) => { S('rect', { x: x - 82, y: y - 26, width: 164, height: 40, rx: 10, fill: '#fff', stroke: VERDE, 'stroke-width': 2.5 }, g2); T(g2, x, y + 2, t, F(700, 23, VERDE)); };
      [[1160, 346, 1030, 404], [1160, 346, 1290, 404]].forEach(([a, b, c, d]) => S('line', { x1: a, y1: b + 14, x2: c, y2: d - 26, stroke: VERDE, 'stroke-width': 2.5 }, g2));
      [[1030, 404, 950], [1030, 404, 1100], [1290, 404, 1220], [1290, 404, 1370]].forEach(([a, b, c]) => { S('line', { x1: a, y1: b + 14, x2: c, y2: 452, stroke: VERDE, 'stroke-width': 2.5 }, g2); S('circle', { cx: c, cy: 458, r: 9, fill: VERDE }, g2); });
      nodo(1160, 346, '¿edad?'); nodo(1030, 404, '¿cemento?'); nodo(1290, 404, '¿agua?');
      T(g2, 670, 380, 'Uno de los', F(700, 28, VERDE), 'start');
      T(g2, 670, 416, '300 árboles', F(700, 28, VERDE), 'start');
      /* paso 3: quien firma pregunta por qué */
      const g3 = S('g', { class: 'st3' }, svg);
      gente(g3, 1600, 344, PIZARRA);
      bocadillo(g3, 1450, 224, 240, 62, '¿Por qué?', { px: 1560 });
    },

    /* 2 · El lobo y el husky: el modelo miraba la nieve */
    pqHusky(slide) {
      const svg = lienzo(slide.querySelector('#pqH2'), 1700, 480);
      const W = 420, H = 290, y0 = 44, xs = [0, 460, 920];
      const dice = (g, x, txt, ok) => { T(g, x, 384, 'El modelo dice: ' + txt, F(600, 30), 'start'); (ok ? bien : mal)(g, x + 330, 358, 32); };
      T(svg, xs[0], 30, 'Un lobo', F(700, 28), 'start'); foto(svg, xs[0], y0, W, H, 'nieve', 'lobo', 1.1); dice(svg, xs[0], 'lobo', true);
      T(svg, xs[1], 30, 'Un husky', F(700, 28), 'start'); foto(svg, xs[1], y0, W, H, 'pasto', 'husky', 1.1); dice(svg, xs[1], 'husky', true);
      /* paso 1: un husky en la nieve */
      const g1 = S('g', { class: 'st1' }, svg);
      T(g1, xs[2], 30, 'Un husky en la nieve', F(700, 28), 'start');
      const f3 = foto(g1, xs[2], y0, W, H, 'nieve', 'husky', 1.1);
      T(g1, xs[2], 384, 'El modelo dice: lobo', F(700, 30, RJ), 'start'); mal(g1, xs[2] + 330, 360, 28);
      /* paso 2: lo que miró el modelo; lo demás se apaga */
      const g2 = S('g', { class: 'st2' }, svg), gc = S('g', { 'clip-path': `url(#${f3.id})` }, g2);
      S('rect', { x: xs[2], y: y0, width: W, height: H, fill: '#4B5563', opacity: .82 }, gc);
      S('path', { d: f3.suelo, fill: '#fff' }, gc);
      S('path', { d: f3.suelo, fill: 'none', stroke: '#F59E0B', 'stroke-width': 8 }, gc);
      T(g2, xs[2] + W / 2, y0 + H - 34, 'Se fijó en la nieve', F(800, 32, '#B45309'), 'middle');
      /* paso 3: con qué fotos aprendió */
      const g3 = S('g', { class: 'st3' }, svg), xm = 1420, mw = 128, mh = 88;
      S('line', { x1: 1385, x2: 1385, y1: 10, y2: 470, stroke: '#E2D9DC', 'stroke-width': 3 }, g3);
      T(g3, xm, 30, 'Con qué aprendió', F(700, 26), 'start');
      T(g3, xm, 76, 'Lobos', F(600, 24, TENUE), 'start');
      [0, 1].forEach(k => foto(g3, xm + k * (mw + 14), 88, mw, mh, 'nieve', 'lobo', .34));
      T(g3, xm, 214, 'Huskies', F(600, 24, TENUE), 'start');
      [0, 1].forEach(k => foto(g3, xm + k * (mw + 14), 226, mw, mh, 'pasto', 'husky', .34));
      T(g3, xm, 384, 'Aprendió:', F(600, 28, TENUE), 'start');
      T(g3, xm, 428, 'nieve = lobo', F(800, 36, RJ), 'start');
    },

    /* 3 · Neumonía y asma: una regla verdadera en los datos y peligrosa al usarla */
    pqAsma(slide) {
      const svg = lienzo(slide.querySelector('#pqH3'), 1700, 480); puntas(svg);
      /* la decisión que apoya el modelo */
      gente(svg, 70, 46, PIZARRA);
      T(svg, 146, 92, 'Paciente con', F(700, 30), 'start'); T(svg, 146, 130, 'neumonía', F(700, 30), 'start');
      fl(svg, 330, 112, 400, 112, { id: 'flP' });
      caja(svg, { x: 410, y: 56, w: 290, h: 112, lineas: ['Modelo', 'riesgo de morir'], fs: 30 });
      fl(svg, 704, 100, 790, 52, { id: 'flP' }); fl(svg, 704, 124, 790, 160, { id: 'flP' });
      caja(svg, { x: 800, y: 10, w: 360, h: 82, lineas: ['Riesgo alto', 'se queda en el hospital'], fs: 27 });
      caja(svg, { x: 800, y: 120, w: 360, h: 82, lineas: ['Riesgo bajo', 'se va a casa'], fs: 27 });
      /* paso 1: la regla que aprendió */
      const g1 = S('g', { class: 'st1' }, svg);
      S('rect', { x: 0, y: 250, width: 720, height: 120, rx: 14, fill: '#FBF7F8', stroke: UDLA, 'stroke-width': 3 }, g1);
      T(g1, 26, 290, 'La regla que sacó de los datos', F(600, 26, TENUE), 'start');
      T(g1, 26, 346, 'tiene asma  →  menos riesgo', F(800, 40, UDLA) + ';white-space:pre', 'start');
      /* paso 2: lo que pasó de verdad */
      const g2 = S('g', { class: 'st2' }, svg);
      S('line', { x1: 770, x2: 770, y1: 240, y2: 470, stroke: '#E2D9DC', 'stroke-width': 3 }, g2);
      T(g2, 810, 270, 'Lo que pasó en esos hospitales', F(600, 26, TENUE), 'start');
      caja(g2, { x: 810, y: 296, w: 220, h: 100, lineas: ['Tiene asma'], fs: 29 });
      fl(g2, 1034, 346, 1084, 346, { id: 'flA', col: AZUL });
      caja(g2, { x: 1092, y: 296, w: 300, h: 100, lineas: ['Va directo a', 'cuidados intensivos'], fs: 28, stroke: AZUL, color: AZUL, fill: '#EEF3FD' });
      fl(g2, 1396, 346, 1446, 346, { id: 'flA', col: AZUL });
      caja(g2, { x: 1454, y: 296, w: 246, h: 100, lineas: ['Lo atienden más', 'y muere menos'], fs: 28 });
      T(g2, 1242, 440, 'El modelo no veía este paso', F(700, 27, AZUL));
      S('path', { d: 'M1242 412 v-12', stroke: AZUL, 'stroke-width': 3 }, g2);
      /* paso 3: usado a ciegas, el paciente con asma se va a casa */
      const g3 = S('g', { class: 'st3' }, svg);
      S('rect', { x: 794, y: 114, width: 372, height: 94, rx: 16, fill: 'none', stroke: RJ, 'stroke-width': 6 }, g3);
      fl(g3, 704, 124, 790, 160, { id: 'flR', col: RJ, w: 6 });
      T(g3, 1196, 150, 'Con asma:', F(800, 32, RJ), 'start'); T(g3, 1196, 190, 'a casa', F(800, 32, RJ), 'start');
      mal(g3, 1390, 140, 46);
      /* paso 4: la red neuronal que no se usó */
      const g4 = S('g', { class: 'st4' }, svg);
      red(g4, 20, 392, 120, 84);
      T(g4, 180, 424, 'Red neuronal: la más precisa', F(700, 28), 'start');
      T(g4, 180, 462, 'No la usaron.', F(800, 28, RJ), 'start');
    },

    /* 4 · La herramienta de selección que copió una injusticia */
    pqAmazon(slide) {
      const svg = lienzo(slide.querySelector('#pqH4'), 1700, 480); puntas(svg);
      for (let k = 5; k >= 0; k--) icoArchivo(svg, 40 + k * 18, 30 + k * 14, 140, PIZARRA);
      T(svg, 20, 316, 'Hojas de vida de diez años,', F(600, 28), 'start');
      T(svg, 20, 354, 'casi todas de hombres', F(600, 28, TENUE), 'start');
      fl(svg, 330, 160, 400, 160, { id: 'flP' });
      caja(svg, { x: 410, y: 100, w: 250, h: 120, lineas: ['Modelo', 'califica'], fs: 32 });
      fl(svg, 664, 160, 730, 160, { id: 'flP' });
      T(svg, 740, 178, '★★★★★', F(700, 50, AMA), 'start');
      T(svg, 740, 226, 'de 1 a 5 estrellas', F(500, 26, TENUE), 'start');
      /* paso 1: dos hojas de vida iguales salvo una línea */
      const g1 = S('g', { class: 'st1' }, svg);
      S('line', { x1: 1030, x2: 1030, y1: 10, y2: 470, stroke: '#E2D9DC', 'stroke-width': 3 }, g1);
      [[1080, false], [1400, true]].forEach(([x, extra]) => {
        S('rect', { x, y: 20, width: 290, height: 300, rx: 12, fill: '#fff', stroke: PIZARRA, 'stroke-width': 3 }, g1);
        S('circle', { cx: x + 46, cy: 66, r: 22, fill: '#CFC4C8' }, g1);
        [[84, 150], [84, 110]].forEach(([dx, w], j) => S('rect', { x: x + dx, y: 52 + j * 22, width: w, height: 12, rx: 6, fill: '#CFC4C8' }, g1));
        [0, 1, 2, 3].forEach(j => S('rect', { x: x + 24, y: 120 + j * 30, width: j % 2 ? 200 : 240, height: 12, rx: 6, fill: '#E2D9DC' }, g1));
        if (extra) { S('rect', { x: x + 14, y: 242, width: 262, height: 64, rx: 8, fill: '#FDECEC' }, g1); T(g1, x + 26, 268, 'Capitana del club de', F(600, 21, RJ), 'start'); T(g1, x + 26, 294, 'ajedrez de mujeres', F(800, 21, RJ), 'start'); }
      });
      T(g1, 1080, 364, 'Sin esa línea', F(600, 28, TENUE), 'start');
      T(g1, 1400, 364, 'Con esa línea:', F(600, 28, TENUE), 'start');
      T(g1, 1400, 404, 'nota más baja', F(800, 30, RJ), 'start');
      /* paso 2: lo copió de los datos */
      const g2 = S('g', { class: 'st2' }, svg);
      T(g2, 20, 420, 'Nadie lo programó así:', F(800, 34, UDLA), 'start');
      T(g2, 20, 462, 'lo copió de los datos.', F(800, 34, UDLA), 'start');
    },

    /* 5 · Quien firma, quien aprueba y quien pide cuentas */
    pqFirma(slide) {
      const svg = lienzo(slide.querySelector('#pqH5'), 1700, 480);
      const P = [
        ['¿Por qué aguanta?', 'Ingeniero', 'firma el diseño', {}, 'doc'],
        ['¿Por qué es seguro?', 'Supervisor de HSE', 'aprueba un trabajo', { casco: true }, 'lista'],
        ['¿Por qué decidieron eso?', 'Cliente o regulador', 'pide cuentas', { corbata: true }, 'edif'],
      ];
      P.forEach(([q, quien, hace, o, obj], i) => {
        const cx = 280 + i * 570, g = S('g', i ? { class: 'st' + i } : {}, svg);
        bocadillo(g, cx - 230, 10, 460, 70, q, { px: cx - 120 });
        gente(g, cx - 90, 180, i === 1 ? '#0E7490' : PIZARRA, o);
        if (obj === 'doc') { icoArchivo(g, cx - 10, 170, 150, PIZARRA); S('path', { d: `M${cx + 30} 300 q10 -18 20 0 t20 0 t20 0`, fill: 'none', stroke: AZUL, 'stroke-width': 3 }, g); }
        if (obj === 'lista') { S('rect', { x: cx + 10, y: 172, width: 110, height: 146, rx: 8, fill: '#fff', stroke: PIZARRA, 'stroke-width': 3 }, g); [0, 1, 2].forEach(j => { bien(g, cx + 24, 188 + j * 40, 22); S('rect', { x: cx + 56, y: 200 + j * 40, width: 50, height: 9, rx: 4, fill: '#CFC4C8' }, g); }); }
        if (obj === 'edif') { S('rect', { x: cx + 14, y: 170, width: 120, height: 150, fill: '#E2E8F0', stroke: PIZARRA, 'stroke-width': 3 }, g); for (let j = 0; j < 9; j++) S('rect', { x: cx + 28 + (j % 3) * 34, y: 186 + Math.floor(j / 3) * 40, width: 22, height: 24, fill: '#94A3B8' }, g); }
        T(g, cx, 366, quien, F(700, 30));
        T(g, cx, 400, hace, F(500, 27, TENUE));
      });
      /* paso 3: la respuesta que no sirve */
      const g3 = S('g', { class: 'st3' }, svg);
      const r = T(g3, 560, 464, '«Porque lo dijo el modelo»', F(700, 34), 'middle'), b = r.getBBox();
      S('line', { x1: b.x - 10, x2: b.x + b.width + 10, y1: b.y + b.height * .55, y2: b.y + b.height * .55, stroke: RJ, 'stroke-width': 5 }, g3);
      T(g3, 920, 464, 'No pasa ninguna revisión.', F(800, 34, RJ), 'start');
    },

    /* 6 · Entender al modelo encuentra errores en los datos y enseña sobre el proceso */
    pqAprende(slide) {
      const svg = lienzo(slide.querySelector('#pqH6'), 1700, 480); puntas(svg);
      T(svg, 0, 30, 'Lo que más usa un modelo (ejemplo inventado)', F(600, 26, TENUE), 'start');
      const filas = [['edad', 330], ['laboratorio', 290], ['cemento', 250], ['agua', 160], ['arena', 60]];
      filas.forEach(([c, w], i) => {
        const y = 56 + i * 62, sosp = c === 'laboratorio';
        T(svg, 230, y + 30, c, F(700, 28), 'end');
        S('rect', { x: 250, y, width: w, height: 40, rx: 6, fill: BARRA }, svg);
        if (sosp) { const g1 = S('g', { class: 'st1' }, svg); S('rect', { x: 250, y, width: w, height: 40, rx: 6, fill: NAR }, g1); S('rect', { x: 40, y: y - 8, width: 560, height: 56, rx: 10, fill: 'none', stroke: NAR, 'stroke-width': 4 }, g1); T(g1, 620, y + 34, '?', FD(56, NAR), 'start'); }
      });
      const g1 = S('g', { class: 'st1' }, svg);
      T(g1, 0, 400, '¿Por qué pesa tanto el laboratorio?', F(700, 29, NAR), 'start');
      T(g1, 0, 440, 'Revisa los datos: quizás uno mide distinto.', F(600, 27, TINTA), 'start');
      /* paso 2: lo que enseña del proceso */
      const g2 = S('g', { class: 'st2' }, svg);
      S('line', { x1: 780, x2: 780, y1: 10, y2: 470, stroke: '#E2D9DC', 'stroke-width': 3 }, g2);
      T(g2, 830, 30, 'Lo que se espera ver en el concreto', F(600, 26, TENUE), 'start');
      gota(g2, 930, 170, 54);
      T(g2, 930, 284, 'más agua', F(700, 30, AZUL));
      fl(g2, 1030, 170, 1150, 170, { id: 'flP' });
      const cx = 1270;
      S('rect', { x: cx - 70, y: 92, width: 140, height: 150, fill: '#B8B2AE' }, g2);
      S('ellipse', { cx, cy: 242, rx: 70, ry: 18, fill: '#A39D99' }, g2);
      S('ellipse', { cx, cy: 92, rx: 70, ry: 18, fill: '#CFCAC6' }, g2);
      S('path', { d: `M${cx - 10} 112 l18 30 l-14 24 l20 34 l-10 26`, fill: 'none', stroke: '#5E5357', 'stroke-width': 3 }, g2);
      fl(g2, cx + 120, 110, cx + 120, 230, { id: 'flR', col: RJ, w: 6 });
      T(g2, cx, 284, 'menos resistencia', F(700, 30, RJ));
      bien(g2, 830, 358, 34); T(g2, 884, 390, 'Coincide con lo que se sabe: más confianza.', F(600, 27), 'start');
      T(g2, 838, 448, '?', FD(44, NAR), 'start'); T(g2, 884, 444, 'Dice lo contrario: hay que revisar.', F(600, 27), 'start');
    },

    /* 7 · Local y global */
    pqDos(slide) {
      const svg = lienzo(slide.querySelector('#pqH7'), 1700, 480); puntas(svg);
      const M = DS.fuerte;
      T(svg, 0, 34, 'Local · una mezcla', F(800, 34, UDLA), 'start');
      S('rect', { x: 0, y: 56, width: 330, height: 420, rx: 14, fill: '#fff', stroke: '#CFC4C8', 'stroke-width': 2 }, svg);
      T(svg, 22, 96, 'Fila ' + M.fila, F(800, 26), 'start');
      DS.cols.forEach((c, i) => { T(svg, 22, 140 + i * 42, c, F(500, 25, TENUE), 'start'); T(svg, 308, 140 + i * 42, val(M, c), FM(600, 23), 'end'); });
      fl(svg, 340, 290, 400, 290, { id: 'flP' });
      S('rect', { x: 410, y: 236, width: 150, height: 110, rx: 14, fill: '#2E3544' }, svg);
      [0, 1, 2].forEach(k => arbol(svg, 445 + k * 40, 256, 36, '#8FC39E'));
      T(svg, 485, 330, 'bosque', F(600, 20, '#fff'));
      fl(svg, 566, 290, 612, 290, { id: 'flP' });
      T(svg, 620, 314, n1(M.pred) + ' MPa', FD(64, UDLA), 'start');
      bocadillo(svg, 560, 130, 330, 62, '¿Por qué este número?', { px: 660, fs: 27 });
      /* paso 1: global */
      const g1 = S('g', { class: 'st1' }, svg);
      S('line', { x1: 920, x2: 920, y1: 10, y2: 470, stroke: '#E2D9DC', 'stroke-width': 3 }, g1);
      T(g1, 960, 34, 'Global · todas las mezclas', F(800, 34, AZUL), 'start');
      for (let k = 5; k >= 0; k--) S('rect', { x: 960 + k * 14, y: 80 + k * 14, width: 170, height: 230, rx: 10, fill: '#fff', stroke: '#CFC4C8', 'stroke-width': 2 }, g1);
      [0, 1, 2, 3, 4, 5, 6, 7].forEach(j => S('rect', { x: 980, y: 100 + j * 24, width: 120, height: 12, rx: 5, fill: '#E2D9DC' }, g1));
      fl(g1, 1214, 200, 1268, 200, { id: 'flA', col: AZUL });
      T(g1, 1290, 76, '¿Cuáles usa más?', F(700, 28), 'start');
      DS.cols.forEach((c, i) => {
        const y = 96 + i * 46;
        T(g1, 1420, y + 25, c, F(600, 24), 'end');
        S('rect', { x: 1434, y, width: 250, height: 32, rx: 6, fill: 'none', stroke: AZUL, 'stroke-width': 2, 'stroke-dasharray': '6 6' }, g1);
      });
      /* paso 2: la global junta muchas locales */
      const g2 = S('g', { class: 'st2' }, svg);
      [[80, VERDE], [130, VERDE], [55, RJ], [100, VERDE], [40, RJ], [70, VERDE], [30, RJ], [20, VERDE]].forEach(([w, c], j) => S('rect', { x: 980, y: 100 + j * 24, width: w, height: 12, rx: 5, fill: c }, g2));
      T(g2, 1080, 420, 'una explicación', F(600, 26, TENUE)); T(g2, 1080, 452, 'local por mezcla', F(600, 26, TENUE));
      S('path', { d: 'M760 340 C 820 450, 910 440, 952 300', fill: 'none', stroke: UDLA, 'stroke-width': 4, 'stroke-dasharray': '10 8', 'marker-end': `url(#flR${svg.dataset.p})` }, g2);
    },

    /* 8 · El puente: un pago entre personas, una predicción entre columnas */
    pqPuente(slide) {
      const svg = lienzo(slide.querySelector('#pqH8'), 1700, 470); puntas(svg);
      const JC = [['A', UDLA], ['B', AZUL], ['C', VERDE]];
      T(svg, 0, 34, 'Un pago', F(800, 34), 'start');
      S('path', { d: 'M110 120 q-20 -40 20 -44 h60 q40 4 20 44 q90 40 60 150 q-10 30 -60 34 h-120 q-50 -4 -60 -34 q-30 -110 60 -150 z', fill: AMA }, svg);
      S('rect', { x: 110, y: 112, width: 120, height: 14, rx: 7, fill: '#B07D00' }, svg);
      T(svg, 170, 262, '$', FD(110, '#fff') + ';fill:#fff');
      JC.forEach(([p, col], i) => {
        const x = 520 + i * 120;
        fl(svg, 300, 200, x - 52, 120 + i * 70, { id: 'flP' });
        S('circle', { cx: x, cy: 100 + i * 70, r: 26, fill: col }, svg);
        S('path', { d: `M${x - 44} ${172 + i * 70} q0 -64 44 -64 q44 0 44 64 z`, fill: col }, svg);
        T(svg, x, 160 + i * 70, p, F(800, 28, '#fff'));
      });
      T(svg, 0, 380, '¿Cuánto le toca a cada uno?', F(700, 30, TINTA), 'start');
      /* paso 1: una predicción entre las columnas */
      const g1 = S('g', { class: 'st1' }, svg), M = DS.fuerte;
      S('line', { x1: 860, x2: 860, y1: 10, y2: 390, stroke: '#E2D9DC', 'stroke-width': 3 }, g1);
      T(g1, 900, 34, 'Una predicción', F(800, 34), 'start');
      S('rect', { x: 900, y: 140, width: 240, height: 110, rx: 14, fill: '#FBF7F8', stroke: UDLA, 'stroke-width': 3 }, g1);
      T(g1, 1020, 218, n1(M.pred) + ' MPa', FD(58, UDLA));
      ['cemento', 'agua', 'aditivo', 'edad', '…'].forEach((c, i) => {
        const y = 60 + i * 62;
        fl(g1, 1146, 195, 1330, y + 24, { id: 'flP', w: 3 });
        S('rect', { x: 1340, y, width: 220, height: 48, rx: 24, fill: '#fff', stroke: PIZARRA, 'stroke-width': 3 }, g1);
        T(g1, 1450, y + 33, c, F(700, 26));
      });
      T(g1, 900, 380, '¿Cuánto puso cada columna?', F(700, 30, TINTA), 'start');
      /* paso 2: el nombre */
      const g2 = S('g', { class: 'st2' }, svg);
      S('rect', { x: 0, y: 410, width: 1700, height: 60, rx: 12, fill: '#FBF1F4' }, g2);
      T(g2, 850, 452, 'Valores de Shapley: la parte justa de cada uno · Lloyd Shapley, 1953', F(700, 30, UDLA));
    },
  });
})();
