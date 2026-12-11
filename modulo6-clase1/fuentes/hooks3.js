
/* ===========================================
   PARTE 3 · Cómo aprende una red
   =========================================== */
/* Una red de 1 entrada, 8 neuronas con ReLU y 1 salida, que se entrena aquí mismo, en el navegador.
   Usa el mismo método que el cuaderno (Adam, lotes de 32 filas, tasa de aprendizaje 0,01), para verla aprender época por época.
   Los parámetros van en una lista: 8 pesos de la capa oculta, sus 8 sesgos, 8 pesos de la salida y el sesgo de la salida. */
function redViva(semilla, xs, ys) {
  const r = rng(semilla), N = 8, lim = Math.sqrt(6 / (1 + N)), azar = () => (r() * 2 - 1) * lim, p = [];
  for (let j = 0; j < N; j++) p.push(azar());
  for (let j = 0; j < N; j++) p.push(0);
  for (let j = 0; j < N; j++) p.push(azar());
  p.push(0);
  const n = p.length, m = new Array(n).fill(0), v = new Array(n).fill(0), tasa = .01, b1 = .9, b2 = .999, orden = xs.map((_, i) => i); let t = 0;
  const pred = x => { let s = p[3 * N]; for (let j = 0; j < N; j++) s += p[2 * N + j] * Math.max(0, p[j] * x + p[N + j]); return s; };
  const error = () => { let e = 0; xs.forEach((x, i) => { e += (pred(x) - ys[i]) ** 2; }); return e / xs.length; };
  /* Una época: una pasada por todos los puntos, en lotes de 32 */
  function epoca() {
    for (let i = orden.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), a = orden[i]; orden[i] = orden[j]; orden[j] = a; }
    for (let a = 0; a < orden.length; a += 32) {
      const lote = orden.slice(a, a + 32), g = new Array(n).fill(0);
      lote.forEach(i => {
        /* 1. Predecir · 2. Medir el error · 3. Repartirlo entre los pesos (retropropagación) */
        const x = xs[i], hs = []; let s = p[3 * N];
        for (let j = 0; j < N; j++) { const h = Math.max(0, p[j] * x + p[N + j]); hs.push(h); s += p[2 * N + j] * h; }
        const d = 2 * (s - ys[i]) / lote.length;
        for (let j = 0; j < N; j++) { g[2 * N + j] += d * hs[j]; if (hs[j] > 0) { const dh = d * p[2 * N + j]; g[j] += dh * x; g[N + j] += dh; } }
        g[3 * N] += d;
      });
      /* 4. Corregir los pesos */
      t++;
      for (let k = 0; k < n; k++) { m[k] = b1 * m[k] + (1 - b1) * g[k]; v[k] = b2 * v[k] + (1 - b2) * g[k] * g[k]; p[k] -= tasa * (m[k] / (1 - b1 ** t)) / (Math.sqrt(v[k] / (1 - b2 ** t)) + 1e-7); }
    }
    return error();
  }
  const cortes = () => { const c = []; for (let j = 0; j < N; j++) { const q = -p[N + j] / p[j]; if (isFinite(q) && q > -3.2 && q < 3.2) c.push(q); } return c.sort((a, b) => a - b); };
  return { pred, epoca, error, cortes };
}

