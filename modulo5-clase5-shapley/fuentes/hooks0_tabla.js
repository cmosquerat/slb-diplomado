/* ===========================================
   LAS TABLAS DE DATOS: filas reales y qué significa cada columna.
   Cada parte agrega las suyas con Object.assign(TABLAS, {...}).
   =========================================== */
const TABLAS = {};
const NOTICIAS = {};
/* Las cifras que se escriben en el texto con data-v="clave" */
const VAL = {};
function VALORES() { return VAL; }

Object.assign(HOOKS, {
  /* Una o dos tablas con filas reales; las columnas se iluminan por turno */
  tablaDatos(slide) {
    const host = slide.querySelector('.tdHost'), nom = host.dataset.tabla.split(','), celdas = [];
    host.innerHTML = ''; host.style.gridTemplateColumns = nom.length > 1 ? '1.25fr 1fr' : '1fr';
    nom.forEach(n => { const D = TABLAS[n], d = document.createElement('div'); d.innerHTML = `<p class="filaes">Cada fila es <b>${D.fila}</b></p><table class="datos"><tr>${D.col.map(c => `<th><b>${c[0]}</b><span>${c[1]}</span></th>`).join('')}</tr>${D.filas.map(f => `<tr>${f.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}<tr class="sigue">${D.col.map(() => '<td>…</td>').join('')}</tr></table>`; host.appendChild(d); D.col.forEach((_, i) => celdas.push([...d.querySelectorAll(`tr > :nth-child(${i + 1})`)])); });
    let antes = -1; animar(slide, t => { const k = RAPIDO ? 0 : Math.floor(t / 1.8) % celdas.length; if (k === antes) return; antes = k; celdas.forEach((c, i) => c.forEach(e => e.classList.toggle('luz', i === k))); });
  },
});
