(() => {
  const ic = (c) => `<i class="ic">&#x${c};</i>`;
  const CH = ic('E70D');
  const DOT = { Vanilla: '#0078d4', PKO: '#f7630c', Mystery: '#8764b8' };

  const row = (s, on, cols = '', i = -1) => `<div class="a-row${on ? ' on' : ''}"${i < 0 ? '' : ` data-spot="${i}" role="button" tabindex="0"`}>${cols.includes('d') ? `<i class="a-dot" style="background:${DOT[s.type]}"></i>` : ''}<span class="a-cds">${K.cards(s.cards)}</span><b class="a-nm">${s.name}</b><span class="a-sp"></span>${cols.includes('b') ? `<span class="a-buy">${s.buyin}</span>` : ''}<span class="a-eff">${s.eff}</span><span class="a-stg">${s.stage}</span>${cols.includes('w') ? `<span class="a-when">${s.when}</span>` : ''}</div>`;
  const rows = (list, on = 0, cols = '') => `<div class="a-rows">${list.map((s, i) => row(s, i === on, cols, i)).join('')}</div>`;
  const listHead = (title = 'All spots') => `<div class="a-lh"><b>${title}</b></div>`;
  const chips = (on, names = ['Position', 'Stack', 'Stage', 'Type']) => `<div class="a-chips">${names.map((c) => `<span class="a-chip">${c}${CH}</span>`).join('')}</div>`;

  const head = (s) => `<div class="a-dh"><b class="a-title">${s.name}</b><span class="a-ib">${ic('E9F5')}</span><span class="a-marks">${ic('E734')}<i class="ic on">&#xE890;</i>${ic('E8EF')}${ic('E73E')}</span><span class="a-ib">${ic('E712')}</span></div>`;
  const parts = () => `<div class="a-parts"><span class="a-well"><b class="on">Table</b><b>Lobby</b><b>All</b></span><span class="a-well">${ic('E890')}<i class="ic on">&#xE8F8;</i>${ic('ED1A')}</span></div>`;
  const tile = ([k, v]) => `<div class="a-tile"><small>${k}</small><b>${v}</b></div>`;
  const facts = (s) => `<div class="a-facts"><span class="a-cds">${K.cards(s.cards)}</span>${[['Effective', s.eff], ['Type', s.type], ['Stage', s.stage], ['Buy-in', s.buyin]].map(tile).join('')}</div>`;
  const spark = (cx, cy, r) => { const k = 0.12 * r; return `M${cx} ${cy - r}Q${cx + k} ${cy - k} ${cx + r} ${cy}Q${cx + k} ${cy + k} ${cx} ${cy + r}Q${cx - k} ${cy + k} ${cx - r} ${cy}Q${cx - k} ${cy - k} ${cx} ${cy - r}Z`; };
  const WAND = `<svg class="a-wand" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M2.601 14.601 8.601 8.601 7.399 7.399 1.399 13.399A.85.85 0 0 0 2.601 14.601ZM9.601 7.601 11.601 5.601A.85.85 0 0 0 10.399 4.399L8.399 6.399Z${spark(13.2, 2.6, 2.6)}${spark(8.4, 2, 1.6)}${spark(14, 9, 1.6)}"/></svg>`;
  const BTN = {
    copy: `<span class="a-btn">${ic('E8C8')}Copy hand</span>`,
    structure: `<span class="a-btn">${ic('EC50')}Show structure</span>`,
    hrc: '<span class="a-btn x-hrc"><img src="img/hrc-logo-export.png" alt="">Export</span>',
    gtow: '<span class="a-btn x-gtow"><i class="a-w">W</i>Export</span>',
    deck: `<span class="a-btn acc x-deck">${WAND}Generate presentation</span>`,
  };
  const btns = (list = ['copy', 'structure', 'hrc', 'gtow']) => `<div class="a-btns">${list.map((b) => BTN[b]).join('')}</div>`;
  const SEATS = [['UTG', '41.1bb', 'out'], ['EP', '18.5bb', 'out'], ['LJ', '27.3bb', 'out'], ['HJ', '54.9bb', 'out'], ['CO', '38.7bb', 'vil'], ['BTN', '22bb', 'out'], ['SB', '64.2bb', 'out'], ['BB', '24bb', 'hero']];
  const plates = () => `<b class="a-h">Table (8-max)</b><div class="a-plates">${SEATS.map(([p, st, c]) => `<div class="a-plate ${c}"><b>${p}</b><i>${st}</i></div>`).join('')}</div>`;
  const TOUR = [['Players left', '230 / 1,480'], ['Average stack', '38.6bb'], ['Blinds', '1,250/2,500 (300)'], ['Buy-in', '$109'], ['Prize pool', '$74,000'], ['Places paid', '222']];
  const kv = (list = TOUR, title = 'Tournament') => `${title ? `<b class="a-h">${title}</b>` : ''}<dl class="a-kv">${list.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
  const PAY = [['1st', '$10,412'], ['2nd', '$10,410'], ['3rd', '$7,701'], ['4th', '$5,286'], ['5th', '$3,714'], ['6th', '$2,538'], ['7th', '$1,789']];
  const payouts = (n = 5, title = 'Payouts', more) => `<div class="a-exp"><b>${title}</b><div>${PAY.slice(0, n).map(([k, v]) => `<p>${k}<i>${v}</i></p>`).join('')}${more ? '<p class="a-more" aria-label="and more">…</p>' : ''}</div></div>`;

  const si = (icon, label, cls = '') => `<div class="a-si${cls}">${icon}<span>${label}</span></div>`;
  const folder = (c) => `<i class="ic" style="color:${c}">&#xE8B7;</i>`;
  const side = () => `<div class="a-side">
    ${si(ic('E722'), 'Raw captures')}
    <div class="a-sh">Views</div>
    ${si(ic('E8F1'), 'All spots', ' on')}${si(ic('E890'), 'To review')}${si(ic('E734'), 'Starred')}${si(ic('E81C'), 'Last session')}
    <div class="a-sh">Folders</div>
    ${si(folder(DOT.Mystery), 'Mystery')}${si(folder(DOT.PKO), 'PKO')}${si(folder(DOT.Vanilla), 'Vanilla')}
  </div>`;
  const wb = `<span class="a-wb">${ic('E921')}${ic('E922')}${ic('E8BB')}</span>`;
  const bar = (o = {}) => `<div class="a-bar">${K.mark()}<span>SpotShot</span>${o.home ? '' : `<div class="a-find">Search spots${ic('E721')}</div>`}${wb}</div>`;

  function win(o = {}) {
    const S = K.SPOTS, s = S[0];
    const det = o.det === 0 ? '' : `<div class="a-det"><div class="a-pad">${head(s)}${facts(s)}${btns(o.btns)}<div class="a-card">${parts()}<div class="a-pic">${K.table(K.spotOpts(s))}</div></div></div></div>`;
    return `<div class="a-win${o.side === false ? ' noside' : ''}" style="width:${o.w || 1200}px;height:${o.h === 0 ? 'auto' : (o.h || 760) + 'px'};--det:${o.det === 0 ? 0 : o.det || 500}px">${bar()}${o.side === false ? '' : side()}
      <div class="a-layer"><div class="a-list">${listHead()}${chips()}${rows(S.slice(0, o.n || 12), 0, o.cols === undefined ? 'd' : o.cols)}</div>${det}</div></div>`;
  }

  const home = () => `<div class="a-home">${bar({ home: true })}
    <div class="a-hn"><b>SpotShot</b><sup>beta</sup></div>
    <div class="a-hg"><span class="a-hb acc wide">${ic('E722')}<b>Table capture</b><i>Ctrl + 4</i></span>
      <span class="a-hb wide">${ic('E8F1')}Library</span>
      <span class="a-hb wide">${ic('E8B5')}Import</span></div></div>`;

  const gridCard = (s, pic) => `<div class="a-gc"><div class="a-gi">${pic}</div><div class="a-gf"><span class="a-cds">${K.cards(s.cards)}</span><b class="a-nm">${s.name}</b><span class="a-sp"></span><small>${s.eff}</small></div></div>`;

  K.ic = ic;
  K.app = { WAND, row, rows, listHead, chips, head, facts, btns, plates, kv, payouts, side, bar, win, home, gridCard, tile, TOUR, PAY, DOT };
})();

