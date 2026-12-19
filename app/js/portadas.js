/* Portadas alternativas (estilos Control, Consola y Limpia). Solo datos reales de la app. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ITC = [['ITC-BT-25', 'Viviendas'], ['ITC-BT-19', 'Instalaciones interiores'], ['ITC-BT-18', 'Puesta a tierra'], ['ITC-BT-52', 'Recarga de vehículo eléctrico']];
  const QUICK = [
    ['#/rebt', 'book', 'REBT oficial', 'Texto completo del BOE con buscador.'],
    ['#/calc/seccion', 'cable', 'Sección de cables', 'Intensidad, caída de tensión y protección.'],
    ['#/guia', 'search', 'Guía REBT', 'Alturas, distancias y ubicación.'],
    ['#/esquemas', 'schema', 'Esquemas', 'Dibuja y exporta esquemas.'],
    ['#/presupuesto', 'calc', 'Presupuestos', 'Cubicación y presupuesto.'],
    ['#/obras', 'house', 'Obras y clientes', 'Documentos, fotos y firma.']
  ];
  const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);
  const search = c => `<form class="sbox" id="hs" role="search">${c.ic('search')}<input id="hq" type="search" placeholder="¿Qué dice el REBT de…?" autocomplete="off" aria-label="Buscar en el REBT"></form>`;
  const chips = () => `<div class="pc-chips">${ITC.map(x => `<button type="button" class="pc-chip" data-q="${x[0]}"><b>${x[0]}</b> ${x[1]}</button>`).join('')}</div>`;
  const repaso = c => (c.diarioHecho() ? 'Hecho hoy. Racha: ' : '5 preguntas. Racha: ') + c.rachaDiaria() + ' días';
  const favs = c => {
    const fv = c.store.get('favoritos', []), rc = c.store.get('recientes', []).filter(x => !fv.some(f => f[0] === x[0])).slice(0, 5);
    const ch = (a, i) => a.map(x => `<a class="chip" href="${x[0]}">${i} ${esc(x[1])}</a>`).join('');
    return fv.length || rc.length ? `<div class="chips">${ch(fv, '★')}${ch(rc, '↺')}</div>` : '<p class="muted">Aquí aparecerán las páginas que marques como favoritas y las que abras a menudo.</p>';
  };
  const foot = '<p class="foot">Herramienta de apoyo. El texto oficial del REBT (BOE) y la normativa de tu comunidad autónoma prevalecen siempre. Verifica los resultados antes de ejecutar una instalación real.</p>';

  window.PORTADA = {
    /* A · Control: dos columnas densas, consultas frecuentes y herramientas en filas */
    control(c) {
      const { p, s, last } = c;
      return `<div class="pa">
      <div class="pa-head"><div><h1>Elec-LoM</h1><p class="muted">Consulta del reglamento, cálculo, esquemas y práctica de examen.</p></div>${search(c)}</div>
      ${chips()}
      <div class="pa-cols">
        <div>
          <h2>Estado</h2>
          <div class="pa-kpis">
            <div><small>Temario</small><strong>${p.done}/${p.total}</strong><div class="bar"><i style="width:${pct(p.done, p.total)}%"></i></div></div>
            <div><small>Preguntas vistas</small><strong>${s.vistas}/${s.total}</strong><div class="bar"><i style="width:${pct(s.vistas, s.total)}%"></i></div></div>
            <div><small>Aciertos</small><strong>${s.ok + s.ko ? s.pct + ' %' : '—'}</strong><div class="bar"><i style="width:${s.pct}%"></i></div></div>
            <div><small>Último simulacro</small><strong>${last ? c.fmt(last.nota, 1) + '/10' : '—'}</strong><div class="bar"><i style="width:${last ? last.nota * 10 : 0}%"></i></div></div>
          </div>
          <h2>Herramientas</h2>
          <div class="pa-rows">${QUICK.map(q => `<a href="${q[0]}"><span class="ti">${c.ic(q[1])}</span><b>${q[2]}</b><em>${q[3]}</em><i>›</i></a>`).join('')}</div>
        </div>
        <aside>
          <h2>Repaso</h2>
          <a class="pa-box" href="#/test/diario"><span class="ti">${c.ic('check')}</span><b>Repaso diario</b><em>${repaso(c)}</em></a>
          <h2>Favoritos y recientes</h2>
          <div class="pa-box">${favs(c)}</div>
          <h2>Secciones</h2>
          <div class="pa-rows">${Object.entries(c.HUBS).map(([k, h]) => `<a href="#/${k}"><span class="ti">${c.ic(h.i)}</span><b>${h.t}</b><i>›</i></a>`).join('')}</div>
        </aside>
      </div>${foot}</div>`;
    },
    /* B · Consola: cabecera con panel de estado y módulos con recuento de herramientas */
    consola(c) {
      const { p, s, last } = c;
      return `<div class="pb">
      <div class="pb-hero">
        <div><h1>Elec-LoM</h1><p class="muted">Consola de trabajo para el instalador en baja tensión: reglamento, cálculo, esquemas y documentación.</p>${search(c)}${chips()}</div>
        <dl class="pb-status">
          <div><dt>Reglamento</dt><dd>RD 842/2002</dd></div>
          <div><dt>Tensión de referencia</dt><dd>230 V / 400 V</dd></div>
          <div><dt>Temario</dt><dd>${p.done} de ${p.total}</dd></div>
          <div><dt>Preguntas</dt><dd>${s.vistas} de ${s.total}</dd></div>
          <div><dt>Racha de repaso</dt><dd>${c.rachaDiaria()} días</dd></div>
        </dl>
      </div>
      <div class="pb-gauges">
        <div><span style="--v:${pct(p.done, p.total)}">${pct(p.done, p.total)}<small>%</small></span><b>Temario revisado</b></div>
        <div><span style="--v:${pct(s.vistas, s.total)}">${pct(s.vistas, s.total)}<small>%</small></span><b>Preguntas vistas</b></div>
        <div><span style="--v:${s.pct}">${s.ok + s.ko ? s.pct : '—'}<small>${s.ok + s.ko ? '%' : ''}</small></span><b>Aciertos</b></div>
        <div><span style="--v:${last ? last.nota * 10 : 0}">${last ? c.fmt(last.nota, 1) : '—'}<small>${last ? '/10' : ''}</small></span><b>Último simulacro</b></div>
      </div>
      <h2>Módulos</h2>
      <div class="pb-mods">${Object.entries(c.HUBS).map(([k, h]) => `<a href="#/${k}"><span class="ti">${c.ic(h.i)}</span><b>${h.t}</b><p>${h.d}</p><code>${h.items.length} herramientas</code></a>`).join('')}</div>
      <h2>Acceso rápido</h2>
      <div class="pb-quick">${QUICK.map(q => `<a href="${q[0]}">${c.ic(q[1])}<span>${q[2]}</span></a>`).join('')}<a href="#/test/diario">${c.ic('check')}<span>Repaso diario</span></a></div>
      <h2>Favoritos y recientes</h2>${favs(c)}${foot}</div>`;
    },
    /* C · Limpia: buscador arriba, progreso en una sola tarjeta y tarjetas grandes con descripción */
    limpia(c) {
      const { p, s, last } = c;
      const row = (t, a, v) => `<div class="pc-prog"><div><b>${t}</b><span>${a}</span></div><div class="bar"><i style="width:${v}%"></i></div></div>`;
      return `<div class="pc">
      <div class="pc-bar">${search(c)}</div>
      <h1>Inicio</h1><p class="lead">Todo lo que necesitas para consultar, calcular y practicar.</p>
      <div class="pc-card"><h2>Tu progreso</h2>
        ${row('Temario revisado', p.done + ' de ' + p.total, pct(p.done, p.total))}
        ${row('Preguntas vistas', s.vistas + ' de ' + s.total, pct(s.vistas, s.total))}
        ${row('Aciertos', s.ok + s.ko ? s.pct + ' %' : 'Sin datos', s.pct)}
        ${row('Último simulacro', last ? c.fmt(last.nota, 1) + ' sobre 10' : 'Sin simulacros', last ? last.nota * 10 : 0)}
      </div>
      <h2>Acceso rápido</h2>
      <div class="pc-big">${QUICK.map(q => `<a href="${q[0]}"><span class="ti">${c.ic(q[1])}</span><b>${q[2]}</b><p>${q[3]}</p><u>Abrir</u></a>`).join('')}
        <a href="#/test/diario"><span class="ti">${c.ic('check')}</span><b>Repaso diario</b><p>${repaso(c)}.</p><u>Empezar</u></a></div>
      <h2>Secciones</h2>
      <div class="pc-list">${Object.entries(c.HUBS).map(([k, h]) => `<a href="#/${k}"><span class="ti">${c.ic(h.i)}</span><div><b>${h.t}</b><span>${h.d}</span></div><i>›</i></a>`).join('')}</div>
      <h2>Favoritos y recientes</h2>${favs(c)}${foot}</div>`;
    },
    /* D · Obra: botones enormes, alto contraste y pocas palabras, para usar con guantes o a pleno sol */
    obra(c) {
      const { p, s } = c;
      const B = [['#/calc/seccion', 'cable', 'Sección de cables'], ['#/rebt', 'book', 'REBT oficial'], ['#/guia', 'search', 'Guía REBT'], ['#/protecciones', 'check', 'Protecciones'], ['#/esquemas', 'schema', 'Esquemas'], ['#/obras', 'house', 'Obras y clientes'], ['#/presupuesto', 'calc', 'Presupuestos'], ['#/utiles', 'tools', 'Utilidades']];
      return `<div class="pd"><h1 class="sr">Elec-LoM</h1>
      <div class="pd-search">${search(c)}</div>
      <div class="pd-grid">${B.map(x => `<a href="${x[0]}">${c.ic(x[1])}<b>${x[2]}</b></a>`).join('')}</div>
      <a class="pd-wide" href="#/test/diario">${c.ic('check')}<b>Repaso diario</b><span>${repaso(c)}</span></a>
      <p class="pd-line"><b>Temario</b> ${p.done} de ${p.total} · <b>Preguntas</b> ${s.vistas} de ${s.total}${s.ok + s.ko ? ' · <b>Aciertos</b> ' + s.pct + ' %' : ''}</p>
      <h2>Todas las secciones</h2>
      <div class="pd-list">${Object.entries(c.HUBS).map(([k, h]) => `<a href="#/${k}">${c.ic(h.i)}<span><b>${h.t}</b>${h.d}</span></a>`).join('')}</div>${foot}</div>`;
    },
    /* E · Cuaderno: hoja cuadriculada centrada en lo que toca estudiar hoy */
    cuaderno(c) {
      const { p, s, last, siguiente } = c;
      const fecha = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
      const hecho = c.diarioHecho();
      const todo = (ok, html) => `<li class="${ok ? 'ok' : ''}"><i aria-hidden="true">${ok ? '✓' : ''}</i><div>${html}</div></li>`;
      return `<div class="pe">
      <p class="pe-fecha">${fecha}</p><h1>Hoy toca</h1>
      <ul class="pe-todo">
        ${todo(hecho, `<a href="#/test/diario"><b>Repaso diario</b></a><span>${repaso(c)}</span>`)}
        ${siguiente ? todo(false, `<a href="#/ficha/${siguiente.id}"><b>${esc(siguiente.itc)} · ${esc(siguiente.titulo)}</b></a><span>Siguiente tema sin marcar como estudiado</span>`) : todo(true, '<b>Has marcado todo el temario como estudiado</b>')}
        ${todo(false, '<a href="#/test/simulacro"><b>Hacer un simulacro</b></a><span>' + (last ? 'Último: ' + c.fmt(last.nota, 1) + ' sobre 10' : 'Todavía no has hecho ninguno') + '</span>')}
      </ul>
      <div class="pe-sheet"><h2>Cómo vas</h2>
        <p>Temario <b>${p.done} de ${p.total}</b><span class="bar"><i style="width:${pct(p.done, p.total)}%"></i></span></p>
        <p>Preguntas vistas <b>${s.vistas} de ${s.total}</b><span class="bar"><i style="width:${pct(s.vistas, s.total)}%"></i></span></p>
        <p>Aciertos <b>${s.ok + s.ko ? s.pct + ' %' : 'sin datos'}</b><span class="bar"><i style="width:${s.pct}%"></i></span></p></div>
      <div class="pe-sheet"><h2>Buscar en el REBT</h2>${search(c)}${chips()}</div>
      <h2>Mis herramientas</h2>
      <div class="pe-tools">${QUICK.map(q => `<a href="${q[0]}">${c.ic(q[1])}<span><b>${q[2]}</b>${q[3]}</span></a>`).join('')}</div>${foot}</div>`;
    },
    /* F · Plano: cajetín de proyecto y herramientas como recuadros de plano */
    plano(c) {
      const { p, s } = c;
      return `<div class="pf">
      <div class="pf-sheet">
        <div class="pf-title"><h1>Elec-LoM</h1><p>Herramienta para el instalador de baja tensión</p>${search(c)}</div>
        <dl class="pf-block">
          <div><dt>Reglamento</dt><dd>RD 842/2002</dd></div>
          <div><dt>Tensión</dt><dd>230 V / 400 V</dd></div>
          <div><dt>Temario</dt><dd>${p.done} de ${p.total}</dd></div>
          <div><dt>Preguntas</dt><dd>${s.vistas} de ${s.total}</dd></div>
          <div><dt>Racha</dt><dd>${c.rachaDiaria()} días</dd></div>
        </dl>
      </div>
      ${chips()}
      <h2>Herramientas</h2>
      <div class="pf-grid">${QUICK.map(q => `<a href="${q[0]}"><span class="ti">${c.ic(q[1])}</span><b>${q[2]}</b><em>${q[3]}</em></a>`).join('')}<a href="#/test/diario"><span class="ti">${c.ic('check')}</span><b>Repaso diario</b><em>${repaso(c)}</em></a></div>
      <h2>Secciones</h2>
      <div class="pf-grid pf-sec">${Object.entries(c.HUBS).map(([k, h]) => `<a href="#/${k}"><span class="ti">${c.ic(h.i)}</span><b>${h.t}</b><em>${h.d}</em></a>`).join('')}</div>${foot}</div>`;
    },
    /* G · Aurora: hero con anillo de progreso y herramientas en carrusel */
    aurora(c) {
      const { p, s, last, siguiente } = c;
      const a = pct(p.done, p.total);
      return `<div class="pg">
      <section class="pg-hero">
        <div class="pg-ring" style="--a:${a}" role="img" aria-label="Temario completado al ${a} por ciento"><b>${a}<small>%</small></b></div>
        <div class="pg-txt"><span class="pg-k">Baja tensión · REBT</span><h1>Elec-LoM</h1>
          <p>${siguiente ? `Siguiente tema: <a href="#/ficha/${siguiente.id}">${esc(siguiente.titulo)}</a>` : 'Has marcado todo el temario como estudiado.'}</p>${search(c)}</div>
      </section>
      <div class="pg-stats"><div><small>Temario</small><b>${p.done}/${p.total}</b></div><div><small>Preguntas</small><b>${s.vistas}/${s.total}</b></div><div><small>Aciertos</small><b>${s.ok + s.ko ? s.pct + ' %' : '—'}</b></div><div><small>Simulacro</small><b>${last ? c.fmt(last.nota, 1) + '/10' : '—'}</b></div></div>
      ${chips()}
      <h2>Herramientas</h2>
      <div class="pg-rail">${QUICK.map(q => `<a href="${q[0]}"><span class="ti">${c.ic(q[1])}</span><b>${q[2]}</b><em>${q[3]}</em></a>`).join('')}<a href="#/test/diario"><span class="ti">${c.ic('check')}</span><b>Repaso diario</b><em>${repaso(c)}</em></a></div>
      <h2>Secciones</h2>
      <div class="pg-secs">${Object.entries(c.HUBS).map(([k, h]) => `<a href="#/${k}"><span class="ti">${c.ic(h.i)}</span><b>${h.t}</b><em>${h.d}</em></a>`).join('')}</div>${foot}</div>`;
    },
    /* H · Editorial: cabecera de periódico, noticia principal y columnas */
    editorial(c) {
      const { p, s, last, siguiente } = c;
      const fecha = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      return `<div class="ph">
      <header class="ph-mast"><span class="ph-fecha">${fecha}</span><h1>Elec-LoM</h1><span class="ph-lema">Diario del instalador de baja tensión</span></header>
      <div class="ph-cols">
        <article class="ph-lead">
          <span class="ph-sec">Hoy en el temario</span>
          ${siguiente ? `<h2><a href="#/ficha/${siguiente.id}">${esc(siguiente.titulo)}</a></h2><p>${esc(siguiente.itc)}. Es el siguiente tema que aún no has marcado como estudiado.</p>` : '<h2>Temario completo</h2><p>Has marcado todas las fichas como estudiadas. Repasa con el simulacro.</p>'}
          ${search(c)}${chips()}
        </article>
        <aside class="ph-side">
          <span class="ph-sec">Tus cifras</span>
          <dl><div><dt>Temario</dt><dd>${p.done} de ${p.total}</dd></div><div><dt>Preguntas vistas</dt><dd>${s.vistas} de ${s.total}</dd></div><div><dt>Aciertos</dt><dd>${s.ok + s.ko ? s.pct + ' %' : '—'}</dd></div><div><dt>Último simulacro</dt><dd>${last ? c.fmt(last.nota, 1) + '/10' : '—'}</dd></div><div><dt>Racha diaria</dt><dd>${c.rachaDiaria()} días</dd></div></dl>
          <a class="ph-rep" href="#/test/diario">Repaso diario</a><small>${repaso(c)}</small>
        </aside>
      </div>
      <span class="ph-sec">Índice de herramientas</span>
      <ul class="ph-idx">${QUICK.map(q => `<li><a href="${q[0]}"><b>${q[2]}</b><i></i><em>${q[3]}</em></a></li>`).join('')}</ul>
      <span class="ph-sec">Secciones</span>
      <div class="ph-secs">${Object.entries(c.HUBS).map(([k, h]) => `<a href="#/${k}"><b>${h.t}</b><em>${h.d}</em></a>`).join('')}</div>${foot}</div>`;
    },
    /* I · Fósforo: terminal retro con menú numerado */
    fosforo(c) {
      const { p, s, last } = c;
      const bar = (a, b) => { const n = Math.round(pct(a, b) / 5); return '[' + '█'.repeat(n) + '░'.repeat(20 - n) + '] ' + pct(a, b) + '%'; };
      const items = QUICK.map(q => [q[0], q[2], q[3]]).concat([['#/test/diario', 'Repaso diario', repaso(c)]]);
      const secs = Object.entries(c.HUBS).map(([k, h]) => ['#/' + k, h.t, h.d]);
      const li = (a, i) => `<li><a href="${a[0]}"><span>${String(i + 1).padStart(2, '0')}</span><b>${a[1]}</b><em>${a[2]}</em></a></li>`;
      return `<div class="pi">
      <pre class="pi-banner" aria-hidden="true">ELEC-LoM  ·  REBT RD 842/2002  ·  230/400 V</pre>
      <h1>Elec-LoM <span class="pi-cur" aria-hidden="true">_</span></h1>
      <div class="pi-stat"><div><span>TEMARIO</span><code>${bar(p.done, p.total)}</code> ${p.done}/${p.total}</div><div><span>PREGUNTAS</span><code>${bar(s.vistas, s.total)}</code> ${s.vistas}/${s.total}</div><div><span>ACIERTOS</span><code>${s.ok + s.ko ? s.pct + ' %' : 'sin datos'}</code></div><div><span>SIMULACRO</span><code>${last ? c.fmt(last.nota, 1) + '/10' : 'sin datos'}</code></div></div>
      ${search(c)}${chips()}
      <h2>&gt; HERRAMIENTAS</h2><ol class="pi-menu">${items.map(li).join('')}</ol>
      <h2>&gt; SECCIONES</h2><ol class="pi-menu">${secs.map(li).join('')}</ol>${foot}</div>`;
    }
  };
})();
