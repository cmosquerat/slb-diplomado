/* ===========================================
   PARTE 4 · EL MODELO TAMBIÉN MIRA IMÁGENES · CARTAS DINAMOMÉTRICAS
   Cifras en D4 (hooks4a_datos.js), medidas con Gemini 3.5 Flash-Lite
   =========================================== */
function tomate(g, x, y, r, col) {
  S('circle', { cx: x, cy: y, r, fill: col, stroke: '#00000022', 'stroke-width': 2 }, g);
  S('path', { d: `M${x - 18} ${y - r + 6} L${x} ${y - r - 10} L${x + 18} ${y - r + 6} L${x} ${y - r + 2} Z`, fill: '#3F7D2C' }, g);
  S('ellipse', { cx: x - r * .35, cy: y - r * .35, rx: r * .18, ry: r * .1, fill: '#ffffff66' }, g);
}
function canasta(g, x, y, tit, cols) {
  T(g, x + 150, y - 14, tit, F(700, 26), 'middle');
  S('path', { d: `M${x} ${y} L${x + 300} ${y} L${x + 270} ${y + 120} L${x + 30} ${y + 120} Z`, fill: '#F6EFE6', stroke: '#B08B5B', 'stroke-width': 3 }, g);
  cols.forEach((c, i) => tomate(g, x + 90 + i * 120, y + 62, 40, c));
}
const ROJO = '#B91C1C', VERDOSO = '#7FA04A', PINTON = '#D9822B', MADURO = '#C62828';

