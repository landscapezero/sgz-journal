// Builds the public Journal as plain static pages. Reads only the public feed (journal_public) with the publishable key.
import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
const SB = 'https://rhgqqngabeyacyxpebcm.supabase.co';
const KEY = 'sb_publishable_Im0J2DRO8NzC_vOq7cCsQg_UgEoP8Y0';
const SITE = 'https://journal.seaglasszero.co.uk';
const MAIN = 'https://www.seaglasszero.co.uk';
const LOGO = 'https://images.squarespace-cdn.com/content/v1/6a8df7e0e4eaae5b35dd7d9b/a5bf9718-df1c-41fb-af3e-765929566615/Sea+Glass+Zero+layout+2.png?format=750w';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
const img = h => `${SB}/storage/v1/object/public/journal/${encodeURI(h.path)}`;
const slugOk = s => /^[a-z0-9][a-z0-9-]*$/.test(s);
function md(t) {
  const out = []; let list = false;
  for (const l of String(t || '').split('\n')) {
    const x = l.trim();
    if (x.startsWith('- ')) { if (!list) { out.push('<ul>'); list = true } out.push(`<li>${esc(x.slice(2))}</li>`); continue }
    if (list) { out.push('</ul>'); list = false }
    if (x.startsWith('## ')) out.push(`<h2>${esc(x.slice(3))}</h2>`); else if (x) out.push(`<p>${esc(x)}</p>`);
  }
  if (list) out.push('</ul>'); return out.join('\n');
}
const CSS = `:root{--ivory:#FBF7F2;--ink:#3B2A21;--acc:#A9553A;--teal:#2F6A65;--line:#E6DDD2;--mut:#6f625a}*{box-sizing:border-box}body{margin:0;background:var(--ivory);color:var(--ink);font:17px/1.7 Geist,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Helvetica,Arial,sans-serif}h1,h2,h3{font-family:Georgia,"Times New Roman",serif;font-weight:400;line-height:1.2;letter-spacing:-.01em;margin:0}a{color:var(--teal)}a:focus-visible,button:focus-visible{outline:3px solid var(--teal);outline-offset:2px}header{background:#fff;border-bottom:1px solid var(--line)}.bar{max-width:1080px;margin:0 auto;padding:8px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}.bar img{height:56px;width:auto;display:block}nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 10px;text-decoration:none;color:var(--ink);font-size:15px}main{max-width:1080px;margin:0 auto;padding:36px 20px 80px}h1{font-size:44px;margin:6px 0 10px}h2{font-size:28px;margin:34px 0 8px}.eyebrow{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--acc)}.lede{color:var(--mut);max-width:640px;margin:0 0 26px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:24px}.card{display:block;text-decoration:none;color:inherit;background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden}.card img,.card .ph{width:100%;height:210px;object-fit:cover;display:block;background:#efe8df}.card .b{padding:16px 18px 20px}.card h3{font-size:22px;margin:6px 0}.meta{font-size:13px;color:var(--mut)}.back{display:inline-flex;align-items:center;min-height:44px;text-decoration:none}.hero{width:100%;max-height:520px;object-fit:cover;border-radius:18px;display:block;margin:20px 0 6px}.cap{font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:var(--mut)}.art p,.art ul{max-width:720px;margin:16px 0}.art ul{padding-left:22px}footer{border-top:1px solid var(--line);padding:26px 20px;text-align:center;color:var(--mut);font-size:14px}.note{color:var(--mut);padding:30px 0}@media(max-width:640px){h1{font-size:34px}main{padding:22px 16px 60px}body{font-size:16px}}`;
const SCOPED = `#journal-root{max-width:1080px;margin:0 auto;padding:190px 20px 80px;color:inherit}#journal-root h1{font-size:44px;line-height:1.15;margin:6px 0 10px}#journal-root h2{font-size:28px;line-height:1.2;margin:34px 0 8px}#journal-root h3{font-size:22px;line-height:1.25;margin:6px 0}#journal-root .eyebrow{font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.75}#journal-root .lede{max-width:640px;margin:0 0 26px;opacity:.8}#journal-root .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:24px}#journal-root .card{display:block;text-decoration:none;color:inherit;border:1px solid rgba(0,0,0,.12);border-radius:16px;overflow:hidden;background:rgba(255,255,255,.6)}#journal-root .card img,#journal-root .card .ph{width:100%;height:210px;object-fit:cover;display:block;background:#efe8df}#journal-root .card .b{padding:16px 18px 20px}#journal-root .meta{font-size:13px;opacity:.7}#journal-root .back{display:inline-flex;align-items:center;min-height:44px;text-decoration:none}#journal-root .hero{width:100%;max-height:520px;object-fit:cover;border-radius:18px;display:block;margin:20px 0 6px}#journal-root .cap{font-size:12px;letter-spacing:.05em;text-transform:uppercase;opacity:.7}#journal-root .art p,#journal-root .art ul{max-width:720px;margin:16px 0}#journal-root .art ul{padding-left:22px}#journal-root .note{opacity:.75;padding:30px 0}#journal-root a:focus-visible{outline:3px solid #2F6A65;outline-offset:2px}@media(max-width:640px){#journal-root{padding:130px 16px 60px}#journal-root h1{font-size:34px}}`;
let SITE_TPL = null;
try {
  if (process.env.SITE_FILE) { SITE_TPL = readFileSync(process.env.SITE_FILE, 'utf8') } else {
  const sr = await fetch(MAIN + '/', { headers: { 'User-Agent': 'Mozilla/5.0 (SGZ Journal build)' } });
  const html = await sr.text();
  if (sr.ok && /<main[^>]*id="page"/.test(html) && /<\/main>/.test(html)) SITE_TPL = html;
  }
} catch (e) { /* fall back to the simple header below */ }
console.log(SITE_TPL ? 'Using the live site header and footer' : 'Live site not reachable: using fallback header');
function wrapSite({ title, desc, path, body, ld, image, type }) {
  let h = SITE_TPL;
  h = h.replace(/<title[\s\S]*?<\/title>/i, '')
       .replace(/<meta[^>]+(?:name="description"|name="robots"|property="og:[^"]*"|name="twitter:[^"]*"|itemprop="[^"]*")[^>]*>/gi, '')
       .replace(/<link[^>]+rel="canonical"[^>]*>/gi, '')
       .replace(/<script[^>]+type="application\/ld\+json"[\s\S]*?<\/script>/gi, '');
  const head = `<base href="${MAIN}/"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${path}"><meta property="og:type" content="${type || 'website'}"><meta property="og:site_name" content="Sea Glass Zero Journal"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${path}">${image ? `<meta property="og:image" content="${esc(image)}"><meta name="twitter:card" content="summary_large_image">` : '<meta name="twitter:card" content="summary">'}${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}<style>${SCOPED}</style>`;
  h = h.replace(/<head([^>]*)>/i, (m) => m + head);
  h = h.replace(/(<main[^>]*id="page"[^>]*>)[\s\S]*?(<\/main>)/i, (m, a, b) => `${a}<div id="journal-root">${body}</div>${b}`);
  h = h.replace(/(<body[^>]*class="[^"]*?)\bhomepage\b/i, '$1');
  return h;
}
const simple = ({ title, desc, path, body, ld, image, type = 'website' }) => `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="Sea Glass Zero Journal"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${path}">${image ? `<meta property="og:image" content="${esc(image)}"><meta name="twitter:card" content="summary_large_image">` : '<meta name="twitter:card" content="summary">'}
<meta name="theme-color" content="#FBF7F2"><link rel="stylesheet" href="${SITE}/style.css">${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}</head>
<body><header><div class="bar"><a href="${MAIN}"><img src="${LOGO}" alt="Sea Glass Zero"></a><nav aria-label="Main"><a href="${MAIN}">Home</a><a href="${MAIN}/design">Design</a><a href="${MAIN}/projects">Projects</a><a href="${SITE}/">Journal</a><a href="${MAIN}/get-in-touch">Get in touch</a></nav></div></header>
<main>${body}</main><footer>&copy; Sea Glass Zero Ltd. Gardens that give back.</footer></body></html>`;
const page = (o) => SITE_TPL ? wrapSite(o) : simple(o);

