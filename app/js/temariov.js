/* Índice del temario con estructura propia por estilo. Solo datos reales de la app. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cnt = (u, done) => u.fichas.filter(f => done[f.id]).length;
  const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);
  const ok = (f, done) => !!done[f.id];

  window.TEMARIOV = {
    /* A · Control: tabla densa con una fila por ficha */
    control({ T, done }) {
      return `<div class="tw tv-a"><table><thead><tr><th scope="col">Estado</th><th scope="col">ITC</th><th scope="col">Ficha</th></tr></thead><tbody>${T.map(u => `
        <tr class="tv-u"><th scope="colgroup" colspan="3">${esc(u.titulo)} <span>${cnt(u, done)}/${u.fichas.length}</span></th></tr>
        ${u.fichas.map(f => `<tr><td>${ok(f, done) ? '<b class="tv-ok">Estudiada</b>' : '<span class="muted">Pendiente</span>'}</td><td><code>${esc(f.itc)}</code></td><td><a href="#/ficha/${f.id}">${esc(f.titulo)}</a></td></tr>`).join('')}`).join('')}</tbody></table></div>`;
    },
    /* B · Consola: un panel por unidad con barra de avance y códigos ITC */
    consola({ T, done }) {
      return `<div class="tv-b">${T.map(u => `<section><header><h2>${esc(u.titulo)}</h2><code>${cnt(u, done)}/${u.fichas.length}</code></header>
        <div class="bar"><i style="width:${pct(cnt(u, done), u.fichas.length)}%"></i></div>
        <ul>${u.fichas.map(f => `<li><a class="${ok(f, done) ? 'on' : ''}" href="#/ficha/${f.id}"><code>${esc(f.itc)}</code><span>${esc(f.titulo)}</span></a></li>`).join('')}</ul></section>`).join('')}</div>`;
    },
    /* C · Limpia: tarjetas grandes con el estado en una píldora */
    limpia({ T, done }) {
      return T.map(u => `<h2>${esc(u.titulo)} <span class="muted">${cnt(u, done)} de ${u.fichas.length}</span></h2>
        <div class="tv-c">${u.fichas.map(f => `<a href="#/ficha/${f.id}"><span class="pill ${ok(f, done) ? 'ok' : ''}">${ok(f, done) ? 'Estudiada' : 'Por estudiar'}</span><b>${esc(f.titulo)}</b><em>${esc(f.itc)}</em></a>`).join('')}</div>`).join('');
    },
    /* D · Obra: una columna de botones grandes */
    obra({ T, done }) {
      return T.map(u => `<h2>${esc(u.titulo)} · ${cnt(u, done)}/${u.fichas.length}</h2>
        <div class="tv-d">${u.fichas.map(f => `<a class="${ok(f, done) ? 'ok' : ''}" href="#/ficha/${f.id}"><i aria-hidden="true">${ok(f, done) ? '✓' : ''}</i><span><b>${esc(f.titulo)}</b>${esc(f.itc)}</span></a>`).join('')}</div>`).join('');
    },
    /* E · Cuaderno: capítulos con casillas de verificación */
    cuaderno({ T, done }) {
      return T.map(u => `<h2>${esc(u.titulo)}</h2><p class="tv-e-n">${cnt(u, done)} de ${u.fichas.length} fichas estudiadas</p>
        <ul class="tv-e">${u.fichas.map(f => `<li class="${ok(f, done) ? 'ok' : ''}"><i aria-hidden="true">${ok(f, done) ? '✓' : ''}</i><a href="#/ficha/${f.id}"><b>${esc(f.titulo)}</b></a><span>${esc(f.itc)}</span></li>`).join('')}</ul>`).join('');
    },
    /* F · Plano: fichas como recuadros con cajetín */
    plano({ T, done }) {
      return T.map(u => `<h2>${esc(u.titulo)}</h2><div class="tv-f">${u.fichas.map(f => `<a href="#/ficha/${f.id}" class="${ok(f, done) ? 'ok' : ''}"><b>${esc(f.titulo)}</b><dl><div><dt>Instrucción</dt><dd>${esc(f.itc)}</dd></div><div><dt>Estado</dt><dd>${ok(f, done) ? 'Estudiada' : 'Pendiente'}</dd></div></dl></a>`).join('')}</div>`).join('');
    }
  };
})();
