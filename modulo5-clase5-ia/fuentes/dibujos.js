/* ===========================================
   LO QUE SE LLENA AL CARGAR LA PRESENTACIÓN
   Los logos (data-logo="nombre") y las noticias (data-noticia="clave", que salen de NOTICIAS).
   El dibujo del ciclo human in the loop lo trae la plantilla.
   =========================================== */
function dibujos() {
  document.querySelectorAll('[data-out]').forEach(e => { e.textContent = D.out[e.dataset.out] || ''; });
  llenar(document, VALORES());
  /* Un logo: <span class="lg" data-logo="github" data-t="120" data-c="#181717"></span> */
  document.querySelectorAll('[data-logo]').forEach(e => {
    const t = +(e.dataset.t || 96), d = LOGOS[e.dataset.logo]; if (!d) return;
    e.innerHTML = `<svg viewBox="0 0 24 24" width="${t}" height="${t}"><path d="${d}" fill="${e.dataset.c || COLOR_MARCA[e.dataset.logo] || '#1C1416'}"/></svg>`;
  });
  /* Una noticia: <div class="recorte" data-noticia="copilot"></div> */
  document.querySelectorAll('[data-noticia]').forEach(e => {
    const n = NOTICIAS[e.dataset.noticia]; if (!n) { e.style.display = 'none'; return; }
    e.innerHTML = `<div class="rf">${n.fecha} · ${n.fuente}</div><p class="rt">${n.titular}</p>` + (n.detalle && !e.classList.contains('sin-detalle') ? `<p class="rd">${n.detalle}</p>` : '');
  });
}
