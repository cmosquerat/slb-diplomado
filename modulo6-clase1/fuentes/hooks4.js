/* ===========================================
   PARTES 5 Y 6 · Una red en Keras y sus curvas de error (el caso de la diabetes)
   =========================================== */
/* Barras horizontales para comparar modelos: el nombre y una nota arriba, la barra debajo y su valor al final */
function barrasModelos(host, W, filas, o) {
  o = o || {};
  const paso = o.paso || 118, alto = o.alto || 44, fs = o.fs || 27, H = 40 + filas.length * paso, svg = lienzo(host, W, H), ancho = W - 150;
  T(svg, 0, 24, o.titulo || '', F(500, 23, TENUE), 'start');
  filas.forEach(([nom, v, col, nota], i) => {
    const y = 58 + i * paso;
    const t = T(svg, 0, y + 24, nom, F(600, fs), 'start');
    if (nota) T(svg, t.getBBox().width + 16, y + 24, nota, F(500, fs - 4, TENUE), 'start');
    S('rect', { x: 0, y: y + 38, width: Math.max(v * ancho, 4), height: alto, rx: 6, fill: col, class: 'crece', style: `--k:${i}` }, svg);
    T(svg, v * ancho + 16, y + 38 + alto / 2 + fs * .38, fmt(v, 3), FM(700, fs + 5, col === BARRA ? TINTA : col), 'start', 'entra').style.setProperty('--k', i + 2);
  });
  return svg;
}
/* Las dos curvas de error de un entrenamiento, hasta la época `hasta` */
function curvasDe(g, e, red, hasta, extra) {
  const n = hasta || red.perdida.length, xs = Array.from({ length: n }, (_, i) => i + 1);
  linea(g, xs, red.perdida.slice(0, n), e, PIZARRA, 5, Object.assign({ pathLength: 1, class: 'traza', style: 'animation-duration:1.2s' }, extra || {}));
  linea(g, xs, red.valPerdida.slice(0, n), e, UDLA, 5, Object.assign({ pathLength: 1, class: 'traza', style: 'animation-duration:1.2s' }, extra || {}));
}

