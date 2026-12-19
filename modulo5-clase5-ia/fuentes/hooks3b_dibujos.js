/* ===========================================
   BLOQUE 3 · DECIDIR CON CONFIANZA
   Lo medido está en D3 (hooks3a_datos.js), escrito por la medición del bloque 3.
   =========================================== */
const c3 = (v, d) => coma(Number(v).toFixed(d === undefined ? 2 : d));
/* Un sobre de correo */
function sobre3(g, x, y, w, col) {
  const h = w * .66;
  S('rect', { x, y, width: w, height: h, rx: 3, fill: '#fff', stroke: col || PIZARRA, 'stroke-width': 2 }, g);
  S('polyline', { points: `${x},${y} ${x + w / 2},${y + h * .55} ${x + w},${y}`, fill: 'none', stroke: col || PIZARRA, 'stroke-width': 2 }, g);
}
/* Una persona dibujada */
function persona3(g, x, y, s, col) {
  S('circle', { cx: x, cy: y, r: s * .22, fill: col || PIZARRA }, g);
  S('path', { d: `M${x - s * .38} ${y + s * .75} a${s * .38} ${s * .4} 0 0 1 ${s * .76} 0 z`, fill: col || PIZARRA }, g);
}

Object.assign(HOOKS, {
  /* Un modelo que escribe contra un modelo que escoge */
  decide3(slide) {
    const svg = lienzo(slide.querySelector('#de3Host'), 1760, 520); puntas(svg);
    const correo = (g, y) => {
      sobre3(g, 20, y + 6, 70);
      S('rect', { x: 110, y, width: 330, height: 84, rx: 14, fill: '#fff', stroke: PIZARRA, 'stroke-width': 2 }, g);
      T(g, 130, y + 34, 'Se me olvidó la clave', F(600, 24), 'start'); T(g, 130, y + 66, 'del correo.', F(600, 24), 'start');
    };
    /* paso 0: el modelo de lenguaje escribe */
    const g0 = paso(svg, 0);
    correo(g0, 40);
    fl(g0, 450, 82, 530, 82, {});
    S('rect', { x: 540, y: 30, width: 260, height: 104, rx: 16, fill: AZUL }, g0);
    T(g0, 670, 74, 'Modelo de', F(700, 26, '#fff')); T(g0, 670, 106, 'lenguaje', F(700, 26, '#fff'));
    fl(g0, 810, 82, 890, 82, {});
    S('rect', { x: 900, y: 10, width: 840, height: 150, rx: 16, fill: '#EEF2F5' }, g0);
    ['“Hola. Para recuperar tu clave, entra a la página', 'de la empresa, escoge «Olvidé mi clave» y sigue', 'los pasos. Si no te llega el código, escribe a…”'].forEach((l, i) => T(g0, 924, 52 + i * 40, l, F(500, 25, TENUE), 'start'));
    T(g0, 1320, 196, 'Escribe un texto nuevo', F(700, 26, AZUL));
    /* paso 1: la misma entrada, pero queremos una decisión */
    const g1 = paso(svg, 1);
    S('line', { x1: 20, x2: 1740, y1: 228, y2: 228, stroke: '#E2D9DC', 'stroke-width': 3 }, g1);
    correo(g1, 300);
    T(g1, 230, 430, '¿A qué área va?', F(800, 28, UDLA));
    /* paso 2: el modelo de decisión escoge entre tus opciones */
    const g2 = paso(svg, 2);
    fl(g2, 450, 342, 530, 342, {});
    S('rect', { x: 540, y: 290, width: 260, height: 104, rx: 16, fill: UDLA }, g2);
    T(g2, 670, 334, 'Modelo de', F(700, 26, '#fff')); T(g2, 670, 366, 'decisión', F(700, 26, '#fff'));
    const ops = [['Sistemas', AZUL], ['Talento humano', VERDE], ['Logística', NAR], ['Seguridad', PIZARRA]];
    ops.forEach(([n, col], i) => {
      const x = 900 + (i % 2) * 300, y = 268 + Math.floor(i / 2) * 84, top = i === 0;
      S('rect', { x, y, width: 270, height: 60, rx: 30, fill: top ? col : '#fff', stroke: col, 'stroke-width': 3 }, g2);
      T(g2, x + 135, y + 39, n, F(700, 24, top ? '#fff' : col));
    });
    T(g2, 1170, 480, 'Tus opciones. No puede inventar otra.', F(600, 24, TENUE));
    /* paso 3: y dice qué tan seguro está */
    const g3 = paso(svg, 3);
    S('rect', { x: 1500, y: 262, width: 240, height: 140, rx: 16, fill: '#fff', stroke: UDLA, 'stroke-width': 3 }, g3);
    T(g3, 1620, 304, 'confianza', F(600, 24, TENUE));
    T(g3, 1620, 372, c3(D3.areas.Sistemas), FD(64));
  },

  /* La confianza, con un médico: casi seguro o pidamos un examen */
  medico3(slide) {
    const svg = lienzo(slide.querySelector('#me3Host'), 1760, 556); puntas(svg);
    const escena = (k, x, sint, dice, conf, col, sigue) => {
      const g = paso(svg, k);
      persona3(g, x + 50, 70, 90, PIZARRA);
      T(g, x + 50, 170, 'Paciente', F(600, 20, TENUE));
      S('rect', { x: x + 110, y: 20, width: 690, height: 104, rx: 14, fill: '#F6F3F4' }, g);
      sint.forEach((l, i) => T(g, x + 130, 60 + i * 36, l, F(500, 25), 'start'));
      persona3(g, x + 50, 250, 90, col);
      T(g, x + 50, 350, 'Médico', F(600, 20, TENUE));
      S('rect', { x: x + 110, y: 204, width: 690, height: 104, rx: 14, fill: '#fff', stroke: col, 'stroke-width': 3 }, g);
      dice.forEach((l, i) => T(g, x + 130, 246 + i * 38, l, F(700, 27, col), 'start'));
      T(g, x + 130, 350, sigue, F(600, 23, TENUE), 'start');
      return g;
    };
    escena(0, 0, ['Fiebre, tos y dolor de cuerpo.', 'Media oficina tiene gripe esta semana.'], ['«Es gripe. Casi seguro.»', 'Receta y a casa.'], .95, VERDE, '');
    escena(1, 900, ['Fiebre y manchas en la piel.', 'Volvió de la Costa hace tres días.'], ['«Puede ser gripe o dengue.', 'No estoy seguro: pidamos un examen.»'], .55, NAR, '');
    /* paso 2: la misma idea en un número */
    const g2 = paso(svg, 2);
    [[0, .95, VERDE, 'casi seguro'], [900, .55, NAR, 'no estoy seguro']].forEach(([x, v, col, t]) => {
      const x0 = x + 130, an = 560;
      S('rect', { x: x0, y: 400, width: an, height: 44, rx: 8, fill: '#F3EDEF' }, g2);
      S('rect', { x: x0, y: 400, width: v * an, height: 44, rx: 8, fill: col }, g2);
      T(g2, x0 + an + 16, 434, c3(v), FD(48, col), 'start');
      T(g2, x0, 486, 'confianza: ' + t, F(600, 24, TENUE), 'start');
      T(g2, x0, 392, '0', FM(500, 18, TENUE), 'start'); T(g2, x0 + an, 392, '1', FM(500, 18, TENUE), 'end');
    });
    /* paso 3: el modelo también lo dice */
    const g3 = paso(svg, 3);
    T(g3, 880, 540, 'El modelo de decisión da este número con cada respuesta', F(800, 28, UDLA));
  },

  /* Demo 3.2: la probabilidad de sí y la confianza en cada mensaje */
  demo3(slide) {
    const svg = lienzo(slide.querySelector('#dm3Host'), 960, 600), x0 = 500, an = 260;
    T(svg, x0, 26, 'Probabilidad de sí', F(600, 22, TENUE), 'start');
    T(svg, 955, 26, 'Confianza', F(700, 22, UDLA), 'end');
    D3.e8.forEach(([t, nuestra, p], i) => {
      const y = 44 + i * 55, amb = i >= 8, corto = t.length > 38 ? t.slice(0, 37) + '…' : t, cf = Math.max(p, 1 - p);
      T(svg, x0 - 14, y + 27, corto, F(amb ? 700 : 500, 19, amb ? NAR : TINTA), 'end');
      S('rect', { x: x0, y: y + 6, width: an, height: 30, rx: 5, fill: '#F3EDEF' }, svg);
      S('rect', { x: x0, y: y + 6, width: Math.max(3, p * an), height: 30, rx: 5, fill: amb ? NAR : (nuestra === 'sí' ? VERDE : '#9AA4B2') }, svg);
      T(svg, 955, y + 29, c3(cf), FM(800, 24, amb ? NAR : TINTA), 'end');
    });
    S('line', { x1: x0 + an / 2, x2: x0 + an / 2, y1: 40, y2: 596, stroke: TINTA, 'stroke-width': 2, 'stroke-dasharray': '6 6' }, svg);
    T(svg, x0 + an / 2 + 6, 596, '0,5', FM(600, 18, TENUE), 'start');
  },

  /* El caso de los correos: inventados, cuatro áreas, la respuesta la pusimos nosotros */
  correos3(slide) {
    const svg = lienzo(slide.querySelector('#co3Host'), 1760, 520); puntas(svg);
    const ej = [2, 4, 3, 5].map(i => D3.e9n[i]);
    const areas = { Sistemas: AZUL, 'Talento humano': VERDE, 'Logística': NAR, Seguridad: PIZARRA }, nombres = Object.keys(areas);
    const corto = t => t.length > 58 ? t.slice(0, 57) + '…' : t;
    const g0 = paso(svg, 0);
    ej.forEach(([t], i) => {
      const y = 20 + i * 122;
      sobre3(g0, 10, y + 14, 70);
      S('rect', { x: 100, y, width: 800, height: 96, rx: 14, fill: '#fff', stroke: PIZARRA, 'stroke-width': 2 }, g0);
      T(g0, 124, y + 58, corto(t), F(500, 26), 'start');
    });
    const g1 = paso(svg, 1);
    nombres.forEach((n, i) => {
      const y = 20 + i * 122;
      S('rect', { x: 1330, y: y + 8, width: 400, height: 80, rx: 40, fill: '#fff', stroke: areas[n], 'stroke-width': 4 }, g1);
      T(g1, 1530, y + 58, n, F(700, 30, areas[n]));
    });
    const g2 = paso(svg, 2);
    ej.forEach(([t, a], i) => fl(g2, 910, 68 + i * 122, 1320, 68 + nombres.indexOf(a) * 122, { col: areas[a], w: 4 }));
    T(g2, 1115, 512, 'area: la pusimos nosotros', FM(700, 24, UDLA));
  },

  /* Ejercicio 11: los 12 correos con nombres y con reglas, y el que cambió */
  e11sol3(slide) {
    const svg = lienzo(slide.querySelector('#e113Host'), 900, 560);
    const fila = (y, tit, datos) => {
      T(svg, 0, y, tit, F(700, 26), 'start');
      let n = 0;
      datos.forEach(([_, buena, dijo], i) => { const ok = buena === dijo; n += ok; S('rect', { x: i * 60, y: y + 16, width: 50, height: 50, rx: 8, fill: ok ? VERDE : UDLA, opacity: ok ? .75 : 1 }, svg); });
      T(svg, 880, y + 56, n + ' de 12', FD(44), 'end');
    };
    fila(40, 'Solo nombres', D3.e9n);
    fila(160, 'Con una regla por área', D3.e9d);
    const mal = D3.e9n.find(r => r[1] !== r[2]), bien = D3.e9d.find(r => r[0] === mal[0]);
    S('rect', { x: 0, y: 270, width: 890, height: 270, rx: 16, fill: '#FBF7F8', stroke: '#E2D9DC', 'stroke-width': 2 }, svg);
    T(svg, 24, 318, '“' + mal[0] + '”', F(600, 24), 'start');
    T(svg, 24, 380, 'Solo nombres: ' + mal[2], F(700, 28, UDLA), 'start');
    T(svg, 24, 430, 'Con regla: ' + bien[2], F(700, 28, VERDE), 'start');
    T(svg, 24, 488, 'La regla de Logística dice:', F(500, 23, TENUE), 'start');
    T(svg, 24, 520, 'vehículos y lo que llevan (radio, GPS).', F(600, 23, TENUE), 'start');
  },

  /* El caso de OSHA: una fila real, el tipo lo pone una persona, práctica y evaluación */
  caso3(slide) {
    const svg = lienzo(slide.querySelector('#ca3Host'), 1760, 520); puntas(svg);
    const g0 = paso(svg, 0);
    S('rect', { x: 10, y: 20, width: 600, height: 270, rx: 16, fill: '#FBF7F8', stroke: '#E2D9DC', 'stroke-width': 2 }, g0);
    T(g0, 36, 66, 'Reporte 333 · relato', F(800, 26, UDLA), 'start');
    ['“Un empleado estaba desacoplando', 'carros de ferrocarril cuando la', 'rueda de un carro le pasó por', 'encima del pie izquierdo.”'].forEach((l, i) => T(g0, 36, 116 + i * 40, l, F(500, 27), 'start'));
    const g1 = paso(svg, 1);
    persona3(g1, 685, 112, 80, UDLA);
    T(g1, 685, 210, 'OSHA', F(700, 22, UDLA));
    const tipos = ['caída', 'contacto con objetos o equipos', 'fuego o explosión', 'sustancia o ambiente dañino', 'transporte', 'personas o animales', 'sobreesfuerzo', 'no se puede saber'];
    tipos.forEach((t, i) => {
      const x = 760 + (i % 2) * 500, y = 20 + Math.floor(i / 2) * 66, ok = t === 'transporte';
      S('rect', { x, y, width: 480, height: 52, rx: 26, fill: ok ? UDLA : '#fff', stroke: ok ? UDLA : '#CFC4C8', 'stroke-width': 2 }, g1);
      T(g1, x + 240, y + 34, t, F(ok ? 800 : 500, 23, ok ? '#fff' : TINTA));
    });
    T(g1, 760, 300, 'tipo_de_evento: una persona escogió uno de 8', FM(700, 24, UDLA), 'start');
    const pila = (g, x, n, col, tit, sub) => {
      for (let i = 0; i < n; i++) S('rect', { x: x + (i % 20) * 24, y: 340 + Math.floor(i / 20) * 26, width: 18, height: 20, rx: 3, fill: col }, g);
      T(g, x, 476, tit, F(800, 28, col), 'start'); T(g, x, 510, sub, F(500, 23, TENUE), 'start');
    };
    const g2 = paso(svg, 2);
    pila(g2, 10, 16, AZUL, '16 de práctica', 'para escribir la pregunta');
    pila(g2, 760, 80, UDLA, '80 de evaluación', 'para medir una sola vez, al final');
  },

  /* El umbral con 12 casos inventados: la línea se mueve */
  umbralIdea3(slide) {
    const svg = lienzo(slide.querySelector('#ui3Host'), 1760, 520);
    /* casos inventados: [confianza, acierta] */
    const casos = [[.42, false], [.51, true], [.58, false], [.64, true], [.71, true], [.76, false], [.83, true], [.87, true], [.90, true], [.93, true], [.96, true], [.99, true]];
    const X = v => 80 + (v - .4) / .6 * 1600, yb = 250;
    const zona = S('rect', { y: 30, height: 290, fill: VERDE, opacity: .08 }, svg);
    S('line', { x1: X(.4) - 30, x2: X(1) + 30, y1: yb + 70, y2: yb + 70, stroke: TENUE, 'stroke-width': 3 }, svg);
    [.4, .5, .6, .7, .8, .9, 1].forEach(v => { S('line', { x1: X(v), x2: X(v), y1: yb + 70, y2: yb + 82, stroke: TENUE, 'stroke-width': 3 }, svg); T(svg, X(v), yb + 114, coma(v.toFixed(1)), FM(600, 24, TENUE)); });
    T(svg, X(.7), yb + 160, 'confianza de cada caso', F(600, 24, TENUE));
    const pts = casos.map(([v, ok]) => {
      const g = S('g', {}, svg);
      S('circle', { cx: X(v), cy: yb, r: 28, fill: '#fff', stroke: ok ? VERDE : UDLA, 'stroke-width': 4 }, g);
      T(g, X(v), yb + 11, ok ? '✓' : '✗', F(800, 30, ok ? VERDE : UDLA));
      return g;
    });
    const linea = S('line', { y1: 110, y2: yb + 70, stroke: TINTA, 'stroke-width': 5, 'stroke-dasharray': '12 8' }, svg);
    const tIzq = T(svg, 0, 160, '', F(800, 28, NAR), 'end'), tDer = T(svg, 0, 160, '', F(800, 28, VERDE), 'start');
    const tRes = T(svg, 880, 70, '', F(800, 32), 'middle');
    alPaso(slide, p => {
      const u = [.8, .6, .9][Math.min(p, 2)], x = X(u) - 8;
      linea.setAttribute('x1', x); linea.setAttribute('x2', x);
      zona.setAttribute('x', x); zona.setAttribute('width', X(1) + 40 - x);
      const solos = casos.filter(c => c[0] >= u), err = solos.filter(c => !c[1]).length;
      tIzq.setAttribute('x', x - 20); tIzq.textContent = 'Lo revisa una persona: ' + (12 - solos.length);
      tDer.setAttribute('x', x + 20); tDer.textContent = 'Van solos: ' + solos.length;
      tRes.textContent = 'Umbral ' + coma(u.toFixed(1)) + ' · errores que se escapan: ' + err;
      tRes.style.fill = err ? UDLA : TINTA;
      pts.forEach((g, i) => g.style.opacity = casos[i][0] >= u ? 1 : .4);
    });
  },

  /* El umbral: arriba va solo, abajo lo revisa una persona */
  flujo3(slide) {
    const svg = lienzo(slide.querySelector('#fl3Host'), 1000, 460); puntas(svg);
    const g0 = paso(svg, 0);
    sobre3(g0, 20, 180, 90);
    fl(g0, 125, 210, 190, 210, {});
    S('rect', { x: 200, y: 150, width: 220, height: 120, rx: 16, fill: UDLA }, g0);
    T(g0, 310, 202, 'Modelo de', F(700, 24, '#fff')); T(g0, 310, 234, 'decisión', F(700, 24, '#fff'));
    fl(g0, 430, 210, 490, 210, {});
    S('rect', { x: 500, y: 168, width: 236, height: 84, rx: 12, fill: '#fff', stroke: PIZARRA, 'stroke-width': 2 }, g0);
    T(g0, 615, 202, 'transporte', FM(700, 22, UDLA)); T(g0, 615, 234, 'confianza 0,63', FM(600, 20));
    const g1 = paso(svg, 1);
    S('polygon', { points: '760,210 830,150 900,210 830,270', fill: '#fff', stroke: TINTA, 'stroke-width': 3 }, g1);
    T(g1, 830, 205, '≥ 0,8', FM(700, 20)); T(g1, 830, 228, '?', F(700, 20));
    fl(g1, 740, 210, 755, 210, {});
    fl(g1, 830, 145, 830, 80, { col: VERDE, id: 'flV' }); fl(g1, 830, 275, 830, 340, { col: NAR, id: 'flN' });
    S('rect', { x: 690, y: 10, width: 290, height: 66, rx: 12, fill: VERDE }, g1); T(g1, 835, 52, 'Va solo', F(700, 26, '#fff'));
    S('rect', { x: 690, y: 344, width: 290, height: 66, rx: 12, fill: NAR }, g1);
    persona3(g1, 726, 360, 50, '#fff'); T(g1, 870, 386, 'Lo revisa alguien', F(700, 24, '#fff'));
  },

  /* Ejercicio 12: los 80 por confianza y el umbral que se mueve */
  umbral3(slide) {
    const svg = lienzo(slide.querySelector('#um3Host'), 1700, 530), x0 = 0.3, x1 = 1.0;
    const e = ejes(svg, { W: 1700, H: 360, m: { l: 40, r: 30, t: 20, b: 80 }, x0, x1, y0: 0, y1: 1, xticks: [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1], xfmt: v => coma(v.toFixed(1)), xlabel: 'Confianza del modelo en los 80 de evaluación' });
    D3.pts.forEach(([cf, ok], i) => S('circle', { cx: e.X(cf), cy: 40 + azar(i + 7) * 210, r: ok ? 8 : 11, fill: ok ? VERDE : UDLA, opacity: ok ? .7 : 1 }, svg));
    const linea = S('line', { y1: 20, y2: 280, stroke: TINTA, 'stroke-width': 4, 'stroke-dasharray': '10 7' }, svg);
    const zona = S('rect', { y: 20, height: 260, fill: VERDE, opacity: .08 }, svg);
    leyenda(svg, 40, 404, [['acierta', VERDE], ['no coincide con OSHA', UDLA]], 22);
    const tx = [T(svg, 40, 452, '', F(800, 30), 'start'), T(svg, 40, 496, '', F(700, 28, UDLA), 'start')];
    alPaso(slide, p => {
      const [u, solos, err] = D3.umb[Math.min(p, 3)], x = e.X(u);
      linea.setAttribute('x1', x); linea.setAttribute('x2', x);
      zona.setAttribute('x', x); zona.setAttribute('width', e.X(1) - x);
      tx[0].textContent = 'Umbral ' + coma(u.toFixed(1)) + ': van solos ' + solos + ' de 80';
      tx[1].textContent = 'Errores que se escapan: ' + err;
    });
  },
});
const ordenar3 = o => Object.entries(o).sort((a, b) => b[1] - a[1]);