Object.assign(HOOKS, {
  /* El ciclo de entrenamiento: predecir, medir el error, repartirlo y corregir los pesos */
  ciclo(slide) {
    const W = 1040, H = 540, host = slide.querySelector('#ciHost');
    const cajas = [[40, 30, 'Predecir', 'con los pesos que tiene', 'en ese momento'], [620, 30, 'Medir el error', 'la predicción contra', 'la respuesta real'], [620, 350, 'Repartir el error', 'retropropagación: de la', 'salida hacia atrás'], [40, 350, 'Corregir los pesos', 'un paso corto hacia', 'donde baja el error']];
    const flechas = [[428, 110, 612, 110], [810, 198, 810, 342], [612, 430, 428, 430], [230, 342, 230, 198]];
    alPaso(slide, p => {
      const svg = lienzo(host, W, H); flecha(svg, 'ciF', PIZARRA); flecha(svg, 'ciFu', UDLA); flecha(svg, 'ciFa', APAGADO);
      flechas.forEach(([x1, y1, x2, y2], k) => {
        const hoy = (k < 3 && p === k + 2) || (k === 3 && p === 4), hecha = p > k + 1;
        S('line', { x1, y1, x2, y2, stroke: hoy ? UDLA : hecha ? PIZARRA : APAGADO, 'stroke-width': hoy ? 6 : 4, 'marker-end': `url(#${hoy ? 'ciFu' : hecha ? 'ciF' : 'ciFa'})` }, svg);
      });
      cajas.forEach(([x, y, tit, a, b], k) => {
        const hoy = p === k + 1, hecha = p > k + 1;
        S('rect', { x, y, width: 380, height: 160, rx: 16, fill: hoy ? '#FBEFF2' : '#fff', stroke: hoy ? UDLA : hecha ? PIZARRA : APAGADO, 'stroke-width': hoy ? 6 : 4, class: hoy ? 'entra' : '' }, svg);
        S('circle', { cx: x + 48, cy: y + 50, r: 28, fill: hoy ? UDLA : hecha ? PIZARRA : APAGADO }, svg);
        T(svg, x + 48, y + 61, k + 1, F(700, 30, '#fff'));
        T(svg, x + 90, y + 62, tit, F(700, 33, hoy || hecha ? TINTA : TENUE), 'start');
        T(svg, x + 28, y + 110, a, F(500, 26, TENUE), 'start'); T(svg, x + 28, y + 143, b, F(500, 26, TENUE), 'start');
      });
      T(svg, 520, 262, p === 0 ? 'La red empieza con' : p === 4 ? 'Y se repite con' : 'Se trabaja con', F(500, 27, TENUE));
      T(svg, 520, 298, p === 0 ? 'pesos al azar' : p === 4 ? 'el siguiente lote' : 'un lote de filas', F(700, 31, p === 4 ? UDLA : TINTA));
    });
  },

  /* El descenso por gradiente para un solo peso, con tres tamaños de paso (dibujo de ejemplo) */
  valle(slide) {
    const W = 1000, H = 590, host = slide.querySelector('#vaHost'), txt = slide.querySelector('#vaTxt');
    const L = w => (w - 1) ** 2, dL = w => 2 * (w - 1), tasas = [.04, .3, 1.08], w0 = -1.2; let turno = 0;
    const frases = [
      'Con <strong>pasos muy cortos</strong> baja en la dirección correcta, pero después de 12 pasos sigue lejos del fondo. Entrenar así tomaría demasiado.',
      'Con un <strong>paso adecuado</strong> llega al fondo en pocos pasos y se queda ahí.',
      'Con <strong>pasos demasiado largos</strong> se pasa del fondo y cae más arriba, del otro lado. Cada paso la aleja más, y el error crece en vez de bajar.',
    ];
    botones(slide.querySelector('#vaBtns'), ['Paso corto', 'Paso adecuado', 'Paso largo'], k => {
      const yo = ++turno, svg = lienzo(host, W, H), e = ejes(svg, { W, H, m: { l: 40, r: 20, t: 44, b: 72 }, x0: -3.6, x1: 5.6, y0: -1, y1: 21, xlabel: 'valor del peso', ylabel: 'error' }), g = dentro(svg, e);
      const xs = []; for (let i = 0; i <= 92; i++) xs.push(-3.6 + i * .1);
      linea(g, xs, xs.map(L), e, TINTA, 5);
      S('line', { x1: e.X(1), x2: e.X(1), y1: e.Y(0) + 6, y2: e.m.t + e.ih, stroke: TENUE, 'stroke-width': 2, 'stroke-dasharray': '5 6' }, svg);
      T(svg, e.X(1), e.m.t + e.ih + 30, 'el mejor peso', F(600, 23, UDLA));
      const tr = S('path', { stroke: UDLA, 'stroke-width': 3.5, fill: 'none', 'stroke-dasharray': '7 6' }, g), huellas = S('g', {}, g);
      const bola = S('circle', { r: 15, fill: UDLA, stroke: '#fff', 'stroke-width': 4, style: `transform:translate(${e.X(w0)}px,${e.Y(L(w0))}px);transition:transform .38s ease-in-out` }, g);
      const cuenta = T(svg, e.m.l + e.iw, e.m.t - 14, 'paso 0', FM(600, 26), 'end');
      rotulo(svg, e.X(w0) - 24, e.Y(L(w0)) + 12, 'empieza aquí', F(500, 24, TENUE), 'end');
      txt.innerHTML = frases[k];
      let w = w0, n = 0; const ws = [w0];
      const paso = () => {
        if (yo !== turno || !slide.classList.contains('active')) return;
        w -= tasas[k] * dL(w); ws.push(w); n++;
        S('circle', { cx: e.X(ws[n - 1]), cy: e.Y(L(ws[n - 1])), r: 6, fill: UDLA, opacity: .55 }, huellas);
        tr.setAttribute('d', camino(ws, ws.map(L), e.X, e.Y)); bola.style.transform = `translate(${e.X(w)}px,${e.Y(L(w))}px)`;
        const fuera = Math.abs(w - 1) > 4.5;
        cuenta.textContent = 'paso ' + n + (fuera ? ' · se salió del valle' : '');
        if (n < 12 && !fuera) setTimeout(paso, 520);
      };
      setTimeout(paso, 800);
    }, 1);
  },

  /* Una red entrenándose en vivo con los puntos de la onda */
  vivo(slide) {
    const O = D.o, MAX = 150, semillas = [10, 9, 8]; let cual = 0, red, ep, hist, corriendo = false, ult = 0;
    const { e, g } = ondaBase(slide.querySelector('#viHost'), 1000, 600, { ylabel: '' });
    const curva = S('path', { stroke: UDLA, 'stroke-width': 7, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
    const w2 = 650, h2 = 236, sv = lienzo(slide.querySelector('#viErr'), w2, h2);
    const e2 = ejes(sv, { W: w2, H: h2, m: { l: 64, r: 16, t: 34, b: 62 }, x0: 0, x1: MAX, y0: 0, y1: 1.2, xticks: [0, 50, 100, 150], yticks: [0, .5, 1], xlabel: 'época', ylabel: 'error en cada época', fs: 20 }), g2 = dentro(sv, e2);
    const ce = S('path', { stroke: TINTA, 'stroke-width': 4, fill: 'none', 'stroke-linejoin': 'round' }, g2);
    const ep$ = slide.querySelector('#viEp'), er$ = slide.querySelector('#viEr');
    const pintar = () => {
      const xs = [-3.2, ...red.cortes(), 3.2];
      curva.setAttribute('d', camino(xs, xs.map(red.pred), e.X, e.Y));
      ep$.textContent = ep; er$.textContent = fmt(hist.length ? hist[hist.length - 1] : red.error(), 2);
      ce.setAttribute('d', hist.length > 1 ? camino(hist.map((_, i) => i + 1), hist, e2.X, e2.Y) : '');
    };
    const nueva = () => { red = redViva(semillas[cual++ % semillas.length], O.x, O.y); ep = 0; hist = []; corriendo = false; pintar(); };
    const tick = now => {
      if (!corriendo) return;
      if (!slide.classList.contains('active')) { corriendo = false; return; }
      if (now - ult > (ep < 40 ? 120 : 40)) { ult = now; hist.push(red.epoca()); ep++; pintar(); if (ep >= MAX) { corriendo = false; return; } }
      requestAnimationFrame(tick);
    };
    slide.querySelector('#viGo').onclick = ev => { ev.currentTarget.blur(); if (!corriendo && ep < MAX) { corriendo = true; requestAnimationFrame(tick); } };
    slide.querySelector('#viRe').onclick = ev => { ev.currentTarget.blur(); nueva(); };
    nueva();
  },

  /* La curva de error de la red de la sección 2.2 */
  perdida(slide) {
    const W = 768, H = 590, svg = lienzo(slide.querySelector('#peHost'), W, H), P = D.o.perdida;
    const e = ejes(svg, { W, H, m: { l: 84, r: 24, t: 44, b: 72 }, x0: -6, x1: P.length, y0: 0, y1: 1.2, xticks: [1, 100, 200, 300, 400, 500], yticks: [0, .25, .5, .75, 1], xlabel: 'época', ylabel: 'error (promedio de los errores al cuadrado)' }), g = dentro(svg, e);
    linea(g, P.map((_, i) => i + 1), P, e, UDLA, 5, { pathLength: 1, class: 'traza' });
    [1, 10, 50].forEach((ep, k) => {
      const x = e.X(ep), y = e.Y(P[ep - 1]);
      S('circle', { cx: x, cy: y, r: 9, fill: '#fff', stroke: UDLA, 'stroke-width': 4, class: 'entra', style: `--k:${k + 4}` }, svg);
      rotulo(svg, x + 18, y + (k === 2 ? -18 : 9), `época ${ep}: ${fmt(P[ep - 1], 2)}`, FM(600, 24), 'start');
    });
    /* La salida de la celda, como la imprime Python */
    slide.querySelector('#peOut').textContent = [1, 10, 50, 100, 500].map(ep => `época ${ep} | error: ${Math.round(P[ep - 1] * 1000) / 1000}`).join('\n');
    llenar(slide, { e1: fmt(P[0], 2), e10: fmt(P[9], 2), e50: fmt(P[49], 2) });
  },

  /* CPU y GPU: las mismas 160 cuentas, de a pocas o de a muchas (dibujo de ejemplo) */
  gpu(slide) {
    const W = 1000, H = 560, host = slide.querySelector('#gpHost'), COLS = 16, FILAS = 10, N = COLS * FILAS, lado = 24, sep = 5, y0 = 128; let turno = 0;
    const correr = () => {
      const yo = ++turno, svg = lienzo(host, W, H);
      const panel = (x0, tit, a, b, col, porTanda, cada) => {
        T(svg, x0, 34, tit, F(700, 32), 'start'); T(svg, x0, 72, a, F(500, 24, TENUE), 'start'); T(svg, x0, 104, b, F(600, 24, col), 'start');
        const cs = []; for (let i = 0; i < N; i++) cs.push(S('rect', { x: x0 + (i % COLS) * (lado + sep), y: y0 + Math.floor(i / COLS) * (lado + sep), width: lado, height: lado, rx: 4, fill: '#EFE9EB' }, svg));
        const base = y0 + FILAS * (lado + sep);
        return { cs, col, porTanda, cada, n: 0, tandas: 0, cuenta: T(svg, x0, base + 40, '', FM(600, 26), 'start'), fin: T(svg, x0, base + 78, '', F(600, 25, col), 'start') };
      };
      const ps = [panel(20, 'CPU', 'pocos núcleos, muy rápidos', '4 cuentas a la vez', PIZARRA, 4, 1), panel(530, 'GPU', 'miles de núcleos sencillos', '80 cuentas a la vez', UDLA, 80, 4)];
      T(svg, 20, H - 12, 'Dibujo de ejemplo: cada cuadro es una multiplicación.', F(500, 22, TENUE), 'start');
      let reloj = 0;
      const pintar = q => { q.cuenta.textContent = `${q.n} de ${N} cuentas`; };
      ps.forEach(pintar);
      const tick = () => {
        if (yo !== turno) return;
        if (!slide.classList.contains('active')) { setTimeout(tick, 400); return; }
        reloj++;
        ps.forEach(q => {
          if (q.n >= N || reloj % q.cada) return;
          for (let i = q.n; i < Math.min(N, q.n + q.porTanda); i++) q.cs[i].setAttribute('fill', q.col);
          q.n = Math.min(N, q.n + q.porTanda); q.tandas++; pintar(q);
          if (q.n >= N) q.fin.textContent = `terminó en ${q.tandas} tandas`;
        });
        if (ps.some(q => q.n < N)) setTimeout(tick, 120);
      };
      setTimeout(tick, 900);
    };
    slide.querySelector('#gpGo').onclick = ev => { ev.currentTarget.blur(); correr(); }; correr();
  },

  gpuCuando(slide) { llenar(slide, { par: fmt(D.p.base.parametros), n: fmt(D.p.n) }); },

  /* La capa de salida según lo que se predice: un número, sí o no, o una de varias clases (valores de ejemplo) */
  salidaCapa(slide) {
    const W = 1040, H = 560, host = slide.querySelector('#scHost');
    const sig = z => 1 / (1 + Math.exp(-z)), zReg = 742.3, zBin = 1.2, zs = [1.5, 0.5, -1.0], ex = zs.map(Math.exp), ps = ex.map(v => v / suma(ex)), gana = ps.indexOf(Math.max(...ps));
    const clases = ['arenisca', 'lutita', 'caliza'], NX = 380, BX = 480, BW = 170, BC = BX + BW / 2, OX = 770, oy = [150, 230, 310, 390];
    alPaso(slide, p => {
      const svg = lienzo(host, W, H); flecha(svg, 'scF', PIZARRA);
      const ys = p === 3 ? [150, 270, 390] : [270], r = p === 3 ? 46 : 64;
      const va = (x1, y1, x2, y2) => S('line', { x1, y1, x2, y2, stroke: PIZARRA, 'stroke-width': 4, 'marker-end': 'url(#scF)' }, svg);
      /* Las capas ocultas: un bloque genérico, igual en los tres casos */
      const oc = S('g', { opacity: .55 }, svg);
      S('rect', { x: 20, y: 96, width: 210, height: 348, rx: 18, fill: '#F7F2F3', stroke: '#DCD0D4', 'stroke-width': 3 }, oc);
      oy.forEach(y1 => oy.forEach(y2 => S('line', { x1: 99, y1, x2: 151, y2, stroke: PIZARRA, 'stroke-width': 1.5, opacity: .6 }, oc)));
      [75, 175].forEach(x => oy.forEach(y => S('circle', { cx: x, cy: y, r: 24, fill: '#FBEFF2', stroke: UDLA, 'stroke-width': 3 }, oc)));
      oy.forEach(y1 => ys.forEach(y2 => S('line', { x1: 201, y1, x2: NX - r - 6, y2, stroke: PIZARRA, 'stroke-width': 2, opacity: .45 }, svg)));
      T(svg, 125, 70, 'capas ocultas', F(600, 26, TENUE));
      T(svg, 125, 480, 'iguales en los tres casos', F(500, 22, TENUE));
      T(svg, 515, 36, 'capa de salida', F(700, 28, UDLA));
      S('path', { d: 'M310 58 V50 H660 V58', stroke: UDLA, 'stroke-width': 3, fill: 'none' }, svg);
      T(svg, OX, p === 3 ? 84 : 186, 'predicción', F(500, 26, TENUE));
      if (p === 0) {
        S('circle', { cx: NX, cy: 270, r: 64, fill: '#fff', stroke: UDLA, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, svg); T(svg, NX, 289, '?', F(700, 54, UDLA));
        S('rect', { x: BX, y: 204, width: BW, height: 132, rx: 14, fill: '#fff', stroke: UDLA, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, svg); T(svg, BC, 289, '?', F(700, 54, UDLA));
        S('line', { x1: BX + BW + 8, y1: 270, x2: OX - 70, y2: 270, stroke: APAGADO, 'stroke-width': 4 }, svg);
        S('circle', { cx: OX, cy: 270, r: 58, fill: '#fff', stroke: APAGADO, 'stroke-width': 4 }, svg); T(svg, OX, 286, '?', F(700, 46, APAGADO));
        T(svg, NX, 384, '¿cuántas neuronas?', F(500, 26, TENUE)); T(svg, BC, 182, '¿qué activación?', F(500, 26, TENUE));
        return;
      }
      T(svg, 1030, 548, 'valores de ejemplo', F(500, 22, TENUE), 'end');
      if (p === 1) {
        S('circle', { cx: NX, cy: 270, r, fill: '#FBEFF2', stroke: UDLA, 'stroke-width': 5 }, svg);
        T(svg, NX, 246, 'suma', F(500, 22, TENUE)); T(svg, NX, 290, fmt(zReg, 1), F(700, 36), 'middle', 'entra');
        va(NX + 72, 270, OX - 74, 270);
        T(svg, (NX + OX) / 2, 338, 'sin función de activación', F(700, 24, UDLA), 'middle', 'entra');
        T(svg, (NX + OX) / 2, 370, 'la suma sale tal cual', F(500, 24, TENUE));
        S('circle', { cx: OX, cy: 270, r: 64, fill: '#fff', stroke: UDLA, 'stroke-width': 5 }, svg);
        T(svg, OX, 283, fmt(zReg, 1), F(700, 36, UDLA), 'middle', 'entra');
        T(svg, OX + 78, 264, 'barriles', F(600, 26), 'start'); T(svg, OX + 78, 296, 'por día', F(600, 26), 'start');
        T(svg, 600, 500, `el caudal que se predice: ${fmt(zReg, 1)} barriles por día`, F(600, 28), 'middle', 'entra');
      } else if (p === 2) {
        const pr = sig(zBin);
        S('circle', { cx: NX, cy: 270, r, fill: '#FBEFF2', stroke: UDLA, 'stroke-width': 5 }, svg);
        T(svg, NX, 246, 'suma', F(500, 22, TENUE)); T(svg, NX, 292, fmm(zBin, 1), F(700, 40));
        va(NX + 72, 270, BX - 10, 270);
        S('rect', { x: BX, y: 204, width: BW, height: 132, rx: 14, fill: '#fff', stroke: UDLA, 'stroke-width': 5, class: 'entra' }, svg);
        T(svg, BC, 246, 'sigmoide', FM(700, 27));
        S('path', { d: `M${BX + 30} 316 C ${BC} 316, ${BC} 270, ${BX + BW - 30} 270`, stroke: UDLA, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, svg);
        va(BX + BW + 8, 270, OX - 68, 270);
        S('circle', { cx: OX, cy: 270, r: 58, fill: '#fff', stroke: UDLA, 'stroke-width': 5 }, svg);
        T(svg, OX, 284, fmt(pr, 2), F(700, 40, UDLA), 'middle', 'entra');
        T(svg, OX + 72, 264, fmt(pr * 100) + ' %', F(700, 34, UDLA), 'start', 'entra'); T(svg, OX + 72, 296, 'de probabilidad', F(500, 22, TENUE), 'start');
        T(svg, BC, 380, `${fmm(zBin, 1)} → ${fmt(pr, 2)}`, FM(700, 28, UDLA), 'middle', 'entra');
        T(svg, BC, 414, 'un valor entre 0 y 1', F(500, 24, TENUE));
        T(svg, 600, 500, `${fmt(pr * 100)} % de probabilidad de que la bomba falle`, F(600, 28), 'middle', 'entra');
      } else {
        T(svg, NX, 84, 'una suma por clase', F(500, 22, TENUE));
        S('rect', { x: BX, y: 96, width: BW, height: 348, rx: 14, fill: '#fff', stroke: UDLA, 'stroke-width': 5, class: 'entra' }, svg);
        T(svg, BC, 250, 'softmax', FM(700, 27));
        ['las convierte en', 'probabilidades', 'que suman 1'].forEach((t, i) => T(svg, BC, 290 + 28 * i, t, F(500, 20, TENUE)));
        ys.forEach((y, i) => {
          const g = i === gana;
          S('circle', { cx: NX, cy: y, r, fill: '#FBEFF2', stroke: UDLA, 'stroke-width': 5 }, svg);
          T(svg, NX, y + 12, fmm(zs[i], 1), F(700, 32));
          va(NX + r + 8, y, BX - 10, y); va(BX + BW + 8, y, OX - r - 10, y);
          S('circle', { cx: OX, cy: y, r, fill: g ? '#FBEFF2' : '#fff', stroke: g ? UDLA : PIZARRA, 'stroke-width': g ? 6 : 4 }, svg);
          T(svg, OX, y + 11, fmt(ps[i], 2), F(700, 30, g ? UDLA : TINTA), 'middle', 'entra');
          T(svg, OX + 62, y + (g ? 0 : 10), clases[i], F(g ? 700 : 500, 28, g ? UDLA : TENUE), 'start');
          if (g) T(svg, OX + 62, y + 30, 'la mayor', F(500, 21, UDLA), 'start', 'entra');
        });
        const red = ps.map(v => +v.toFixed(2));
        T(svg, 600, 500, red.map(v => fmt(v, 2)).join(' + ') + ' = ' + fmt(suma(red), 2).replace(/,00$/, ''), FM(600, 26), 'middle', 'entra');
      }
    });
  },

  /* El error cuadrático medio, con tres pozos de ejemplo: la cuenta fila por fila y cuánto aporta cada uno */
  perdidaMse(slide) {
    const real = [700, 520, 910], casos = [[720, 500, 900], [720, 500, 610]];
    const tabla = slide.querySelector('#pmTabla'), host = slide.querySelector('#pmHost'), txt = slide.querySelector('#pmTxt');
    botones(slide.querySelector('#pmBtns'), ['Predicciones cercanas', 'Una predicción muy lejos'], k => {
      const pred = casos[k], dif = pred.map((v, i) => v - real[i]), cua = dif.map(d => d * d), tot = suma(cua), mse = tot / cua.length, max = Math.max(...cua), mayor = cua.indexOf(max);
      tabla.innerHTML = '<tr><th>Pozo</th><th class="r">Caudal real</th><th class="r">Predicción</th><th class="r">Diferencia</th><th class="r">Al cuadrado</th></tr>' +
        real.map((v, i) => `<tr><td>Pozo ${i + 1}</td><td class="r">${fmt(v)}</td><td class="r">${fmt(pred[i])}</td><td class="r">${dif[i] > 0 ? '+' : ''}${fmm(dif[i])}</td><td class="r"><b>${fmt(cua[i])}</b></td></tr>`).join('') +
        `<tr><td colspan="4"><strong>Pérdida: el promedio de los cuadrados</strong></td><td class="r"><b style="color:var(--udla)">${fmt(mse)}</b></td></tr>`;
      const W = 960, H = 244, svg = lienzo(host, W, H);
      T(svg, 0, 28, 'Cuánto aporta cada pozo a la pérdida', F(600, 25, TENUE), 'start');
      cua.forEach((c, i) => {
        const y = 56 + 50 * i, w = Math.max(4, 600 * c / max), parte = 100 * c / tot;
        T(svg, 0, y + 24, 'Pozo ' + (i + 1), F(500, 26), 'start');
        S('rect', { x: 120, y, width: w, height: 32, rx: 5, fill: c === max ? UDLA : BARRA, class: 'entra', style: `--k:${i}` }, svg);
        T(svg, 120 + w + 14, y + 25, parte < 1 ? 'menos del 1 %' : fmt(parte) + ' %', FM(700, 25, c === max ? UDLA : TENUE), 'start');
      });
      T(svg, 0, H - 4, 'Valores de ejemplo, en barriles por día.', F(500, 22, TENUE), 'start');
      txt.innerHTML = k === 0
        ? `Con predicciones cercanas, la pérdida es <strong>${fmt(mse)}</strong> y ningún pozo domina la cuenta.`
        : `El pozo ${mayor + 1} quedó a ${fmt(Math.abs(dif[mayor]))} barriles de su valor real y aporta el <strong>${fmt(100 * max / tot)}\u00a0%</strong> de la pérdida. La red va a corregir sus pesos sobre todo por ese caso.`;
    }, 0);
  },

  /* La entropía cruzada de una fila: menos el logaritmo de la probabilidad que la red le dio a la respuesta correcta */
  entropia(slide) {
    const W = 840, H = 600, svg = lienzo(slide.querySelector('#ecHost'), W, H), L = p => -Math.log(p);
    const e = ejes(svg, { W, H, m: { l: 70, r: 46, t: 44, b: 76 }, x0: 0, x1: 1, y0: 0, y1: 5, xticks: [0, .25, .5, .75, 1], yticks: [0, 1, 2, 3, 4, 5], xfmt: v => fmt(v * 100) + ' %', xlabel: 'probabilidad que la red le dio a la respuesta correcta', ylabel: 'pérdida de esa fila' }), g = dentro(svg, e);
    const xs = []; for (let p = .007; p < 1.0001; p += .005) xs.push(Math.min(1, p));
    linea(g, xs, xs.map(L), e, UDLA, 7);
    rotulo(svg, e.X(.06) + 16, e.Y(4.2), 'segura y falló: pérdida muy alta', F(600, 24, UDLA), 'start');
    rotulo(svg, e.X(.98), e.Y(.95), 'segura y acertó: casi cero', F(600, 24, UDLA), 'end');
    rotulo(svg, e.X(.98), e.Y(3.1), 'pérdida = −ln(probabilidad)', FM(500, 22, TENUE), 'end');
    const gv = S('line', { stroke: TINTA, 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, g), gh = S('line', { stroke: TINTA, 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, g);
    const pt = S('circle', { r: 13, fill: '#fff', stroke: TINTA, 'stroke-width': 5 }, g), R = slide.querySelector('#ecR');
    const dib = () => {
      const p = +R.value, l = L(p);
      pt.setAttribute('cx', e.X(p)); pt.setAttribute('cy', e.Y(l));
      gv.setAttribute('x1', e.X(p)); gv.setAttribute('x2', e.X(p)); gv.setAttribute('y1', e.Y(0)); gv.setAttribute('y2', e.Y(l));
      gh.setAttribute('x1', e.X(0)); gh.setAttribute('x2', e.X(p)); gh.setAttribute('y1', e.Y(l)); gh.setAttribute('y2', e.Y(l));
      slide.querySelector('#ecP').textContent = fmt(p * 100) + '\u00a0%'; slide.querySelector('#ecL').textContent = fmt(l, 2);
      slide.querySelector('#ecE').textContent = p >= .8 ? 'La red estaba segura y acertó: casi no hay nada que corregir.'
        : p >= .5 ? 'Acertó, pero con dudas: todavía hay algo que corregir.'
        : p >= .2 ? 'Se inclinó por la respuesta equivocada: la pérdida ya es alta.'
        : 'Estaba segura de la respuesta equivocada: la pérdida se dispara.';
    };
    deslizar(R, dib); dib();
    llenar(slide, { l90: fmt(L(.9), 2), l10: fmt(L(.1), 2), veces: fmt(L(.1) / L(.9)) });
  },
});
