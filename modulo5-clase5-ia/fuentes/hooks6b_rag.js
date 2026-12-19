/* ===========================================
   PARTE 6B · ASÍ SE CONSTRUYE UN ASISTENTE QUE RESPONDE CON DOCUMENTOS (RAG)
   Todo lo de D6B salió de correr las celdas 6b.1 a 6b.5 sobre los 5 manuales (gemini-embedding-001 y gemini-3.5-flash-lite)
   =========================================== */
const D6B = {
  pregunta: '¿Qué volumen debe tener el cubeto alrededor de un tanque de crudo?',
  top: [
    { pag: 8, par: 0.76, txt: ['… rodeados de un cubeto técnicamente diseñado,', 'con un volumen igual o mayor al 110 % del tanque mayor …'] },
    { pag: 39, par: 0.71, txt: ['Los tanques de almacenamiento … que vayan enterrados,', 'cumplirán las siguientes disposiciones …'] },
    { pag: 38, par: 0.71, txt: ['Entre cada grupo de tanques verticales API deberá', 'existir una separación mínima …'] },
  ],
  respuesta: ['El cubeto debe tener un volumen igual o mayor', 'al 110 % del tanque mayor'],
  cita: '(reglamento_ambiental_hidrocarburos_ecuador.pdf, p. 8)',
  fuera: '¿Cuánto cuesta hoy un barril de crudo Oriente?',
  fueraTop: [
    { pag: 59, par: 0.62, txt: 'Frecuencia de muestreo de las descargas …' },
    { pag: 6, par: 0.61, txt: 'Cubrir los costos de remediación ambiental …' },
    { pag: 75, par: 0.61, txt: 'Glosario: crudo, mezcla de petróleo, gas, agua …' },
  ],
};

