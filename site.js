(() => {
  const root = document.documentElement, A = K.app, s0 = K.SPOTS[0];
  root.classList.add('js');
  const THEME = 'spotshot-render-theme';
  const sys = () => (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  let saved = null; try { saved = localStorage.getItem(THEME); } catch (e) {}
  root.dataset.theme = saved === 'light' || saved === 'dark' ? saved : sys();
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => { let v = null; try { v = localStorage.getItem(THEME); } catch (e) {} if (v !== 'light' && v !== 'dark') root.dataset.theme = sys(); });
  const LKEY = 'spotshot-render-lang', ql = new URLSearchParams(location.search).get('l');
  let LANG = 'en'; try { if (ql === 'ru' || ql === 'en') localStorage.setItem(LKEY, ql); LANG = localStorage.getItem(LKEY) === 'ru' ? 'ru' : 'en'; } catch (e) { LANG = ql === 'ru' ? 'ru' : 'en'; }
  if (LANG === 'ru') document.write('<script src="ru-words.js?v=12092135"></script><script src="ru.js?v=12092135"></script>');
  const own = root.dataset.home;
  const HOME = own || new URLSearchParams(location.search).get('d') || 'd11-tabs.html';
  const at = (id) => (own ? '' : HOME) + '#' + id;
  const L = { download: 'download.html?d=' + HOME, discord: 'https://spotshot.gg/discord/', faq: 'faq.html?d=' + HOME, notes: 'notes.html?d=' + HOME, gg: 'import.html?d=' + HOME, privacy: 'privacy.html?d=' + HOME, terms: 'terms.html?d=' + HOME, ru: '/ru/' };
  const ROOMS = ['PokerStars', 'PartyPoker', '888poker', 'WPN', 'Winamax', 'WPT Network', 'CoinPoker', 'iPoker', 'PokerDom', 'Chico', 'QQPK'];

  const header = (e) => `<header class="hd" id="hd"><div class="wrap">
    <a class="brand" href="${own ? '#top' : HOME}" aria-label="SpotShot home">${K.mark()}SpotShot<sup class="beta">beta</sup></a>
    <nav id="nav" aria-label="Main">
      <a href="features.html?d=${HOME}"${e.dataset.cur === 'features' ? ' aria-current="page"' : ''}>More features</a>
      <a href="${at('safety')}">Safety</a>
      <a href="${L.faq}"${e.dataset.cur === 'faq' ? ' aria-current="page"' : ''}>FAQ</a><a href="${L.notes}"${e.dataset.cur === 'notes' ? ' aria-current="page"' : ''}>Patch notes</a><a href="${L.discord}" target="_blank" rel="noopener">Discord</a>
      <a class="m-dl" href="${L.download}">Download</a>
      <span class="prefs" id="prefs"><button class="gear" id="gear" type="button" aria-label="Language and theme" title="Language and theme" aria-expanded="false" aria-controls="pop"><span class="glabel">Language and theme</span><i class="ic">&#xE713;</i></button>
        <span class="pop" id="pop"><span class="prow">Language<span class="seg2" role="group" aria-label="Language"><a href="?l=en" hreflang="en" lang="en"${LANG === 'ru' ? '' : ' aria-current="true"'}>English</a><a href="?l=ru" hreflang="ru" lang="ru"${LANG === 'ru' ? ' aria-current="true"' : ''}>Русский</a></span></span>
          <span class="prow">Theme<span class="seg2" role="group" aria-label="Theme"><button type="button" data-set-theme="light">Light</button><button type="button" data-set-theme="dark">Dark</button></span></span></span></span>
    </nav>
    <a class="cbtn s dl" href="${L.download}">Download</a>
    <button class="menu-btn" id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i class="ic">&#xE700;</i></button>
  </div></header>`;

  const lobby = `<figure class="shot l"><div class="brk"><i></i></div><b>$109 PKO Sunday Million</b>
    <p>Players left<i>230 / 1,480</i></p><p>Blinds<i>1,250 / 2,500</i></p><p>Prize pool<i>$74,000</i></p>${A.PAY.slice(0, 4).map(([k, v]) => `<p>${k}<i>${v}</i></p>`).join('')}<p class="more" aria-label="and more">…</p>
    </figure>`;
  const CAP = ['You press Ctrl + 4 at the table.', 'SpotShot takes a screenshot of the table.', 'One click on the table opens the lobby, which is saved the same way.', 'Both are stored as one picture, with nothing read from it yet.', 'After your session the picture becomes a spot in your library.'];
  const shots = () => `<div class="cap p4">
    <div class="flow" role="group" aria-label="A table capture, step by step"><span class="flow-track" aria-hidden="true"><i></i></span>
      ${['Table', 'Lobby', 'Saved', 'Library'].map((t) => `<button type="button" class="flow-step" aria-label="Show step: ${t}"><svg class="flow-node" viewBox="0 0 24 24" aria-hidden="true"><circle class="fn-ring" cx="12" cy="12" r="10"/><circle class="fn-dot" cx="12" cy="12" r="11"/><path class="fn-tick" d="M7.5 12.4l3 3 6-6.4"/></svg><span>${t}</span></button>`).join('')}</div>
    <p class="cap-line"><button type="button" class="cap-play" aria-label="Play" title="Play"><svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 2.6v10.8a.6.6 0 0 0 .92.5l8.1-5.4a.6.6 0 0 0 0-1L6.12 2.1a.6.6 0 0 0-.92.5z" fill="currentColor"/></svg><svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z" fill="currentColor"/></svg></button><span class="mode m-play"><i class="ic">&#xE722;</i>Screenshots only</span><span class="mode m-after"><i class="ic">&#xE7F4;</i>Poker clients closed</span><span class="cap-text" aria-live="polite">${CAP[4]}</span></p>
    <div class="shots"><div class="brk one"><i></i></div>
      <figure class="shot t"><div class="brk"><i></i></div>${K.table()}<span class="lobby-btn" aria-hidden="true"><i class="ic">&#xE8FD;</i>Lobby</span><div class="press-card" aria-hidden="true">You press<span class="keys"><span class="key">Ctrl</span>+<span class="key">4</span></span></div></figure>${lobby}
      <div class="spot-line" aria-hidden="true"><small>All spots</small><div class="app">${A.row(s0, true, 'bw')}<div class="sl-more">${A.row(K.SPOTS[1], false, 'bw')}${A.row(K.SPOTS[2], false, 'bw')}${A.row(K.SPOTS[3], false, 'bw')}</div></div></div></div></div>`;
  const capture = (cap) => {
    const steps = [...cap.querySelectorAll('.flow-step')], fill = cap.querySelector('.flow-track i'), text = cap.querySelector('.cap-text');
    let timers = [];
    const stop = () => { timers.forEach(clearTimeout); timers = []; };
    const set = (p, jumped, fin) => {
      cap.classList.toggle('jump', !!jumped);
      cap.classList.remove('p0', 'p1', 'p2', 'p3', 'p4'); cap.classList.add('p' + p);
      const done = jumped ? p : p === 4 ? (fin ? 4 : 3) : p - 1;
      steps.forEach((b, i) => { b.classList.toggle('is-done', i < done); b.classList.toggle('is-current', !jumped && (p < 4 ? i === p - 1 : !fin && i === 3)); });
      const moving = !jumped && p > 0 && !fin;
      fill.style.transitionDelay = moving && p === 1 ? TICK[1] + 'ms' : '0s';
      fill.style.transitionDuration = moving ? ['2.7s', '1.7s', '1.25s', '.9s'][p - 1] : '0s';
      fill.style.width = (jumped ? Math.max(0, p - 1) : p === 0 ? 0 : p === 1 ? 1 : p - 1) / 3 * 100 + '%';
      text.textContent = CAP[p];
    };
    const TICK = [0, 600, 1700, 1250];
    const tick = (i) => { steps[i].classList.add('is-done'); steps[i].classList.remove('is-current'); };
    const btn = cap.querySelector('.cap-play'), AT = [0, 2200, 3800, 6300, 9200];
    let at = 4, running = false;
    const mark = (on) => { running = on; cap.classList.toggle('running', on); btn.setAttribute('aria-label', on ? 'Pause' : 'Play'); btn.title = on ? 'Pause' : 'Play'; };
    const go = (p, jumped, fin) => { at = p; set(p, jumped, fin); };
    const halt = () => { stop(); mark(false); };
    const show = (k) => { halt(); go(k, true); };
    const run = (from) => {
      stop();
      const k = from >= 2 && from <= 3 ? from : 0;
      go(k ? k - 1 : 0, true); void cap.offsetWidth; cap.classList.remove('jump'); mark(true);
      const t0 = k ? AT[k] - 350 : 0;
      timers = [1, 2, 3, 4].filter((p) => p >= (k || 1)).map((p) => setTimeout(() => { go(p); if (p === 4) timers.push(setTimeout(() => { go(4, false, true); mark(false); }, 900)); else timers.push(setTimeout(() => tick(p - 1), TICK[p])); }, AT[p] - t0));
    };
    const play = () => { run(0); return true; };
    steps.forEach((b, i) => b.addEventListener('click', () => show(i + 1)));
    btn.addEventListener('click', () => { if (running) { halt(); go(at, true); } else run(at); });
    return { play, show, stop: halt };
  };

  const HH = [
    [0, "PokerStars Hand #251874411203: Tournament #3812590044"],
    [0, "Table '3812590044 7' 6-max Seat #4 is the button"],
    [0, 'Seat 1: LJ (120250 in chips)'], [0, 'Seat 2: HJ (50250 in chips)'],
    [1, 'Seat 3: CO (39250 in chips)'], [0, 'Seat 4: BTN (58750 in chips)'],
    [0, 'Seat 5: SB (122750 in chips)'], [1, 'Seat 6: Hero (74000 in chips)'],
    [0, '*** HOLE CARDS ***'], [1, 'Dealt to Hero [Kh Jc]'],
    [0, 'LJ: folds'], [0, 'HJ: folds'], [1, 'CO: raises 2500 to 5000'],
    [0, 'BTN: folds'], [0, 'SB: folds'],
  ];
  const STRUCT = [['Players left', '230 / 1,480'], ['Total chips in play', '22,200,000'], ['Average stack', '38.6bb'], ['Blinds', '1,250 / 2,500 (300)'], ['Prize pool', '$74,000'], ['Places paid', '222']];
  const handSheet = () => `<div class="sheet"><header>Hand details</header>
    <div class="hh">${HH.map(([on, t]) => `<p${on ? ' class="in"' : ''}>${t}</p>`).join('')}</div>
    <div class="app">${A.btns(['copy'])}</div></div>`;
  const structSheet = () => `<div class="sheet"><header>Tournament structure</header>
    <div class="app grow">${A.kv(STRUCT, '')}${A.payouts(4, 'Payouts', true)}</div><div class="app">${A.btns(['structure'])}</div></div>`;
  const sheets = () => `<div class="sheets">${handSheet()}${structSheet()}</div>`;

  const lib = (e) => {
    const side = e.dataset.side !== '0', w = +(e.dataset.w || 1100);
    return `<div class="fitbox"><div class="app" data-fit="${w}" data-fit-narrow="400" data-fit-max="${e.dataset.max || 1.14}">${A.win({ w, h: 0, n: +(e.dataset.n || 9), det: +(e.dataset.det || 460), side, cols: side ? 'd' : '', btns: ['copy', 'structure', 'hrc', 'gtow', 'deck'] })}</div></div>`;
  };

  const deck = () => `<div class="deck"><div class="grids">${['CO RFI', 'BB vs CO RFI', 'CO vs BB 3bet Ai'].map((t, i) => `<div>${K.matrix(i)}<small>${t}</small></div>`).join('')}</div>
    <p class="legend"><span><i style="background:#d64f45"></i>Raise</span><span><i style="background:#3aa357"></i>Call</span><span><i style="background:#2f5f9e"></i>Fold</span></p></div>`;
  const solver = () => `<section class="sec wrap" id="solver"><h2 class="rv">From a saved spot to a finished presentation</h2><p class="lead rv">A spot reaches your solver with everything already filled in, and comes back as a presentation you can study or share.</p>
    <div class="outs">
      <div class="col">
        <article class="panel oc rv"><div class="app">${A.btns(['hrc'])}</div><h3>Export to HRC</h3><p>SpotShot opens HRC and sets up the hand, the structure and the tree for you.</p></article>
        <article class="panel oc rv"><div class="app">${A.btns(['gtow'])}</div><h3>Export to GTO Wizard</h3><p>SpotShot fills in the hand and the payouts on the GTO Wizard page for you.</p></article>
      </div>
      <article class="panel oc rv"><div class="app">${A.btns(['deck'])}</div><h3>Generate presentation</h3><p>Once the sim is solved and linked, SpotShot automatically takes screenshots of ranges and bubble factors from your ICM calculator and puts them in a single presentation.</p>${deck()}</article>
    </div><p class="more-link rv"><a class="cbtn ghost" href="features.html?d=${HOME}">More features</a></p></section>`;

  const safetyCols = () => `<div class="cols3">
    <div class="rv"><h3>While you play</h3><ul><li>Screenshots <i class="y">yes</i></li><li>One click to open the lobby <i class="y">yes</i></li><li>Reading, calculations, library <i>no</i></li></ul></div>
    <div class="rv"><h3>After your session</h3><ul><li>Reads the table and the lobby</li><li>Hides nicknames</li><li>Writes the hand details and the structure</li></ul></div>
    <div class="rv"><h3>On your PC</h3><ul><li>Spots and notes stay on your PC</li><li>No player names in the hand details file</li><li>Online only to check for updates</li></ul></div></div>`;
  const safety = () => `<section class="sec wrap" id="safety"><h2 class="rv">At the table SpotShot only takes screenshots</h2>
    <p class="lead rv">Poker rooms were consulted, and SpotShot follows the rules of every room it supports, with no advantage while at the table.</p>${safetyCols()}</section>`;
  const rooms = () => `<section class="sec wrap roomsec" id="rooms"><div class="rv"><h2>Rooms</h2><p class="lead">SpotShot works with all major poker networks. Screenshots can also be <a class="tl-link" href="${L.gg}">imported</a> manually to the library from any of the poker rooms.</p></div>
    <div class="rv"><ul>${ROOMS.map((r) => `<li>${r}</li>`).join('')}<li>GGNetwork<span class="ast">*</span></li></ul><p class="note">*On GGNetwork, captures are added by import only.</p></div></section>`;
  const free = () => `<section class="sec wrap freesec" id="free"><div class="rv">${K.mark()}<div><h2>SpotShot is in free public beta</h2><p class="lead">Join the Discord to report bugs and suggest what should come next.</p>
    <div class="cta"><a class="cbtn" href="${L.download}">Download for Windows</a><a class="cbtn ghost" href="${L.discord}" target="_blank" rel="noopener">Join the Discord</a></div></div></div></section>`;
  const footer = () => `<footer class="ft"><div class="wrap"><b>SpotShot<sup class="beta">beta</sup></b>
    <a href="features.html?d=${HOME}">More features</a><a href="${L.faq}">FAQ</a><a href="${L.gg}">Import</a><a href="${L.notes}">Patch notes</a><a href="${L.privacy}">Privacy</a><a href="${L.terms}">Terms</a><a href="?l=${LANG === 'ru' ? 'en' : 'ru'}" lang="${LANG === 'ru' ? 'en' : 'ru'}">${LANG === 'ru' ? 'English' : 'Русский'}</a></div></footer>`;

  const parts = { header, shots, handSheet, structSheet, sheets, lib, deck, solver, safetyCols, safety, rooms, free, footer };

  const narrow = matchMedia('(max-width: 720px)');
  const fit = () => document.querySelectorAll('[data-fit]').forEach((e) => {
    const n = +((narrow.matches && e.dataset.fitNarrow) || e.dataset.fit), w = e.parentElement.clientWidth;
    if (!w) return;
    e.style.width = n + 'px';
    e.style.setProperty('--z', Math.min(+(e.dataset.fitMax || 1.2), w / n).toFixed(4));
    e.querySelectorAll('.a-win').forEach(reserve);
  });
  const reserve = (w) => {
    const pad = w.querySelector('.a-pad'), list = [...w.querySelectorAll('.a-row[data-spot]')];
    if (!pad || !list.length || !w.offsetWidth || w.dataset.kept === String(w.offsetWidth)) return;
    w.dataset.kept = w.offsetWidth; w.style.removeProperty('--facts-h');
    const on = w.querySelector('.a-row.on'), now = K.SPOTS[on ? +on.dataset.spot : 0];
    let mh = 0;
    list.forEach((r) => { pad.querySelector('.a-facts').outerHTML = A.facts(K.SPOTS[+r.dataset.spot]); mh = Math.max(mh, pad.querySelector('.a-facts').offsetHeight); });
    pad.querySelector('.a-facts').outerHTML = A.facts(now);
    w.style.setProperty('--facts-h', mh + 'px');
  };

  function start() {
    document.querySelectorAll('[data-part]').forEach((e) => { e.outerHTML = parts[e.dataset.part](e); });
    document.querySelectorAll('[data-href]').forEach((e) => { e.setAttribute('href', L[e.dataset.href] || at(e.dataset.href)); });
    const hd = document.getElementById('hd'), menu = document.getElementById('menu');
    hd.classList.add('first'); requestAnimationFrame(() => requestAnimationFrame(() => hd.classList.remove('first')));
    const stick = () => hd.classList.toggle('stuck', scrollY > 8);
    addEventListener('scroll', stick, { passive: true }); stick();
    const rail = document.querySelector('.side .rail');
    if (rail) { const held = () => rail.classList.toggle('held', rail.getBoundingClientRect().top <= parseFloat(getComputedStyle(rail).top) + 1); addEventListener('scroll', held, { passive: true }); addEventListener('resize', held); held(); }
    const close = () => { hd.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
    menu.addEventListener('click', () => { menu.setAttribute('aria-expanded', String(hd.classList.toggle('open'))); });
    hd.querySelector('nav').addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    const prefs = document.getElementById('prefs'), gear = document.getElementById('gear'), themes = [...prefs.querySelectorAll('[data-set-theme]')];
    const shut = () => { prefs.classList.remove('open'); gear.setAttribute('aria-expanded', 'false'); };
    gear.addEventListener('click', () => gear.setAttribute('aria-expanded', String(prefs.classList.toggle('open'))));
    addEventListener('click', (e) => { if (!prefs.contains(e.target)) shut(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
    const mark = () => themes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setTheme === root.dataset.theme)));
    themes.forEach((b) => b.addEventListener('click', () => { root.dataset.theme = b.dataset.setTheme; try { localStorage.setItem(THEME, root.dataset.theme); } catch (e) {} mark(); }));
    mark();
    const cta = document.querySelector('[data-cta]');
    if (cta) new IntersectionObserver(([en]) => hd.classList.toggle('show-dl', !en.isIntersecting), { rootMargin: '-68px 0px 0px 0px' }).observe(cta);
    else hd.classList.add('show-dl');
    const io = new IntersectionObserver((list) => list.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach((e) => io.observe(e));
    fit(); addEventListener('resize', fit); narrow.addEventListener('change', fit);
    document.addEventListener('click', (e) => {
      const r = e.target.closest('.a-row[data-spot]'), w = r && r.closest('.a-win'); if (!w) return;
      const s = K.SPOTS[+r.dataset.spot], pad = w.querySelector('.a-pad'); if (!pad) return;
      w.querySelectorAll('.a-row.on').forEach((x) => x.classList.remove('on')); r.classList.add('on');
      pad.querySelector('.a-dh').outerHTML = A.head(s); pad.querySelector('.a-facts').outerHTML = A.facts(s);
      w.dataset.spot = r.dataset.spot; pic(w);
    });
    const lobbyOf = (s) => '<div class="a-lobby"><b>' + (s === K.SPOTS[0] ? '$109 PKO Sunday Million' : s.buyin + ' ' + s.type + ', ' + s.room) + '</b>' +
      '<div class="lg"><div>' + [['Players left', s.players], ['Blinds', '1,250 / 2,500'], ['Average stack', '38.6bb'], ['Prize pool', '$74,000'], ['Places paid', '216'], ['Total chips in play', '22,200,000']].map(([k, v]) => '<p><span>' + k + '</span><i>' + v + '</i></p>').join('') + '</div><div>' + A.PAY.slice(0, 5).map(([k, v]) => '<p><span>' + k + '</span><i>' + v + '</i></p>').join('') + '<p class="more" aria-label="and more">…</p></div></div></div>';
    const pic = (w) => {
      const s = K.SPOTS[+(w.dataset.spot || 0)], box = w.querySelector('.a-pic'), view = w.dataset.view || 'table'; if (!box) return;
      const t = K.table({ ...K.spotOpts(s), covers: true });
      box.className = 'a-pic v-' + view; box.dataset.anon = w.dataset.anon || '1';
      box.innerHTML = view === 'table' ? t : view === 'lobby' ? lobbyOf(s) : t + lobbyOf(s);
    };
    document.querySelectorAll('.a-win').forEach((w) => { if (w.querySelector('.a-parts')) pic(w); });
    document.addEventListener('click', (e) => {
      const w = e.target.closest('.a-win'); if (!w) return;
      const well = e.target.closest('.a-well > *');
      if (well) {
        const all = [...well.parentElement.children], i = all.indexOf(well); all.forEach((x) => x.classList.toggle('on', x === well));
        if (well.tagName === 'B') w.dataset.view = ['table', 'lobby', 'all'][i]; else w.dataset.anon = String(i);
        return pic(w);
      }
      const m = e.target.closest('.a-marks .ic');
      if (m) { const all = [...m.parentElement.children], i = all.indexOf(m), was = m.classList.contains('on'); if (i > 0) all.slice(1).forEach((x) => x.classList.remove('on')); m.classList.toggle('on', !was); }
    });
  }

  new MutationObserver((ms) => { for (const m of ms) { const t = m.target, r = t.parentElement; if (r && r.id === 'rail' && t.hasAttribute('aria-current') && r.scrollWidth > r.clientWidth) r.scrollTo({ left: t.offsetLeft - r.offsetLeft - 20, behavior: 'smooth' }); } })
    .observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  window.Site = { parts, start, fit, capture, L, HOME, at, lang: LANG };
})();
