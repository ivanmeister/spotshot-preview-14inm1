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