let feed;
if (process.env.FEED_FILE) feed = JSON.parse(readFileSync(process.env.FEED_FILE, 'utf8'));
else {
  const r = await fetch(`${SB}/rest/v1/rpc/journal_public`, { method: 'POST', headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: '{}' });
  if (!r.ok) { console.error('Feed failed', r.status); process.exit(1) }
  feed = await r.json();
}
if (!Array.isArray(feed)) { console.error('Bad feed'); process.exit(1) }
const posts = feed.filter(p => slugOk(p.slug));
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist', { recursive: true });
const w = (p, s) => { mkdirSync(p.split('/').slice(0, -1).join('/') || '.', { recursive: true }); writeFileSync(p, s) };
w('dist/style.css', CSS); w('dist/CNAME', 'journal.seaglasszero.co.uk\n');
w('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
const cards = posts.map(p => `<a class="card" href="${SITE}/${p.slug}/">${p.hero ? `<img loading="lazy" src="${esc(img(p.hero))}" alt="${esc(p.hero.alt || '')}">` : '<div class="ph"></div>'}<div class="b"><div class="eyebrow">${esc(p.category || '')}</div><h3>${esc(p.title)}</h3><div class="meta">${esc(fmt(p.published_at))}</div><div style="margin-top:6px;font-size:15px">${esc(p.summary || '')}</div></div></a>`).join('\n');
w('dist/index.html', page({ title: 'Journal | Sea Glass Zero', desc: 'Stories from Sea Glass Zero: garden design and build, electric machinery and gardens that give back.', path: '/', body: `<div class="eyebrow">Sea Glass Zero</div><h1>Journal</h1><p class="lede">Stories from our gardens, our machines and our crew. Gardens that give back.</p>${posts.length ? `<div class="grid">${cards}</div>` : '<p class="note">New stories are on their way.</p>'}` }));
for (const p of posts) {
  const d = p.seo_description || p.summary || '';
  const h = p.hero ? img(p.hero) : undefined;
  const body = `<a class="back" href="${SITE}/">&larr; All stories</a><article class="art"><div class="eyebrow">${esc(p.category || 'Journal')}</div><h1>${esc(p.title)}</h1><div class="meta">${esc(fmt(p.published_at))}${p.location ? ' &bull; ' + esc(p.location) : ''}</div>${p.hero ? `<img class="hero" src="${esc(h)}" alt="${esc(p.hero.alt || '')}">${p.hero.design_visual ? '<div class="cap">Design visual &mdash; not completed work</div>' : ''}${p.hero.credit ? `<div class="cap">${esc(p.hero.credit)}</div>` : ''}` : ''}${md(p.body_md)}</article>`;
  w(`dist/${p.slug}/index.html`, page({ title: p.seo_title || `${p.title} | Sea Glass Zero`, desc: d, path: `/${p.slug}/`, body, image: h, type: 'article', ld: { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, datePublished: p.published_at, description: d, image: h ? [h] : undefined, mainEntityOfPage: `${SITE}/${p.slug}/`, author: { '@type': 'Organization', name: 'Sea Glass Zero Ltd' }, publisher: { '@type': 'Organization', name: 'Sea Glass Zero Ltd' } } }));
}
w('dist/404.html', page({ title: 'Not found | Sea Glass Zero Journal', desc: '', path: '/404.html', body: '<h1>Not found</h1><p class="note">We could not find that page. <a href="${SITE}/">Back to the Journal</a>.</p>' }));
const urls = ['/', ...posts.map(p => `/${p.slug}/`)];
w('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u, i) => `<url><loc>${SITE}${u}</loc>${i && posts[i - 1].published_at ? `<lastmod>${posts[i - 1].published_at.slice(0, 10)}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${posts.length} stories`);
