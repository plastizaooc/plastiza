// Німецька версія (/de/…): сайт усередині працює як англійська ('en'), а всі англійські тексти підміняються німецькими.
// deData — дані з адмінки з німецьким перекладом на місці англійського; deHtml — переклад готового HTML (заготовка першого екрана, SSR).
// Переклади зберігаються в базі (settings 'site.i18n': {de: {фрагмент: [англійський оригінал, німецький]}}) і правляться в адмінці «Переклади».
// Стартові значення — у коді (_de_data.js, _de_ui.js, rtDeMeta); deSync додає в базу нові фрагменти, не чіпаючи вже збережених перекладів.
import { SITE_DEF } from './_site.js';
import { DE_POSTS, DE_PRODS, DE_FAQS } from './_de_data.js';
import { DE_UI } from './_de_ui.js';
import { rtDeMeta } from './_routes.js';

/* Німецька ще не опублікована: сторінки /de/… відкриваються за прямим посиланням (для перегляду),
   але закриті від індексації, без hreflang і sitemap, а кнопки DE немає в селекторі мови. Після запуску — true. */
export const DE_PUBLIC = true;

const arr = (a, d) => (Array.isArray(a) && a.length ? a : d);
const two = (a) => (Array.isArray(a) ? a : [a, a]);
const h32 = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
const fqKey = (q) => 'fq|' + h32(String(q || ''));
const PAGES = ['home', 'catalog', 'cat_rebar', 'cat_form', 'oem', 'srv0', 'srv1', 'srv2', 'about', 'delivery', 'contacts', 'faq', 'blog', 'pdf', 'pdfm', '404'];
const isCta = (b) => Array.isArray(b) && b[0] === 'cta' && typeof b[1] === 'string';
const ctaObj = (s) => { try { return JSON.parse(s); } catch (_) { return null; } };

/* Усі фрагменти для перекладу з поточних даних сайту: ключ → [англійський оригінал, стандартний німецький переклад з коду] */
export function deFrags(Z, enMeta) {
  const F = {};
  const put = (k, src, de) => { if (typeof src === 'string' && src.trim()) F[k] = [src, de || ''];};
  for (const p of arr(Z.prods, SITE_DEF.prods)) {
    if (!p || p.id == null) continue; const x = DE_PRODS[p.id] || {}, k = 'pr|' + p.id + '|';
    put(k + 'n', p.n && p.n.en, x.n); put(k + 'd', p.d && p.d.en, x.d);
    (p.sp || []).forEach((r, i) => { if (!Array.isArray(r)) return; const xs = (x.sp || [])[i] || []; put(k + 'sp|' + i + '|0', r[1], xs[0]); put(k + 'sp|' + i + '|1', r[3], xs[1]); });
  }
  for (const f of arr(Z.faqs, SITE_DEF.faqs)) {
    if (!f || !f.q || !f.q.en) continue; const x = DE_FAQS[f.q.en] || [], k = fqKey(f.q.en) + '|';
    put(k + 'q', f.q.en, x[0]); put(k + 'a', f.a && f.a.en, x[1]);
  }
  for (const p of arr(Z.posts, SITE_DEF.posts)) {
    if (!p || p.id == null) continue; const x = DE_POSTS[p.id] || {}, k = 'po|' + p.id + '|';
    put(k + 't', two(p.t)[1], x.t); put(k + 'e', two(p.e)[1], x.e); put(k + 'tag', two(p.tag)[1], x.tag);
    const sm = Z.seo && Z.seo.meta && Z.seo.meta['b' + p.id] && Z.seo.meta['b' + p.id].en;
    put(k + 'mt', (sm && sm.t) || two(p.t)[1] + ' | PLASTIZA', x.mt || (x.t ? x.t + ' | PLASTIZA' : '')); put(k + 'md', (sm && sm.d) || two(p.e)[1], x.md);
    const B = two(p.b)[1], XB = x.b || [];
    (Array.isArray(B) ? B : []).forEach((b, i) => {
      if (!Array.isArray(b)) return; const xb = Array.isArray(XB[i]) && XB[i][0] === b[0] ? XB[i] : [];
      if (isCta(b)) {
        const o = ctaObj(b[1]), xo = (typeof xb[1] === 'string' && ctaObj(xb[1])) || {}; if (!o) return;
        put(k + 'b|' + i + '|t', o.t, xo.t); put(k + 'b|' + i + '|d', o.d, xo.d);
        (o.b || []).forEach((bt, j) => put(k + 'b|' + i + '|b' + j, Array.isArray(bt) ? bt[0] : '', ((xo.b || [])[j] || [])[0]));
      } else for (let j = 1; j < b.length; j++) put(k + 'b|' + i + '|' + j, b[j], typeof xb[j] === 'string' ? xb[j] : '');
    });
  }
  const DM = rtDeMeta();
  for (const pk of PAGES) {
    const dm = DM[pk] || []; const sm = Z.seo && Z.seo.meta && Z.seo.meta[pk] && Z.seo.meta[pk].en;
    let en = { t: '', d: '' }; try { en = (enMeta && enMeta(pk)) || en; } catch (_) {}
    put('pm|' + pk + '|t', (sm && sm.t) || en.t, dm[0]); put('pm|' + pk + '|d', (sm && sm.d) || en.d, dm[1]);
  }
  for (const k in DE_UI) put('ui|' + k, k, DE_UI[k]);
  return F;
}

