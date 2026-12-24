// Shared by the website pages: language, the top bar's account button, and calls to the StarKin server.
(() => {
  const CFG = window.STARKIN || {};
  const KEY = 'starkin.lang';
  let lang;
  try { lang = localStorage.getItem(KEY); } catch { /* storage blocked */ }
  if (lang !== 'en' && lang !== 'es') lang = (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'es';

  const api = async (path, { method = 'GET', body } = {}) => {
    let r;
    try {
      r = await fetch(`/api/${path}`, { method, credentials: 'same-origin', headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
    } catch { return { ok: false, status: 0, data: { error: 'offline' } }; }
    let data = {};
    try { data = await r.json(); } catch { /* empty */ }
    return { ok: r.ok, status: r.status, data };
  };

  // Every element with data-es / data-en swaps its text; data-es-ph / data-en-ph swap placeholders.
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-es]').forEach((el) => { el.innerHTML = el.dataset[lang] ?? el.dataset.es; });
    document.querySelectorAll('[data-es-ph]').forEach((el) => { el.placeholder = el.dataset[`${lang}Ph`] ?? el.dataset.esPh; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    document.querySelectorAll('[data-cfg]').forEach((el) => {
      const v = el.dataset.cfg.split('.').reduce((o, k) => (o ? o[k] : undefined), CFG);
      if (el.tagName === 'A') el.href = v; else el.textContent = typeof v === 'object' ? v[lang] : v;
    });
    document.dispatchEvent(new CustomEvent('starkin:lang', { detail: lang }));
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (!b) return;
    lang = b.dataset.lang;
    try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
    applyLang();
  });

  // Top bar: "Sign in" becomes "My account" when a session exists.
  async function account() {
    const r = location.pathname.startsWith('/starkin/') ? { ok: false } : await api('me'); // starclyffe.com/starkin has no StarKin server
    const user = r.ok ? r.data.user : null;
    document.querySelectorAll('[data-when="in"]').forEach((el) => { el.hidden = !user; });
    document.querySelectorAll('[data-when="out"]').forEach((el) => { el.hidden = !!user; });
    return user;
  }

  function os() {
    const ua = navigator.userAgent;
    if (/Windows/i.test(ua)) return 'win';
    if (/Mac OS X|Macintosh/i.test(ua) && !/iPhone|iPad/i.test(ua)) return 'mac';
    return 'other';
  }

  window.StarKinSite = { api, applyLang, account, os, get lang() { return lang; }, cfg: CFG };
  document.addEventListener('DOMContentLoaded', () => {
    applyLang();
    account().then((u) => document.dispatchEvent(new CustomEvent('starkin:user', { detail: u })));
    const mine = os();
    document.querySelectorAll(`[data-os="${mine}"]`).forEach((el) => el.classList.add('mine'));
  });
})();
