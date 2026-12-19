/* Temas: estilo visual (Sobrio / Futurista) y modo (oscuro / claro). Se guarda en este dispositivo. */
(window.REBTExt = window.REBTExt || []).push(function (A) {
  'use strict';
  const { route, store, view, $, $$ } = A;
  const root = document.documentElement;
  const ESTILOS = [
    { id: 'futurista', t: 'Futurista', d: 'Cristal, profundidad 3D, brillos contenidos y la hélice trifásica animada del inicio.' },
    { id: 'control', t: 'Control (opción A)', d: 'Denso y técnico: etiquetas en monoespaciada, cifras alineadas y mucha información a la vista.', pv: { ac: '#f59e0b', r: 6, mono: 1 }, modo: 'dark' },
    { id: 'consola', t: 'Consola (opción B)', d: 'Plano de ingeniería: rejilla fina, bordes cian y estética de panel de instrumentos.', pv: { ac: '#22d3ee', r: 0, grid: 1, mono: 1, black: 1 }, modo: 'dark' },
    { id: 'limpia', t: 'Limpia (opción C)', d: 'Amplia y tranquila: esquinas redondeadas, menú con el activo en azul y más aire.', pv: { ac: '#2563eb', r: 12 }, modo: 'light' },
    { id: 'obra', t: 'Obra', d: 'Negro y amarillo de señalización, botones enormes y mucho contraste: para usar con guantes o a pleno sol.', pv: { ac: '#facc15', r: 6, col: { d: ['#0a0a0a', '#171717', '#444'], l: ['#fafafa', '#fff', '#111'] } }, modo: 'dark' },
    { id: 'cuaderno', t: 'Cuaderno', d: 'Hoja cuadriculada con tinta azul y margen rojo. La portada te dice qué toca estudiar hoy.', pv: { ac: '#1e3a8a', r: 3, grid: 1, col: { d: ['#0f1b2d', '#162640', '#2c4468'], l: ['#f6f8fc', '#fff', '#cbd5e1'] } }, modo: 'light' },
    { id: 'aurora', t: 'Aurora', d: 'Cristal translúcido sobre degradados violeta y turquesa, anillo de progreso y herramientas en carrusel.', pv: { ac: '#a78bfa', r: 18, col: { d: ['#120a2e', '#231651', '#5b4aa8'], l: ['#f4f0ff', '#fff', '#c4b5fd'] } }, modo: 'dark' },
    { id: 'editorial', t: 'Editorial', d: 'Aire de periódico: tipografía con serifa, titular del día y columnas. Tinta sobre papel crema.', pv: { ac: '#9f1d1d', r: 0, col: { d: ['#1c1917', '#292524', '#57534e'], l: ['#f7f1e3', '#fffaf0', '#8a7f6a'] } }, modo: 'light' },
    { id: 'fosforo', t: 'Fósforo', d: 'Terminal retro de fósforo verde con menú numerado y barras de texto. Solo monoespaciada.', pv: { ac: '#4ade80', r: 0, mono: 1, black: 1, col: { d: ['#020a04', '#04140a', '#14532d'], l: ['#f0fdf4', '#fff', '#86efac'] } }, modo: 'dark' },
    { id: 'plano', t: 'Plano', d: 'Azul de plano técnico con líneas finas y cajetín de proyecto. Muy distinto al resto, para quien prefiere un aire de delineante.', pv: { ac: '#7dd3fc', r: 0, grid: 1, mono: 1, col: { d: ['#0a2540', '#0e3158', '#2f6aa3'], l: ['#f3f8ff', '#fff', '#7aa7d6'] } }, modo: 'dark' },
    { id: 'sobrio', t: 'Sobrio', d: 'Plano y limpio: sin efectos ni animaciones, máxima legibilidad y menos consumo de batería.' },
  ];
  const MODOS = [{ id: 'dark', t: 'Oscuro' }, { id: 'light', t: 'Claro' }];
  const preview = (id, modo) => {
    const dk = modo === 'dark';
    const E = ESTILOS.find(x => x.id === id);
    if (E && E.pv) {
      const K = E.pv.col && E.pv.col[dk ? 'd' : 'l'];
      const bg = K ? K[0] : E.pv.black ? (dk ? '#04080b' : '#f4f6fa') : (dk ? '#10141b' : '#f7f8fb'), pn = K ? K[1] : E.pv.black ? (dk ? '#09131a' : '#fff') : (dk ? '#1a2029' : '#fff'), bd = K ? K[2] : E.pv.black ? (dk ? '#143441' : '#d6dce6') : (dk ? '#323c4a' : '#e3e8f0'), tx = dk ? '#cfd8e6' : '#27324a';
      const grid = E.pv.grid && dk ? 'background-image:linear-gradient(rgba(51,65,85,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(51,65,85,.35) 1px,transparent 1px);background-size:10px 10px;' : '';
      const blk = `background:${pn};border:1px solid ${bd};border-radius:${E.pv.r}px;`;
      return `<div style="background:${bg};${grid}border-radius:10px;padding:12px;height:124px;display:grid;gap:8px;grid-template-columns:44px 1fr;border:1px solid ${bd}">
      <div style="${blk}display:grid;gap:6px;padding:6px;align-content:start"><i style="height:6px;border-radius:3px;background:${E.pv.ac};display:block"></i><i style="height:4px;border-radius:2px;background:${bd};display:block"></i><i style="height:4px;border-radius:2px;background:${bd};display:block"></i></div>
      <div style="display:grid;gap:8px;grid-template-rows:34px 1fr"><div style="${blk}padding:6px 8px;color:${tx};font:700 11px ${E.pv.mono ? 'ui-monospace,Consolas,monospace' : 'system-ui'}">Elec-LoM<i style="float:right;width:34px;height:8px;border-radius:4px;background:${E.pv.ac};margin-top:2px"></i></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div style="${blk}"></div><div style="${blk}border-color:${E.pv.ac}"></div></div></div></div>`;
    }
    const bg = id === 'futurista' ? (dk ? 'radial-gradient(120px 70px at 85% 0,rgba(47,123,255,.35),transparent),#05080f' : 'radial-gradient(120px 70px at 85% 0,rgba(47,123,255,.2),transparent),#eef2f8') : (dk ? '#0c1015' : '#f6f7f9');
    const pn = id === 'futurista' ? (dk ? 'linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.02)),#0d1522' : '#fff') : (dk ? '#141a21' : '#fff');
    const bd = id === 'futurista' ? (dk ? 'rgba(140,175,255,.3)' : 'rgba(30,70,160,.18)') : (dk ? '#27303b' : '#dfe3e9');
    const ac = id === 'futurista' ? 'linear-gradient(135deg,#2f7bff,#38d6ff)' : '#1d4ed8';
    const glow = id === 'futurista' ? 'box-shadow:0 0 14px rgba(56,214,255,.35);' : '';
    const tx = dk ? '#cfd8e6' : '#27324a';
    const blk = `background:${pn};border:1px solid ${bd};border-radius:${id === 'futurista' ? 9 : 6}px;`;
    return `<div style="background:${bg};border-radius:10px;padding:12px;height:124px;display:grid;gap:8px;grid-template-columns:44px 1fr;border:1px solid ${bd}">
      <div style="${blk}display:grid;gap:6px;padding:6px;align-content:start"><i style="height:6px;border-radius:3px;background:${ac};${glow}display:block"></i><i style="height:4px;border-radius:2px;background:${bd};display:block"></i><i style="height:4px;border-radius:2px;background:${bd};display:block"></i><i style="height:4px;border-radius:2px;background:${bd};display:block"></i></div>
      <div style="display:grid;gap:8px;grid-template-rows:34px 1fr">
        <div style="${blk}padding:6px 8px;color:${tx};font:700 11px system-ui">Elec-LoM<i style="float:right;width:34px;height:8px;border-radius:4px;background:${ac};${glow}margin-top:2px"></i></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div style="${blk}"></div><div style="${blk}${id === 'futurista' ? 'box-shadow:0 0 16px -2px rgba(56,214,255,.4);border-color:#38d6ff;' : ''}"></div></div>
      </div></div>`;
  };

  function aplicar() {
    root.dataset.estilo = store.get('estilo', 'futurista');
    root.dataset.theme = store.get('theme', '') || 'dark';
    if (store.get('contraste', false)) root.dataset.contraste = '1'; else root.removeAttribute('data-contraste');
  }
  aplicar();

  route(/^#\/temas$/, () => {
    const est = store.get('estilo', 'futurista'), modo = root.dataset.theme || 'dark';
    view.innerHTML = `<h1>Temas</h1><p class="lead">Elige el estilo y el modo. El cambio es inmediato y se recuerda en este dispositivo.</p>
    <h2>Estilo</h2>
    <div class="tiles" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${ESTILOS.map(e => `
      <button class="card tema" data-e="${e.id}" aria-pressed="${est === e.id}" style="text-align:left;cursor:pointer;font:inherit;color:inherit">
        ${preview(e.id, modo)}
        <h3 style="margin:12px 0 4px">${e.t} ${est === e.id ? '<span class="tag itc">Activo</span>' : ''}</h3><p>${e.d}</p>
      </button>`).join('')}</div>
    <h2>Modo</h2>
    <div class="chips">${MODOS.map(m => `<button class="chip ${modo === m.id ? 'on' : ''}" data-m="${m.id}">${m.t}</button>`).join('')}</div>
    <h2>Alto contraste</h2>
    <div class="chips"><button class="chip ${store.get('contraste', false) ? 'on' : ''}" id="hc" aria-pressed="${!!store.get('contraste', false)}">Alto contraste ${store.get('contraste', false) ? 'activado' : 'desactivado'}</button></div>
    <p class="mini muted">Bordes y textos de máximo contraste y sin transparencias: pensado para leer la pantalla a pleno sol. Combínalo con el modo claro o el oscuro.</p>
    <p class="mini muted" style="margin-top:18px">El modo claro es útil a pleno sol en obra. El estilo sobrio consume menos batería porque no anima nada.</p>`;
    $$('.tema').forEach(b => b.onclick = () => { store.set('estilo', b.dataset.e); { const E = ESTILOS.find(x => x.id === b.dataset.e); if (E && E.modo) store.set('theme', E.modo); } aplicar(); A.go(); });
    $('#hc').onclick = () => { store.set('contraste', !store.get('contraste', false)); aplicar(); A.go(); };
    $$('[data-m]').forEach(b => b.onclick = () => { store.set('theme', b.dataset.m); aplicar(); A.go(); });
  });
});
