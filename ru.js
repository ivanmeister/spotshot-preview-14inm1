(() => {
  const W = window.RU_WORDS || {}, MISS = (window.RU_MISS = new Set());
  const SKIP = new Set(['SCRIPT', 'STYLE', 'SVG', 'CODE', 'PRE', 'TEXTAREA']);
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const cyr = /[А-Яа-яЁё]/, word = /[A-Za-z]{2}/;
  const plain = (e) => !e.children.length;
  const ICON = /[-]/g;
  const keyOf = (el) => {
    const kids = []; let k = '';
    for (const n of el.childNodes) {
      if (n.nodeType === 3) k += n.nodeValue;
      else if (n.nodeType === 1) { kids.push(n); k += plain(n) && n.tagName !== 'svg' && !SKIP.has(n.tagName.toUpperCase()) ? `<${kids.length}>${n.textContent.replace(ICON, '')}</${kids.length}>` : `<${kids.length}/>`; }
    }
    return [norm(k), kids];
  };
  const put = (el, ru, kids) => {
    const out = []; let at = 0;
    for (const m of ru.matchAll(/<(\d+)(?:\/>|>([\s\S]*?)<\/\1>)/g)) {
      if (m.index > at) out.push(document.createTextNode(ru.slice(at, m.index)));
      const kid = kids[+m[1] - 1];
      if (kid) { if (m[2]) kid.textContent = m[2]; out.push(kid); }
      at = m.index + m[0].length;
    }
    if (at < ru.length) out.push(document.createTextNode(ru.slice(at)));
    el.replaceChildren(...out);
  };
  const ATTR = ['placeholder', 'title', 'aria-label'];
  const walk = (el) => {
    if (el.nodeType !== 1 || SKIP.has(el.tagName.toUpperCase()) || (el.hasAttribute('lang') && el !== document.documentElement)) return;
    for (const a of ATTR) { const v = el.getAttribute(a); if (v && W[v]) el.setAttribute(a, W[v]); }
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim());
    if (own) {
      const [k, kids] = keyOf(el);
      const ru = W[k] !== undefined ? W[k] : W[k.replace(/<(\d+)\/>/g, '<$1></$1>')];
      if (ru !== undefined) { put(el, ru, kids); }
      else if (word.test(k.replace(/<[^>]+>/g, '')) && !cyr.test(k)) MISS.add(k);
      for (const c of kids) if (!plain(c)) walk(c);
      return;
    }
    for (const c of el.children) walk(c);
  };
  let busy = false;
  const run = (nodes) => { if (busy) return; busy = true; try { nodes.forEach((n) => walk(n.nodeType === 3 ? n.parentElement : n)); } finally { busy = false; } };
  const mo = new MutationObserver((list) => {
    const set = new Set();
    for (const m of list) { if (m.type === 'characterData') set.add(m.target.parentElement); else { set.add(m.target); } }
    set.delete(null);
    mo.disconnect(); run([...set]); watch();
  });
  const watch = () => mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  document.documentElement.lang = 'ru';
  watch();
  addEventListener('DOMContentLoaded', () => { mo.disconnect(); run([document.body]); if (W[document.title]) document.title = W[document.title]; else MISS.add(document.title); watch(); });
})();
