/* Starclyffe cookie consent. Google Analytics loads only after the visitor clicks Accept.
   Put the Google Analytics measurement ID below (it looks like G-XXXXXXXXXX). While it is empty, nothing loads. */
(function () {
  var GA_ID = '';
  var KEY = 'sc-consent';
  var T = {
    en: { h: 'Cookies', p: 'We use essential storage to remember your choices. With your OK we also use Google Analytics to see how the site is used.', no: 'Reject', yes: 'Accept', more: 'Cookie Policy', href: '/cookies/' },
    es: { h: 'Cookies', p: 'Usamos almacenamiento esencial para recordar tus elecciones. Con tu permiso también usamos Google Analytics para ver cómo se usa el sitio.', no: 'Rechazar', yes: 'Aceptar', more: 'Política de cookies', href: '/cookies/#es' }
  };
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lang() {
    var l = get('sc-lang') || document.documentElement.lang || navigator.language || 'en';
    return String(l).toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }
  var gaLoaded = false;
  function loadGA() {
    if (gaLoaded || !GA_ID) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }
  var css = '.scc{position:fixed;left:16px;bottom:16px;z-index:60;width:min(380px,calc(100vw - 32px));background:#FAFAF7;color:#17161D;border:1px solid #17161D;padding:20px 20px 16px;font:15px/1.5 Spectral,Georgia,serif;box-shadow:6px 8px 0 -1px #FAFAF7,6px 8px 0 0 #17161D;opacity:0;transform:translateY(10px);transition:opacity .4s,transform .4s}' +
    '.scc.on{opacity:1;transform:none}.scc::before{content:"";position:absolute;inset:5px;border:1px solid #17161D;pointer-events:none}' +
    '.scc h2{font:400 24px/1.1 "IM Fell English",Georgia,serif;margin:0 0 6px}.scc p{margin:0 0 12px;color:#4A4855}' +
    '.scc .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;position:relative}' +
    '.scc button{font:17px "IM Fell English",Georgia,serif;min-height:44px;padding:6px 18px;border-radius:999px;cursor:pointer;border:1.5px solid #17161D;background:transparent;color:#17161D}' +
    '.scc button.y{background:#17161D;color:#fff}.scc a{color:#17161D;font-size:14px;margin-left:auto}' +
    '.scc button:focus-visible,.scc a:focus-visible{outline:2px solid #C28A1C;outline-offset:3px}' +
    '@media (prefers-reduced-motion:reduce){.scc{transition:none}}';
  var box = null;
  function render() {
    if (!box) return;
    var t = T[lang()];
    box.innerHTML = '<h2>' + t.h + '</h2><p>' + t.p + '</p><div class="row"><button type="button" class="n">' + t.no + '</button><button type="button" class="y">' + t.yes + '</button><a href="' + t.href + '">' + t.more + '</a></div>';
    box.querySelector('.n').onclick = function () { choose('rejected'); };
    box.querySelector('.y').onclick = function () { choose('accepted'); };
  }
  function show() {
    if (!box) {
      var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      box = document.createElement('div'); box.className = 'scc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Cookies');
      document.body.appendChild(box);
    }
    render();
    box.hidden = false;
    requestAnimationFrame(function () { box.classList.add('on'); });
  }
  function hide() { if (box) { box.classList.remove('on'); setTimeout(function () { box.hidden = true; }, 400); } }
  function choose(v) {
    var before = get(KEY);
    set(KEY, v);
    hide();
    if (v === 'accepted') loadGA();
    else if (before === 'accepted' && gaLoaded) location.reload(); /* stop analytics that already started */
  }
  window.scCookieSettings = show;
  window.scConsentLang = render;
  function start() {
    document.querySelectorAll('[data-cookie-settings]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); show(); });
    });
    var c = get(KEY);
    if (c === 'accepted') loadGA();
    else if (!c) setTimeout(show, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
