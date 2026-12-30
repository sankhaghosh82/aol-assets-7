/* Structural debates, essay format: the long-form essays for each market (history, the numbers, both sides, what would settle it,
   shown at the top of the Structural debates tab, above the debt build-up; and a separate Industrial policy tab with each market's
   guide to its industrial policy and industrial prowess (eras of policy, what it built, where it stands, the champions and industries).
   Essays are read from the Structural Debates reader files on aol-assets-7 (same text as the Topics of Relevance PDF). */
(function () {
const B = window.B, CFG = window.BDCFG || {};
if (!B || !B.XV) return;
const BASE = 'https://sankhaghosh82.github.io/aol-assets-7/topics/';
const V = 'e1230';
if (B.SUB && !B.SUB.some(t => t[0] === 'ip')) { let i = B.SUB.findIndex(t => t[0] === 'sd'); if (i < 0) i = B.SUB.findIndex(t => t[0] === 'econ'); B.SUB.splice(i < 0 ? B.SUB.length : i + 1, 0, ['ip', 'Industrial policy']); }
const ISO = {'united-states': 'USA', 'euro-area': 'EURO', netherlands: 'NLD', japan: 'JPN', 'united-kingdom': 'GBR', switzerland: 'CHE', canada: 'CAN',
  australia: 'AUS', 'new-zealand': 'NZL', sweden: 'SWE', norway: 'NOR', china: 'CHN', 'hong-kong': 'HKG', taiwan: 'TWN', korea: 'KOR', india: 'IND',
  singapore: 'SGP', indonesia: 'IDN', malaysia: 'MYS', philippines: 'PHL', thailand: 'THA', vietnam: 'VNM', poland: 'POL', 'czech-republic': 'CZE',
  hungary: 'HUN', romania: 'ROU', turkey: 'TUR', israel: 'ISR', 'south-africa': 'ZAF', 'saudi-arabia': 'SAU', 'united-arab-emirates': 'ARE', egypt: 'EGY',
  nigeria: 'NGA', brazil: 'BRA', mexico: 'MEX', chile: 'CHL', colombia: 'COL', peru: 'PER', argentina: 'ARG'};
const REG = {g10: ['USA', 'EURO', 'NLD', 'JPN', 'GBR', 'CHE', 'CAN', 'AUS', 'NZL', 'SWE', 'NOR'],
  asia: ['CHN', 'HKG', 'TWN', 'KOR', 'IND', 'JPN', 'AUS', 'NZL', 'SGP', 'IDN', 'MYS', 'PHL', 'THA', 'VNM'],
  ceemea: ['POL', 'CZE', 'HUN', 'ROU', 'TUR', 'ISR', 'ZAF', 'SAU', 'ARE', 'EGY', 'NGA'],
  latam: ['BRA', 'MEX', 'CHL', 'COL', 'PER', 'ARG']};
const HOME = {'g10-rates-traders-bible': 'g10', 'asia-macro-traders-bible': 'asia', 'ceemea-macro-traders-bible': 'ceemea', 'latin-america-macro-traders-bible': 'latam'};
const region = iso => { const h = HOME[CFG.bible]; if (h && REG[h].indexOf(iso) >= 0) return h; for (const r in REG) if (REG[r].indexOf(iso) >= 0) return r; return null; };
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const mins = w => Math.max(3, Math.round(w / 230));
const CACHE = {};
const get = (r, iso) => CACHE[r + iso] || (CACHE[r + iso] = fetch(BASE + r + '/data/' + iso + '.json?v=' + V).then(x => { if (!x.ok) throw new Error(x.status); return x.json(); }).catch(e => { delete CACHE[r + iso]; throw e; }));
const abs = (h, r) => h.replace(/(src|href)="(?!https?:|#|mailto:|data:)([^"]+)"/g, (m, a, u) => a + '="' + BASE + r + '/' + u + '"')
  .replace(/<a (?![^>]*target=)href="(https?:[^"]+)"/g, '<a target="_blank" rel="noopener" href="$1"');
