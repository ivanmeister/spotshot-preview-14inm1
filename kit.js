(() => {
  const SUIT = { h: '♥', d: '♦', c: '♣', s: '♠' };
  const SEATS = [[13, 74], [13, 26], [50, 8], [87, 26], [87, 74], [50, 92]];
  const POS = ['LJ', 'HJ', 'CO', 'BTN', 'SB', 'BB'], HERO = 5, NICK = 'ivanlol';
  const NAMES = ['Player 1', 'Player 2', 'Player 3', 'Player 4', 'Player 5', NICK];
  const STACKS = ['48.1', '20.1', '15.7', '23.5', '49.1', '29.6'], BOUNTIES = ['$50', '$112.50', '$50', '$75', '$150', '$62.50'];
  const COVER = '<span class="cov"><span class="brk"><i></i></span>SpotShot<em>.gg</em></span>';
  const BICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8" cy="8" r="2.2" fill="currentColor"/></svg>';

  const SPOTS = [
    { cards: 'KhJc', name: 'BB vs CO RFI', eff: '16bb', stage: 'Bubble', type: 'PKO', buyin: '$109', room: 'PokerStars', when: 'Today 20:14', players: '230 / 1,480', hrc: 1 },
    { cards: 'KdJd', name: 'BTN vs SB 3bet Ai', eff: '14bb', stage: 'Bubble', type: 'PKO', buyin: '$11', room: 'PokerStars', when: 'Yesterday 23:02', players: '31 / 2,208' },
    { cards: 'Ah5h', name: 'LJ RFI', eff: '58bb', stage: 'Late reg', type: 'Vanilla', buyin: '€25', room: 'Winamax', when: 'Mon 21:40', players: '412 / 890' },
    { cards: 'QsQc', name: 'BB vs LJ RFI + HJ 3bet', eff: '41bb', stage: 'FT', type: 'Mystery', buyin: '$25', room: 'WPN', when: 'Sun 22:15', players: '8 / 1,034', hrc: 1 },
    { cards: 'Tc9c', name: 'SB vs BTN RFI', eff: '23bb', stage: 'ITM', type: 'Vanilla', buyin: '₽2,200', room: 'PokerDom', when: 'Sun 19:48', players: '96 / 754' },
    { cards: 'As8s', name: 'BTN vs HJ limp + CO iso', eff: '67bb', stage: 'Late reg', type: 'PKO', buyin: '$22', room: 'CoinPoker', when: 'Sat 18:20', players: '520 / 610' },
    { cards: 'AdJh', name: 'CO vs HJ RFI', eff: '45bb', stage: 'Bubble', type: 'PKO', buyin: '$109', room: 'PokerStars', when: 'Sat 17:02', players: '236 / 1,480', hrc: 1 },
    { cards: '7h7d', name: 'HJ vs BTN 3bet', eff: '32bb', stage: 'ITM', type: 'Vanilla', buyin: '$55', room: 'WPT Network', when: 'Fri 23:31', players: '140 / 1,120' },
    { cards: 'AcKs', name: 'BB vs SB RFI Ai', eff: '11bb', stage: 'FT', type: 'PKO', buyin: '$33', room: 'iPoker', when: 'Fri 21:09', players: '6 / 842', hrc: 1 },
    { cards: '6s5s', name: 'BB vs BTN RFI', eff: '38bb', stage: 'Near bubble', type: 'Mystery', buyin: '$16', room: '888poker', when: 'Thu 20:44', players: '301 / 455' },
    { cards: 'KcQh', name: 'CO RFI', eff: '52bb', stage: 'Late reg', type: 'Vanilla', buyin: '€50', room: 'Winamax', when: 'Thu 19:12', players: '388 / 402' },
    { cards: 'JdTd', name: 'BTN vs CO RFI', eff: '29bb', stage: 'Bubble', type: 'PKO', buyin: '$44', room: 'WPN', when: 'Wed 22:50', players: '152 / 1,001' },
  ];

  const pair = (cards) => [cards.slice(0, 2), cards.slice(2, 4)];
  const cd = (c) => `<span class="cd ${c[1]}"><b>${c[0]}</b></span>`;
  const cards = (s) => pair(s).map(cd).join('');

  const BETAT = [[27, 67], [27, 33], [50, 22], [73, 33], [73, 67], [50, 66]], BTNAT = [[23, 56], [23, 44], [39, 18], [77, 44], [77, 56], [64, 84]];
  function spotOpts(s) {
    const hp = Math.max(0, POS.indexOf(s.name.split(' ')[0])), seat = (p) => (POS.indexOf(p) - hp + 5 + 6) % 6;
    const bets = { [seat('SB')]: '0.5 BB', [seat('BB')]: '1 BB' }, re = /(LJ|HJ|CO|BTN|SB|BB) (RFI Ai|3bet Ai|RFI|3bet|limp|iso)/g, SIZE = { RFI: '2 BB', limp: '1 BB', iso: '4.5 BB', '3bet': '6 BB', 'RFI Ai': 'All-in', '3bet Ai': 'All-in' };
    const rest = s.name.includes(' vs ') ? s.name.slice(s.name.indexOf(' vs ') + 4) : '';
    const acted = new Set(); let m; while ((m = re.exec(rest))) { bets[seat(m[1])] = SIZE[m[2]]; acted.add(seat(m[1])); }
    const back = /3bet/.test(rest) && !/RFI/.test(rest); if (back) bets[5] = '2 BB';
    const stacks = STACKS.slice(); if (s !== SPOTS[0]) stacks[5] = String(parseFloat(s.eff));
    return { hero: s.cards, btn: seat('BTN'), bets, stacks, out: [0, 1, 2, 3, 4].filter((i) => !acted.has(i) && (back || (hp + i + 1) % 6 < hp)) };
  }

  function table(o = {}) {
    const stacks = o.stacks || STACKS, out = o.out || [0, 1, 3, 4], bty = o.bounties || BOUNTIES;
    let h = '<div class="felt"></div>';
    SEATS.forEach(([x, y], i) => {
      const hero = i === HERO, nm = o.names ? o.names[i] : NAMES[i];
      h += `<div class="seat${out.includes(i) ? ' out' : ''}${hero ? ' hero' : ''}${o.noBounty ? '' : ' wb'}" style="left:${x}%;top:${y}%">` +
        (!hero && !out.includes(i) ? '<span class="backs"><u></u><u></u></span>' : '') +
        `<b>${nm}</b>` + (o.covers ? COVER : '') + `<p><i>${stacks[i]} BB</i>` + (o.noBounty ? '' : `<span class="bty">${BICON}${bty[i]}</span>`) + '</p></div>';
    });
    const [a, b] = pair(o.hero || 'KhJc');
    h += `<div class="hc"><span style="--c:var(--s-${a[1]})"><b>${a[0]}</b></span><span style="--c:var(--s-${b[1]})"><b>${b[0]}</b></span></div>`;
    h += `<div class="pot"><b>${o.pot || 'Pot 4.2 BB'}</b><i>${o.sub || 'Level 14, 1,250 / 2,500 (300)'}</i></div>`;
    const at = BTNAT[o.btn == null ? 3 : o.btn], bets = o.bets || { 2: '2 BB', 5: '1 BB', 4: '0.5 BB' };
    h += `<div class="btn" style="left:${at[0]}%;top:${at[1]}%"></div>` + Object.keys(bets).map((i) => `<div class="bet" style="left:${BETAT[i][0]}%;top:${BETAT[i][1]}%">${bets[i]}</div>`).join('');
    return `<div class="tb${o.mini ? ' mini' : ''}${o.tall ? ' tall' : ''}">${h}</div>`;
  }

  function matrix(kind = 0) {
    const R = 'AKQJT98765432', RED = '#d64f45', GREEN = '#3aa357', BLUE = '#2f5f9e';
    let h = '';
    for (let r = 0; r < 13; r++) for (let c = 0; c < 13; c++) {
      const hi = Math.min(r, c), lo = Math.max(r, c), suited = c > r, pairp = r === c;
      const strength = pairp ? 26 - r * 1.6 : 24 - hi * 2.1 - (lo - hi) * 1.25 + (suited ? 2.2 : 0);
      let f = BLUE;
      if (kind === 0) f = strength > 14.8 ? RED : BLUE;
      if (kind === 1) f = strength > 19.5 ? RED : strength > 10.5 ? GREEN : BLUE;
      if (kind === 2) f = strength > 18 ? GREEN : BLUE;
      const name = pairp ? R[r] + R[c] : suited ? R[r] + R[c] + 's' : R[c] + R[r] + 'o';
      h += `<u style="--f:${f}">${name}</u>`;
    }
    return `<div class="mx">${h}</div>`;
  }

  const mark = (tile = '#4cc2ff', ink = '#222') =>
    `<svg class="mark" viewBox="0 0 1024 1024" aria-hidden="true"><rect x="5" y="5" width="1014" height="1014" rx="64" fill="${tile}"/><g fill="none" stroke="${ink}" stroke-width="60" stroke-linecap="round" stroke-linejoin="round"><path d="M102 234V117h117M805 117h117v117M102 789v117h117M805 906h117V789"/></g><ellipse cx="512" cy="512" rx="433" ry="235" fill="${ink}"/></svg>`;

  window.K = { SPOTS, SUIT, POS, STACKS, NICK, BICON, cards, cd, table, spotOpts, matrix, mark, phone: /[?&]phone\b/.test(location.search) };
  const PHONE = /[?&]phone\b/.test(location.search);
  if (PHONE) document.documentElement.classList.add('ph');
  const SITE = document.documentElement.classList.contains('site');
  const fit = () => { document.body.style.zoom = PHONE || SITE ? '1' : String(document.documentElement.clientWidth / 1440 || 1); };
  addEventListener('resize', fit); fit();
  document.querySelectorAll('[data-beta]').forEach((e) => { e.outerHTML = '<sup class="beta">beta</sup>'; });
  document.querySelectorAll('[data-mark]').forEach((e) => { e.innerHTML = mark(e.dataset.tile, e.dataset.ink); });
})();
