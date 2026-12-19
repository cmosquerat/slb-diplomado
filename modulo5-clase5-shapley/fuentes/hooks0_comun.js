/* ===========================================
   AYUDAS COMUNES: canvas, pasos en vivo y un azar que se repite
   =========================================== */
function azar(i) { let t = (i * 2654435761) >>> 0; t ^= t >>> 15; t = Math.imul(t, 0x2c1b3c6d); t ^= t >>> 12; t = Math.imul(t, 0x297a2d39); t ^= t >>> 15; return (t >>> 0) / 4294967296; }
function lienzoC(host, W, H) {
  host.innerHTML = '';
  const c = document.createElement('canvas'); c.width = W * 2; c.height = H * 2; c.style.width = W + 'px'; c.style.height = H + 'px'; c.style.display = 'block';
  host.appendChild(c); const ctx = c.getContext('2d'); ctx.scale(2, 2); return ctx;
}
const fuente = (w, s) => `${w} ${s}px "IBM Plex Sans"`;
function texto(ctx, x, y, t, w, s, col, al) { ctx.font = fuente(w, s); ctx.fillStyle = col || TINTA; ctx.textAlign = al || 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(t, x, y); }
const md = (a, n) => ((a % n) + n) % n;
function pasoVivo(slide) { const e = { p: 0, t0: 0 }; alPaso(slide, p => { e.p = p; e.t0 = performance.now() / 1000; }); return e; }
const ahora = () => performance.now() / 1000;
