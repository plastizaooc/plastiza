// Сторінки сайту: SEO-адреси (UA без префікса, EN — /en/…), мета-теги під кожну сторінку,
// дані з адмінки (window.PZ_DATA) і базовий HTML для пошукових систем ще до запуску JS.
// Також: /sitemap.xml (?sitemap=1), JSON для превʼю (?json=1), редіректи з адмінки.
import { SHELL } from './_shell.js';
import { rtParse, rtIndex, rtPath, rtPathX, rtMeta, rtAll, rtKey, rtPageNames, rtFromKey, rtProdKw } from './_routes.js';
import { deData, deHtml, deJson, deSync, deUse, deClient, DE_PUBLIC } from './_de.js';
import { SITE_DEF } from './_site.js';
import { BLOG3 } from './_blog3.js';
import { BLOG4, BLOG4_DATES } from './_blog4.js';
import { BLOG5 } from './_blog5.js';
import { blog6Post, blog6Seo } from './_blog6.js';
import { BLOG7, BLOG7_META } from './_blog7.js';
import { BLOG8, BLOG8_META } from './_blog8.js';
import { PRE, PRE_T, PRE_D } from './_pre.js';
import { LQ } from './_lq.js';
import { CR_T, CR_X, CR_P } from './_crit.js';
/* критичні стилі сторінки: лише правила, які потрібні її першому екрану */
const CRC = new Map();
function critCss(key) {
  if (CRC.has(key)) return CRC.get(key); const rg = CR_P[key]; if (!rg) return '';
  const on = new Uint8Array(CR_X.length); for (const [a, b] of rg) for (let i = a; i <= b; i++) on[i] = 1;
  const emit = (list) => list.map((n) => typeof n === 'number' ? (on[n] ? CR_X[n] : '') : ((x) => x ? n.h + '{' + x + '}' : '')(emit(n.k))).join('');
  const css = emit(CR_T); CRC.set(key, css); return css;
}
import { sql, hasDb } from './_db.js';
import { KM_CRIT } from './_kmcrit.js';
import { SH_CRIT } from './_shcrit.js';

const INDEXING = process.env.SITE_INDEXING !== '0'; // індексацію відкрито 26.11.2026; SITE_INDEXING=0 — закрити
const ORIGIN = () => (process.env.SITE_URL || 'https://plastiza.org').replace(/\/$/, '');
const KEYS = { 'site.prods': 'prods', 'site.posts': 'posts', 'site.faqs': 'faqs', 'site.tick': 'tick', 'site.contacts': 'contacts', 'site.seo': 'seo', 'site.texts': 'texts' };