Object.assign(HOOKS, {
  /* Una fila de la tabla, como ficha */
  fila(slide) {
    const P = D.p, f = P.cabeza[0], un = { glucosa: 'mg/dL', presion: 'mm Hg', pliegue: 'mm', insulina: 'sin medir', imc: 'kg/m²', antecedentes: 'puntaje', edad: 'años', diabetes: 'la prueba dio positiva' };
    const dec = k => k === 'imc' ? 1 : k === 'antecedentes' ? 3 : 0;
    slide.querySelector('#fiDl').innerHTML = P.cols.map((k, i) => `<dt>${k}</dt><dd${k === 'diabetes' ? ' style="color:var(--udla)"' : ''}>${fmt(f[i], dec(k))} <small>${un[k] || ''}</small></dd>`).join('');
    llenar(slide, { n: fmt(P.n), pos: fmt(P.pos) });
  },

  /* Las cinco primeras filas, como las muestra pandas */
  cargar(slide) {
    const P = D.p, dec = k => k === 'imc' ? 1 : k === 'antecedentes' ? 3 : 0;
    slide.querySelector('#caTabla').innerHTML = '<tr><th></th>' + P.cols.map(k => `<th>${k}</th>`).join('') + '</tr>' + P.cabeza.map((f, i) => `<tr><td>${i}</td>` + f.map((v, j) => `<td>${v.toFixed(dec(P.cols[j]))}</td>`).join('') + '</tr>').join('');
    llenar(slide, { ins: fmt(P.ceros.insulina), pli: fmt(P.ceros.pliegue) });
  },

  /* Partir y estandarizar: las escalas de dos columnas y lo que cambia el acierto */
  partir(slide) {
    const P = D.p, R = P.resumen;
    llenar(slide, { insMax: fmt(R.insulina[2], 0), antMin: fmt(R.antecedentes[0], 1), antMax: fmt(R.antecedentes[2], 1), sin: fmt(P.sinEscala.pru, 3), con: fmt(P.base.pru, 3) });
  },

  /* La red de la sección 5.3, dibujada al lado de su código: 8 entradas, 16 y 8 neuronas, 1 salida */
  redKeras(slide) {
    const W = 454, H = 640, svg = lienzo(slide.querySelector('#rkHost'), W, H);
    const capas = [[8, 44, 'entradas', '8'], [16, 164, 'ReLU', '16'], [8, 290, 'ReLU', '8'], [1, 406, 'sigmoide', '1']], y0 = 72, alto = 470;
    const ys = n => n === 1 ? [y0 + alto / 2] : Array.from({ length: n }, (_, i) => y0 + i * alto / (n - 1));
    capas.slice(0, -1).forEach(([n, x], c) => { const [n2, x2] = capas[c + 1]; ys(n).forEach(a => ys(n2).forEach(b => S('line', { x1: x, y1: a, x2, y2: b, stroke: PIZARRA, 'stroke-width': 1, opacity: .28 }, svg))); });
    capas.forEach(([n, x, nom, num], c) => {
      T(svg, x, 34, num, FM(700, 30, c ? UDLA : TINTA));
      ys(n).forEach((y, i) => S('circle', { cx: x, cy: y, r: n === 16 ? 11 : 15, fill: c === 0 ? '#fff' : c === 3 ? UDLA : '#FBEFF2', stroke: c === 0 ? PIZARRA : UDLA, 'stroke-width': 3, class: 'pop', style: `--k:${c * 14 + i}` }, svg));
      T(svg, x, 590, nom, F(600, 22, c ? TINTA : TENUE));
    });
    T(svg, W / 2, 630, 'una fila entra por la izquierda', F(500, 21, TENUE));
  },

  /* El resumen de la red: cuántos parámetros y cuántas filas para aprenderlos */
  resumen(slide) { llenar(slide, { par: fmt(D.p.base.parametros), ent: fmt(D.p.nEnt) }); },

  /* Evaluar y predecir: la salida de la celda, con las cifras de la red base */
  evaluar(slide) {
    const P = D.p, B = P.base;
    slide.querySelector('#evOut').textContent = `Acierto en prueba: ${B.pru}\nProbabilidad: [${B.prob.map(v => v.toFixed(2)).join(' ')}]\nPredicción:   [${B.prob.map(v => v > .5 ? 1 : 0).join(' ')}]\nReal:         [${B.real.join(' ')}]`;
    llenar(slide, { pru: fmt(B.pru, 3), npru: fmt(P.nPru), base: fmt(1 - P.pos / P.n, 3), p0: fmt(B.prob[0], 2) });
  },

  /* La curva de error de la red base: entrenamiento y validación bajan juntas */
  curvaBase(slide) {
    const W = 900, H = 400, svg = lienzo(slide.querySelector('#cbHost'), W, H), B = D.p.base;
    const e = ejes(svg, { W, H, m: { l: 80, r: 24, t: 40, b: 66 }, x0: 0, x1: 100, y0: .3, y1: .85, xticks: [1, 25, 50, 75, 100], yticks: [.4, .6, .8], xlabel: 'época', ylabel: 'error (pérdida)' }), g = dentro(svg, e);
    curvasDe(g, e, B);
    leyenda(svg, W - 380, 28, [['entrenamiento', PIZARRA], ['validación', UDLA]], 22);
    const n = B.perdida.length;
    llenar(slide, { e1: fmt(B.perdida[0], 2), e100: fmt(B.perdida[n - 1], 2), v1: fmt(B.valPerdida[0], 2), v100: fmt(B.valPerdida[n - 1], 2) });
  },

  /* Solución del ejercicio 3: la red grande memoriza, y la validación empeora */
  sol3(slide) {
    const W = 960, H = 600, svg = lienzo(slide.querySelector('#s3Host'), W, H), P = D.p, G = P.grande, B = P.base, n = G.perdida.length;
    const e = ejes(svg, { W, H, m: { l: 80, r: 24, t: 44, b: 72 }, x0: 0, x1: n, y0: 0, y1: .9, xticks: [1, 50, 100, 150, 200, 250, 300], yticks: [0, .2, .4, .6, .8], xlabel: 'época', ylabel: 'error (pérdida)' }), g = dentro(svg, e);
    S('line', { x1: e.X(G.mejor), x2: e.X(G.mejor), y1: e.m.t, y2: e.m.t + e.ih, stroke: TINTA, 'stroke-width': 2.5, 'stroke-dasharray': '7 7' }, g);
    curvasDe(g, e, G, null, { style: 'animation-duration:2.2s' });
    leyenda(svg, W - 390, 30, [['entrenamiento', PIZARRA], ['validación', UDLA]], 22);
    rotulo(svg, e.X(G.mejor) + 12, e.m.t + 40, `menor error de validación: época ${G.mejor}`, F(600, 23), 'start');
    rotulo(svg, e.X(250), e.Y(G.valPerdida[249]) - 26, 'la validación empeora', F(600, 23, UDLA));
    rotulo(svg, e.X(236), e.Y(G.perdida[235]) - 20, 'el entrenamiento sigue mejorando', F(600, 23, PIZARRA));
    llenar(slide, { bPar: fmt(B.parametros), gPar: fmt(G.parametros), bEnt: fmt(B.ent, 3), gEnt: fmt(G.ent, 3), bVal: fmt(B.val, 3), gVal: fmt(G.val, 3), bPru: fmt(B.pru, 3), gPru: fmt(G.pru, 3),
      mejor: G.mejor, vFin: fmt(G.valPerdida[n - 1], 2), nApr: fmt(P.nEnt - P.nVal) });
  },

  /* Las tres formas de la curva de error, con entrenamientos reales de la clase */
  curvas(slide) {
    const W = 960, H = 540, host = slide.querySelector('#cvHost'), txt = slide.querySelector('#cvTxt'), P = D.p, B = P.base, G = P.grande;
    const frases = [
      `<strong>Subajuste.</strong> Las dos curvas siguen altas y todavía están bajando: la red no ha terminado de aprender. Pasa con muy pocas épocas, o con una red demasiado pequeña para el problema.<br><br><strong>Qué hacer:</strong> entrenar más épocas o agregar neuronas.`,
      `<strong>Buen ajuste.</strong> Las dos curvas bajan juntas y se aplanan, cerca una de la otra. Lo que la red aprendió con el entrenamiento también sirve para filas que no vio.<br><br><strong>Qué hacer:</strong> detenerse aquí.`,
      `<strong>Sobreajuste.</strong> El error de entrenamiento sigue bajando, y el de validación deja de bajar y empieza a subir. La distancia entre las dos crece, y el acierto en entrenamiento queda muy por encima del de validación.<br><br><strong>Qué hacer:</strong> detener el entrenamiento en el mínimo de validación, usar una red más pequeña o conseguir más datos.`,
    ];
    botones(slide.querySelector('#cvBtns'), ['Subajuste', 'Buen ajuste', 'Sobreajuste'], k => {
      const svg = lienzo(host, W, H), fin = k === 2 ? G.perdida.length : B.perdida.length;
      const e = ejes(svg, { W, H, m: { l: 80, r: 24, t: 44, b: 72 }, x0: 0, x1: fin, y0: 0, y1: .9, xticks: k === 2 ? [1, 50, 100, 150, 200, 250, 300] : [1, 10, 25, 50, 75, 100], yticks: [0, .2, .4, .6, .8], xlabel: 'época', ylabel: 'error (pérdida)' }), g = dentro(svg, e);
      if (k === 0) {
        const xs = B.perdida.map((_, i) => i + 1);
        linea(g, xs, B.perdida, e, APAGADO, 3, { 'stroke-dasharray': '5 8' }); linea(g, xs, B.valPerdida, e, APAGADO, 3, { 'stroke-dasharray': '5 8' });
        S('line', { x1: e.X(10), x2: e.X(10), y1: e.m.t, y2: e.m.t + e.ih, stroke: TINTA, 'stroke-width': 2.5, 'stroke-dasharray': '7 7' }, g);
        curvasDe(g, e, B, 10, { style: 'animation-duration:.8s' });
        rotulo(svg, e.X(10) + 12, e.m.t + 40, 'el entrenamiento se detuvo en la época 10', F(600, 23), 'start');
        rotulo(svg, e.X(62), e.Y(B.perdida[61]) - 26, 'lo que faltaba por aprender', F(500, 22, TENUE));
      } else if (k === 1) curvasDe(g, e, B);
      else {
        S('line', { x1: e.X(G.mejor), x2: e.X(G.mejor), y1: e.m.t, y2: e.m.t + e.ih, stroke: TINTA, 'stroke-width': 2.5, 'stroke-dasharray': '7 7' }, g);
        curvasDe(g, e, G, null, { style: 'animation-duration:1.8s' });
        rotulo(svg, e.X(G.mejor) + 12, e.m.t + 40, `mínimo de validación: época ${G.mejor}`, F(600, 23), 'start');
      }
      leyenda(svg, W - 390, 30, [['entrenamiento', PIZARRA], ['validación', UDLA]], 22);
      txt.innerHTML = frases[k];
    }, 0);
  },

  /* La parada temprana: dónde estuvo el mínimo y cuánto esperó antes de detenerse */
  parada(slide) {
    const W = 800, H = 520, svg = lienzo(slide.querySelector('#paHost'), W, H), R = D.p.parada, n = R.epocas;
    const e = ejes(svg, { W, H, m: { l: 76, r: 20, t: 44, b: 72 }, x0: 0, x1: 100, y0: .15, y1: .7, xticks: [1, 25, 50, 75, 100], yticks: [.2, .3, .4, .5, .6], xlabel: 'época', ylabel: 'error (pérdida)' }), g = dentro(svg, e);
    S('rect', { x: e.X(R.mejor), y: e.m.t, width: e.X(n) - e.X(R.mejor), height: e.ih, fill: UDLA, opacity: .08 }, g);
    S('line', { x1: e.X(n), x2: e.X(n), y1: e.m.t, y2: e.m.t + e.ih, stroke: TINTA, 'stroke-width': 3 }, g);
    curvasDe(g, e, R);
    S('circle', { cx: e.X(R.mejor), cy: e.Y(R.valPerdida[R.mejor - 1]), r: 11, fill: '#fff', stroke: UDLA, 'stroke-width': 5, class: 'entra', style: '--k:6' }, g);
    leyenda(svg, W - 350, 28, [['entrenamiento', PIZARRA], ['validación', UDLA]], 21);
    rotulo(svg, e.X(R.mejor) - 10, e.Y(R.valPerdida[R.mejor - 1]) - 26, `mejor época: ${R.mejor}`, F(600, 23, UDLA), 'end');
    rotulo(svg, e.X(n) - 10, e.m.t + 40, `se detuvo en la ${n}`, F(600, 23), 'end');
    rotulo(svg, e.X(n) - 10, e.m.t + 74, `${n - R.mejor} épocas sin mejorar`, F(500, 21, TENUE), 'end');
  },

  /* Solución del ejercicio 4: la red con parada temprana frente a los modelos del módulo 3 */
  sol4(slide) {
    const P = D.p, tres = [P.logistica, P.bosque, P.parada.pru];
    barrasModelos(slide.querySelector('#s4Host'), 940, [
      ['Regresión logística', P.logistica, BARRA],
      ['Bosque aleatorio', P.bosque, BARRA],
      ['Red grande, 300 épocas', P.grande.pru, GRIS, 'sobreajustada'],
      ['Red grande con parada temprana', P.parada.pru, UDLA],
    ], { titulo: `acierto con las ${fmt(P.nPru)} pacientes de prueba`, paso: 124 });
    llenar(slide, { paro: P.parada.epocas, mejor: P.parada.mejor, dif: Math.round((Math.max(...tres) - Math.min(...tres)) * P.nPru), npru: fmt(P.nPru) });
  },
});