Object.assign(HOOKS, {
  /* Sin documentos el modelo responde de memoria; con documentos busca primero y cita */
  rag6bQue(slide) {
    const svg = lienzo(slide.querySelector('#q6bHost'), 1760, 560); puntas(svg);
    const g0 = S('g', {}, svg);
    T(g0, 20, 44, 'Solo el modelo', F(800, 30, TENUE), 'start');
    caja(g0, { x: 20, y: 70, w: 420, h: 130, lineas: ['Tu pregunta', 'sobre un manual'], fs: 30 });
    fl(g0, 450, 135, 560, 135, {});
    caja(g0, { x: 570, y: 70, w: 380, h: 130, lineas: ['Modelo', 'lo que leyó al entrenarse'], fs: 30, stroke: AZUL });
    fl(g0, 960, 135, 1070, 135, {});
    caja(g0, { x: 1080, y: 70, w: 660, h: 130, lineas: ['Responde de memoria', 'No dice de dónde. Puede inventar'], fs: 30, stroke: NAR, color: NAR });
    const g1 = S('g', { class: 'st1' }, svg);
    T(g1, 20, 284, 'Con tus documentos (RAG)', F(800, 30, UDLA), 'start');
    caja(g1, { x: 20, y: 310, w: 300, h: 150, lineas: ['Tu pregunta'], fs: 30 });
    fl(g1, 330, 385, 400, 385, {});
    caja(g1, { x: 410, y: 310, w: 400, h: 150, lineas: ['1 · Busca', 'los trozos del manual', 'que hablan de eso'], fs: 30, stroke: UDLA });
    fl(g1, 820, 385, 890, 385, {});
    caja(g1, { x: 900, y: 310, w: 380, h: 150, lineas: ['2 · Modelo', 'lee solo esos trozos'], fs: 30, stroke: AZUL });
    fl(g1, 1290, 385, 1360, 385, {});
    const g2 = S('g', { class: 'st2' }, svg);
    caja(g2, { x: 1370, y: 310, w: 370, h: 150, lineas: ['Responde y cita', 'documento y página'], fs: 30, stroke: VERDE, color: VERDE });
    S('rect', { x: 410, y: 490, width: 1330, height: 56, rx: 12, fill: '#FBF7F8', stroke: '#E2D9DC', 'stroke-width': 2 }, g2);
    T(g2, 1075, 528, 'Recuperar (buscar) + Aumentar (pasarle los trozos) + Generar (responder) = RAG', F(600, 27), 'middle');
  },

  /* Las cuatro piezas, una por paso */
  piezas6b(slide) {
    const svg = lienzo(slide.querySelector('#pz6bHost'), 1760, 600); puntas(svg);
    /* 1: los PDF se parten en trozos con su página */
    const g1 = S('g', { class: 'st1' }, svg);
    [0, 1, 2].forEach(i => icoArchivo(g1, 30 + i * 38, 70 + i * 20, 110, UDLA));
    T(g1, 120, 250, '5 manuales', F(600, 26, TENUE));
    fl(g1, 200, 150, 260, 150, {});
    [0, 1, 2, 3, 4].forEach(i => { S('rect', { x: 275, y: 40 + i * 46, width: 230, height: 36, rx: 6, fill: '#fff', stroke: PIZARRA, 'stroke-width': 2 }, g1); T(g1, 290, 65 + i * 46, 'trozo · p. ' + [7, 8, 8, 38, 39][i], FM(500, 20, TENUE), 'start'); });
    T(g1, 390, 290, '1 · Leer y partir', F(800, 30, UDLA)); T(g1, 390, 326, 'cada trozo con su página', F(500, 24, TENUE));
    /* 2: cada trozo se vuelve un vector (un punto) */
    const g2 = S('g', { class: 'st2' }, svg);
    fl(g2, 520, 150, 590, 150, {});
    S('rect', { x: 600, y: 30, width: 360, height: 240, rx: 14, fill: '#FCFAFA', stroke: '#DCD0D4', 'stroke-width': 2 }, g2);
    const pts = [[650, 80], [700, 110], [680, 170], [760, 90], [820, 200], [900, 230], [870, 70], [730, 230], [910, 150], [640, 220]];
    pts.forEach(([x, y]) => S('circle', { cx: x, cy: y, r: 10, fill: '#9AA4B2' }, g2));
    T(g2, 780, 310, '2 · Convertir en vectores', F(800, 30, UDLA)); T(g2, 780, 346, 'textos parecidos, puntos cercanos', F(500, 24, TENUE));
    /* 3: la pregunta también es un punto; se buscan los más cercanos */
    const g3 = S('g', { class: 'st3' }, svg);
    S('circle', { cx: 700, cy: 140, r: 14, fill: UDLA }, g3);
    S('circle', { cx: 700, cy: 140, r: 62, fill: 'none', stroke: UDLA, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, g3);
    [[650, 80], [700, 110], [680, 170]].forEach(([x, y]) => S('circle', { cx: x, cy: y, r: 10, fill: AZUL }, g3));
    T(g3, 700, 20, 'tu pregunta', F(700, 22, UDLA));
    fl(g3, 970, 150, 1040, 150, {});
    [0, 1, 2].forEach(i => { S('rect', { x: 1050, y: 70 + i * 52, width: 250, height: 40, rx: 6, fill: '#EEF3FF', stroke: AZUL, 'stroke-width': 2 }, g3); T(g3, 1066, 98 + i * 52, 'p. ' + D6B.top[i].pag + ' · ' + coma(D6B.top[i].par.toFixed(2)), FM(600, 21, AZUL), 'start'); });
    T(g3, 1175, 310, '3 · Buscar los cercanos', F(800, 30, UDLA)); T(g3, 1175, 346, 'los trozos más parecidos', F(500, 24, TENUE));
    /* 4: el modelo responde solo con esos trozos y cita */
    const g4 = S('g', { class: 'st4' }, svg);
    fl(g4, 1310, 150, 1370, 150, {});
    caja(g4, { x: 1380, y: 60, w: 360, h: 180, lineas: ['Modelo', 'responde solo con', 'esos trozos'], fs: 28, stroke: AZUL });
    T(g4, 1560, 310, '4 · Responder y citar', F(800, 30, UDLA)); T(g4, 1560, 346, 'o decir que no lo encontró', F(500, 24, TENUE));
    S('rect', { x: 600, y: 410, width: 1140, height: 150, rx: 14, fill: '#fff', stroke: VERDE, 'stroke-width': 3 }, g4);
    T(g4, 630, 465, 'Con cita: … 110 % del tanque mayor (reglamento…, p. 8)', F(600, 28, VERDE), 'start');
    T(g4, 630, 520, 'Sin trozos que sirvan: No encontré eso en los documentos.', F(600, 28, NAR), 'start');
  },

  /* Una corrida real: los 3 trozos más parecidos y la respuesta */
  corrida6b(slide) {
    const svg = lienzo(slide.querySelector('#cr6bHost'), 1760, 590); puntas(svg);
    S('rect', { x: 20, y: 10, width: 1720, height: 66, rx: 12, fill: '#FBF7F8', stroke: UDLA, 'stroke-width': 2 }, svg);
    T(svg, 46, 54, 'Pregunta: ' + D6B.pregunta, F(700, 29, UDLA), 'start');
    D6B.top.forEach((t, i) => {
      const g = S('g', { class: 'st1' }, svg), y = 100 + i * 118;
      S('rect', { x: 20, y, width: 1100, height: 104, rx: 10, fill: '#fff', stroke: i ? '#DCD0D4' : AZUL, 'stroke-width': i ? 2 : 3 }, g);
      T(g, 44, y + 40, 'Reglamento ambiental · p. ' + t.pag, F(700, 25, i ? TINTA : AZUL), 'start');
      T(g, 44, y + 76, t.txt[0] + ' ' + t.txt[1], F(500, 21, TENUE), 'start');
      const w = t.par * 360;
      S('rect', { x: 1150, y: y + 30, width: 360, height: 40, rx: 6, fill: '#F3EDEF' }, g);
      S('rect', { x: 1150, y: y + 30, width: w, height: 40, rx: 6, fill: i ? '#9AA4B2' : AZUL }, g);
      T(g, 1526, y + 60, 'parecido ' + coma(t.par.toFixed(2)), FM(700, 24, i ? TINTA : AZUL), 'start');
    });
    const g2 = S('g', { class: 'st2' }, svg);
    S('rect', { x: 20, y: 470, width: 1720, height: 110, rx: 12, fill: '#fff', stroke: VERDE, 'stroke-width': 3 }, g2);
    T(g2, 46, 514, D6B.respuesta[0] + ' ' + D6B.respuesta[1], F(700, 30, VERDE), 'start');
    T(g2, 46, 558, D6B.cita, FM(600, 24, TINTA), 'start');
  },

  /* Una pregunta que no está en los manuales */
  rechazo6b(slide) {
    const svg = lienzo(slide.querySelector('#rz6bHost'), 1760, 520); puntas(svg);
    S('rect', { x: 20, y: 10, width: 1720, height: 66, rx: 12, fill: '#FBF7F8', stroke: UDLA, 'stroke-width': 2 }, svg);
    T(svg, 46, 54, 'Pregunta: ' + D6B.fuera, F(700, 29, UDLA), 'start');
    D6B.fueraTop.forEach((t, i) => {
      const g = S('g', { class: 'st1' }, svg), y = 100 + i * 96;
      S('rect', { x: 20, y, width: 1100, height: 82, rx: 10, fill: '#fff', stroke: '#DCD0D4', 'stroke-width': 2 }, g);
      T(g, 44, y + 50, 'p. ' + t.pag + ' · ' + t.txt, F(500, 25, TENUE), 'start');
      S('rect', { x: 1150, y: y + 22, width: 360, height: 40, rx: 6, fill: '#F3EDEF' }, g);
      S('rect', { x: 1150, y: y + 22, width: t.par * 360, height: 40, rx: 6, fill: '#9AA4B2' }, g);
      T(g, 1526, y + 52, 'parecido ' + coma(t.par.toFixed(2)), FM(700, 24, TINTA), 'start');
    });
    const g2 = S('g', { class: 'st2' }, svg);
    S('rect', { x: 20, y: 400, width: 1720, height: 100, rx: 12, fill: '#fff', stroke: NAR, 'stroke-width': 3 }, g2);
    T(g2, 46, 462, 'No encontré eso en los documentos.', F(800, 32, NAR), 'start');
  },
});
