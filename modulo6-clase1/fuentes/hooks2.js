
/* ===========================================
   PARTE 2 · La neurona, la red y la función de activación
   =========================================== */
/* La neurona de dos entradas, dibujada hasta la etapa que se pida.
   o.x: las dos entradas · o.prod: muestra los productos · o.suma: 0 sin suma, 1 la suma sin el sesgo, 2 con el sesgo
   o.act: sin definir, la neurona entrega la suma; 'off' muestra la función de activación sin aplicar; 'on' la aplica
   o.nuevo: las partes que entran animadas ('x', 'prod', 'suma', 'act') */
function dibNeurona(host, o) {
  const W = 1040, H = 540, svg = lienzo(host, W, H); flecha(svg, 'neF', PIZARRA);
  const x = o.x || [2, 3], w = [.5, -1], b = 1.5, prod = [x[0] * w[0], x[1] * w[1]], conB = o.suma >= 2, sum = prod[0] + prod[1] + (conB ? b : 0), sal = Math.max(0, sum);
  const num = v => fmm(v, Number.isInteger(v) ? 0 : 1), ncx = 500, ny = 285, nr = 128, ex = 86, ey = [150, 420], cl = k => (o.nuevo || []).includes(k) ? 'entra' : '';
  ey.forEach((y, k) => {
    T(svg, ex, y - 72, 'entrada ' + (k + 1), F(500, 26, TENUE));
    S('circle', { cx: ex, cy: y, r: 54, fill: '#fff', stroke: PIZARRA, 'stroke-width': 4 }, svg);
    T(svg, ex, y + 17, num(x[k]), F(700, 48), 'middle', cl('x'));
    const dx = ncx - ex, dy = ny - y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    S('line', { x1: ex + 60 * ux, y1: y + 60 * uy, x2: ncx - (nr + 12) * ux, y2: ny - (nr + 12) * uy, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#neF)' }, svg);
    const mx = (ex + ncx) / 2 + 26, my = (y + ny) / 2 + (k ? 82 : -44);
    T(svg, mx, my + (k ? 34 : -38), 'peso ' + (k + 1) + ': ' + num(w[k]), F(500, 26, TENUE));
    if (o.prod) rotulo(svg, mx, my, `${num(x[k])} × ${w[k] < 0 ? '(' + num(w[k]) + ')' : num(w[k])} = ${num(prod[k])}`, FM(700, 29, UDLA)).setAttribute('class', cl('prod'));
  });
  /* El sesgo entra por arriba */
  T(svg, ncx, 40, 'sesgo: ' + num(b), F(conB ? 700 : 500, 26, conB ? UDLA : APAGADO));
  S('line', { x1: ncx, y1: 54, x2: ncx, y2: ny - nr - 12, stroke: conB ? PIZARRA : APAGADO, 'stroke-width': 4, 'marker-end': 'url(#neF)' }, svg);
  /* La neurona y su suma */
  S('circle', { cx: ncx, cy: ny, r: nr, fill: '#FBEFF2', stroke: UDLA, 'stroke-width': 5 }, svg);
  if (!o.suma) { T(svg, ncx, ny + 4, 'neurona', F(600, 34)); T(svg, ncx, ny + 42, 'suma', F(500, 26, TENUE)); }
  else {
    T(svg, ncx, ny - 58, conB ? 'suma ponderada' : 'suma', F(500, conB ? 21 : 26, TENUE));
    T(svg, ncx, ny - 16, `${num(prod[0])} ${prod[1] < 0 ? '−' : '+'} ${num(Math.abs(prod[1]))}` + (conB ? ` + ${num(b)}` : ''), FM(600, 29), 'middle', cl('suma'));
    T(svg, ncx, ny + 56, '= ' + num(sum), FD(70), 'middle', cl('suma'));
  }
  if (!o.act) {
    /* Sin función de activación: la neurona entrega la suma */
    S('line', { x1: ncx + nr + 8, y1: ny, x2: 838, y2: ny, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#neF)' }, svg);
    T(svg, 912, ny - 76, 'salida', F(500, 26, TENUE));
    S('circle', { cx: 912, cy: ny, r: 60, fill: '#fff', stroke: conB ? UDLA : PIZARRA, 'stroke-width': conB ? 5 : 4 }, svg);
    T(svg, 912, ny + 16, conB ? num(sum) : '?', F(700, 44, conB ? UDLA : APAGADO), 'middle', conB ? cl('suma') : '');
    return;
  }
  /* La función de activación y la salida */
  const on = o.act === 'on';
  S('line', { x1: ncx + nr + 8, y1: ny, x2: 708, y2: ny, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#neF)' }, svg);
  T(svg, 790, ny - 84, 'función de activación', F(on ? 500 : 700, 25, on ? TENUE : UDLA));
  S('rect', { x: 720, y: ny - 66, width: 160, height: 132, rx: 14, fill: '#fff', stroke: UDLA, 'stroke-width': on ? 4 : 5, 'stroke-dasharray': on ? '' : '10 8' }, svg);
  if (on) {
    T(svg, 800, ny - 18, 'ReLU', FM(700, 32));
    S('path', { d: `M748 ${ny + 42} H800 L852 ${ny + 4}`, stroke: UDLA, 'stroke-width': 5, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
  } else T(svg, 800, ny + 18, '?', F(700, 56, UDLA));
  S('line', { x1: 884, y1: ny, x2: 916, y2: ny, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#neF)' }, svg);
  T(svg, 980, ny - 68, 'salida', F(500, 26, TENUE));
  S('circle', { cx: 980, cy: ny, r: 52, fill: '#fff', stroke: on ? UDLA : PIZARRA, 'stroke-width': on ? 5 : 4 }, svg);
  T(svg, 980, ny + 16, on ? num(sal) : '?', F(700, 46, on ? UDLA : APAGADO), 'middle', on ? cl('act') : '');
  if (on) {
    T(svg, 800, ny + 112, `${num(sum)} → ${num(sal)}`, FM(700, 29, UDLA), 'middle', cl('act'));
    T(svg, 800, ny + 146, sum < 0 ? 'es negativo: entrega cero' : 'es positivo: queda igual', F(500, 25, TENUE), 'middle', cl('act'));
  }
}

Object.assign(HOOKS, {
  /* Una entrada es el valor de una columna en una fila: tres tablas distintas, la misma pieza */
  entrada(slide) {
    const W = 1000, H = 560, host = slide.querySelector('#enHost'), P = D.p, f = P.cabeza[0], de = k => f[P.cols.indexOf(k)];
    const casos = [
      ['una fila de una tabla médica', [['glucosa', fmt(de('glucosa'), 0)], ['imc', fmt(de('imc'), 1)], ['edad', fmt(de('edad'), 0)]]],
      ['una fila de una tabla de pozos', [['presión (psi)', '2.150'], ['temperatura (°F)', '186'], ['caudal (bbl/d)', '740']]],
      ['una fila de una tabla de casas', [['área (m²)', '120'], ['habitaciones', '3'], ['antigüedad (años)', '15']]],
    ];
    botones(slide.querySelector('#enBtns'), ['Una paciente', 'Un pozo', 'Una casa'], k => {
      const svg = lienzo(host, W, H), [tit, cols] = casos[k]; flecha(svg, 'enF', PIZARRA);
      T(svg, 30, 34, tit, F(600, 26, TENUE), 'start');
      T(svg, 560, 34, 'las entradas', F(600, 26, TENUE));
      const ys = [130, 290, 450], ncx = 770, ny = 290;
      cols.forEach(([nom, val], i) => {
        const y = ys[i], g = S('g', { class: 'entra', style: `--k:${i}` }, svg);
        S('rect', { x: 30, y: y - 52, width: 380, height: 104, rx: 12, fill: '#fff', stroke: '#DCD0D4', 'stroke-width': 3 }, g);
        T(g, 54, y - 12, nom, FM(600, 24, TENUE), 'start');
        T(g, 54, y + 30, val, F(700, 38), 'start');
        S('line', { x1: 416, y1: y, x2: 496, y2: y, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#enF)' }, g);
        S('circle', { cx: 560, cy: y, r: 54, fill: '#fff', stroke: PIZARRA, 'stroke-width': 4 }, g);
        T(g, 560, y + 13, val, F(700, val.length > 4 ? 30 : 36));
        const dx = ncx - 560, dy = ny - y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
        S('line', { x1: 560 + 60 * ux, y1: y + 60 * uy, x2: ncx - 100 * ux, y2: ny - 100 * uy, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#enF)' }, svg);
      });
      S('circle', { cx: ncx, cy: ny, r: 90, fill: '#FBEFF2', stroke: UDLA, 'stroke-width': 5 }, svg);
      T(svg, ncx, ny + 10, 'neurona', F(600, 30));
      S('line', { x1: ncx + 96, y1: ny, x2: 950, y2: ny, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#enF)' }, svg);
      T(svg, 868, ny + 48, 'un número', F(500, 24, TENUE), 'start');
      if (k) T(svg, 30, 544, 'Valores de ejemplo.', F(500, 23, TENUE), 'start');
    }, 0);
  },

  /* La neurona de dos entradas, etapa por etapa: los pesos, la suma con su sesgo y la función de activación */
  neuronaPesos(slide) { dibNeurona(slide.querySelector('#npHost'), { prod: true, suma: 0, nuevo: ['prod'] }); },
  neuronaSesgo(slide) {
    const host = slide.querySelector('#nsHost');
    alPaso(slide, p => dibNeurona(host, p === 0 ? { prod: true, suma: 1, nuevo: ['suma'] } : p === 1 ? { prod: true, suma: 2, nuevo: ['suma'] } : { x: [0, 0], prod: true, suma: 2, nuevo: ['x', 'prod', 'suma'] }));
  },
  neuronaAct(slide) {
    const host = slide.querySelector('#naHost');
    alPaso(slide, p => dibNeurona(host, p === 0 ? { prod: true, suma: 2, act: 'off' } : p === 1 ? { prod: true, suma: 2, act: 'on', nuevo: ['act'] } : { x: [4, 1], prod: true, suma: 2, act: 'on', nuevo: ['x', 'prod', 'suma', 'act'] }));
  },

  /* Una neurona con 2, 8 o 100 entradas: un peso por entrada y un solo sesgo */
  muchas(slide) {
    const W = 960, H = 560, host = slide.querySelector('#muHost'), ns = [2, 8, 100];
    botones(slide.querySelector('#muBtns'), ['2 entradas', '8 entradas', '100 entradas'], k => {
      const n = ns[k], svg = lienzo(host, W, H), ncx = 610, ny = 262, nr = 104; flecha(svg, 'muF', PIZARRA);
      /* Las entradas que se dibujan: todas, o las cinco primeras y las cinco últimas */
      const idx = n <= 12 ? Array.from({ length: n }, (_, i) => i + 1) : [1, 2, 3, 4, 5, null, n - 4, n - 3, n - 2, n - 1, n];
      const paso = Math.min(110, 440 / Math.max(idx.length - 1, 1)), y0 = ny - paso * (idx.length - 1) / 2, r = Math.min(26, paso * .42);
      idx.forEach((j, i) => {
        const y = y0 + i * paso;
        if (j === null) { T(svg, 150, y + 10, '⋮', F(700, 34, TENUE)); return; }
        const g = S('g', { class: 'entra', style: `--k:${i * .4}` }, svg);
        T(g, 96, y + 8, 'x' + j, FM(600, Math.max(18, r * .95), TENUE), 'end');
        S('circle', { cx: 150, cy: y, r, fill: '#fff', stroke: PIZARRA, 'stroke-width': 3 }, g);
        const dx = ncx - 150, dy = ny - y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
        S('line', { x1: 150 + (r + 5) * ux, y1: y + (r + 5) * uy, x2: ncx - (nr + 10) * ux, y2: ny - (nr + 10) * uy, stroke: PIZARRA, 'stroke-width': 2.5, opacity: .8, 'marker-end': 'url(#muF)' }, g);
      });
      T(svg, 372, 30, 'un peso por cada entrada', F(500, 24, TENUE));
      T(svg, ncx, 40, 'sesgo b', F(500, 24, TENUE));
      S('line', { x1: ncx, y1: 54, x2: ncx, y2: ny - nr - 10, stroke: PIZARRA, 'stroke-width': 3.5, 'marker-end': 'url(#muF)' }, svg);
      S('circle', { cx: ncx, cy: ny, r: nr, fill: '#FBEFF2', stroke: UDLA, 'stroke-width': 5 }, svg);
      T(svg, ncx, ny - 8, 'suma', F(600, 30)); T(svg, ncx, ny + 28, 'ponderada', F(600, 30));
      S('line', { x1: ncx + nr + 8, y1: ny, x2: 850, y2: ny, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#muF)' }, svg);
      T(svg, 900, ny + 14, 'z', FM(700, 44, UDLA));
      T(svg, W / 2, 536, `${fmt(n)} pesos + 1 sesgo = ${fmt(n + 1)} parámetros`, FM(700, 30, UDLA), 'middle', 'entra');
      slide.querySelector('#muTxt').textContent = `Esta neurona tiene ${fmt(n + 1)}.`;
    }, 0);
  },

  /* La neurona del cerebro y la neurona artificial, una encima de la otra */
  bio(slide) {
    const W = 1000, H = 566, svg = lienzo(slide.querySelector('#biHost'), W, H); flecha(svg, 'biF', PIZARRA);
    T(svg, 0, 28, 'Una neurona del cerebro', F(700, 29), 'start');
    ['M50 62 Q200 82 286 122', 'M28 146 Q170 152 276 146', 'M50 232 Q200 212 286 170', 'M150 76 Q128 50 100 44', 'M134 150 Q110 176 82 184', 'M150 220 Q130 246 100 252']
      .forEach((d, i) => S('path', { d, stroke: PIZARRA, 'stroke-width': i < 3 ? 8 : 6, fill: 'none', 'stroke-linecap': 'round', pathLength: 1, class: 'traza', style: `animation-duration:.9s;animation-delay:${.2 + i * .1}s` }, svg));
    S('path', { d: 'M402 146 C540 108 680 184 830 146', stroke: PIZARRA, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', pathLength: 1, class: 'traza', style: 'animation-duration:1s;animation-delay:1s' }, svg);
    [['M830 146 Q880 114 934 98', 934, 98], ['M830 146 Q890 146 948 146', 948, 146], ['M830 146 Q880 178 934 196', 934, 196]].forEach(([d, x, y]) => {
      S('path', { d, stroke: PIZARRA, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', class: 'entra', style: '--k:8' }, svg);
      S('circle', { cx: x, cy: y, r: 10, fill: PIZARRA, class: 'entra', style: '--k:8' }, svg);
    });
    S('circle', { cx: 340, cy: 146, r: 64, fill: '#F3E3E7', stroke: UDLA, 'stroke-width': 5 }, svg);
    S('circle', { cx: 340, cy: 146, r: 22, fill: UDLA, opacity: .45 }, svg);
    [[120, 'ramas de entrada', 'reciben señales'], [340, 'cuerpo', 'las suma'], [840, 'fibra de salida', 'envía su señal']].forEach(([x, a, b]) => { T(svg, x, 282, a, F(600, 26)); T(svg, x, 314, b, F(500, 24, TENUE)); });
    S('line', { x1: 0, y1: 340, x2: W, y2: 340, stroke: '#DCD0D4', 'stroke-width': 2, 'stroke-dasharray': '4 8' }, svg);
    T(svg, 0, 380, 'Una neurona artificial', F(700, 29), 'start');
    [404, 460, 516].forEach(y => {
      S('circle', { cx: 120, cy: y, r: 19, fill: '#fff', stroke: PIZARRA, 'stroke-width': 4 }, svg);
      S('line', { x1: 144, y1: y, x2: 266, y2: 460 + (y - 460) * .4, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#biF)' }, svg);
    });
    S('circle', { cx: 340, cy: 460, r: 64, fill: '#FBEFF2', stroke: UDLA, 'stroke-width': 5 }, svg);
    T(svg, 340, 470, 'suma', F(600, 28));
    S('line', { x1: 408, y1: 460, x2: 800, y2: 460, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#biF)' }, svg);
    S('circle', { cx: 834, cy: 460, r: 24, fill: '#fff', stroke: UDLA, 'stroke-width': 5 }, svg);
    [[120, 'entradas'], [340, 'suma con pesos'], [834, 'salida']].forEach(([x, t]) => T(svg, x, 558, t, F(600, 26)));
  },

  /* Una neurona sin función de activación: la recta que se mueve con el peso y el sesgo */
  rectaNeurona(slide) {
    const { e, g } = ondaBase(slide.querySelector('#rnHost'), 1000, 650), O = D.o;
    const rec = S('line', { stroke: UDLA, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
    const Rw = slide.querySelector('#rnRw'), Rb = slide.querySelector('#rnRb');
    const dib = () => {
      const w = +Rw.value, b = +Rb.value, r2 = r2de(O.y, O.x.map(x => w * x + b));
      rec.setAttribute('x1', e.X(-3.2)); rec.setAttribute('y1', e.Y(-3.2 * w + b)); rec.setAttribute('x2', e.X(3.2)); rec.setAttribute('y2', e.Y(3.2 * w + b));
      slide.querySelector('#rnW').textContent = fmm(w, 2); slide.querySelector('#rnB').textContent = fmm(b, 2);
      slide.querySelector('#rnR2').textContent = fmm(r2, 2) + (r2 < 0 ? ', peor que predecir siempre el promedio' : '');
    };
    deslizar(Rw, dib); deslizar(Rb, dib); dib();
    llenar(slide, { r2: fmt(O.recta.r2, 2) });
  },

  /* La red por capas: entrada, oculta y salida */
  redDibujo(slide) {
    const W = 1040, H = 540, host = slide.querySelector('#rdHost');
    const capas = [[130, [185, 335]], [520, [110, 260, 410]], [910, [260]]], nom = ['capa de entrada', 'capa oculta', 'capa de salida'];
    alPaso(slide, p => {
      const svg = lienzo(host, W, H), vis = k => p >= 3 || k <= p ? 1 : .16, hoy = k => p < 3 && k === p;
      [0, 1].forEach(c => capas[c][1].forEach(y1 => capas[c + 1][1].forEach(y2 =>
        S('line', { x1: capas[c][0] + 48, y1, x2: capas[c + 1][0] - 48, y2, stroke: hoy(c + 1) ? UDLA : PIZARRA, 'stroke-width': hoy(c + 1) ? 4.5 : 3, opacity: vis(c + 1) * (hoy(c + 1) ? 1 : .75), class: hoy(c + 1) ? 'entra' : '' }, svg))));
      capas.forEach(([x, ys], k) => {
        T(svg, x, 36, nom[k], F(hoy(k) ? 700 : 600, 30, hoy(k) ? UDLA : TINTA)).setAttribute('opacity', vis(k));
        ys.forEach((y, j) => {
          S('circle', { cx: x, cy: y, r: 44, fill: k === 0 ? '#fff' : '#FBEFF2', stroke: k === 0 ? PIZARRA : UDLA, 'stroke-width': hoy(k) ? 6 : 4, opacity: vis(k) }, svg);
          if (k === 0) T(svg, x, y + 76, 'columna ' + (j + 1), F(500, 26, TENUE)).setAttribute('opacity', vis(k));
          if (k === 2) T(svg, x, y + 76, 'predicción', F(500, 26, TENUE)).setAttribute('opacity', vis(k));
        });
      });
      if (p >= 3) {
        T(svg, 325, 492, '6 pesos + 3 sesgos', FM(600, 27), 'middle', 'entra');
        T(svg, 715, 492, '3 pesos + 1 sesgo', FM(600, 27), 'middle', 'entra');
        T(svg, 520, 534, '13 parámetros', FM(700, 31, UDLA), 'middle', 'entra');
      }
    });
  },

  /* Las tres decisiones de la arquitectura: cada paso resalta una capa y cambia su pregunta por la respuesta */
  decisiones(slide) {
    const W = 1040, H = 560, host = slide.querySelector('#deHost');
    const capas = [
      { k: 0, x: 200, ys: [150, 230, 390], r: 30 },
      { k: 1, x: 470, ys: [110, 190, 270, 350, 430], r: 30 },
      { k: 1, x: 690, ys: [150, 230, 310, 390], r: 30 },
      { k: 2, x: 940, ys: [270], r: 36 },
    ];
    const grupos = [
      { x: 170, nom: '1 · capa de entrada', q: '¿cuántas entradas?', r: ['una por columna', 'estandarizadas'] },
      { x: 580, nom: '2 · capas ocultas', q: '¿cuántas capas y neuronas?', r: ['1 o 2 capas · 8 a 64 neuronas', 'con ReLU'] },
      { x: 915, nom: '3 · capa de salida', q: '¿qué salida?', r: ['según lo que', 'se predice'] },
    ];
    alPaso(slide, p => {
      const svg = lienzo(host, W, H), hoy = k => p >= 1 && p <= 3 && k === p - 1, vis = k => p === 0 || p === 4 || hoy(k) ? 1 : .22;
      for (let c = 0; c < 3; c++) {
        const a = capas[c], b = capas[c + 1];
        a.ys.forEach(y1 => b.ys.forEach(y2 => S('line', { x1: a.x + a.r + 4, y1, x2: b.x - b.r - 4, y2, stroke: PIZARRA, 'stroke-width': 2.5, opacity: .55 * vis(b.k) }, svg)));
      }
      capas.forEach(a => a.ys.forEach((y, j) => {
        S('circle', { cx: a.x, cy: y, r: a.r, fill: a.k === 0 ? '#fff' : '#FBEFF2', stroke: a.k === 0 ? PIZARRA : UDLA, 'stroke-width': hoy(a.k) ? 6 : 4, opacity: vis(a.k) }, svg);
        if (a.k === 0) T(svg, a.x - 44, y + 9, 'columna ' + (j < 2 ? j + 1 : 'n'), F(500, 24, TENUE), 'end').setAttribute('opacity', vis(0));
      }));
      T(svg, 200, 322, '⋮', F(700, 34, TENUE)).setAttribute('opacity', vis(0));
      T(svg, 940, 342, 'predicción', F(500, 24, TENUE)).setAttribute('opacity', vis(2));
      grupos.forEach((g, k) => {
        T(svg, g.x, 40, g.nom, F(hoy(k) ? 700 : 600, 28, hoy(k) ? UDLA : TINTA)).setAttribute('opacity', vis(k));
        const resuelta = p === 4 || (p >= 1 && k <= p - 1);
        if (!resuelta) T(svg, g.x, 512, g.q, F(500, 26, TENUE)).setAttribute('opacity', p === 0 ? 1 : .55);
        else g.r.forEach((t, i) => T(svg, g.x, 506 + 34 * i, t, F(hoy(k) ? 700 : 600, 26, hoy(k) ? UDLA : TINTA), 'middle', hoy(k) ? 'entra' : '').setAttribute('opacity', p === 4 || hoy(k) ? 1 : .5));
      });
    });
  },

  /* Tres neuronas sin activación: tres rectas, y su suma es otra recta */
  sumaRectas(slide) {
    const host = slide.querySelector('#srHost'), r = rng(11);
    const dib = () => {
      const { svg, e, g } = ondaBase(host, 1000, 600, { y0: -2.6, y1: 2.6, yticks: [-2, -1, 0, 1, 2], op: .55, ylabel: '' });
      let A = 0, B = 0;
      for (let j = 0; j < 3; j++) { const a = (r() * 2 - 1) * .8, b = (r() * 2 - 1) * 1.3; A += a; B += b; linea(g, [-3.2, 3.2], [-3.2 * a + b, 3.2 * a + b], e, AZUL, 3.5, { opacity: .85 }); }
      linea(g, [-3.2, 3.2], [-3.2 * A + B, 3.2 * A + B], e, UDLA, 7, { pathLength: 1, class: 'traza', style: 'animation-duration:.8s;animation-delay:.1s' });
      leyenda(svg, e.m.l, 30, [['la recta de cada neurona', AZUL], ['la suma: lo que predice la red', UDLA]], 22);
      rotulo(svg, e.m.l + e.iw - 18, e.m.t + e.ih - 20, `suma = ${fmm(A, 2)} · x ${B < 0 ? '−' : '+'} ${fmt(Math.abs(B), 2)}`, FM(700, 26, UDLA), 'end');
    };
    slide.querySelector('#srOtro').onclick = ev => { ev.currentTarget.blur(); dib(); }; dib();
  },

  /* La ReLU sola: máx(0, z), con un punto que se mueve */
  reluDef(slide) {
    const W = 900, H = 600, svg = lienzo(slide.querySelector('#rdfHost'), W, H);
    const e = ejes(svg, { W, H, m: { l: 70, r: 20, t: 44, b: 72 }, x0: -4.2, x1: 4.2, y0: -1.2, y1: 4.4, xticks: [-4, -2, 0, 2, 4], yticks: [0, 1, 2, 3, 4], xlabel: 'la suma ponderada, z', ylabel: 'lo que entrega la ReLU' }), g = dentro(svg, e);
    S('line', { x1: e.X(0), x2: e.X(0), y1: e.m.t, y2: e.m.t + e.ih, stroke: '#DCD0D4', 'stroke-width': 2 }, g);
    linea(g, [-1.2, 0], [-1.2, 0], e, GRIS, 4, { 'stroke-dasharray': '10 9' });
    linea(g, [-4.2, 0, 4.2], [0, 0, 4.2], e, UDLA, 7);
    rotulo(svg, e.X(-2.1), e.Y(0) - 22, 'negativo: entrega cero', F(600, 24, UDLA));
    rotulo(svg, e.X(2.9), e.Y(1.6), 'positivo: queda igual', F(600, 24, UDLA));
    const guia = S('line', { stroke: TINTA, 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, g), pt = S('circle', { r: 13, fill: '#fff', stroke: TINTA, 'stroke-width': 5 }, g);
    const R = slide.querySelector('#rdfR');
    const dib = () => {
      const z = +R.value, s = Math.max(0, z);
      guia.setAttribute('x1', e.X(z)); guia.setAttribute('x2', e.X(z)); guia.setAttribute('y1', e.Y(-1.2)); guia.setAttribute('y2', e.Y(s));
      pt.setAttribute('cx', e.X(z)); pt.setAttribute('cy', e.Y(s));
      slide.querySelector('#rdfZ').textContent = fmm(z, 1); slide.querySelector('#rdfS').textContent = fmm(s, 1);
      slide.querySelector('#rdfE').textContent = z > 0 ? 'la neurona queda activa' : 'la neurona queda apagada';
    };
    deslizar(R, dib); dib();
  },

  /* La ReLU en una neurona de una entrada: la parte de la suma que queda bajo cero se vuelve cero */
  relu(slide) {
    const W = 1000, H = 650, svg = lienzo(slide.querySelector('#reHost'), W, H);
    const e = ejes(svg, { W, H, m: { l: 70, r: 20, t: 44, b: 72 }, x0: -3.2, x1: 3.2, y0: -3, y1: 4.2, xticks: [-3, -2, -1, 0, 1, 2, 3], yticks: [-2, 0, 2, 4], xlabel: 'x' }), g = dentro(svg, e);
    S('line', { x1: e.X(-3.2), x2: e.X(3.2), y1: e.Y(0), y2: e.Y(0), stroke: TENUE, 'stroke-width': 2 }, g);
    const antes = S('path', { stroke: GRIS, 'stroke-width': 4, 'stroke-dasharray': '10 9', fill: 'none' }, g);
    const desp = S('path', { stroke: UDLA, 'stroke-width': 7, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
    const pt = S('circle', { r: 11, fill: '#fff', stroke: UDLA, 'stroke-width': 5 }, g), tx = rotulo(svg, 0, 0, 'empieza a activarse', F(600, 24, UDLA));
    leyenda(svg, e.m.l, 30, [['la suma ponderada', GRIS], ['la salida, después de la ReLU', UDLA]], 22);
    const Rw = slide.querySelector('#reRw'), Rb = slide.querySelector('#reRb');
    const dib = () => {
      const w = +Rw.value, b = +Rb.value, q = w !== 0 ? -b / w : null, xs = [-3.2];
      if (q !== null && q > -3.2 && q < 3.2) xs.push(q); xs.push(3.2);
      antes.setAttribute('d', camino([-3.2, 3.2], [-3.2 * w + b, 3.2 * w + b], e.X, e.Y));
      desp.setAttribute('d', camino(xs, xs.map(x => Math.max(0, w * x + b)), e.X, e.Y));
      const ver = q !== null && q > -3.05 && q < 3.05 ? 'visible' : 'hidden'; pt.setAttribute('visibility', ver); tx.setAttribute('visibility', ver);
      if (ver === 'visible') { pt.setAttribute('cx', e.X(q)); pt.setAttribute('cy', e.Y(0)); tx.setAttribute('x', e.X(q)); tx.setAttribute('y', e.Y(0) + 50); }
      slide.querySelector('#reW').textContent = fmm(w, 2); slide.querySelector('#reB').textContent = fmm(b, 2);
    };
    deslizar(Rw, dib); deslizar(Rb, dib); dib();
  },

  /* Lo que aporta cada neurona con ReLU y la suma, con 1, 2, 4 y 8 neuronas */
  tramos(slide) {
    const host = slide.querySelector('#quHost'), txt = slide.querySelector('#quTxt'), O = D.o, ns = ['1', '2', '4', '8'];
    const frases = [
      r => `Con <strong>una neurona</strong> la red tiene un solo cambio de pendiente: cero de un lado y una recta del otro. No alcanza para seguir los puntos. R² de ${r}.`,
      r => `Con <strong>dos neuronas</strong> hay dos cambios de pendiente. La red ya sigue la subida y la bajada de la derecha, pero no el tramo de la izquierda. R² de ${r}.`,
      r => `Con <strong>cuatro neuronas</strong>, los tramos alcanzan para acompañar las subidas y las bajadas. R² de ${r}.`,
      r => `Con <strong>ocho neuronas</strong> el ajuste mejora muy poco: varias neuronas aportan casi lo mismo. R² de ${r}.`,
    ];
    botones(slide.querySelector('#quBtns'), ['1 neurona', '2 neuronas', '4 neuronas', '8 neuronas'], k => {
      const q = O.q[ns[k]], { svg, e, g } = ondaBase(host, 1000, 540, { y0: -2.4, y1: 2.4, yticks: [-2, -1, 0, 1, 2], op: .6, ylabel: '' });
      const pred = x => q.sesgo + suma(q.neuronas.map(([w, b, v]) => v * Math.max(0, w * x + b)));
      const cortes = q.neuronas.map(([w, b]) => -b / w).filter(c => isFinite(c) && c > -3.2 && c < 3.2).sort((a, b) => a - b);
      q.neuronas.forEach(([w, b, v]) => { const c = -b / w, xs = [-3.2]; if (isFinite(c) && c > -3.2 && c < 3.2) xs.push(c); xs.push(3.2); linea(g, xs, xs.map(x => v * Math.max(0, w * x + b)), e, AZUL, 3, { opacity: .7 }); });
      const xs = [-3.2, ...cortes, 3.2];
      linea(g, xs, xs.map(pred), e, UDLA, 7, { pathLength: 1, class: 'traza', style: 'animation-duration:1.1s;animation-delay:.15s' });
      cortes.forEach(c => S('circle', { cx: e.X(c), cy: e.Y(pred(c)), r: 8, fill: '#fff', stroke: UDLA, 'stroke-width': 4, class: 'entra', style: '--k:5' }, g));
      leyenda(svg, e.m.l, 30, [['lo que aporta cada neurona', AZUL], ['la suma: lo que predice la red', UDLA]], 22);
      txt.innerHTML = frases[k](fmt(q.r2, 3));
    }, 0);
  },

  /* Tres funciones de activación, una al lado de la otra */
  activs(slide) {
    const W = 1712, H = 250, svg = lienzo(slide.querySelector('#acHost'), W, H);
    const fs = [['ReLU', x => Math.max(0, x), -.6, 4.2, [0, 2, 4]], ['Tangente hiperbólica', x => Math.tanh(x), -1.25, 1.25, [-1, 0, 1]], ['Sigmoide', x => 1 / (1 + Math.exp(-x)), -.15, 1.15, [0, .5, 1]]];
    const xs = []; for (let i = 0; i <= 160; i++) xs.push(-4 + i * .05);
    fs.forEach(([nom, f, y0, y1, yt], k) => {
      const off = k * 586, e = ejes(svg, { W, H, m: { l: off + 64, r: W - off - 528, t: 44, b: 44 }, x0: -4, x1: 4, y0, y1, xticks: [-4, -2, 0, 2, 4], yticks: yt, fs: 20 }), g = dentro(svg, e);
      S('line', { x1: e.X(0), x2: e.X(0), y1: e.m.t, y2: e.m.t + e.ih, stroke: '#DCD0D4', 'stroke-width': 2 }, g);
      linea(g, xs, xs.map(f), e, UDLA, 6, { pathLength: 1, class: 'traza', style: `animation-duration:1.1s;animation-delay:${.2 + k * .5}s` });
      T(svg, off + 64, 28, nom, F(700, 28), 'start');
    });
  },

  /* Solución del ejercicio 2: las redes sin activación caen sobre la recta; la de ReLU sigue la onda */
  sol1(slide) {
    const { svg, e, g } = ondaBase(slide.querySelector('#s1Host'), 1000, 650, { ylabel: '' }), O = D.o;
    linea(g, O.rej, O.recta.curva, e, GRIS, 13, { opacity: .55 });
    linea(g, O.rej, O.sin.curva, e, AZUL, 5);
    linea(g, O.rej, O.sin3.curva, e, NAR, 5, { 'stroke-dasharray': '3 15' });
    linea(g, O.rej, O.relu16.curva, e, UDLA, 6, { pathLength: 1, class: 'traza' });
    leyenda(svg, e.m.l, 30, [['regresión lineal', GRIS], ['16 sin activación', AZUL], ['3 capas sin activación', NAR], ['16 con ReLU', UDLA]], 21);
    llenar(slide, { recta: fmt(O.recta.r2, 3), sin: fmt(O.sin.r2, 3), sin3: fmt(O.sin3.r2, 3), relu: fmt(O.relu16.r2, 3) });
  },
});