const plain = h => { const d = document.createElement('div'); d.innerHTML = h; return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
const preview = h => { let t = plain(h.replace(/<div class="stats">[\s\S]*?<\/div><\/div>/, '').replace(/<figure[\s\S]*?<\/figure>/g, '')).replace(/^(Figure|Chart|Table)[^.]*\.?\s*/, '');
  const m = t.match(/^(.{60,240}?[.?])(\s|$)/); return m ? m[1] : t.slice(0, 200); };
const math = el => { if (window.renderMathInElement) try { window.renderMathInElement(el, {delimiters: [{left: '\\[', right: '\\]', display: true}, {left: '\\(', right: '\\)', display: false}], throwOnError: false}); } catch (e) {} };

const css = `#sdes{margin:4px 0 26px}#sdes .es-h{margin:18px 0 4px}#sdes .es-lede{color:var(--muted,#5a6170);margin:0 0 12px;max-width:820px}
#sdes .es-links{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}#sdes .es-links a{padding:5px 12px;border:1px solid var(--line,#ccd);border-radius:14px;text-decoration:none;font-size:13px;white-space:nowrap}
#sdes .es-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
#sdes .es-card{border:1px solid var(--line,#d9dce3);border-radius:10px;background:var(--surface,#fff);min-width:0}
#sdes .es-card.ind{border-left:4px solid var(--navy,#1F3A5F)}#sdes .es-card.open{grid-column:1/-1}
#sdes .es-btn{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:8px;padding:16px 18px;width:100%}
#sdes .es-btn:focus-visible{outline:2px solid var(--navy,#1F3A5F);outline-offset:2px}
#sdes .es-num{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:var(--gold,#B8481F)}#sdes .es-card.ind .es-num{color:var(--navy,#1F3A5F)}
#sdes .es-t{font-size:18px;font-weight:700;line-height:1.25;color:var(--text,#1c2129)}#sdes .es-card.open .es-t{font-size:22px}
#sdes .es-dek{font-size:14.5px;line-height:1.5;color:var(--muted,#5a6170)}
#sdes .es-meta{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--muted,#5a6170)}#sdes .es-go{font-weight:700;color:var(--navy,#1F3A5F)}
#sdes .es-body{padding:0 18px 16px;max-width:860px;font-size:15.5px;line-height:1.6;overflow-wrap:break-word}
#sdes .es-tools{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}#sdes .es-tools button{font:inherit;font-size:12.5px;padding:4px 11px;border:1px solid var(--line,#ccd);border-radius:14px;background:none;cursor:pointer;color:inherit}
#sdes details.es-sec{border-top:1px solid var(--line,#e1e4ea)}#sdes details.es-sec>summary{cursor:pointer;padding:12px 0;list-style:none}#sdes details.es-sec>summary::-webkit-details-marker{display:none}
#sdes details.es-sec>summary .st{display:block;font-weight:700;font-size:16.5px;color:var(--text,#1c2129)}#sdes details.es-sec>summary .st::before{content:'+ ';color:var(--muted,#888)}#sdes details.es-sec[open]>summary .st::before{content:'\\2212  '}
#sdes details.es-sec>summary .sp{display:block;font-size:13.5px;color:var(--muted,#5a6170);margin-top:2px}#sdes details.es-sec[open]>summary .sp{display:none}
#sdes .sbody{padding:2px 0 14px}#sdes .sbody p{margin:0 0 .9em}#sdes .sbody h4{font-size:15.5px;margin:1.3em 0 .4em;color:var(--navy,#1F3A5F)}
#sdes .sbody ul,#sdes .sbody ol{padding-left:1.25em;margin:0 0 .9em}#sdes .sbody li{margin:.3em 0}
#sdes .sbody img{max-width:100%;height:auto;display:block;background:#fff;border:1px solid var(--line,#e1e4ea);border-radius:6px;padding:6px;margin:6px 0}
#sdes .sbody p.cap{margin:1.2em 0 .2em;font-size:13.5px;font-weight:700;color:var(--muted,#5a6170)}
#sdes .sbody blockquote{margin:1em 0;padding:.1em 0 .1em 16px;border-left:3px solid var(--line,#ccd);color:var(--muted,#5a6170)}
#sdes .tw{overflow-x:auto;margin:.8em 0 1.1em;border:1px solid var(--line,#e1e4ea);border-radius:6px}
#sdes .sbody table{border-collapse:collapse;width:100%;font-size:13.5px;line-height:1.4}#sdes .sbody th{text-align:left;font-weight:700;padding:7px 10px;border-bottom:1px solid var(--line,#ccd);background:rgba(31,58,95,.06)}
#sdes .sbody td{padding:6px 10px;border-bottom:1px solid var(--line,#eceef2);vertical-align:top}
#sdes .math.display{display:block;overflow-x:auto;margin:.8em 0}#sdes .katex-display{overflow-x:auto;overflow-y:hidden}
#sdes .keyj{background:rgba(31,58,95,.07);border-radius:8px;padding:14px 18px 4px;margin:0 0 16px}#sdes .keyj h4{margin:0 0 6px;font-size:12px;letter-spacing:.1em;text-transform:uppercase}
#sdes .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:16px 0}
#sdes .stat{border:1px solid var(--line,#e1e4ea);border-top:3px solid var(--gold,#B8481F);border-radius:6px;padding:10px 12px}
#sdes .stat b{display:block;font-size:22px;line-height:1.1}#sdes .stat span{display:block;font-size:13px;color:var(--muted,#5a6170);margin-top:4px}#sdes .stat small{display:block;font-size:11.5px;color:var(--muted,#888);margin-top:4px}
#sdes blockquote.pull{border-left:3px solid var(--gold,#B8481F)}#sdes blockquote.pull p{font-size:18px;font-style:italic;color:var(--text,#1c2129)}#sdes blockquote.pull cite{display:block;font-size:12.5px;font-style:normal;font-weight:700}
#sdes figure.pic{margin:1.1em 0;display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr);gap:14px;align-items:end}#sdes figure.pic img{width:100%;padding:0;border:0}
#sdes figure.pic figcaption{font-size:13px;color:var(--muted,#5a6170)}#sdes figure.pic figcaption p{margin:0 0 4px}
#sdes aside.voicebox{background:rgba(184,72,31,.07);border-radius:8px;padding:12px 16px 4px;margin:1.1em 0}#sdes aside.voicebox h4{margin:0 0 6px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold,#B8481F)}
#sdes .scene{font-style:italic;color:var(--muted,#5a6170);border-left:2px solid var(--line,#ccd);padding-left:14px}
#sdes .es-close{display:flex;justify-content:flex-end;padding:0 18px 14px}#sdes .es-close button{font:inherit;font-size:13px;font-weight:700;padding:7px 14px;border-radius:14px;border:1px solid var(--line,#ccd);background:none;cursor:pointer;color:inherit}
#sdes .es-sub{margin:18px 0 8px;font-size:15px}
#sdes .es-toc{display:flex;flex-wrap:wrap;gap:4px 14px;margin:0 0 10px;font-size:13px}#sdes .es-toc a{text-decoration:none}
#sdes .es-load{height:90px;border-radius:8px;background:rgba(31,58,95,.06)}
.sd-bu-h{margin:26px 0 4px}
@media(max-width:600px){#sdes .es-grid{grid-template-columns:minmax(0,1fr)}#sdes .es-body{padding:0 12px 12px;font-size:15px}#sdes .es-btn{padding:14px 12px}#sdes figure.pic{grid-template-columns:1fr}#sdes .es-close{padding:0 12px 12px}}`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

const card = t => `<article class="es-card${t.kind === 'industries' ? ' ind' : ''}" data-n="${t.n}"><button class="es-btn" aria-expanded="false">` +
  `<span class="es-num">${t.kind === 'industries' ? 'Country guide' : 'Essay ' + t.n}</span><span class="es-t">${esc(t.q)}</span><span class="es-dek">${esc(t.dek)}</span>` +
  `<span class="es-meta"><span>${mins(t.words)} min read · ${t.figs} chart${t.figs === 1 ? '' : 's'}</span><span class="es-go">${t.kind === 'industries' ? 'Read the guide' : 'Read the essay'}</span></span></button></article>`;

const close = el => { el.classList.remove('open'); el.querySelector('.es-btn').setAttribute('aria-expanded', 'false');
  el.querySelector('.es-go').textContent = el.classList.contains('ind') ? 'Read the guide' : 'Read the essay'; const w = el.querySelector('.es-wrap'); if (w) w.remove(); };

const open = (box, el, D, r) => {
  if (el.classList.contains('open')) { close(el); el.scrollIntoView({block: 'nearest'}); return; }
  box.querySelectorAll('.es-card.open').forEach(close);
  const n = +el.dataset.n, t = D.themes.filter(x => x.n === n)[0]; if (!t) return;
  el.classList.add('open'); el.querySelector('.es-btn').setAttribute('aria-expanded', 'true'); el.querySelector('.es-go').textContent = 'Close';
  const id = 'es-' + D.iso + '-' + n;
  const secs = t.secs.map((s, i) => `<details class="es-sec" id="${id}-s${i}"${i === 0 ? ' open' : ''}><summary><span class="st">${esc(s.t)}</span><span class="sp">${esc(preview(s.h))}</span></summary><div class="sbody">${abs(s.h, r)}</div></details>`).join('');
  const w = document.createElement('div'); w.className = 'es-wrap';
  w.innerHTML = `<div class="es-body"><div class="es-tools"><button data-a="open">Open all parts</button><button data-a="close">Close all parts</button></div>${abs(t.lead || '', r)}${secs}</div>` +
    `<div class="es-close"><button>Close this ${t.kind === 'industries' ? 'guide' : 'essay'}</button></div>`;
  el.appendChild(w);
  w.querySelector('.es-close button').onclick = () => open(box, el, D, r);
  w.querySelector('.es-tools').onclick = e => { const a = e.target.dataset && e.target.dataset.a; if (!a) return; w.querySelectorAll('details.es-sec').forEach(x => { x.open = a === 'open'; }); };
  w.querySelectorAll('details.es-sec').forEach(x => x.addEventListener('toggle', () => { if (x.open && !x.dataset.m) { x.dataset.m = 1; math(x); } }));
  const f = w.querySelector('details.es-sec[open]'); if (f) { f.dataset.m = 1; math(f); } math(w.querySelector('.es-body'));
  requestAnimationFrame(() => el.scrollIntoView({behavior: 'smooth', block: 'start'}));
};

const render = (box, D, r, name) => {
  const deb = D.themes.filter(t => t.kind !== 'industries'), ind = D.themes.filter(t => t.kind === 'industries');
  const words = deb.reduce((a, t) => a + t.words, 0);
  const T = window.BDTOP && window.BDTOP[CFG.bible];
  const links = [['Read online, all markets', BASE + r + '/#' + D.iso]].concat(T && T.pdf ? [['The essays as a PDF', T.pdf]] : []).concat(T && T.slides_pdf ? [['Slides (PDF)', T.slides_pdf]] : []).concat(T && T.pptx ? [['PowerPoint', T.pptx]] : []);
  box.innerHTML = `<h3 class="es-h">The essays: ${deb.length} long-running debate${deb.length === 1 ? '' : 's'} for ${esc(name)}</h3>` +
    `<p class="es-lede">Each essay is written to be read from start to finish: the basic facts first, then the history, the mechanics with worked maths, both sides of the argument with the figures that support each, and what would settle it. About ${mins(words)} minutes of reading in all. Open an essay to read it here; each part opens on its own.</p>` +
    `<nav class="es-links">${links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('')}</nav>` +
    `<div class="es-grid">${deb.map(card).join('')}</div>` +
    (ind.length ? `<p class="es-lede" style="margin-top:12px">How ${esc(name)} makes its living, the industrial policy that shaped it and its champion companies are in the separate <a href="#" data-ip="1">Industrial policy</a> tab.</p>` : '');
  box.querySelectorAll('.es-card').forEach(el => { el.querySelector('.es-btn').onclick = () => open(box, el, D, r); });
  const ipl = box.querySelector('[data-ip]'); if (ipl) ipl.onclick = e => { e.preventDefault(); const m = location.hash.match(/^#countries\/([^/]+)/); if (m) location.hash = 'countries/' + m[1] + '/ip'; };
};

/* The Industrial policy tab: the country guide laid out in full, each part opening on its own. */
const renderIP = (box, D, r, name) => {
  const ind = D.themes.filter(t => t.kind === 'industries')[0];
  if (!ind) { box.innerHTML = B.gap ? B.gap('The industrial policy guide for ' + esc(name) + ' is not written yet.') : ''; return; }
  const T = window.BDTOP && window.BDTOP[CFG.bible];
  const links = [['Read online', BASE + r + '/#' + D.iso + '/' + ind.n]].concat(T && T.pdf ? [['The guides as a PDF', T.pdf]] : []).concat(T && T.pptx ? [['PowerPoint', T.pptx]] : []);
  const id = 'ip-' + D.iso;
  const secs = ind.secs.map((s, i) => `<details class="es-sec" id="${id}-s${i}"${i < 2 ? ' open' : ''}><summary><span class="st">${esc(s.t)}</span><span class="sp">${esc(preview(s.h))}</span></summary><div class="sbody">${abs(s.h, r)}</div></details>`).join('');
  const toc = ind.secs.map((s, i) => `<a href="#" data-i="${i}">${esc(s.t.replace(/^(Part [IVX]+)\.\s*/, '$1: '))}</a>`).join('');
  box.innerHTML = `<div class="es-card ind open"><div class="es-btn" style="cursor:auto"><span class="es-num">Country guide · industrial policy and industrial prowess</span>` +
    `<span class="es-t">${esc(ind.q)}</span>${/^A country guide/.test(ind.dek || '') ? '' : `<span class="es-dek">${esc(ind.dek)}</span>`}<span class="es-meta"><span>${mins(ind.words)} min read · ${ind.figs} chart${ind.figs === 1 ? '' : 's'}</span></span></div>` +
    `<div class="es-body"><nav class="es-links">${links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('')}</nav>` +
    `<nav class="es-toc" aria-label="Parts of this guide">${toc}</nav>` +
    `<div class="es-tools"><button data-a="open">Open all parts</button><button data-a="close">Close all parts</button></div>${abs(ind.lead || '', r)}${secs}</div></div>`;
  box.querySelector('.es-tools').onclick = e => { const a = e.target.dataset && e.target.dataset.a; if (!a) return; box.querySelectorAll('details.es-sec').forEach(x => { x.open = a === 'open'; if (x.open && !x.dataset.m) { x.dataset.m = 1; math(x); } }); };
  box.querySelector('.es-toc').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const x = document.getElementById(id + '-s' + a.dataset.i); x.open = true; if (!x.dataset.m) { x.dataset.m = 1; math(x); } x.scrollIntoView({behavior: 'smooth', block: 'start'}); };
  box.querySelectorAll('details.es-sec').forEach(x => { x.addEventListener('toggle', () => { if (x.open && !x.dataset.m) { x.dataset.m = 1; math(x); } }); if (x.open) { x.dataset.m = 1; math(x); } });
  math(box.querySelector('.es-body'));
};
B.XV.ip = x => `<p class="lede">How ${esc((x.D && x.D.name) || (x.C && x.C.name) || 'this market')} makes its living: the industrial policy that shaped it era by era, what that policy built and what it did not, where it stands at the end of 2026, the global champions and domestic behemoths, and the industries that define the economy.</p><section id="sdes" class="ipx"><div class="es-load"></div></section>`;

const AV = B.afterView;
B.afterView = (x, sub) => {
  if (AV) AV(x, sub);
  if (sub === 'ip') { const box = document.getElementById('sdes'); if (!box) return;
    const slug = (x.D && x.D.slug) || (x.C && x.C.slug), name = (x.D && x.D.name) || (x.C && x.C.name) || '';
    const iso = ISO[slug], r = iso && region(iso); if (!r) { box.innerHTML = ''; return; }
    get(r, iso).then(D => { if (document.body.contains(box)) renderIP(box, D, r, name || D.name); })
      .catch(() => { box.innerHTML = '<p class="es-lede">The guide could not be loaded. Reload the page to try again, or read it in the <a target="_blank" rel="noopener" href="' + BASE + r + '/#' + iso + '">online reader</a>.</p>'; });
    return; }
  if (sub !== 'sd') return;
  const sd = document.getElementById('sdbox'); if (!sd || document.getElementById('sdes')) return;
  const slug = (x.D && x.D.slug) || (x.C && x.C.slug), name = (x.D && x.D.name) || (x.C && x.C.name) || '';
  const iso = ISO[slug], r = iso && region(iso); if (!r) return;
  const box = document.createElement('section'); box.id = 'sdes'; box.innerHTML = '<div class="es-load"></div>';
  sd.parentNode.insertBefore(box, sd);
  const h = document.createElement('h3'); h.className = 'sd-bu-h'; h.textContent = 'The data build-up: government debt and the national balance sheet';
  sd.parentNode.insertBefore(h, sd);
  get(r, iso).then(D => { if (document.body.contains(box)) render(box, D, r, name || D.name); })
    .catch(() => { box.innerHTML = '<p class="es-lede">The essays could not be loaded. Reload the page to try again, or read them in the <a target="_blank" rel="noopener" href="' + BASE + r + '/#' + iso + '">online reader</a>.</p>'; });
};
})();
