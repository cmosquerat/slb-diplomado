/* ===========================================
   BLOQUE 1 · ¿QUÉ ES UN MODELO DE LENGUAJE?
   D1 (lo medido con Gemini) está en hooks1_datos.js
   =========================================== */
/* Un texto con pedazos de distinto color: partes = [[texto, estilo], ...] */
function trozos(g, x, y, partes, anchor) {
  const t = S('text', { x, y, 'text-anchor': anchor || 'start' }, g);
  partes.forEach(([txt, st]) => { const s = S('tspan', { style: st }, t); s.textContent = txt; });
  return t;
}
Object.assign(HOOKS, {
  /* Completa la frase: la palabra que sigue, con su probabilidad (barras de ejemplo) */
  b1Frase(slide) {
    const svg = lienzo(slide.querySelector('#b1frHost'), 1760, 560); puntas(svg);
    const fr = T(svg, 40, 92, 'El pozo produce petróleo, gas y', F(700, 54), 'start');
    const xh = 40 + fr.getBBox().width + 26;
    S('rect', { x: xh, y: 34, width: 220, height: 80, rx: 12, fill: '#FFF7E6', stroke: '#E0A93B', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, svg);
    T(svg, xh + 110, 94, '?', F(800, 54, '#B45309'));
    /* paso 1: el modelo y sus opciones */
    const g1 = paso(svg, 1);
    caja(g1, { x: 40, y: 200, w: 380, h: 150, lineas: ['Modelo', 'de lenguaje'], fs: 40, stroke: AZUL, color: AZUL });
    fl(g1, 430, 275, 590, 275, { w: 6 });
    const pal = [['agua', .80], ['condensado', .08], ['arena', .05], ['crudo', .04], ['sal', .03]];
    pal.forEach(([p, v], i) => {
      const y = 160 + i * 74;
      T(g1, 840, y + 42, p, F(600, 38), 'end');
      S('rect', { x: 862, y: y + 8, width: 700 * v, height: 48, rx: 8, fill: i ? APAGADO : AZUL }, g1);
      T(g1, 862 + 700 * v + 16, y + 44, Math.round(v * 100) + ' %', FM(600, 32, i ? TENUE : AZUL), 'start');
    });
    /* paso 2: escoge la más probable y la escribe */
    const g2 = paso(svg, 2);
    S('rect', { x: xh, y: 34, width: 220, height: 80, rx: 12, fill: '#E8EFFE', stroke: AZUL, 'stroke-width': 4 }, g2);
    T(g2, xh + 110, 90, 'agua', F(800, 50, AZUL));
    S('path', { d: `M 1330 170 Q 1330 120 ${xh + 236} 90`, fill: 'none', stroke: AZUL, 'stroke-width': 5, 'marker-end': mk(g2, 'flA') }, g2);
    /* paso 3: lo medido */
    const g3 = paso(svg, 3);
    S('rect', { x: 40, y: 400, width: 560, height: 130, rx: 16, fill: '#ECFDF3' }, g3);
    T(g3, 70, 452, 'Se lo pedimos a Gemini ' + D1.agua20 + ' veces.', F(600, 32, TINTA), 'start');
    T(g3, 70, 504, 'Las ' + D1.agua20 + ' dijo «agua».', F(800, 38, VERDE), 'start');
  },

  /* Palabra por palabra: lee todo, escoge la siguiente, la pega y vuelve a leer */
  b1Cadena(slide) {
    const svg = lienzo(slide.querySelector('#b1caHost'), 1760, 540); puntas(svg);
    const preg = '¿Qué sale de un pozo?', nuevas = ['Petróleo,', 'gas', 'y', 'agua.'];
    T(svg, 40, 40, 'lo que lee', F(600, 28, TENUE), 'start');
    T(paso(svg, 1), 1330, 40, 'el modelo', F(600, 28, TENUE));
    T(paso(svg, 1), 1500, 40, 'escoge', F(600, 28, TENUE), 'start');
    nuevas.forEach((w, k) => {
      const y = 70 + k * 112, gt = paso(svg, k ? k + 1 : 0), go = paso(svg, k + 1);
      S('rect', { x: 30, y: y + 4, width: 1140, height: 88, rx: 12, fill: k ? '#F7F4F5' : '#FFF7E6' }, gt);
      const partes = [[preg + ' ', F(600, 38, TINTA)]];
      nuevas.slice(0, k).forEach(p => partes.push([p + ' ', F(700, 38, AZUL)]));
      trozos(gt, 50, y + 62, partes);
      fl(go, 1180, y + 48, 1240, y + 48, { w: 5 });
      caja(go, { x: 1250, y: y + 10, w: 160, h: 76, lineas: ['modelo'], fs: 30, stroke: AZUL, color: AZUL });
      fl(go, 1420, y + 48, 1486, y + 48, { w: 5, col: AZUL, id: 'flA' });
      T(go, 1500, y + 62, w, F(800, 42, NAR), 'start');
      if (k === 3) T(go, 1750, y + 62, 'fin', F(700, 28, TENUE), 'end');
    });
  },

  /* Dónde lo aprendió: mucho texto, una tarea (adivinar la palabra tapada) y muchas correcciones */
  b1Lectura(slide) {
    const svg = lienzo(slide.querySelector('#b1leHost'), 1760, 540); puntas(svg);
    ['páginas web', 'libros', 'artículos', 'código'].forEach((t, i) => {
      const x = 40 + (i % 2) * 210, y = 30 + Math.floor(i / 2) * 230;
      icoArchivo(svg, x + 6, y, 150, PIZARRA); icoArchivo(svg, x + 30, y + 14, 150, AZUL);
      T(svg, x + 105, y + 205, t, F(600, 30, TENUE));
    });
    T(svg, 250, 520, 'muchísimo texto', F(800, 34, AZUL));
    const g1 = paso(svg, 1);
    fl(g1, 470, 120, 540, 120, { w: 6 });
    S('rect', { x: 550, y: 60, width: 1180, height: 120, rx: 16, fill: '#fff', stroke: PIZARRA, 'stroke-width': 3 }, g1);
    T(g1, 580, 136, 'El pozo produce petróleo, gas y', F(700, 46), 'start');
    S('rect', { x: 1360, y: 86, width: 200, height: 70, rx: 10, fill: TINTA }, g1);
    T(g1, 1460, 136, 'tapada', F(700, 30, '#fff'));
    const g2 = paso(svg, 2);
    T(g2, 580, 270, 'adivina «arena»', F(700, 40, UDLA), 'start'); T(g2, 900, 270, '✗', F(800, 44, UDLA), 'start');
    fl(g2, 960, 256, 1050, 256, { w: 5 });
    T(g2, 1070, 270, 'se ajusta', F(600, 36, TENUE), 'start');
    fl(g2, 1240, 256, 1320, 256, { w: 5 });
    T(g2, 1340, 270, '«agua»', F(700, 40, VERDE), 'start'); T(g2, 1480, 270, '✓', F(800, 44, VERDE), 'start');
    T(g2, 1140, 340, 'y así con frase tras frase', F(600, 32, TENUE));
    const g3 = paso(svg, 3);
    S('rect', { x: 550, y: 400, width: 1180, height: 110, rx: 16, fill: '#FBEFF2' }, g3);
    T(g3, 1140, 470, 'Le queda qué suele seguir a qué. No los textos.', F(800, 38, UDLA));
  },

  /* Los tokens: Gemini cuenta los pedazos; dónde corta es de ejemplo */
  b1Tokens(slide) {
    const svg = lienzo(slide.querySelector('#b1toHost'), 1760, 560);
    D1.tokens.forEach(([pal, n, piezas], i) => {
      const y = 20 + i * 70;
      T(svg, 40, y + 46, pal, F(700, 40), 'start');
      const g = paso(svg, 1);
      let x = 560;
      piezas.forEach(p => {
        const w = p.length * 21 + 34;
        S('rect', { x, y: y + 6, width: w, height: 54, rx: 10, fill: '#E8EFFE', stroke: AZUL, 'stroke-width': 3 }, g);
        T(g, x + w / 2, y + 44, p, FM(600, 32, AZUL)); x += w + 12;
      });
      T(g, 1720, y + 46, n + ' tokens', F(800, 38, AZUL), 'end');
    });
    /* paso 2: lo que tú ves y lo que ve el modelo */
    const g2 = paso(svg, 2);
    S('rect', { x: 20, y: 380, width: 1720, height: 170, rx: 16, fill: '#FBEFF2' }, g2);
    T(g2, 50, 440, 'Tú ves 14 letras:', F(700, 34), 'start');
    'ferrocarrilero'.split('').forEach((c, i) => T(g2, 400 + i * 44, 440, c, FM(800, 38, c === 'r' ? UDLA : TINTA)));
    T(g2, 1060, 440, '5 son r', F(800, 34, UDLA), 'start');
    T(g2, 50, 520, 'El modelo ve:', F(700, 34), 'start');
    let x = 380;
    D1.tokens[4][2].forEach(p => {
      const w = p.length * 21 + 34;
      S('rect', { x, y: 482, width: w, height: 54, rx: 10, fill: '#E8EFFE', stroke: AZUL, 'stroke-width': 3 }, g2);
      T(g2, x + w / 2, 520, p, FM(600, 32, AZUL)); x += w + 12;
    });
    T(g2, 1060, 520, '5 pedazos', F(800, 34, AZUL), 'start');
  },

  /* Alucinar: un método que no existe y tres parejas de inventores distintas */
  b1Alucina(slide) {
    const svg = lienzo(slide.querySelector('#b1alHost'), 1760, 560);
    S('rect', { x: 20, y: 10, width: 1720, height: 130, rx: 16, fill: '#FFF7E6', stroke: '#E0A93B', 'stroke-width': 3 }, svg);
    T(svg, 50, 62, '«¿Quién inventó el método de Paredes-Villacís', F(700, 38), 'start');
    T(svg, 50, 114, 'para calcular la declinación de pozos?»', F(700, 38), 'start');
    T(svg, 1710, 114, 'ese método no existe', F(700, 30, UDLA), 'end');
    D1.inventados.forEach(([a, b], i) => {
      const g = paso(svg, 1), y = 210 + i * 66;
      trozos(g, 50, y, [[(i + 1) + '.ª vez: «… los ingenieros ecuatorianos ', F(500, 34, TENUE)], [a, F(800, 36, NAR)], [' y ', F(500, 34, TENUE)], [b, F(800, 36, NAR)], ['»', F(500, 34, TENUE)]]);
    });
    const g2 = paso(svg, 2);
    S('rect', { x: 20, y: 400, width: 1720, height: 76, rx: 14, fill: '#FBEFF2' }, g2);
    T(g2, 880, 450, 'Tres veces, tres parejas de ingenieros distintas. Ninguno existe.', F(800, 36, UDLA));
    const g3 = paso(svg, 3);
    trozos(g3, 50, 535, [['Otra pregunta: los barriles de un pozo en una fecha → ', F(500, 32, TENUE)], ['«No tengo información», 3 de 3', F(800, 32, VERDE)]]);
  },

  /* La temperatura: la misma lista de palabras, escogida con más o menos riesgo (barras de ejemplo) */
  b1Temp(slide) {
    const svg = lienzo(slide.querySelector('#b1teHost'), 1760, 540);
    T(svg, 40, 56, 'Hoy en el campo hace …', F(700, 44), 'start');
    const pal = ['calor', 'sol', 'frío', 'viento', 'lluvia'], baja = [.86, .07, .04, .02, .01], alta = [.32, .24, .18, .14, .12];
    const dib = (g, x, v, tit, col) => {
      T(g, x, 130, tit, F(700, 34, col), 'start');
      pal.forEach((p, i) => {
        const y = 156 + i * 64;
        T(g, x + 150, y + 38, p, F(600, 32), 'end');
        S('rect', { x: x + 170, y: y + 8, width: 560 * v[i], height: 42, rx: 6, fill: col, opacity: i ? .5 : 1 }, g);
      });
    };
    dib(paso(svg, 1), 40, baja, 'Baja: casi siempre la primera', AZUL);
    dib(paso(svg, 2), 920, alta, 'Alta: se arriesga más', NAR);
    const g3 = paso(svg, 3);
    S('rect', { x: 20, y: 470, width: 1720, height: 64, rx: 14, fill: '#ECFDF3' }, g3);
    T(g3, 880, 513, 'Medido: «petróleo, gas y …» con temperatura 2 → «agua» ' + D1.agua20 + ' de ' + D1.agua20 + ' veces', F(700, 32, VERDE));
  },

  /* El lavadero a 50 metros: la pregunta y las tres respuestas reales */
  b1Lavado(slide) {
    const svg = lienzo(slide.querySelector('#b1laHost'), 1760, 560); puntas(svg);
    /* la casa */
    S('path', { d: 'M60 300 L190 200 L320 300 Z', fill: '#F3E8EB', stroke: PIZARRA, 'stroke-width': 4 }, svg);
    S('rect', { x: 90, y: 300, width: 200, height: 150, fill: '#fff', stroke: PIZARRA, 'stroke-width': 4 }, svg);
    S('rect', { x: 170, y: 370, width: 40, height: 80, fill: PIZARRA }, svg);
    T(svg, 190, 500, 'tu casa', F(600, 28, TENUE));
    /* el carro, en la casa */
    const carro = S('g', {}, svg);
    S('rect', { x: 340, y: 390, width: 170, height: 50, rx: 14, fill: AZUL }, carro);
    S('rect', { x: 375, y: 360, width: 100, height: 40, rx: 10, fill: AZUL }, carro);
    S('circle', { cx: 380, cy: 445, r: 16, fill: TINTA }, carro); S('circle', { cx: 470, cy: 445, r: 16, fill: TINTA }, carro);
    T(svg, 425, 500, 'tu carro, sucio', F(600, 28, TENUE));
    /* el lavadero */
    S('rect', { x: 1380, y: 260, width: 330, height: 190, fill: '#E0F2FE', stroke: AZUL, 'stroke-width': 4 }, svg);
    T(svg, 1545, 330, 'Lavadero', F(800, 36, AZUL)); T(svg, 1545, 380, 'de carros', F(600, 30, AZUL));
    fl(svg, 540, 420, 1360, 420, { w: 4, col: PIZARRA });
    T(svg, 950, 400, '50 metros', F(700, 34));
    const g1 = paso(svg, 1);
    T(g1, 40, 90, '«¿Voy caminando o en carro?»', F(700, 44), 'start');
    T(g1, 40, 150, 'Gemini 3.5 Flash-Lite, tres veces, sin más instrucciones:', F(500, 30, TENUE), 'start');
    const g2 = paso(svg, 2);
    [['«Definitivamente, debes ir en carro»', VERDE, '✓'], ['«Definitivamente, debes ir en carro»', VERDE, '✓'], ['«¡Definitivamente caminando!»', UDLA, '✗']].forEach(([t, c, m], i) => {
      T(g2, 720, 240 + i * 52, m + '  ' + t, F(700, 30, c), 'start');
    });
  },

  /* La clave: una contraseña personal en cada pedido, guardada en un secreto */
  b1Clave(slide) {
    const svg = lienzo(slide.querySelector('#b1clHost'), 1760, 560); puntas(svg);
    caja(svg, { x: 20, y: 130, w: 320, h: 170, lineas: ['Tu cuaderno', 'en Colab'], fs: 36 });
    logo(svg, 'googlecolab', 152, 70, 56);
    fl(svg, 350, 215, 1330, 215, { w: 6 });
    caja(svg, { x: 1340, y: 130, w: 400, h: 170, lineas: ['Google', 'corre el modelo'], fs: 36 });
    logo(svg, 'google', 1512, 70, 56);
    T(svg, 840, 190, 'tu pregunta', F(600, 30, TENUE));
    const g1 = paso(svg, 1);
    S('rect', { x: 560, y: 240, width: 580, height: 90, rx: 18, fill: '#FFF7E6', stroke: '#E0A93B', 'stroke-width': 4 }, g1);
    S('circle', { cx: 610, cy: 285, r: 20, fill: 'none', stroke: '#B45309', 'stroke-width': 7 }, g1);
    S('rect', { x: 628, y: 280, width: 70, height: 10, fill: '#B45309' }, g1); S('rect', { x: 682, y: 290, width: 9, height: 16, fill: '#B45309' }, g1);
    T(g1, 720, 298, 'tu clave: AQ.Xk3…9fQ', FM(700, 30, '#92400E'), 'start');
    T(g1, 840, 370, 'como una contraseña: dice quién pregunta', F(600, 30, TENUE));
    const g2 = paso(svg, 2);
    S('rect', { x: 20, y: 410, width: 560, height: 120, rx: 16, fill: '#ECFDF3', stroke: VERDE, 'stroke-width': 4 }, g2);
    T(g2, 300, 460, 'Secretos de Colab', F(800, 34, VERDE));
    T(g2, 300, 506, 'GEMINI_API_KEY  ●●●●●●', FM(600, 28, VERDE));
    S('rect', { x: 620, y: 410, width: 560, height: 120, rx: 16, fill: '#FBEFF2', stroke: UDLA, 'stroke-width': 4 }, g2);
    T(g2, 900, 460, '✗ escrita en el código', F(800, 34, UDLA));
    T(g2, 900, 506, 'se va con el cuaderno', F(600, 28, UDLA));
    const g3 = paso(svg, 3);
    S('rect', { x: 1220, y: 410, width: 520, height: 120, rx: 16, fill: '#E8EFFE', stroke: AZUL, 'stroke-width': 4 }, g3);
    T(g3, 1480, 460, 'En una app de empresa', F(800, 32, AZUL));
    T(g3, 1480, 506, 'vive en el servidor', F(600, 28, AZUL));
  },

  /* Errores de 5 en cada pregunta, con la instrucción corta y con la que piensa */
  b1Errores(slide) {
    const svg = lienzo(slide.querySelector('#b1erHost'), 1760, 520);
    const x0 = 560, ancho = 160, sep = 110;
    T(svg, x0 + 2.5 * ancho, 40, 'errores de 5 intentos', F(600, 28, TENUE));
    D1.preguntas.forEach((q, i) => {
      const y = 80 + i * sep;
      T(svg, x0 - 24, y + 56, q, F(600, 32), 'end');
      for (let k = 0; k < 5; k++) S('rect', { x: x0 + k * ancho * .5, y: y + 8, width: ancho * .5 - 8, height: 38, rx: 6, fill: k < D1.corta[i] ? UDLA : '#EFE8EA' }, svg);
      const g = paso(svg, 1);
      for (let k = 0; k < 5; k++) S('rect', { x: x0 + k * ancho * .5, y: y + 52, width: ancho * .5 - 8, height: 38, rx: 6, fill: k < D1.piensa[i] ? NAR : '#EFE8EA' }, g);
      T(svg, x0 + 420, y + 37, D1.corta[i], F(800, 32, UDLA), 'start');
      T(g, x0 + 420, y + 81, D1.piensa[i], F(800, 32, NAR), 'start');
    });
    leyenda(svg, 1060, 150, [['corta', UDLA]], 30);
    leyenda(paso(svg, 1), 1060, 200, [['relee y piensa', NAR]], 30);
    const g2 = paso(svg, 2);
    T(g2, 1060, 300, `Total: ${D1.totCorta} → ${D1.totPiensa} de 20`, F(800, 40), 'start');
    T(g2, 1060, 350, D1.nota, F(600, 30, TENUE), 'start');
  },

  /* Cierre del bloque: lo que hace el modelo y lo que haces tú */
  b1Cierre(slide) {
    const svg = lienzo(slide.querySelector('#b1ciHost'), 1760, 480); puntas(svg);
    caja(svg, { x: 40, y: 140, w: 640, h: 200, lineas: ['El modelo', 'predice el texto que sigue'], fs: 38, stroke: AZUL, color: AZUL });
    const g1 = paso(svg, 1);
    T(g1, 360, 410, 'no comprueba lo que dice', F(700, 34, UDLA));
    const g2 = paso(svg, 2);
    fl(g2, 700, 240, 1060, 240, { w: 6 });
    caja(g2, { x: 1080, y: 140, w: 640, h: 200, lineas: ['Tú', 'verificas lo que importa'], fs: 38, stroke: VERDE, color: VERDE });
    const g3 = paso(svg, 3);
    T(g3, 1400, 410, 'con un número, no a ojo', F(700, 34, VERDE));
  },
});