Object.assign(HOOKS, {
  /* Tomates maduros: sin regla cada quien trae otros; con regla traen lo mismo */
  tomates4(slide) {
    const svg = lienzo(slide.querySelector('#to4Host'), 1760, 600);
    T(svg, 260, 40, 'En la tienda', F(700, 26, TENUE));
    tomate(svg, 120, 130, 56, VERDOSO); tomate(svg, 260, 130, 56, PINTON); tomate(svg, 400, 130, 56, MADURO);
    T(svg, 120, 225, 'verde', F(500, 22, TENUE)); T(svg, 260, 225, 'pintón', F(500, 22, TENUE)); T(svg, 400, 225, 'rojo', F(500, 22, TENUE));
    S('rect', { x: 60, y: 290, width: 400, height: 80, rx: 40, fill: '#fff', stroke: PIZARRA, 'stroke-width': 3 }, svg);
    T(svg, 260, 342, '«Tráeme los maduros»', F(700, 30));
    /* paso 1: cada quien entiende otra cosa */
    const g1 = S('g', { class: 'solo1' }, svg);
    canasta(g1, 620, 120, 'Persona A', [PINTON, MADURO]);
    canasta(g1, 1040, 120, 'Persona B', [MADURO]);
    T(g1, 1040, 340, 'Dos canastas distintas con la misma instrucción', F(600, 28, UDLA), 'middle');
    /* pasos 2 y 3: con la regla, lo mismo */
    const g2 = S('g', { class: 'st2' }, svg);
    S('rect', { x: 40, y: 400, width: 1680, height: 96, rx: 14, fill: '#fff', stroke: UDLA, 'stroke-width': 3 }, g2);
    T(g2, 70, 440, 'Tu regla:', F(800, 26, UDLA), 'start');
    T(g2, 70, 478, 'maduro = rojo entero, sin partes verdes. Si no hay ninguno, llámame.', F(600, 28), 'start');
    const g2b = S('g', { class: 'solo2' }, svg);
    canasta(g2b, 620, 120, 'Persona A', [MADURO]);
    canasta(g2b, 1040, 120, 'Persona B', [MADURO]);
    /* paso 3: con fotos pasa igual */
    const g3 = S('g', { class: 'st3' }, svg);
    caja(g3, { x: 620, y: 110, w: 280, h: 110, lineas: ['La imagen', 'de la carta'], fs: 28 });
    T(g3, 940, 178, '+', F(800, 44, TENUE));
    caja(g3, { x: 980, y: 110, w: 280, h: 110, lineas: ['Tu regla', 'para cada clase'], fs: 28, stroke: UDLA });
    S('line', { x1: 1270, y1: 165, x2: 1330, y2: 165, stroke: PIZARRA, 'stroke-width': 4 }, g3);
    caja(g3, { x: 1340, y: 110, w: 360, h: 110, lineas: ['Una clase', 'o «no se puede saber»'], fs: 28, stroke: VERDE });
    T(g3, 1160, 290, 'Sin la regla, el modelo usa la suya', F(600, 28, UDLA), 'middle');
  },


  /* Multimodal: antes solo texto; ahora imagen + instrucción juntas */
  multi4(slide) {
    const svg = lienzo(slide.querySelector('#mu4Host'), 1760, 520); puntas(svg);
    T(svg, 40, 30, 'Antes', F(700, 24, TENUE), 'start');
    caja(svg, { x: 40, y: 50, w: 480, h: 110, lineas: ['Texto', '«¿Qué es un tomate pintón?»'], fs: 26 });
    fl(svg, 530, 105, 640, 105);
    caja(svg, { x: 650, y: 50, w: 300, h: 110, lineas: ['Modelo'], fs: 30, stroke: AZUL, color: AZUL });
    fl(svg, 960, 105, 1070, 105);
    caja(svg, { x: 1080, y: 50, w: 620, h: 110, lineas: ['Texto', '«Uno que empieza a ponerse rojo»'], fs: 26 });
    const g1 = S('g', { class: 'st1' }, svg);
    T(g1, 40, 230, 'Multimodal', F(800, 24, UDLA), 'start');
    S('rect', { x: 30, y: 245, width: 590, height: 240, rx: 18, fill: 'none', stroke: UDLA, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, g1);
    S('rect', { x: 50, y: 265, width: 260, height: 200, rx: 12, fill: '#F6EFE6', stroke: PIZARRA, 'stroke-width': 3 }, g1);
    tomate(g1, 100, 380, 34, VERDOSO); tomate(g1, 180, 380, 34, PINTON); tomate(g1, 260, 380, 34, MADURO);
    T(g1, 180, 300, 'imagen', F(600, 22, TENUE));
    caja(g1, { x: 330, y: 305, w: 270, h: 120, lineas: ['Instrucción', '«¿Cuáles están', 'maduros?»'], fs: 24 });
    T(g1, 325, 512, 'van juntas, en una lista', F(600, 24, UDLA));
    fl(g1, 630, 365, 640, 365);
    caja(g1, { x: 650, y: 310, w: 300, h: 110, lineas: ['Modelo', 'multimodal'], fs: 30, stroke: AZUL, color: AZUL });
    fl(g1, 960, 365, 1070, 365);
    caja(S('g', { class: 'solo1' }, svg), { x: 1080, y: 310, w: 620, h: 110, lineas: ['Texto', '«El de la derecha»'], fs: 26 });
    caja(S('g', { class: 'st2' }, svg), { x: 1080, y: 310, w: 620, h: 110, lineas: ['JSON', '{"maduros": 1}'], fs: 26, stroke: VERDE, fill: '#F2FAF4' });
  },

  /* El balancín, las varillas, la bomba y el sensor */
  balancin4(slide) {
    const svg = lienzo(slide.querySelector('#ba4Host'), 1760, 560), MET = '#374151'; puntas(svg);
    S('rect', { x: 0, y: 330, width: 1000, height: 230, fill: '#EFE6D8' }, svg);
    S('line', { x1: 0, y1: 330, x2: 1000, y2: 330, stroke: '#8A6D46', 'stroke-width': 4 }, svg);
    S('rect', { x: 280, y: 312, width: 440, height: 20, fill: PIZARRA }, svg);
    S('path', { d: 'M440 312 L500 135 L560 312', fill: 'none', stroke: PIZARRA, 'stroke-width': 10 }, svg);
    S('line', { x1: 250, y1: 128, x2: 720, y2: 140, stroke: MET, 'stroke-width': 20 }, svg);
    S('path', { d: 'M260 100 Q190 140 245 215 L270 215 L270 100 Z', fill: MET }, svg);
    S('line', { x1: 705, y1: 140, x2: 660, y2: 262, stroke: MET, 'stroke-width': 9 }, svg);
    S('circle', { cx: 660, cy: 272, r: 38, fill: '#9CA3AF', stroke: MET, 'stroke-width': 4 }, svg);
    T(svg, 600, 100, 'balancín', F(700, 28));
    /* varilla pulida, cabezal y tubería */
    S('line', { x1: 220, y1: 210, x2: 220, y2: 520, stroke: TINTA, 'stroke-width': 5 }, svg);
    S('rect', { x: 196, y: 300, width: 48, height: 30, fill: '#9CA3AF', stroke: MET, 'stroke-width': 3 }, svg);
    S('line', { x1: 200, y1: 330, x2: 200, y2: 545, stroke: PIZARRA, 'stroke-width': 3 }, svg);
    S('line', { x1: 240, y1: 330, x2: 240, y2: 545, stroke: PIZARRA, 'stroke-width': 3 }, svg);
    S('rect', { x: 198, y: 480, width: 44, height: 60, rx: 4, fill: '#BFDBFE', stroke: AZUL, 'stroke-width': 3 }, svg);
    T(svg, 270, 420, 'sarta de varillas', F(600, 24, TENUE), 'start');
    T(svg, 270, 518, 'bomba', F(700, 26, AZUL), 'start');
    /* paso 1: sube y baja */
    const g1 = S('g', { class: 'st1' }, svg);
    fl(g1, 130, 260, 130, 150, { col: UDLA, w: 6, id: 'flR' }); fl(g1, 130, 150, 130, 260, { col: UDLA, w: 6, id: 'flR' });
    T(g1, 120, 300, 'sube y baja', F(700, 24, UDLA), 'middle');
    caja(g1, { x: 1040, y: 60, w: 660, h: 150, lineas: ['Una carrera', 'una subida y una bajada', 'unas 6 a 10 por minuto'], fs: 28, stroke: UDLA, color: UDLA });
    /* paso 2: el sensor */
    const g2 = S('g', { class: 'st2' }, svg);
    S('circle', { cx: 220, cy: 255, r: 16, fill: NAR, stroke: '#fff', 'stroke-width': 3 }, g2);
    S('line', { x1: 238, y1: 255, x2: 1030, y2: 330, stroke: NAR, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, g2);
    caja(g2, { x: 1040, y: 260, w: 660, h: 150, lineas: ['Sensor en la varilla de arriba', 'carga: cuánto peso siente', 'posición: qué tan arriba está'], fs: 28, stroke: NAR, color: NAR });
  },

  /* Carga contra posición: la subida, la bajada y la figura cerrada */
  firma4(slide) {
    const svg = lienzo(slide.querySelector('#fi4Host'), 1760, 540), x0 = 140, y0 = 470, w = 900, h = 380, e = .1;
    const P = ([x, y]) => `${x0 + x * w} ${y0 - y * h}`;
    const d = pts => 'M' + pts.map(P).join(' L');
    flecha(svg, 'ejeF4', TENUE);
    S('line', { x1: x0 - 30, y1: y0 + 30, x2: x0 + w + 60, y2: y0 + 30, stroke: TENUE, 'stroke-width': 3, 'marker-end': 'url(#ejeF4)' }, svg);
    S('line', { x1: x0 - 30, y1: y0 + 30, x2: x0 - 30, y2: y0 - h - 50, stroke: TENUE, 'stroke-width': 3, 'marker-end': 'url(#ejeF4)' }, svg);
    T(svg, x0 + w / 2, y0 + 66, 'posición de la varilla', F(600, 26, TENUE));
    T(svg, x0 - 10, y0 - h - 30, 'carga', F(600, 26, TENUE), 'start');
    T(svg, x0, y0 + 66, 'abajo', F(500, 22, TENUE)); T(svg, x0 + w, y0 + 66, 'arriba', F(500, 22, TENUE));
    const g3 = S('g', { class: 'st3' }, svg);
    S('path', { d: d([[0, 0], [e, 1], [1, 1], [1 - e, 0]]) + ' Z', fill: '#98002A14' }, g3);
    const g1 = S('g', { class: 'st1' }, svg);
    flecha(g1, 'subF4', AZUL);
    S('path', { d: d([[0, 0], [e, 1], [1, 1]]), fill: 'none', stroke: AZUL, 'stroke-width': 7, 'stroke-linejoin': 'round', 'marker-end': 'url(#subF4)' }, g1);
    T(g1, x0 + w / 2, y0 - h - 18, 'subida: carga el líquido', F(700, 26, AZUL));
    const g2 = S('g', { class: 'st2' }, svg);
    flecha(g2, 'bajF4', NAR);
    S('path', { d: d([[1, 1], [1 - e, 0], [0, 0]]), fill: 'none', stroke: NAR, 'stroke-width': 7, 'stroke-linejoin': 'round', 'marker-end': 'url(#bajF4)' }, g2);
    T(g2, x0 + w / 2, y0 - 16, 'bajada: suelta el peso', F(700, 26, NAR));
    caja(g3, { x: 1140, y: 150, w: 580, h: 180, lineas: ['Carta dinamométrica', 'un ciclo de la bomba', 'sana: casi un rectángulo'], fs: 30, stroke: UDLA, color: UDLA });
  },

  /* Las cuatro formas: normal y tres fallas */
  fallas4(slide) {
    const svg = lienzo(slide.querySelector('#fa4Host'), 1760, 470), pw = 330, ph = 230;
    const normal = [[0, 0], [.1, 1], [1, 1], [.9, 0], [0, 0]];
    const gas = [[0, 0], [.1, 1], [1, 1]];
    for (let t = .05; t <= 1.001; t += .05) gas.push([1 - t * .72, (1 - t) ** 2]);
    gas.push([0, 0]);
    const techo = [];
    for (let x = 0; x <= 1.001; x += .025) {
      const sube = x < .45 ? 1 - (1 - x / .45) ** 2 : 1, baja = x > .62 ? 1 - .4 * ((x - .62) / .38) ** 1.6 : 1;
      techo.push([x, Math.min(sube, baja) * .92]);
    }
    const casos = [
      ['Normal', normal, null, 'las cuatro esquinas'],
      ['Golpe de fluido', [[0, 0], [.1, 1], [1, 1], [.97, .92], [.55, .82], [.47, .02], [0, 0]], 'golpe', 'falta la esquina'],
      ['Interferencia de gas', gas, 'gas', 'cae en curva'],
      ['Fuga en la válvula viajera', techo.concat([[.95, 0], [0, 0]]), 'fuga', 'techo redondo'],
    ];
    casos.forEach(([tit, pts, marca, nota], i) => {
      const g = S('g', i ? { class: 'st' + i } : {}, svg), x0 = 20 + i * 440, y0 = 340;
      const P = ([x, y]) => `${x0 + 40 + x * pw} ${y0 - y * ph}`, d = ps => 'M' + ps.map(P).join(' L');
      S('rect', { x: x0, y: 20, width: 410, height: 440, rx: 16, fill: '#fff', stroke: '#E6DCE0', 'stroke-width': 3 }, g);
      T(g, x0 + 205, 66, tit, F(700, i === 3 ? 24 : 28, i ? UDLA : VERDE));
      S('line', { x1: x0 + 30, y1: y0 + 14, x2: x0 + 390, y2: y0 + 14, stroke: TENUE, 'stroke-width': 2 }, g);
      S('line', { x1: x0 + 30, y1: y0 + 14, x2: x0 + 30, y2: y0 - ph - 14, stroke: TENUE, 'stroke-width': 2 }, g);
      if (i) S('path', { d: d(normal), fill: 'none', stroke: '#B9ADB2', 'stroke-width': 3, 'stroke-dasharray': '8 7' }, g);
      if (marca === 'golpe') S('path', { d: d([[.55, .8], [.97, .9], [.9, 0], [.47, 0]]) + ' Z', fill: '#B91C1C22' }, g);
      S('path', { d: d(pts), fill: 'none', stroke: AZUL, 'stroke-width': 6, 'stroke-linejoin': 'round' }, g);
      if (marca === 'gas') S('path', { d: d(gas.slice(2, -1)), fill: 'none', stroke: UDLA, 'stroke-width': 8 }, g);
      if (marca === 'fuga') S('path', { d: d(techo), fill: 'none', stroke: UDLA, 'stroke-width': 8 }, g);
      T(g, x0 + 205, 420, nota, F(600, 26, i ? UDLA : VERDE));
    });
  },

  /* El conjunto de datos: cuántas, qué es una imagen, las etiquetas y la pregunta */
  datos4(slide) {
    const svg = lienzo(slide.querySelector('#da4Host'), 840, 590);
    T(svg, 0, 80, '24 cartas', FD(84, UDLA), 'start');
    T(svg, 340, 80, 'inventadas', F(700, 40, UDLA), 'start');
    T(svg, 0, 128, 'dibujadas con Python, no medidas en un pozo', F(500, 26, TENUE), 'start');
    const g1 = S('g', { class: 'st1' }, svg);
    T(g1, 0, 190, 'Imagen PNG de 400 × 300 píxeles', F(600, 28), 'start');
    T(g1, 0, 228, 'ejes de posición y carga · sin título', F(500, 26, TENUE), 'start');
    const g2 = S('g', { class: 'st2' }, svg);
    T(g2, 0, 290, 'etiquetas.csv · 6 de cada caso', F(700, 26), 'start');
    const filas = [['carta_01.png', 'normal'], ['carta_15.png', 'golpe de fluido'], ['carta_02.png', 'interferencia de gas'], ['carta_04.png', 'fuga en la válvula viajera']];
    S('rect', { x: 0, y: 304, width: 820, height: 40, fill: '#F3EDEF' }, g2);
    T(g2, 16, 332, 'archivo', FM(700, 22), 'start'); T(g2, 250, 332, 'clase', FM(700, 22), 'start');
    filas.forEach(([a, c], i) => {
      T(g2, 16, 372 + i * 34, a, FM(500, 22, TENUE), 'start'); T(g2, 250, 372 + i * 34, c, FM(500, 22), 'start');
    });
    caja(S('g', { class: 'st3' }, svg), { x: 0, y: 510, w: 820, h: 72, lineas: ['¿Reconoce la falla solo mirando la imagen?'], fs: 28, stroke: UDLA, color: UDLA });
  },

  /* Solución 13: aciertos por caso, de 6, con las dos instrucciones */
  sol13(slide) {
    const svg = lienzo(slide.querySelector('#s13Host'), 640, 510), x0 = 10, ancho = 440;
    leyenda(svg, 10, 30, [['solo nombres', '#9AA4B2'], ['con formas', UDLA]], 24);
    D4.e13.forEach(([c, a, b], i) => {
      const y = 50 + i * 115;
      T(svg, x0, y + 26, c, F(700, 24), 'start');
      [[a, '#9AA4B2'], [b, UDLA]].forEach(([v, col], k) => {
        const yy = y + 34 + k * 38;
        S('rect', { x: x0, y: yy, width: ancho, height: 32, rx: 6, fill: '#F3EDEF' }, svg);
        S('rect', { x: x0, y: yy, width: Math.max(4, v / 6 * ancho), height: 32, rx: 6, fill: col }, svg);
        T(svg, x0 + ancho + 14, yy + 25, v + ' de 6', FM(700, 24, col === UDLA ? UDLA : TINTA), 'start');
      });
    });
  },
});
