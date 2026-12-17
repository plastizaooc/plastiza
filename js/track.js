/* PLASTIZA — аналітика дій на сайті (14.12.2026).
   1) Власний лічильник кліків для адмінки («Аналітика» → «Що натискають»): без cookies, через /api/hit (таблиця ev).
   2) Піксель Meta (Facebook/Instagram): PageView, ViewContent (товари й послуги), Contact (телефон, email, месенджери), Lead (успішна заявка).
      Ідентифікатор пікселя й режим згоди задаються атрибутами тегу <script data-pixel data-consent> у api/page.js.
      data-consent: "nonua" — банер cookie лише для відвідувачів поза Україною; "all" — банер для всіх; "none" — без банера.
   Нічого з наявного (Google, власний лічильник переглядів, шлях клієнта в заявці) цей файл не змінює. */
(function () {
  try {
    var S = document.currentScript || {}, DS = S.dataset || {};
    var PIX = String(DS.pixel || '').replace(/\D/g, ''), MODE = DS.consent || 'nonua';
    var en = function () { return document.documentElement.lang === 'en'; };
    var isAdmin = function () { return /^\/admin/.test(location.pathname); };
    if (isAdmin()) return;

    /* ---------- 1. власні події для адмінки ---------- */
    var hb = !navigator.webdriver && !!navigator.sendBeacon, sent = 0, lastK = '', lastT = 0;
    function ev(kind, label, target) {
      if (!hb || sent >= 120 || isAdmin()) return;
      var key = kind + '|' + label + '|' + target, now = Date.now();
      if (key === lastK && now - lastT < 1200) return;
      lastK = key; lastT = now; sent++;
      try {
        navigator.sendBeacon('/api/hit', new Blob([JSON.stringify({ p: location.pathname, l: en() ? 'en' : 'uk', e: [kind, String(label || '').slice(0, 100), String(target || '').slice(0, 200)] })], { type: 'text/plain' }));
      } catch (e) {}
    }
    window.pzEv = ev;

    function txt(el) {
      var t = el.getAttribute('aria-label') || '';
      if (!t) { t = (el.innerText || el.textContent || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean)[0] || ''; }
      if (!t) t = el.getAttribute('title') || el.getAttribute('alt') || '';
      if (!t) { var im = el.querySelector && el.querySelector('img[alt]'); if (im) t = im.getAttribute('alt'); }
      return t.replace(/[→←↗↘]+/g, '').replace(/\s+/g, ' ').trim().replace(/^\d{2}(?=\D)/, '').replace(/^\[\s*|\s*\]$/g, '').replace(/([A-Za-zА-Яа-яІЇЄҐіїєґ]{2,})\1$/, '$1').slice(0, 80);
    }
    var FORM = /зв.язатися|contact us|зателефонуйте|передзвон|дзвінок|зворотн|запит|розрахун|прорахув|заявк|консультац|отримати|замовити|call me|callback|request|quote|consult|get a|order/i;
    function classify(el) {
      var href = el.tagName === 'A' ? (el.getAttribute('href') || '') : '', go = el.getAttribute('data-go') || '', h = href.toLowerCase();
      if (/^tel:/.test(h)) return ['call', href.slice(4)];
      if (/^mailto:/.test(h)) return ['mail', href.slice(7).split('?')[0]];
      if (/^(viber|whatsapp|tg):|wa\.me|whatsapp\.com|t\.me\/|telegram\.(me|org)|viber\.com|m\.me\//.test(h)) return ['msg', href.split('?')[0]];
      if (go === 'pdf' || /\.pdf(\?|#|$)/.test(h) || el.hasAttribute('download') || el.hasAttribute('data-pdf') || el.hasAttribute('data-print')) return ['pdf', go ? 'go:pdf' : href.split('?')[0]];
      if (el.hasAttribute('data-rfq')) return ['form', 'rfq'];
      if (href && /^https?:/i.test(href)) {
        try { var u = new URL(href, location.href); if (u.hostname.replace(/^www\./, '') !== location.hostname.replace(/^www\./, '')) return ['ext', u.hostname + u.pathname]; } catch (e) {}
      }
      if (el.tagName === 'BUTTON' && !go && FORM.test(txt(el)) && !/^(як|how)\s/i.test(txt(el))) return ['form', 'btn'];
      if (go || (href && href.charAt(0) === '/')) return ['nav', go ? 'go:' + go + (el.getAttribute('data-a') != null ? ':' + el.getAttribute('data-a') : '') : href.split('?')[0]];
      return ['btn', el.id ? '#' + el.id : (el.className && typeof el.className === 'string' ? '.' + el.className.split(/\s+/)[0] : '')];
    }
    var CONTACT = { call: 'Телефон', mail: 'Email', msg: 'Месенджер' };
    document.addEventListener('click', function (e) {
      try {
        var el = e.target && e.target.closest && e.target.closest('a[href],button,[data-go],[data-rfq],[role="button"],summary');
        if (!el || el.closest('form input, form textarea, form select, #pzc')) return;
        var c = classify(el), label = txt(el);
        if (c[0] === 'btn' && (!label || /^(код країни|country code)/i.test(label))) return;
        ev(c[0], label, c[1]);
        if (CONTACT[c[0]]) fb('track', 'Contact', { content_name: CONTACT[c[0]], content_category: label || c[1] });
      } catch (x) {}
    }, true);

    /* успішна заявка: подія для адмінки й Lead для Meta (форми надсилають на /api/lead) */
    var F = window.fetch;
    if (F) window.fetch = function (u, o) {
      var p = F.apply(this, arguments);
      try {
        if (/\/api\/lead(\?|$)/.test(String(u && u.url || u)) && o && o.method && /post/i.test(o.method)) {
          var ty = '';
          try { var b = o.body; var d = typeof FormData !== 'undefined' && b instanceof FormData ? JSON.parse(b.get('data') || '{}') : JSON.parse(b || '{}'); ty = d.type || (d.items && d.items.length ? 'quote' : 'form'); } catch (x) {}
          p.then(function (r) { if (r && r.ok) { ev('lead', ty || 'form', ''); fb('track', 'Lead', { content_name: ty || 'form' }); } }).catch(function () {});
        }
      } catch (x) {}
      return p;
    };

    /* ---------- 2. піксель Meta ---------- */
    var Q = [], on = false;
    function fb() { if (!PIX) return; if (on && window.fbq) window.fbq.apply(window, arguments); else if (Q.length < 30) Q.push([].slice.call(arguments)); }
    window.pzFb = fb;

    function pageInfo() {
      var R = null;
      try { if (typeof rtParse === 'function' && typeof rtD === 'function' && typeof rtIx === 'function') { var m = rtParse(location.pathname, rtD(), rtIx()); R = m && m.R; } } catch (e) {}
      var name = String(document.title || '').split(' | ')[0].split(' — ')[0].trim();
      if (R && R.p === 'product') {
        var id = 'PZ-' + R.a;
        try { id = 'PLZ-' + rtPath(R, 'uk', rtD()).replace(/^\//, '').toUpperCase(); } catch (e) {} /* як id у каталозі Meta: PLZ-FIKSATOR-NASTYL-30-40 */
        return { content_type: 'product', content_ids: [id], content_name: name };
      }
      if (R && R.p === 'soon') return { content_type: 'service', content_ids: ['srv' + (+R.a || 0)], content_name: name };
      return null;
    }
    var lastP = '';
    function onPage() {
      var p = location.pathname;
      if (p === lastP || isAdmin()) return;
      var first = !lastP; lastP = p;
      if (!first) fb('track', 'PageView');
      setTimeout(function () { if (location.pathname !== p) return; var i = pageInfo(); if (i) fb('track', 'ViewContent', i); }, 900);
    }

    function load() {
      if (on || !PIX) return;
      on = true;
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', PIX);
      window.fbq('track', 'PageView');
      var q = Q; Q = []; q.forEach(function (a) { if (a[1] !== 'PageView') window.fbq.apply(window, a); });
    }

    var ps = history.pushState;
    history.pushState = function () { var x = ps.apply(this, arguments); setTimeout(onPage, 0); return x; };
    addEventListener('popstate', function () { setTimeout(onPage, 0); });
    onPage();

    if (!PIX) return;
    var LS = null; try { LS = window.localStorage; } catch (e) {}
    var KEY = 'pz_cookie_ok';
    function choice() { try { return LS && LS.getItem(KEY); } catch (e) { return null; } }
    function setChoice(v) { try { LS && LS.setItem(KEY, v); } catch (e) {} }

    function banner() {
      if (document.getElementById('pzc')) return;
      var g = /^\/de(\/|$)/.test(location.pathname), u = !g && !en(), d = document.createElement('div');
      d.id = 'pzc'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-live', 'polite');
      d.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:560px;margin:0 auto;background:#111114;color:#fff;border-radius:18px;padding:16px 18px;box-shadow:0 12px 40px rgba(0,0,0,.28);font:500 14px/1.45 Manrope,system-ui,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap';
      var bs = 'border:0;border-radius:999px;padding:10px 18px;font:700 14px Manrope,system-ui,sans-serif;cursor:pointer';
      d.innerHTML = '<span style="flex:1 1 260px">' + (g ? 'Wir verwenden Meta-Cookies, um zu verstehen, welche Anzeigen uns Kunden bringen. Erlauben?' : u ? 'Ми використовуємо cookie Meta, щоб розуміти, які оголошення приводять клієнтів. Дозволити?' : 'We use Meta cookies to understand which ads bring us customers. Allow them?') + '</span>' +
        '<span style="display:flex;gap:8px"><button type="button" data-c="n" style="' + bs + ';background:rgba(255,255,255,.12);color:#fff">' + (g ? 'Ablehnen' : u ? 'Відхилити' : 'Decline') + '</button>' +
        '<button type="button" data-c="y" style="' + bs + ';background:#2F5BFF;color:#fff">' + (g ? 'Akzeptieren' : u ? 'Прийняти' : 'Accept') + '</button></span>';
      d.addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (!b) return; setChoice(b.getAttribute('data-c')); d.remove(); if (b.getAttribute('data-c') === 'y') load(); });
      (document.body || document.documentElement).appendChild(d);
    }
    function ask() { var c = choice(); if (c === 'y') load(); else if (c !== 'n') { if (document.body) banner(); else addEventListener('DOMContentLoaded', banner); } }

    if (MODE === 'none') load();
    else if (MODE === 'all') ask();
    else {
      var SS = null; try { SS = window.sessionStorage; } catch (e) {}
      var cc = ''; try { cc = SS && SS.getItem('pz_cc') || ''; } catch (e) {}
      var go = function (c) { if (c === 'UA') load(); else ask(); };
      if (cc) go(cc);
      else fetch('/api/page?geo=1', { credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { var c = (j && j.cc) || 'XX'; try { SS && SS.setItem('pz_cc', c); } catch (e) {} go(c); }).catch(function () { go(''); });
    }
  } catch (e) {}
})();