let cache = { at: 0, rows: null };
async function loadDb() {
  if (!hasDb()) return {};
  if (cache.rows && Date.now() - cache.at < 10000) return cache.rows;
  try {
    const r = await sql(`SELECT key, value FROM settings WHERE key LIKE 'site.%' OR key = 'redirects'`);
    const o = {}; r.forEach((x) => (o[x.key] = x.value));
    if (Array.isArray(o['site.posts']) && !o['site.blog3']) {
      try {
        const ps = o['site.posts'].map((p) => { const x = p && BLOG3[p.id]; if (!x) return p; const n = { ...p, t: x.t, e: x.e, b: x.b }; delete n.min; return n; });
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.posts', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(ps)]);
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.blog3', 'true'::jsonb, now()) ON CONFLICT (key) DO NOTHING`);
        o['site.posts'] = ps; o['site.blog3'] = true;
      } catch (e) { console.error('blog3', e); }
    }
    if (Array.isArray(o['site.posts']) && !o['site.blog4']) {
      try {
        const ps = o['site.posts'].map((p) => (p && BLOG4_DATES[p.id] ? { ...p, date: BLOG4_DATES[p.id] } : p));
        BLOG4.forEach((n) => { if (!ps.some((p) => p && String(p.id) === String(n.id))) ps.push(n); });
        ps.sort((a, b) => String(b && b.date).localeCompare(String(a && a.date)));
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.posts', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(ps)]);
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.blog4', 'true'::jsonb, now()) ON CONFLICT (key) DO NOTHING`);
        o['site.posts'] = ps; o['site.blog4'] = true;
      } catch (e) { console.error('blog4', e); }
    }
    if (Array.isArray(o['site.posts']) && o['site.blog4'] && !o['site.blog5']) {
      try {
        const ps = o['site.posts'].slice();
        BLOG5.forEach((n) => { if (!ps.some((p) => p && String(p.id) === String(n.id))) ps.push(n); });
        ps.sort((a, b) => String(b && b.date).localeCompare(String(a && a.date)));
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.posts', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(ps)]);
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.blog5', 'true'::jsonb, now()) ON CONFLICT (key) DO NOTHING`);
        o['site.posts'] = ps; o['site.blog5'] = true;
      } catch (e) { console.error('blog5', e); }
    }
    if (Array.isArray(o['site.posts']) && o['site.blog5'] && !o['site.blog6']) {
      try {
        const ps = o['site.posts'].map(blog6Post), seo = blog6Seo(o['site.seo']);
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.posts', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(ps)]);
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.seo', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(seo)]);
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.blog6', 'true'::jsonb, now()) ON CONFLICT (key) DO NOTHING`);
        o['site.posts'] = ps; o['site.seo'] = seo; o['site.blog6'] = true;
      } catch (e) { console.error('blog6', e); }
    }
    if (Array.isArray(o['site.posts']) && o['site.blog6'] && !o['site.blog7']) {
      try {
        const ps = o['site.posts'].slice();
        BLOG7.forEach((n) => { if (!ps.some((p) => p && String(p.id) === String(n.id))) ps.push(n); });
        ps.sort((a, b) => String(b && b.date).localeCompare(String(a && a.date)));
        const seo = o['site.seo'] && typeof o['site.seo'] === 'object' ? { ...o['site.seo'] } : {}; seo.meta = { ...(seo.meta || {}) };
        for (const id in BLOG7_META) { const k = 'b' + id; if (!seo.meta[k]) seo.meta[k] = { uk: { t: '', d: BLOG7_META[id][0] }, en: { t: '', d: BLOG7_META[id][1] } }; }
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.posts', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(ps)]);
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.seo', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(seo)]);
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.blog7', 'true'::jsonb, now()) ON CONFLICT (key) DO NOTHING`);
        o['site.posts'] = ps; o['site.seo'] = seo; o['site.blog7'] = true;
      } catch (e) { console.error('blog7', e); }
    }
    if (Array.isArray(o['site.posts']) && o['site.blog7'] && !o['site.blog8']) {
      try {
        const ps = o['site.posts'].slice();
        BLOG8.forEach((n) => { if (!ps.some((p) => p && String(p.id) === String(n.id))) ps.push(n); });
        ps.sort((a, b) => String(b && b.date).localeCompare(String(a && a.date)));
        const seo = o['site.seo'] && typeof o['site.seo'] === 'object' ? { ...o['site.seo'] } : {}; seo.meta = { ...(seo.meta || {}) };
        for (const id in BLOG8_META) { const k = 'b' + id; if (!seo.meta[k]) seo.meta[k] = { uk: { t: '', d: BLOG8_META[id][0] }, en: { t: '', d: BLOG8_META[id][1] } }; }
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.posts', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(ps)]);
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.seo', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(seo)]);
        await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.blog8', 'true'::jsonb, now()) ON CONFLICT (key) DO NOTHING`);
        o['site.posts'] = ps; o['site.seo'] = seo; o['site.blog8'] = true;
      } catch (e) { console.error('blog8', e); }
    }
    /* переклади (німецька): нові фрагменти сайту — у базу, щоб адмінка «Переклади» бачила все й рахувала прогрес */
    try {
      const Zs = pzOf(o), Ds = dataFor(Zs);
      const enMeta = (pk) => { const f = globalThis.PZDE; globalThis.PZDE = 0; try { return rtMeta(rtFromKey(pk) || { p: pk }, 'en', Ds); } finally { globalThis.PZDE = f; } };
      const nv = deSync(o['site.i18n'], Zs, enMeta);
      if (nv) { await sql(`INSERT INTO settings(key, value, updated_at) VALUES('site.i18n', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(nv)]); o['site.i18n'] = nv; }
    } catch (e) { console.error('i18n', e); }
    cache = { at: Date.now(), rows: o };
    return o;
  } catch (e) { console.error('page db', e); return cache.rows || {}; }
}
const pzOf = (rows) => { const Z = {}; for (const k in KEYS) if (rows[k] != null) Z[KEYS[k]] = rows[k]; return Z; };
function dataFor(Z) {
  const prods = (Array.isArray(Z.prods) && Z.prods.length ? Z.prods : SITE_DEF.prods).filter((p) => p && p.on !== false && Array.isArray(p.v) && p.v.length);
  const posts = (Array.isArray(Z.posts) ? Z.posts : SITE_DEF.posts).filter((p) => p && p.st !== 'draft');
  const faqs = (Array.isArray(Z.faqs) && Z.faqs.length ? Z.faqs : SITE_DEF.faqs).filter((f) => f && f.on !== false);
  return { prods, posts, faqs, slugs: (Z.seo && Z.seo.slugs) || {}, seo: (Z.seo && Z.seo.meta) || {} };
}

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strip = (s) => String(s ?? '').replace(/<[^>]+>/g, '');
const safeHtml = (s) => String(s ?? '').replace(/<\/?(script|iframe|object|embed|style)[^>]*>/gi, '').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');

function ssr(m, L, D) {
  const u = L !== 'en', i = u ? 0 : 1, a = (R, t) => `<a href="${esc(rtPath(R, L, D))}">${esc(t)}</a>`, N = rtPageNames();
  const nav = `<nav class="ssr-nav" aria-label="${u ? 'Розділи сайту' : 'Site sections'}"><ul>${['home', 'catalog', 'cat_rebar', 'cat_form', 'oem', 'srv0', 'srv1', 'srv2', 'about', 'delivery', 'contacts', 'faq', 'blog'].map((k) => `<li>${a(k === 'home' ? { p: 'home' } : k === 'catalog' ? { p: 'catalog', a: 'all' } : k === 'cat_rebar' ? { p: 'catalog', a: 'rebar' } : k === 'cat_form' ? { p: 'catalog', a: 'form' } : /^srv/.test(k) ? { p: 'soon', a: k.slice(3) } : { p: k }, N[k][i])}</li>`).join('')}</ul></nav>`;
  const meta = rtMeta(m.R, L, D), h1 = meta.t.replace(/\s*\|\s*PLASTIZA$/, '');
  let body = '';
  const k = m.k;
  if (/^p\d+-\d+$/.test(k)) {
    const [id, vi] = k.slice(1).split('-').map(Number), p = D.prods.find((x) => x.id == id);
    if (p) {
      const nm = p.n[L] || p.n.uk, un = p.u === 'm' ? (u ? 'м' : 'm') : (u ? 'шт' : 'pc'), sz = (v) => (Array.isArray(v[0]) ? v[0][i] : v[0]);
      body = `<h1>${esc(nm)} ${esc(sz(p.v[vi]))}</h1><p>${esc((p.d && (p.d[L] || p.d.uk)) || '')}</p>
<h2>${u ? 'Ціни та фасування' : 'Prices and packs'}</h2><ul>${p.v.map((v, j) => `<li>${a({ p: 'product', a: p.id + '-' + j }, `${nm} ${sz(v)}`)} — ${esc(String(v[1]).replace('.', u ? ',' : '.'))} ${u ? 'грн' : 'UAH'}/${un}, ${esc(v[2] || '—')} ${un} ${u ? 'в упаковці' : 'per pack'}</li>`).join('')}</ul>
${(p.sp || []).length ? `<h2>${u ? 'Характеристики' : 'Specifications'}</h2><dl>${p.sp.map((s) => `<dt>${esc(s[u ? 0 : 1])}</dt><dd>${esc(s[u ? 2 : 3])}</dd>`).join('')}</dl>` : ''}`;
    }
  } else if (k[0] === 'b' && k !== 'blog') {
    const po = D.posts.find((x) => String(x.id) === String(m.R.a));
    if (po) body = `<article><h1>${esc(po.t[i] || po.t[0])}</h1><p><time datetime="${esc(po.date)}">${esc(po.date)}</time></p><p>${esc(po.e[i] || po.e[0])}</p>${((po.b && (po.b[i] && po.b[i].length ? po.b[i] : po.b[0])) || []).map(([tg, tx]) => (/^(p|h2|h3|h4|ul|ol|blockquote|figure)$/.test(tg) ? `<${tg}>${safeHtml(tx)}</${tg}>` : '')).join('')}</article>`;
  } else if (k === 'catalog' || k === 'cat_rebar' || k === 'cat_form') {
    const c = k === 'cat_rebar' ? 'rebar' : k === 'cat_form' ? 'form' : null;
    body = `<h1>${esc(h1)}</h1><p>${esc(meta.d)}</p>${D.prods.filter((p) => !c || p.cat === c).map((p) => `<section><h2>${a({ p: 'product', a: p.id + '-0' }, p.n[L] || p.n.uk)}</h2><p>${esc((p.d && (p.d[L] || p.d.uk)) || '')}</p></section>`).join('')}`;
  } else if (k === 'blog') {
    body = `<h1>${esc(h1)}</h1><p>${esc(meta.d)}</p>${D.posts.map((p) => `<article><h2>${a({ p: 'post', a: String(p.id) }, p.t[i] || p.t[0])}</h2><p>${esc(p.e[i] || p.e[0])}</p></article>`).join('')}`;
  } else if (k === 'faq') {
    body = `<h1>${esc(h1)}</h1>${D.faqs.map((f) => `<h2>${esc((f.q && (f.q[L] || f.q.uk)) || '')}</h2><p>${esc(strip((f.a && (f.a[L] || f.a.uk)) || ''))}</p>`).join('')}`;
  } else if (k === 'home' || k === 'oem') {
    const SV = u ? ['Лиття пластикових виробів', 'Виготовлення пресформ', 'Комплектація будівельних об’єктів'] : ['Plastic injection molding', 'Mold making', 'Construction site supply'];
    const hs = k === 'oem' ? 'h2' : 'h3';
    body = `<h1>${esc(h1)}</h1><p>${esc(meta.d)}</p>${k === 'home' ? `<h2>${u ? 'Послуги виробництва' : 'Manufacturing services'}</h2>` : ''}${SV.map((t, j) => `<${hs}>${a({ p: 'soon', a: j }, t)}</${hs}>`).join('')}${k === 'home' ? `<h2>${u ? 'Продукція' : 'Products'}</h2>${D.prods.map((p) => `<h3>${a({ p: 'product', a: p.id + '-0' }, p.n[L] || p.n.uk)}</h3>`).join('')}<h2>${u ? 'Блог' : 'Blog'}</h2>${D.posts.map((p) => `<h3>${a({ p: 'post', a: String(p.id) }, p.t[i] || p.t[0])}</h3>`).join('')}` : ''}`;
  } else {
    body = `<h1>${esc(h1)}</h1><p>${esc(meta.d)}</p>`;
  }
  return `<div class="ssr wrap">${body}${nav}</div>`;
}

/* SEO статей: обкладинка для соцмереж (1200×630), розмітка статті, хлібних крихт і FAQ для пошуковиків */
const OGJ = new Set('armuvannia-perekryttia,armuvannia-stiazhky,detali-za-zrazkom,fiksator-zirochka-stiny,fiksatory-armatury-optom,fiksatory-fundamentna-plyta,komplektatsiia-obiekta,kontraktne-lyttia-plastyku,kontraktne-vyrobnytstvo,lyttia-malymy-partiiamy,lyttia-plastyku-lviv,plastykovi-fiksatory,plastykovi-korpusy,remont-presform,rozrakhunok-fiksatoriv,strichkovyi-fundament,vyhotovlennia-presform,zamina-importnykh-detalei'.split(','));
const postOf = (m, D) => (m && m.k && m.k[0] === 'b' && m.k !== 'blog' && m.R ? D.posts.find((x) => String(x.id) === String(m.R.a)) || null : null);
function ogImg(po, origin) {
  const s = typeof po.img === 'string' ? po.img : '';
  if (/^https:\/\/images\.pexels\.com\/photos\/\d+\//.test(s)) return s.split('?')[0] + '?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=630';
  const mm = s.match(/^\/assets\/img\/blog\/([a-z0-9-]+)\.webp$/);
  if (mm && OGJ.has(mm[1])) return origin + '/assets/img/blog/og/' + mm[1] + '.jpg';
  if (/^https:\/\//.test(s)) return s;
  return origin + '/assets/img/og-cover.jpg';
}
function postLd(po, L, D, origin, here) {
  const i = L === 'en' ? 1 : 0, u = !i, t = strip(po.t[i] || po.t[0]), d = strip(po.e[i] || po.e[0]);
  const org = { '@type': 'Organization', name: 'PLASTIZA', url: origin + '/', logo: { '@type': 'ImageObject', url: origin + '/assets/icons/icon-512.png' } };
  const out = [{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: t.slice(0, 110), description: d, image: [ogImg(po, origin)], datePublished: po.date, dateModified: po.upd || po.date, inLanguage: u ? 'uk-UA' : 'en', mainEntityOfPage: { '@type': 'WebPage', '@id': here }, author: org, publisher: org, articleSection: Array.isArray(po.tag) ? po.tag[i] || po.tag[0] : undefined },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[u ? 'Головна' : 'Home', origin + rtPath(rtFromKey('home'), L, D)], [u ? 'Блог' : 'Blog', origin + rtPath(rtFromKey('blog'), L, D)], [t, here]].map(([n, it], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item: it })) }];
  const b = (po.b && (po.b[i] && po.b[i].length ? po.b[i] : po.b[0])) || [];
  const f = b.findIndex((x) => Array.isArray(x) && x[0] === 'h2' && /Часті питання|FAQ|Frequently/i.test(strip(x[1])));
  if (f >= 0) {
    const qa = [];
    for (let j = f + 1; j < b.length && b[j][0] !== 'h2'; j++) if (b[j][0] === 'h3' && b[j + 1] && b[j + 1][0] === 'p') qa.push({ '@type': 'Question', name: strip(b[j][1]), acceptedAnswer: { '@type': 'Answer', text: strip(b[j + 1][1]) } });
    if (qa.length >= 2) out.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa });
  }
  return out.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
}

/* розмітка schema.org для головної, послуг і товарів (пошук Google і ШІ-пошук) */
function pageLd(m, L, D, origin, here) {
  const u = L !== 'en', i = u ? 0 : 1, k = m.k, out = [], c = D.contacts || {}, home = origin + rtPath(rtFromKey('home'), L, D);
  const tel = (c.phones || []).map((x) => '+' + String(x).replace(/\D/g, ''));
  const bc = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, it], j) => ({ '@type': 'ListItem', position: j + 1, name: n, item: it })) });
  const org = { '@type': 'Organization', '@id': origin + '/#org', name: u ? 'ТОВ «Пластіза»' : 'PLASTIZA LLC', alternateName: 'PLASTIZA', url: origin + '/' };
  if (k === 'home') {
    const addr = (c.addr || []).map((a) => { const mm = String(a.uk || '').match(/^(\d{5}),\s*м\.\s*([^,]+),\s*(.+)$/); return mm ? { '@type': 'PostalAddress', streetAddress: mm[3], addressLocality: mm[2], postalCode: mm[1], addressCountry: 'UA' } : null; }).filter(Boolean);
    out.push({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': origin + '/#website', url: home, name: 'PLASTIZA', inLanguage: u ? 'uk-UA' : 'en', publisher: { '@id': origin + '/#org' } });
    out.push({ '@context': 'https://schema.org', '@type': ['Organization', 'LocalBusiness'], '@id': origin + '/#org', name: org.name, legalName: 'ТОВ «Пластіза»', alternateName: 'PLASTIZA', url: origin + '/', logo: origin + '/assets/icons/icon-512.png', image: origin + '/assets/img/og-cover.jpg',
      description: u ? 'Український виробник пластикових деталей: фіксатори арматури, елементи опалубки, лиття пластику під тиском на замовлення та виготовлення пресформ. Власне виробництво у Львові.' : 'Ukrainian manufacturer of plastic parts: rebar spacers, formwork accessories, custom plastic injection molding and mold making. In-house production in Lviv.',
      email: c.email || undefined, telephone: tel[0], contactPoint: tel.map((t) => ({ '@type': 'ContactPoint', telephone: t, contactType: 'sales', availableLanguage: ['uk', 'en'] })),
      address: addr.length ? addr : undefined, identifier: c.edrpou ? { '@type': 'PropertyValue', propertyID: u ? 'ЄДРПОУ' : 'EDRPOU', value: String(c.edrpou) } : undefined,
      openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
      areaServed: [{ '@type': 'Country', name: u ? 'Україна' : 'Ukraine' }, { '@type': 'Place', name: u ? 'Європейський Союз' : 'European Union' }],
      knowsAbout: u ? ['виробництво пластикових деталей', 'виробництво пластмасових виробів', 'лиття пластику під тиском', 'лиття пластмас під тиском', 'контрактне виробництво пластикових виробів', 'виготовлення пресформ', 'ремонт пресформ', 'фіксатори арматури', 'фіксатори захисного шару бетону', 'комплектуючі для опалубки', 'поліпропілен (PP)', 'поліетилен (PE)', 'ABS'] : ['plastic parts manufacturing', 'plastic injection molding', 'contract plastic manufacturing', 'mold making', 'mold repair', 'rebar spacers', 'concrete cover spacers', 'formwork accessories', 'polypropylene (PP)', 'polyethylene (PE)', 'ABS'] });
  }
  const SRV = { oem: [u ? 'Лиття пластику та виготовлення пресформ' : 'Plastic injection molding and mold making', 'Manufacturing', u ? ['Контрактне виробництво пластикових виробів', 'Виготовлення пластикових виробів на замовлення'] : ['Contract plastic manufacturing', 'OEM plastic parts']], srv0: [u ? 'Лиття пластику під тиском на замовлення' : 'Custom plastic injection molding', 'Plastic injection molding', u ? ['Лиття пластмас під тиском', 'Виготовлення пластикових деталей за кресленням', 'Лиття пластикових виробів малими партіями і серійно'] : ['Plastic parts from drawings', 'Low-volume injection molding']], srv1: [u ? 'Виготовлення пресформ для лиття пластику' : 'Injection mold making', 'Mold making', u ? ['Виготовлення прес-форм', 'Проєктування пресформ', 'Ремонт і доопрацювання пресформ'] : ['Mold design and manufacturing', 'Mold repair']], srv2: [u ? 'Комплектація будівельних об’єктів' : 'Construction site supply', 'Construction supply', u ? ['Постачання будматеріалів на об’єкт'] : ['Construction materials supply']] };
  if (SRV[k]) {
    const meta = rtMeta(m.R, L, D), N = rtPageNames();
    out.push({ '@context': 'https://schema.org', '@type': 'Service', name: SRV[k][0], alternateName: SRV[k][2], serviceType: SRV[k][1], description: meta.d, url: here, provider: org, areaServed: [{ '@type': 'Country', name: u ? 'Україна' : 'Ukraine' }, { '@type': 'Place', name: u ? 'Європейський Союз' : 'European Union' }] });
    const tr = [[N.home[i], home]];
    if (k !== 'oem') tr.push([N.oem[i], origin + rtPath(rtFromKey('oem'), L, D)]);
    tr.push([N[k][i], here]);
    out.push(bc(tr));
  }
  if (/^p\d+-\d+$/.test(k)) {
    const [id, vi] = k.slice(1).split('-').map(Number), p = (D.prods || []).find((x) => x.id == id);
    if (p && p.v[vi]) {
      const v = p.v[vi], sz = Array.isArray(v[0]) ? v[0][i] : v[0], nm = (p.n[L] || p.n.uk) + ' ' + sz, pr = Number(String(v[1]).replace(',', '.'));
      const kw = rtProdKw(p.id, L), ld = { '@context': 'https://schema.org', '@type': 'Product', name: nm, description: (kw ? kw.charAt(0).toUpperCase() + kw.slice(1) + '. ' : '') + strip((p.d && (p.d[L] || p.d.uk)) || ''), image: [origin + prodImg(p.id, vi)], sku: 'PZ-' + p.id + '-' + vi, brand: { '@type': 'Brand', name: 'PLASTIZA' }, manufacturer: org, url: here,
        additionalProperty: (p.sp || []).map((s) => ({ '@type': 'PropertyValue', name: s[u ? 0 : 1], value: s[u ? 2 : 3] })) };
      if (pr > 0) ld.offers = { '@type': 'Offer', price: String(pr), priceCurrency: 'UAH', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', url: here, seller: org };
      out.push(ld);
      const cat = p.cat === 'form' ? 'cat_form' : 'cat_rebar', N = rtPageNames();
      out.push(bc([[N.home[i], home], [N[cat][i], origin + rtPath(rtFromKey(cat), L, D)], [nm, here]]));
    }
  }
  return out.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
}

// Фото товару для структурованих даних Google: той самий файл, що й на сторінці товару (js/app.js IMGV).
function prodImg(id, vi) {
  const b = { 1: ['nastyl', 5], 2: ['stiyka', 4], 3: ['zirochka', 7], 4: ['zashchipka', 1], 5: ['zasuvka', 1], 6: ['konus', 1], 7: ['korok-yalynka', 1], 8: ['korok', 1], 9: ['truba', 2] }[id] || ['nastyl', 1];
  return '/assets/img/products/' + b[0] + '-' + (vi < b[1] ? vi + 1 : 1) + '.webp';
}

/* адреса сторінки іншою мовою (для hreflang): у німецькій версії англійську рахуємо за англійськими даними */
let DE_ON = false, D_EN = null;
function altPath(R, l, D) { if (!DE_ON) return rtPathX(R, l, D); globalThis.PZDE = 0; try { return rtPathX(R, l, D_EN || D); } finally { globalThis.PZDE = 1; } }
function head(m, L, D, origin) {
  const meta = rtMeta(m.R, L, D), here = origin + rtPath(m.R, L, D);
  const alt = m.k === '404' ? '' : [['uk', 'uk'], ['en', 'en'], ...(DE_PUBLIC ? [['de', 'de']] : []), ['x-default', 'uk']].map(([hl, l]) => `<link rel="alternate" hreflang="${hl}" href="${esc(origin + altPath(m.R, l, D))}">`).join('\n');
  return `<title>${esc(meta.t)}</title>
<meta name="description" content="${esc(meta.d)}">
<meta name="google-site-verification" content="sK2QP8q2GfJXxoteN7eyVCbSYngD-Fa9siBJucCNZ5k">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-1P1X61KEVP"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-1P1X61KEVP');gtag('config','AW-18596455297');</script>
<script>(function(){try{var SS=window.sessionStorage,J=null,K='pzj';try{J=JSON.parse(SS.getItem(K)||'null')}catch(e){}function src(){var q=new URLSearchParams(location.search),r=document.referrer,h=''; if(q.get('gclid')||q.get('gbraid')||q.get('wbraid'))return 'Google Ads'; var us=q.get('utm_source');if(us)return ('utm: '+us+(q.get('utm_medium')?' / '+q.get('utm_medium'):'')).slice(0,60); if(!r)return 'Прямий захід'; try{h=new URL(r).hostname.replace(/^www\\./,'')}catch(e){return 'Прямий захід'} if(h===location.hostname.replace(/^www\\./,''))return 'Сайт (нова вкладка)'; var M=[[/google\\./,'Google (пошук)'],[/bing\\./,'Bing (пошук)'],[/duckduckgo\\./,'DuckDuckGo'],[/yahoo\\./,'Yahoo'],[/facebook\\.|fb\\.com/,'Facebook'],[/instagram\\./,'Instagram'],[/t\\.me|telegram\\./,'Telegram'],[/youtube\\./,'YouTube'],[/linkedin\\./,'LinkedIn'],[/prom\\.ua/,'Prom.ua'],[/chatgpt\\.com|openai\\./,'ChatGPT'],[/claude\\.ai/,'Claude']]; for(var i=0;i<M.length;i++)if(M[i][0].test(h))return M[i][1];return h.slice(0,60)}if(!J||!J.p){J={s:src(),t:Date.now(),p:[]}}function save(){try{SS.setItem(K,JSON.stringify(J))}catch(e){}}function nm(p){if(/^\\/(en\\/?)?$/.test(p))return p==='/'?'Головна':'Головна (EN)';var t=String(document.title||'').split(' | ')[0].split(' — ')[0].trim();return t.slice(0,80)}function rec(){var p=location.pathname;if(/^\\/admin/.test(p))return;var l=J.p[J.p.length-1];if(l&&l[0]===p)return;J.p.push([p,'']);if(J.p.length>20)J.p.splice(1,1);save(); var it=J.p[J.p.length-1];setTimeout(function(){if(J.p[J.p.length-1]===it&&location.pathname===p){it[1]=nm(p);save()}},900)}window.pzJourney=function(){return{s:J.s,p:J.p.slice(-20),m:Math.max(0,Math.round((Date.now()-J.t)/60000))}};var last='',f=1,hb=!navigator.webdriver&&!!navigator.sendBeacon;function hit(){var p=location.pathname;if(p===last||/^\\/admin/.test(p))return;last=p;var o={p:p,l:document.documentElement.lang==='en'?'en':'uk'};if(f){o.q=location.search;o.r=document.referrer;f=0}navigator.sendBeacon('/api/hit',new Blob([JSON.stringify(o)],{type:'text/plain'}))}function nav(){rec();if(hb)hit()}var ps=history.pushState;history.pushState=function(){var x=ps.apply(this,arguments);setTimeout(nav,0);return x};addEventListener('popstate',function(){setTimeout(nav,0)});nav();var F=window.fetch;window.fetch=function(u,o){try{if(/\\/api\\/lead(\\?|$)/.test(String(u&&u.url||u))&&o&&o.body){var j=window.pzJourney(); if(typeof FormData!=='undefined'&&o.body instanceof FormData){var d=JSON.parse(o.body.get('data')||'{}');d.journey=j;o.body.set('data',JSON.stringify(d))} else if(typeof o.body==='string'){var d2=JSON.parse(o.body);d2.journey=j;o.body=JSON.stringify(d2)}}}catch(e){}return F.apply(this,arguments)};}catch(e){}})()</script>
<script src="/js/track.js?v=${TRACK_V}" data-pixel="${META_PIXEL_ID}" data-consent="${META_CONSENT}" defer></script>
<meta name="robots" content="${INDEXING && m.k !== '404' && (DE_PUBLIC || !DE_ON) ? 'index, follow' : 'noindex, nofollow'}">
${m.k === 'faq' && D.faqs && D.faqs.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: D.faqs.map((f) => ({ '@type': 'Question', name: (f.q && (f.q[L] || f.q.uk)) || '', acceptedAnswer: { '@type': 'Answer', text: strip((f.a && (f.a[L] || f.a.uk)) || '') } })) }).replace(/</g, '\\u003c')}</script>` : ''}
${m.k === '404' ? '' : `<link rel="canonical" href="${esc(here)}">`}
${m.k === '404' ? '' : pageLd(m, L, D, origin, here)}
${alt}
${(() => { const po = postOf(m, D); return po ? postLd(po, L, D, origin, here) + `\n<meta property="article:published_time" content="${esc(po.date)}">` : ''; })()}
<meta property="og:locale" content="${DE_ON ? 'de_DE' : L === 'en' ? 'en_US' : 'uk_UA'}">
<meta property="og:title" content="${esc(meta.t)}">
<meta property="og:description" content="${esc(meta.d)}">
<meta property="og:url" content="${esc(here)}">`;
}

function sitemap(D, origin) {
  const x = rtAll(D).map((e) => {
    const LS = DE_PUBLIC ? ['uk', 'en', 'de'] : ['uk', 'en'];
    const alts = LS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(origin + rtPath(e.R, l, D))}"/>`).join('');
    const pr = e.k === 'home' ? '1.0' : /^p/.test(e.k) ? '0.8' : /^b/.test(e.k) && e.k !== 'blog' ? '0.6' : '0.7';
    const po = /^b\d/.test(e.k) ? D.posts.find((x) => 'b' + x.id === e.k) : null, lm = po && /^\d{4}-\d{2}-\d{2}$/.test(String(po.upd || po.date)) ? `<lastmod>${po.upd || po.date}</lastmod>` : '';
    return LS.map((l) => `<url><loc>${esc(origin + rtPath(e.R, l, D))}</loc>${lm}${alts}<priority>${pr}</priority></url>`).join('\n');
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${x}\n</urlset>\n`;
}

// Піксель Meta (Events Manager → набір даних «PLASTIZA сайт»). Порожній ID — піксель не завантажується, власна аналітика кліків працює.
// META_CONSENT: 'nonua' — банер cookie лише поза Україною, 'all' — банер для всіх, 'none' — без банера. Код — js/track.js.
const META_PIXEL_ID = '1454549069993594';
const META_CONSENT = 'nonua';
const TRACK_V = '202612172215';
const H_HTML = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, s-maxage=30, stale-while-revalidate=300' };
const J = (s) => JSON.stringify(s).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, (c) => '\\u' + c.charCodeAt(0).toString(16));


/* Перший екран сторінки — готова розмітка (знята під час збірки), показується одразу, ще до завантаження скрипта.
   Скрипт сайту потім малює сторінку заново. Правки текстів з адмінки підставляються й сюди. */
const DEC = /aria-hidden|<svg|[↗→←↓✕✓]/;
function preTx(h, L, Z, DP) {
  const tx = Z && Z.texts; if (!tx || !h) return h;
  const sw = (a, b) => { if (a && b && a !== b && typeof a === 'string' && typeof b === 'string') h = h.split(a).join(b); };
  const TO = tx.T && tx.T[L], TD = PRE_T && PRE_T[L];
  if (TO && TD) for (const k of Object.keys(TO)) {
    const nv = TO[k], dv = TD[k]; if (nv == null || nv === '' || dv == null) continue;
    if (JSON.stringify(nv) !== JSON.stringify(dv) && (!DP || DP.includes(k))) return null; /* змінений текст першого екрана — заготовку не показуємо */
    if (Array.isArray(dv)) { if (Array.isArray(nv)) sw(dv[0], nv[0]); continue; }
    if (k === 'lead') sw(String(dv).replace(/\.\s+/, '. <br class="hx-br">'), String(nv).replace(/\.\s+/, '. <br class="hx-br">'));
    sw(dv, nv);
  }
  const M = tx[L]; if (M && typeof M === 'object') for (const k of Object.keys(M)) if (k.length > 2 && h.includes(k)) { if (DEC.test(k)) return null; sw(k, M[k]); }
  return h;
}
/* відео в заготовці — лише його постер (картинка), справжнє відео вмикає скрипт */
const preVid = (h) => h.replace(/<img class="hv-v" src="([^"]+)" alt="" fetchpriority="high" decoding="sync">/, '<img class="hv-v" src="$1" alt="" fetchpriority="high" decoding="sync" style="transform:scale(1.004)">').replace(/<video class="([^"]*)"[^>]*?poster="([^"]+)"[^>]*>\s*<\/video>/g, '<img class="$1" src="$2" alt="" fetchpriority="high" decoding="sync">')
  .replace(/<video [^>]*?poster="([^"]+)"[^>]*>\s*<\/video>/g, '<img src="$1" alt="" decoding="sync" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block">');
/* сторінки, чий перший екран показує дані з адмінки (товари, FAQ, статті): якщо їх змінено — без заготовки */
const PRE_DATA = { catalog: 'prods', cat_rebar: 'prods', cat_form: 'prods', pdf: 'prods', pdfm: 'prods', faq: 'faqs', srv0: 'faqs', srv1: 'faqs', srv2: 'faqs', blog: 'posts' };
/* німецька: заготовку англійської сторінки перекладаємо словником */
let PRE_X = (h) => h;
function preHtml(k, L, Z) {
  const m0 = PRE[k + '|' + L + '|m']; if (!m0) return ['', ''];
  const dk = PRE_DATA[k]; if (dk && Z && Array.isArray(Z[dk]) && Z[dk].length) return ['', ''];
  const DP = PRE_D ? PRE_D[k + '|' + L] : null;
  const ct = (h) => { const c = Z && Z.contacts, d = PRE_T && PRE_T._c; if (!h || !c || !d) return h;
    const sw = (a, b) => { if (a && b && a !== b) h = h.split(a).join(b); };
    sw(d.edrpou, c.edrpou && String(c.edrpou)); sw(d.email, c.email);
    (d.phones || []).forEach((p, i) => { const n = c.phones && c.phones[i]; if (n && n !== p) { sw(p, n); sw(p.replace(/[^\d+]/g, ''), String(n).replace(/[^\d+]/g, '')); } });
    return h; };
  const m = PRE_X(ct(preTx(m0, L, Z, DP))); if (m === null) return ['', ''];
  let d = PRE[k + '|' + L + '|d']; d = d === '=' ? '' : d ? PRE_X(ct(preTx(d, L, Z, DP))) : ''; if (d === null) return ['', ''];
  /* обидва варіанти — рядками в скрипті (браузер розбирає лише потрібний) */
  const js = (x) => JSON.stringify(x).replace(/<\//g, '<\\/').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const mm = preVid(m).replace('<img class="hv-v" src="/assets/hero/poster.webp"', () => '<img class="hv-v" src="' + LQ + '"');
  const head = '<script>window.__pzM=' + js(mm) + ';window.__pzD=' + (d ? js(preVid(d)) : 'null') + '</script>';
  return [head, '<script id="pzpm">!function(){var v=document.getElementById("view"),h=innerWidth>760&&window.__pzD||window.__pzM;if(v&&h)v.insertAdjacentHTML("afterbegin",h);window.__pzM=window.__pzD=null}()</script>'];
}

export async function GET(req) {
  const url = new URL(req.url);
  /* країна відвідувача (Vercel визначає за IP) — для коду телефону за замовчуванням; не кешується */
  if (url.searchParams.has('geo')) { const cc = String(req.headers.get('x-vercel-ip-country') || '').toUpperCase(); return new Response(JSON.stringify({ cc: /^[A-Z]{2}$/.test(cc) ? cc : '' }), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'private, no-store' } }); }
  const rows = await loadDb(), Z = pzOf(rows), D = dataFor(Z), origin = ORIGIN();
  if (url.searchParams.has('json')) return new Response(JSON.stringify(Z), { headers: { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=0, s-maxage=20' } });
  if (url.searchParams.has('sitemap')) return new Response(sitemap(D, origin), { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=0, s-maxage=300' } });

  let raw = url.searchParams.has('path') ? '/' + (url.searchParams.get('path') || '') : url.pathname;
  try { raw = decodeURIComponent(raw); } catch (_) {}
  raw = raw.replace(/\/{2,}/g, '/');
  // редіректи, задані в адмінці (SEO → Редіректи)
  const red = Array.isArray(rows.redirects) ? rows.redirects : [];
  const lc = raw.toLowerCase().replace(/(.)\/+$/, '$1');
  for (const r of red) {
    if (!Array.isArray(r) || !r[0] || !r[1]) continue;
    const from = String(r[0]).trim().toLowerCase().replace(/(.)\/+$/, '$1');
    if (from === lc) {
      const to = String(r[1]).trim();
      if (!/^https?:/.test(to) && !rtParse(to, D)) continue; // ціль має існувати — інакше ігноруємо застаріле правило
      return new Response(null, { status: +r[2] === 302 ? 302 : 301, headers: { location: /^https?:/.test(to) ? to : encodeURI(to), 'cache-control': 'public, max-age=0, s-maxage=60' } });
    }
  }
  // нормалізація: без слеша в кінці, малі літери
  const norm = lc === '/index.html' ? '/' : lc;
  if (norm !== raw) {
    const qs = new URLSearchParams(url.search); qs.delete('path'); const q = qs.toString();
    return new Response(null, { status: 301, headers: { location: encodeURI(norm) + (q ? '?' + q : ''), 'cache-control': 'public, max-age=0, s-maxage=300' } });
  }
  const ix = rtIndex(D);
  let m = rtParse(norm, D, ix), status = 200;
  if (!m) { status = 404; const L = /^\/(en|de)(\/|$)/.test(norm) ? 'en' : 'uk'; m = { L, R: { p: '404' }, k: '404', de: /^\/de(\/|$)/.test(norm) }; }
  // поки німецька не запущена (DE_PUBLIC=false), /de для відвідувачів — тимчасове перенаправлення на головну
  if ((m.L === 'de' || m.de) && !DE_PUBLIC && process.env.PZ_DE_PREVIEW !== '1') return new Response(null, { status: 302, headers: { location: '/', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
  if (m.L === 'de' || m.de) { globalThis.PZDE = 1; try { return deResp(m, Z, D, rows, origin, status); } finally { globalThis.PZDE = 0; } }
  return page(m, Z, D, origin, status);
}
/* німецька версія: дані з перекладом, сторінка рендериться як англійська, тексти — німецькою */
function deResp(m, Z, D, rows, origin, status) {
  const I = rows && rows['site.i18n'] && rows['site.i18n'].de;
  deUse(I || null);
  const Z2 = deData(Z, I || null), D2 = dataFor(Z2);
  if (m.k !== '404') { const m2 = rtParse(rtPathX(m.R, 'de', D), D2, rtIndex(D2)); if (m2) m = m2; else m = { ...m, L: 'en' }; }
  DE_ON = true; D_EN = D; PRE_X = (h) => (h == null ? h : deHtml(h));
  try { return page(m, Z2, D2, origin, status, Z); } finally { DE_ON = false; D_EN = null; PRE_X = (h) => h; }
}
function page(m, Z, D, origin, status, Z0) {
  const L = m.L;
  const SH = DE_ON ? SHELL.replace('<span class="cta-l">Запросити розрахунок</span><span class="cta-s">Розрахунок</span>', '<span class="cta-l">Angebot anfordern</span><span class="cta-s">Angebot</span>').replace('aria-label="Меню"', 'aria-label="Menü"').replace('<span class="bm-t">Меню</span>', '<span class="bm-t">Menü</span>').replace(/\n<link rel="preload" href="\/assets\/fonts\/[a-z]+-cyrillic\.woff2"[^>]*>/g, '').replace('"areaServed": [\n    "UA",\n    "EU"\n  ]', '"areaServed": [\n    "UA",\n    "EU",\n    "DE"\n  ]').replace('var U=["/js/app.js', 'var U=["/js/de.js?v=' + DE_V + '","/js/app.js').replace('</head>', '<style>html[lang=de] #view :is(h1:not(.hx-h),h2,h3,.s5-h,.pri-t,.x-st){-webkit-hyphens:auto!important;hyphens:auto!important;overflow-wrap:break-word!important}html[lang=de] .mqc{overflow-wrap:anywhere}html[lang=de] .mqc .nb{white-space:normal}</style></head>')
    : L === 'en' ? SHELL.replace('<span class="cta-l">Запросити розрахунок</span><span class="cta-s">Розрахунок</span>', '<span class="cta-l">Request a quote</span><span class="cta-s">Quote</span>').replace('aria-label="Меню"', 'aria-label="Menu"').replace('<span class="bm-t">Меню</span>', '<span class="bm-t">Menu</span>').replace(/\n<link rel="preload" href="\/assets\/fonts\/[a-z]+-cyrillic\.woff2"[^>]*>/g, '') : SHELL;
  const PH = preHtml(m.k, L, Z0 || Z);
  /* зі заготовкою: у сторінці лише критичні стилі, повний CSS підвантажує завантажувач після першого показу */
  let SH2 = SH;
  const CRIT = PH[0] ? critCss(m.k + '|' + L) + (/^srv[0-2]$/.test(m.k) || m.k === 'faq' ? SH_CRIT : '') + (m.k === 'srv2' ? KM_CRIT : '') : '';
  if (CRIT) SH2 = SH.replace(/<link rel="stylesheet" href="(\/css\/styles\.css[^"]*)">/, (a, u) => '<style>' + CRIT + '</style><script>window.PZCSS=' + JSON.stringify(u) + '</script><noscript>' + a + '</noscript>');
  const HD = DE_ON ? deHead(head(m, L, D, origin)) : head(m, L, D, origin);
  const html = SH2.replace('@LANG@', DE_ON ? 'de' : L)
    .replace('<!--@HEAD@-->', HD)
    .replace('<!--@SSR@-->', () => PH[1] + (DE_ON ? deHtml(ssr(m, L, D)) : ssr(m, L, D))).replace('</head>', () => PH[0] + '</head>')
    .replace('<!--@PRELOAD@-->', m.k === 'home' || m.k === 'about' ? '<link rel="preload" as="image" href="/assets/hero/poster.webp" fetchpriority="high" media="(min-width: 761px)">' : '')
    .replace('<!--@DATA@-->', `<script>window.PZ_DATA=${J(Z)};</script>` + (DE_ON ? `<script>window.PZDE=1;window.PZDE_D=${J(deClient())};</script>` : '') + (DE_PUBLIC ? '<script>window.PZDE_PUB=1</script>' : ''));
  const PO = postOf(m, D);
  const html2 = PO ? html.replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">').replace(/<meta property="og:image" content="[^"]*">/, () => `<meta property="og:image" content="${esc(ogImg(PO, origin))}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">`) : html;
  return new Response(html2, { status, headers: H_HTML });
}
/* німецька: JSON-LD у <head> і мова сторінки */
function deHead(h) {
  return h.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (a, j) => { try { const o = deJson(JSON.parse(j)); const fix = (x) => { if (x && typeof x === 'object') { if (x.inLanguage === 'en') x.inLanguage = 'de'; if (Array.isArray(x.availableLanguage)) x.availableLanguage = ['uk', 'en', 'de']; for (const k in x) fix(x[k]); } }; fix(o); return '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>'; } catch (_) { return a; } });
}
/* сценарій перекладу інтерфейсу — першим у черзі завантаження */
const DE_V = '202612172330';
export const HEAD = GET;
