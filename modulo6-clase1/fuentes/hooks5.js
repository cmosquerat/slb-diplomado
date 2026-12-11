/* ===========================================
   PARTE 7 · Una red para imágenes (MNIST: dígitos escritos a mano)
   Las imágenes vienen en D.m como texto en base 64: 784 números de 0 a 255 por imagen.
   =========================================== */
function pix(b64) { const s = atob(b64), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
function gris(v) { return `rgb(${v},${v},${v})`; }
/* Una imagen de 28 × 28 en un canvas, ampliada sin suavizar */
function lienzoImg(px, lado) {
  const c = document.createElement('canvas'); c.width = 28; c.height = 28;
  c.style.cssText = `width:${lado}px;height:${lado}px;image-rendering:pixelated;border-radius:6px;display:block`;
  const x = c.getContext('2d'), im = x.createImageData(28, 28);
  for (let i = 0; i < 784; i++) { im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = px[i]; im.data[i * 4 + 3] = 255; }
  x.putImageData(im, 0, 0); return c;
}
/* La misma imagen dentro de un SVG, un cuadro por píxel */
function imgSvg(svg, px, x0, y0, c) {
  const g = S('g', {}, svg);
  for (let i = 0; i < 784; i++) S('rect', { x: x0 + (i % 28) * c, y: y0 + Math.floor(i / 28) * c, width: c + .6, height: c + .6, fill: gris(px[i]) }, g);
  return g;
}
/* Barras horizontales por número de errores: el nombre y una nota arriba, la barra debajo y el conteo al final */
function barrasErrores(host, W, filas, o) {
  o = o || {};
  const paso = o.paso || 112, alto = 40, fs = 26, H = 40 + filas.length * paso, svg = lienzo(host, W, H), ancho = W - 420, tope = Math.max(...filas.map(f => f[2]));
  T(svg, 0, 24, o.titulo || '', F(500, 23, TENUE), 'start');
  filas.forEach(([nom, nota, err, col, ac], i) => {
    const y = 54 + i * paso, w = Math.max(err / tope * ancho, 4);
    const t = T(svg, 0, y + 24, nom, F(600, fs), 'start');
    if (nota) T(svg, t.getBBox().width + 16, y + 24, nota, F(500, fs - 4, TENUE), 'start');
    S('rect', { x: 0, y: y + 36, width: w, height: alto, rx: 6, fill: col, class: 'crece', style: `--k:${i}` }, svg);
    T(svg, w + 16, y + 36 + alto / 2 + 10, `${fmt(err)} errores`, FM(700, fs + 2, col === BARRA ? TINTA : col), 'start', 'entra');
    T(svg, W, y + 36 + alto / 2 + 10, `acierto ${fmt(ac, 3)}`, FM(500, fs - 3, TENUE), 'end', 'entra');
  });
  return svg;
}

Object.assign(HOOKS, {
  /* Una imagen es una tabla de números: la imagen completa y, al lado, los números de la zona marcada. Un clic mueve la zona. */
  pixeles(slide) {
    const W = 1000, H = 600, host = slide.querySelector('#pxHost'), px = pix(D.m.uno.img), c = 16, x0 = 0, y0 = 70, n = 8, z = 58, zx = 530, zy = 70;
    let f0 = 6, c0 = 9;
    const dib = () => {
      const svg = lienzo(host, W, H);
      T(svg, x0 + 224, 40, 'la imagen: 28 × 28 píxeles', F(600, 26, TENUE));
      T(svg, zx + n * z / 2, 40, 'los números de la zona marcada', F(600, 26, TENUE));
      const g = imgSvg(svg, px, x0, y0, c); g.style.cursor = 'pointer';
      S('rect', { x: x0 + c0 * c, y: y0 + f0 * c, width: n * c, height: n * c, fill: 'none', stroke: UDLA, 'stroke-width': 5, 'pointer-events': 'none' }, svg);
      [[f0, zy], [f0 + n, zy + n * z]].forEach(([f, y2]) => S('line', { x1: x0 + (c0 + n) * c, y1: y0 + f * c, x2: zx, y2, stroke: UDLA, 'stroke-width': 2.5, 'stroke-dasharray': '9 8' }, svg));
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const v = px[(f0 + i) * 28 + c0 + j];
        S('rect', { x: zx + j * z, y: zy + i * z, width: z, height: z, fill: gris(v), stroke: '#8A7F84', 'stroke-width': 1 }, svg);
        T(svg, zx + j * z + z / 2, zy + i * z + z / 2 + 8, v, FM(600, 21, v > 140 ? '#1C1416' : '#fff'));
      }
      S('rect', { x: zx, y: zy, width: n * z, height: n * z, fill: 'none', stroke: UDLA, 'stroke-width': 5 }, svg);
      T(svg, x0 + 224, y0 + 448 + 44, `la respuesta: es un ${D.m.uno.es}`, F(600, 27));
      T(svg, zx + n * z / 2, zy + n * z + 44, '0 es negro · 255 es blanco', FM(600, 24, TENUE));
      g.addEventListener('click', ev => {
        const r = g.getBoundingClientRect(), col = Math.floor((ev.clientX - r.left) / r.width * 28), fil = Math.floor((ev.clientY - r.top) / r.height * 28);
        c0 = Math.max(0, Math.min(28 - n, col - n / 2)); f0 = Math.max(0, Math.min(28 - n, fil - n / 2)); dib();
      });
    };
    dib();
  },

  /* Configurar la entrada: la imagen se aplana en una fila de 784 columnas y se escala entre 0 y 1 */
  aplanar(slide) {
    const W = 1040, H = 560, host = slide.querySelector('#apHost'), px = pix(D.m.uno.img), c = 11, ix = 366, iy = 10, fr = 13;
    const sx = 20, sy = 392, sw = 1000 / 784, sh = 56;
    let j = 0; while (j < 27 && px[fr * 28 + j] === 0) j++;
    const k0 = fr * 28 + Math.max(0, j - 2), vals = Array.from(px.slice(k0, k0 + 5));
    alPaso(slide, p => {
      const svg = lienzo(host, W, H);
      imgSvg(svg, px, ix, iy, c);
      T(svg, ix - 18, iy + 162, '28 filas', F(500, 24, TENUE), 'end');
      T(svg, ix + 308 + 18, iy + 162, '28 columnas', F(500, 24, TENUE), 'start');
      if (p < 1) return;
      const g = S('g', { class: p === 1 ? 'entra' : '' }, svg);
      for (let i = 0; i < 784; i++) S('rect', { x: sx + i * sw, y: sy, width: sw + .4, height: sh, fill: gris(px[i]) }, g);
      S('rect', { x: ix, y: iy + fr * c, width: 28 * c, height: c, fill: 'none', stroke: UDLA, 'stroke-width': 3 }, svg);
      S('rect', { x: sx + fr * 28 * sw, y: sy - 3, width: 28 * sw, height: sh + 6, fill: 'none', stroke: UDLA, 'stroke-width': 3 }, svg);
      [[ix, sx + fr * 28 * sw], [ix + 28 * c, sx + (fr + 1) * 28 * sw]].forEach(([x1, x2]) => S('line', { x1, y1: iy + (fr + 1) * c, x2, y2: sy - 3, stroke: UDLA, 'stroke-width': 2.5, 'stroke-dasharray': '9 8' }, svg));
      T(svg, sx, sy + sh + 30, 'fila 1', F(500, 22, TENUE), 'start');
      T(svg, sx + (fr + .5) * 28 * sw, sy + sh + 30, 'fila ' + (fr + 1), F(600, 22, UDLA));
      T(svg, sx + 1000, sy + sh + 30, 'fila 28', F(500, 22, TENUE), 'end');
      T(svg, sx, sy - 16, p >= 3 ? '784 entradas: una por píxel' : 'una fila de 28 × 28 = 784 columnas', F(700, 24, p === 1 || p === 3 ? UDLA : TINTA), 'start', p === 1 || p === 3 ? 'entra' : '');
      if (p >= 2) T(svg, sx + 500, 532, `${vals.join(' · ')}   ÷ 255  →  ${vals.map(v => fmt(v / 255, 2)).join(' · ')}`, FM(600, 25, p === 2 ? UDLA : TINTA), 'middle', p === 2 ? 'entra' : '');
    });
  },

  /* El caso: veinte imágenes de muestra, dos de cada dígito, con su respuesta */
  mnistCaso(slide) {
    const M = D.m, host = slide.querySelector('#mcHost'); host.innerHTML = '';
    M.muestra.forEach(m => {
      const d = document.createElement('div'); d.style.cssText = 'text-align:center';
      d.appendChild(lienzoImg(pix(m.img), 86));
      const t = document.createElement('div'); t.textContent = m.es; t.style.cssText = 'font:700 26px "IBM Plex Mono";color:var(--udla);margin-top:4px'; d.appendChild(t);
      host.appendChild(d);
    });
    llenar(slide, { tot: fmt(M.nEnt + M.nPru), ent: fmt(M.nEnt), pru: fmt(M.nPru) });
  },

  /* Las salidas de las secciones 7.1, 7.3 y 7.4, escritas con los datos reales */
  mnistCargar(slide) { const M = D.m; slide.querySelector('#m1Out').textContent = `(${M.nEnt}, 28, 28) (${M.nPru}, 28, 28)\n[${M.primeras.join(' ')}]`; llenar(slide, { ent: fmt(M.nEnt), pru: fmt(M.nPru) }); },
  mnistEntrada(slide) { slide.querySelector('#m3Out').textContent = `(${D.m.nEnt}, 784) 0.0 1.0`; },
  mnistRed(slide) {
    const B = D.m.base;
    slide.querySelector('#m4Out').textContent = `Parámetros: ${B.parametros}\nAcierto en prueba: ${B.pru}`;
    llenar(slide, { par: fmt(B.parametros), oculta: fmt(784 * 128 + 128), salida: fmt(128 * 10 + 10), antes: fmt(D.p.base.parametros) });
  },

  /* Diez probabilidades por imagen: dos aciertos y dos errores de la red de la sección 7.4 */
  mnistPred(slide) {
    const M = D.m, host = slide.querySelector('#mpHost'), im = slide.querySelector('#mpImg'), txt = slide.querySelector('#mpTxt');
    llenar(slide, { pru: fmt(M.base.pru, 3), err: fmt(M.base.errores), n: fmt(M.nPru) });
    botones(slide.querySelector('#mpBtns'), ['Una imagen', 'Otra imagen', 'Un error', 'Otro error'], k => {
      const c = M.casos[k], W = 660, H = 330, svg = lienzo(host, W, H), bw = 46, x0 = 30, base = 270, alto = 200;
      im.innerHTML = ''; im.appendChild(lienzoImg(pix(c.img), 240));
      T(svg, x0, 24, 'probabilidad que la red le da a cada dígito', F(500, 23, TENUE), 'start');
      S('line', { x1: x0 - 6, x2: x0 + 10 * 62, y1: base, y2: base, stroke: PIZARRA, 'stroke-width': 2 }, svg);
      c.prob.forEach((p, d) => {
        const x = x0 + d * 62, h = Math.max(p * alto, 2), col = d === c.dice ? (c.dice === c.real ? VERDE : UDLA) : BARRA;
        S('rect', { x, y: base - h, width: bw, height: h, rx: 4, fill: col, class: 'crece' }, svg);
        T(svg, x + bw / 2, base + 34, d, FM(700, 27, d === c.real ? TINTA : TENUE));
        if (p >= .01) T(svg, x + bw / 2, base - h - 10, fmt(p, 2), FM(600, 20));
      });
      txt.innerHTML = c.dice === c.real
        ? `La red dice <strong>${c.dice}</strong>, con una probabilidad de ${fmt(c.prob[c.dice], 2)}. Era un ${c.real}: acierta.`
        : `La red dice <strong>${c.dice}</strong>, con una probabilidad de ${fmt(c.prob[c.dice], 2)}. Era un <strong>${c.real}</strong>, al que le dio ${fmt(c.prob[c.real], 2)}: se equivoca.`;
    }, 0);
  },

  /* Solución del ejercicio 5: la pérdida época por época con tres tasas de aprendizaje */
  solTasa(slide) {
    const M = D.m, W = 900, H = 560, svg = lienzo(slide.querySelector('#stHost'), W, H), cols = [AZUL, VERDE, UDLA], nom = t => 'tasa ' + fmt(t, t < .001 ? 5 : t < 1 ? 3 : 1).replace(/0+$/, '');
    const e = ejes(svg, { W, H, m: { l: 80, r: 30, t: 50, b: 72 }, x0: .8, x1: 5.2, y0: 0, y1: 2.6, xticks: [1, 2, 3, 4, 5], yticks: [0, .5, 1, 1.5, 2, 2.5], xlabel: 'época', ylabel: 'error (pérdida)' }), g = dentro(svg, e);
    M.tasas.forEach((t, i) => {
      linea(g, [1, 2, 3, 4, 5], t.perdida, e, cols[i], 5, { pathLength: 1, class: 'traza', style: 'animation-duration:1.1s' });
      t.perdida.forEach((v, k) => S('circle', { cx: e.X(k + 1), cy: e.Y(v), r: 7, fill: cols[i] }, g));
      if (t.perdida[0] > 2.6) T(svg, e.X(1 + (t.perdida[0] - 2.43) / (t.perdida[0] - t.perdida[1])) - 16, e.Y(2.43) + 7, 'época 1: ' + fmt(t.perdida[0], 2) + ' ↑', F(600, 20, cols[i]), 'end');
    });
    leyenda(svg, W - 610, 28, M.tasas.map((t, i) => [nom(t.tasa), cols[i]]), 21);
    slide.querySelector('#stTabla').innerHTML = '<tr><th>Tasa de aprendizaje</th><th style="text-align:right">Error en la época 5</th><th style="text-align:right">Acierto en prueba</th></tr>' +
      M.tasas.map((t, i) => `<tr><td><strong style="color:${cols[i]}">${nom(t.tasa).replace('tasa ', '')}</strong></td><td style="text-align:right">${fmt(t.perdida[4], 2)}</td><td style="text-align:right"><strong>${fmt(t.pru, 3)}</strong></td></tr>`).join('');
    llenar(slide, { baja: fmt(M.tasas[0].pru, 3), media: fmt(M.tasas[1].pru, 3), alta: fmt(M.tasas[2].pru, 3) });
  },

  /* Solución del ejercicio 6: cuatro tamaños de red, por número de errores en prueba */
  solTam(slide) {
    const M = D.m, T4 = M.tamanos, nomb = ['Una capa de 8 neuronas', 'Una capa de 32', 'Una capa de 128', 'Dos capas, de 256 y 128'];
    barrasErrores(slide.querySelector('#szHost'), 960, T4.map((t, i) => [nomb[i], fmt(t.parametros) + ' parámetros', t.errores, i === 2 ? UDLA : BARRA, t.pru]),
      { titulo: `imágenes que falla cada red, de las ${fmt(M.nPru)} de prueba`, paso: 116 });
    llenar(slide, { dif: fmt(T4[2].errores - T4[3].errores), n: fmt(M.nPru), veces: fmt(T4[3].parametros / T4[2].parametros, 1), entG: fmt(T4[3].ent, 3), pruG: fmt(T4[3].pru, 3), chica: fmt(T4[0].errores), base: fmt(T4[2].errores) });
  },

  /* Solución del ejercicio 7: la red frente a los modelos del módulo 3, con imágenes y con la tabla de diabetes */
  solComp(slide) {
    const M = D.m, P = D.p;
    barrasErrores(slide.querySelector('#scHost'), 960, [
      ['Regresión logística', '', M.erroresLogistica, BARRA, M.logistica],
      ['Bosque aleatorio', '100 árboles', M.erroresBosque, BARRA, M.bosque],
      ['Red de una capa de 128 neuronas', '', M.base.errores, UDLA, M.base.pru],
    ], { titulo: `imágenes que falla cada modelo, de las ${fmt(M.nPru)} de prueba`, paso: 124 });
    llenar(slide, { log: fmt(M.erroresLogistica), red: fmt(M.base.errores), bos: fmt(M.erroresBosque), plog: fmt(P.logistica, 3), pbos: fmt(P.bosque, 3), pred: fmt(P.parada.pru, 3) });
  },
});