(() => {
  const P = {
    E700: 'M2 4h12M2 8h12M2 12h12',
    E713: 'M8 5.8a2.2 2.2 0 100 4.4 2.2 2.2 0 000-4.4zM8 1.6v1.8M8 12.6v1.8M1.6 8h1.8M12.6 8h1.8M3.5 3.5l1.3 1.3M11.2 11.2l1.3 1.3M3.5 12.5l1.3-1.3M11.2 4.8l1.3-1.3M8 3.4a4.6 4.6 0 100 9.2 4.6 4.6 0 000-9.2z',
    E70D: 'M3.5 6l4.5 4.5L12.5 6',
    E721: 'M7 2.8a4.2 4.2 0 100 8.4 4.2 4.2 0 000-8.4zM10.2 10.2L14 14',
    E722: 'M2 5h3l1-1.6h4L11 5h3v8H2zM8 6.5a2.4 2.4 0 100 4.8 2.4 2.4 0 000-4.8z',
    E768: 'M5 3.2v9.6l8-4.8z',
    E771: 'M13.5 2.5L7 9l1.5 1.5L15 4zM6.6 9.6c-1.6-.4-3 .6-3 2.2 0 .9-.6 1.4-1.4 1.6 2.6.9 5.4.2 5.6-2.4',
    E774: 'M8 2a6 6 0 100 12A6 6 0 008 2zM2 8h12M8 2c-3.4 3.4-3.4 8.6 0 12M8 2c3.4 3.4 3.4 8.6 0 12',
    E790: 'M8 2a6 6 0 100 12c1 0 1.5-.6 1.5-1.4 0-1 .6-1.6 1.6-1.6H12a2 2 0 002-2C14 4.800 11.300 2 8 2zM5 8h.01M6.5 5.200h.01M9.8 5h.01',
    E7F4: 'M2 3h12v8H2zM6 13.5h4M8 11v2.5',
    E80A: 'M2.5 2.5h11v11h-11zM8 2.5v11M2.5 8h11',
    E81C: 'M8 2a6 6 0 100 12A6 6 0 008 2zM8 4.500V8l2.500 1.500',
    E823: 'M8 2a6 6 0 100 12A6 6 0 008 2zM8 4.500V8l2.500 1.500',
    E890: 'M1.500 8s2.400-4.200 6.500-4.200S14.500 8 14.500 8s-2.400 4.200-6.500 4.200S1.500 8 1.500 8zM8 6a2 2 0 100 4 2 2 0 000-4z',
    ED1A: 'M1.500 8s2.400-4.200 6.500-4.200S14.500 8 14.500 8s-2.400 4.200-6.500 4.200S1.500 8 1.500 8zM3 13L13 3',
    E8F8: 'M8 3a2.500 2.500 0 100 5 2.500 2.500 0 000-5zM3.500 13.500c0-2.600 2-4 4.500-4s4.500 1.400 4.500 4',
    E8A7: 'M9 2.500h4.500V7M13.500 2.500L8 8M11 9.500v4H2.500V5h4',
    E8B7: 'M2 4.500h4l1.500 1.500H14v7H2z',
    EC50: 'M2 4.500h4l1.500 1.500H14v7H2z',
    F012: 'M2 4.500h4l1.500 1.500H14v7H2zM10 6v1.500M10 9v1.500M10 12v1',
    E8B5: 'M8 2v7M5 6.500L8 9.500l3-3M2.500 11v2.500h11V11',
    E8BB: 'M3.500 3.500l9 9M12.500 3.500l-9 9',
    E921: 'M3 8h10',
    E922: 'M3 3h10v10H3z',
    E8C8: 'M5 5h8v8.500H5zM3 11V2.500h7.500',
    E8DB: 'M9.500 3L6.500 13M7 3h5M4 13h5',
    E8DD: 'M4.500 3h4a2.500 2.500 0 010 5h-4zM4.500 8h4.600a2.500 2.500 0 010 5H4.500z',
    E8E9: 'M2 13l3.500-9 3.500 9M3.200 10h4.600M10 13l2-5 2 5M10.700 11.300h2.600',
    E8EF: 'M3.500 2h9v12h-9zM5.500 4.500h5M5.800 7.500h.01M8 7.500h.01M10.200 7.500h.01M5.800 9.500h.01M8 9.500h.01M10.200 9.500h.01M5.800 11.500h.01M8 11.500h.01M10.200 11.500h.01',
    E8F1: 'M3 2.500v11M6 2.500v11M9 3l3.500 10.500',
    E8FD: 'M6 4h8M6 8h8M6 12h8M2.800 4h.01M2.800 8h.01M2.800 12h.01',
    E91B: 'M2 3h12v10H2zM2 11l3.500-3.500 3 3 2-2L14 12M10.500 5.500a1 1 0 100 2 1 1 0 000-2z',
    E9F5: 'M8 5.800a2.200 2.200 0 100 4.400 2.200 2.200 0 000-4.400zM8 1.600v1.800M8 12.600v1.800M1.600 8h1.800M12.600 8h1.800M3.500 3.500l1.300 1.300M11.200 11.200l1.300 1.300M3.500 12.500l1.300-1.300M11.200 4.800l1.300-1.300M8 3.400a4.600 4.600 0 100 9.200 4.600 4.600 0 000-9.200z',
    E734: 'M8 1.800l1.900 4 4.300.500-3.200 3 .800 4.300L8 11.500l-3.800 2.100.800-4.300-3.200-3 4.300-.500z',
    E73E: 'M3 8.500l3.200 3.200L13 4.500',
    E712: 'M2.6 8a.7.7 0 1 0 1.4 0a.7.7 0 1 0-1.4 0M7.3 8a.7.7 0 1 0 1.4 0a.7.7 0 1 0-1.4 0M12 8a.7.7 0 1 0 1.4 0a.7.7 0 1 0-1.4 0',
  };
  const has = () => {
    try {
      const c = document.createElement('canvas').getContext('2d'), w = (f) => { c.font = '32px ' + f; return c.measureText('').width; };
      const fam = "'Segoe Fluent Icons', 'Segoe MDL2 Assets', ";
      return w(fam + 'monospace') !== w('monospace') || w(fam + 'serif') !== w('serif');
    } catch (e) { return true; }
  };
  if (!/[?&]svg=1/.test(location.search) && has()) return;
  const draw = (root) => (root.querySelectorAll ? root.querySelectorAll('i.ic:not([data-ic])') : []).forEach((i) => {
    const t = i.textContent; if (t.length !== 1) return;
    const k = t.codePointAt(0).toString(16).toUpperCase(), d = P[k]; i.dataset.ic = k; if (!d) { i.textContent = ''; return; }
    i.innerHTML = '<svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-.125em">' + '<path d="' + d + '"/></svg>';
  });
  const go = () => draw(document);
  go(); addEventListener('DOMContentLoaded', go);
  new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true });
})();