/* Звірка бази з даними сайту: нові фрагменти додаються (зі стандартним перекладом), змінений оригінал оновлюється,
   переклади з адмінки не чіпаємо. Повертає нове значення або null, якщо змін немає. */
/* hk — короткий відбиток стандартного перекладу: третій елемент запису [en, de, hk]. Якщо збережений переклад
   досі дорівнює стандартному (відбиток збігається), а стандартний у коді змінився — оновлюємо; правки з адмінки лишаються.
   DE_FIX — ключі, чий стандартний переклад виправлено після запуску: застосовуються один раз (версія fv). */
const hk = (s) => { let h = 5381; s = String(s || ''); for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
export const DE_FIX = { v: 1, keys: ["ui|Rebar spacer delivery across Ukraine and to Europe", "ui|UA + EU", "ui|Europe", "ui|To Europe", "ui|pcs — minimum pack size", "ui|pcs minimum pack", "ui|orders completed"] };
export function deSync(stored, Z, enMeta) {
  const S = stored && typeof stored === 'object' ? stored : {}, cur = (S.de && typeof S.de === 'object') ? S.de : {};
  const F = deFrags(Z, enMeta), out = {}; let ch = !S.de;
  const fix = (S.fv || 0) < DE_FIX.v ? new Set(DE_FIX.keys) : null; if (fix) ch = true;
  for (const k in F) {
    const c = cur[k], d = F[k][1] || '';
    if (!Array.isArray(c)) { out[k] = d ? [F[k][0], d, hk(d)] : F[k]; ch = true; continue; }
    let de = c[1] || d, h = c[2];
    if (d && de !== d && ((fix && fix.has(k)) || (h && hk(c[1]) === h))) de = d;
    if (de && de === d) h = hk(d);
    if (c[0] !== F[k][0] || de !== (c[1] || '') || h !== c[2]) ch = true;
    out[k] = h ? [F[k][0], de, h] : [F[k][0], de];
  }
  for (const k in cur) if (!(k in F)) { if (k.startsWith('ui|') && Array.isArray(cur[k])) out[k] = cur[k]; else ch = true; }
  return ch ? { ...S, v: 1, fv: Math.max(S.fv || 0, DE_FIX.v), de: out } : null;
}

/* активний словник інтерфейсу (на час однієї відповіді) */
let DICT = {}, PATS = new Map(), HKEYS = null;
export function deUse(I) {
  DICT = {}; PATS = new Map(); HKEYS = null;
  const src = I && typeof I === 'object' ? I : null;
  const each = (f) => { if (src) { for (const k in src) if (k.startsWith('ui|') && Array.isArray(src[k]) && src[k][1]) f(k.slice(3), src[k][1]); } else for (const k in DE_UI) if (DE_UI[k]) f(k, DE_UI[k]); };
  each((k, v) => { if (/\{\d+\}/.test(k)) PATS.set(k, v); else DICT[k] = v; });
}
export function deClient() { const P = {}; PATS.forEach((v, k) => (P[k] = v)); return { D: DICT, P }; }

export function deData(Z, I) {
  const z = { ...Z };
  const g = (k, def) => { const c = I && I[k]; const v = Array.isArray(c) ? c[1] : def; return v && String(v).trim() ? v : null; };
  z.prods = arr(Z.prods, SITE_DEF.prods).map((p) => {
    if (!p || p.id == null) return p; const x = DE_PRODS[p.id] || {}, k = 'pr|' + p.id + '|';
    const o = { ...p }, n = g(k + 'n', x.n), d = g(k + 'd', x.d);
    if (n) o.n = { ...(p.n || {}), en: n }; if (d) o.d = { ...(p.d || {}), en: d };
    if (Array.isArray(p.sp)) o.sp = p.sp.map((r, i) => { if (!Array.isArray(r) || r.length < 4) return r; const xs = (x.sp || [])[i] || []; return [r[0], g(k + 'sp|' + i + '|0', xs[0]) || r[1], r[2], g(k + 'sp|' + i + '|1', xs[1]) || r[3]]; });
    return o;
  });
  const meta = {}, seo = Z.seo || {};
  for (const mk in (seo.meta || {})) { const m = { ...seo.meta[mk] }; delete m.en; meta[mk] = m; }
  z.posts = arr(Z.posts, SITE_DEF.posts).map((p) => {
    if (!p || p.id == null) return p; const x = DE_POSTS[p.id] || {}, k = 'po|' + p.id + '|';
    const B = two(p.b)[1], XB = x.b || [];
    const b = (Array.isArray(B) ? B : []).map((bl, i) => {
      if (!Array.isArray(bl)) return bl; const xb = Array.isArray(XB[i]) && XB[i][0] === bl[0] ? XB[i] : [];
      if (isCta(bl)) {
        const o = ctaObj(bl[1]), xo = (typeof xb[1] === 'string' && ctaObj(xb[1])) || {}; if (!o) return bl;
        const r = { ...o, t: g(k + 'b|' + i + '|t', xo.t) || o.t, d: g(k + 'b|' + i + '|d', xo.d) || o.d };
        if (Array.isArray(o.b)) r.b = o.b.map((bt, j) => { if (!Array.isArray(bt)) return bt; const xt = (xo.b || [])[j]; const rest = Array.isArray(xt) && xt[1] === bt[1] && xt.length === bt.length ? xt.slice(1) : bt.slice(1); return [g(k + 'b|' + i + '|b' + j, Array.isArray(xt) ? xt[0] : '') || bt[0], ...rest]; });
        return [bl[0], JSON.stringify(r)];
      }
      return bl.map((v, j) => (j && typeof v === 'string' ? g(k + 'b|' + i + '|' + j, typeof xb[j] === 'string' ? xb[j] : '') || v : v));
    });
    const mt = g(k + 'mt', x.mt), md = g(k + 'md', x.md);
    if (mt || md) meta['b' + p.id] = { ...(meta['b' + p.id] || {}), en: { t: mt || '', d: md || '' } };
    return { ...p, t: [two(p.t)[0], g(k + 't', x.t) || two(p.t)[1]], e: [two(p.e)[0], g(k + 'e', x.e) || two(p.e)[1]], tag: [two(p.tag)[0], g(k + 'tag', x.tag) || two(p.tag)[1]], b: [two(p.b)[0], b] };
  });
  z.faqs = arr(Z.faqs, SITE_DEF.faqs).map((f) => {
    if (!f || !f.q || !f.q.en) return f; const x = DE_FAQS[f.q.en] || [], k = fqKey(f.q.en) + '|';
    const q = g(k + 'q', x[0]), a = g(k + 'a', x[1]);
    return { ...f, q: { ...f.q, en: q || f.q.en }, a: { ...(f.a || {}), en: a || (f.a && f.a.en) } };
  });
  if (I) { const DM = rtDeMeta(); for (const pk of PAGES) { const t = g('pm|' + pk + '|t', (DM[pk] || [])[0]), d = g('pm|' + pk + '|d', (DM[pk] || [])[1]); if (t || d) meta[pk] = { ...(meta[pk] || {}), en: { t: t || '', d: d || '' } }; } }
  z.seo = { ...seo, meta };
  /* правки англійських текстів сторінок в адмінці не переносимо: німецька йде через словник інтерфейсу */
  if (Z.texts) { const T = Z.texts.T ? { ...Z.texts.T, en: {} } : undefined; z.texts = { ...Z.texts, en: {}, ...(T ? { T } : {}) }; }
  return z;
}

/* ---------- переклад HTML на сервері (той самий словник, що й у браузері) ---------- */
const unesc = (s) => s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (a, c) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: '\u00a0' }[c]));
const escT = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escA = (s) => escT(s).replace(/"/g, '&quot;');
const NUM = /\d+(?:[.,]\d+)*/g;
/* рядок з числами: шаблон {0}, {1}… → німецький шаблон з тими ж числами */
export function deStr(s) {
  if (s == null) return s;
  const t = String(s), k = t.trim();
  if (!k || !/[A-Za-z]/.test(k)) return t;
  let v = DICT[k];
  if (v == null && /\d/.test(k)) {
    const n = []; let i = 0;
    const key = k.replace(NUM, (m) => { n.push(m); return '{' + (i++) + '}'; });
    const p = PATS.get(key);
    if (p != null) v = p.replace(/\{(\d+)\}/g, (a, j) => (n[+j] != null ? n[+j] : a));
  }
  if (v == null) return t;
  return t.slice(0, t.indexOf(k)) + v + t.slice(t.indexOf(k) + k.length);
}
export function deHtml(html) {
  if (!html) return html;
  let h = String(html);
  /* блоки з вкладеними тегами (<b>, <a>…) — цілим рядком */
  if (!HKEYS) HKEYS = Object.keys(DICT).filter((k) => k.indexOf('<') > -1).sort((a, b) => b.length - a.length);
  for (const k of HKEYS) if (h.indexOf(k) > -1) h = h.split(k).join(DICT[k]);
  /* текстові вузли */
  h = h.replace(/>([^<>]+)</g, (a, t) => { if (!/[A-Za-z]/.test(t)) return a; const u = unesc(t), v = deStr(u); return v === u ? a : '>' + escT(v) + '<'; });
  /* атрибути */
  h = h.replace(/\s(aria-label|placeholder|title|alt|data-ph|content)="([^"]*)"/g, (a, n, t) => { if (!/[A-Za-z]/.test(t)) return a; const u = unesc(t), v = deStr(u); return v === u ? a : ` ${n}="${escA(v)}"`; });
  return h;
}
/* JSON-LD: перекладаємо рядкові значення */
export function deJson(o) {
  if (typeof o === 'string') return deStr(o);
  if (Array.isArray(o)) return o.map(deJson);
  if (o && typeof o === 'object') { const r = {}; for (const k in o) r[k] = /^(@|url|item|image|logo|sameAs|telephone|email|price|priceCurrency|availability|itemCondition|sku|datePublished|dateModified|@id)$/.test(k) ? o[k] : deJson(o[k]); return r; }
  return o;
}
