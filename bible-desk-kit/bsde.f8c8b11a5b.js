/* Structural debates, essay format: the long-form essays for each market (history, the numbers, both sides, what would settle it,
   shown at the top of the Structural debates tab, above the debt build-up; and a separate Industrial policy tab with each market's
   guide to its industrial policy and industrial prowess (eras of policy, what it built, where it stands, the champions and industries).
   Essays are read from the Structural Debates reader files on aol-assets-7 (same text as the Topics of Relevance PDF). */
(function () {
const B = window.B, CFG = window.BDCFG || {};
if (!B || !B.XV) return;
const BASE = 'https://sankhaghosh82.github.io/aol-assets-7/topics/';
const V = 'e0102r';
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
  box.innerHTML = `<h3 class="es-h">The essay collection: ${deb.length} long-form essay${deb.length === 1 ? '' : 's'} on ${esc(name)}</h3>` +
    `<p class="es-lede">This collection is separate from the data build-up further down the tab, which has its own topics and region view. Each essay is written to be read from start to finish: the basic facts first, then the history, the mechanics with worked maths, both sides of the argument with the figures that support each, and what would settle it. About ${mins(words)} minutes of reading in all. Open an essay to read it here; each part opens on its own.</p>` +
    `<nav class="es-links">${links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('')}</nav>` +
    `<div class="es-grid">${deb.map(card).join('')}</div>` +
    (ind.length ? `<p class="es-lede" style="margin-top:12px">How ${esc(name)} makes its living, the industrial policy that shaped it and its champion companies are in the separate <a href="#" data-ip="1">Industrial policy</a> tab.</p>` : '');
  box.querySelectorAll('.es-card').forEach(el => { el.querySelector('.es-btn').onclick = () => open(box, el, D, r); });
  const RC = {g10: 'G10', asia: 'ASIA', ceemea: 'CEEMEA', latam: 'LATAM'}[r];
  if (RC && D.iso !== RC) get(r, RC).then(RD => { if (!document.body.contains(box) || box.querySelector('.es-reg')) return;
    const sec = document.createElement('div'); sec.className = 'es-reg';
    sec.innerHTML = `<h3 class="es-h">The regional debate: ${esc(RD.name)}</h3><p class="es-lede">This essay asks the same question across every market in the region, with regional, national and global figures side by side, so you can see where ${esc(name)} fits. It is also in the online reader under ${esc(RD.name)}.</p>` +
      `<div class="es-grid">${RD.themes.map(t => card(t).replace('>Essay ' + t.n + '<', '>Regional essay<')).join('')}</div>`;
    box.appendChild(sec); sec.querySelectorAll('.es-card').forEach(el => { el.querySelector('.es-btn').onclick = () => open(sec, el, RD, r); });
  }).catch(() => {});
  const ipl = box.querySelector('[data-ip]'); if (ipl) ipl.onclick = e => { e.preventDefault(); const m = location.hash.match(/^#countries\/([^/]+)/); if (m) location.hash = 'countries/' + m[1] + '/ip'; };
};

/* Industrial policy tab: four charts at the top of each guide (eras timeline, manufacturing over time against the region and the world,
   champions by market value, peer comparison), drawn at true pixel size so lettering never shrinks below 12 px on a phone. */
const WB = 'https://data.worldbank.org/indicator/';
let WBD = null;
const wbget = () => WBD || (WBD = fetch(BASE + 'ipwb.json?v=' + V).then(x => { if (!x.ok) throw new Error(x.status); return x.json(); }).catch(e => { WBD = null; throw e; }));
const txt = h => plain(String(h || '').replace(/<\/(td|th)>/g, ' </$1>'));
const rowsOf = (h, th) => { const t = (h.match(/<table>[\s\S]*?<\/table>/g) || []).find(x => { const hd = (x.match(/<thead>[\s\S]*?<\/thead>/) || [''])[0]; return hd.indexOf(th) >= 0; }); if (!t) return [];
  return (t.match(/<tr>[\s\S]*?<\/tr>/g) || []).map(tr => (tr.match(/<td>[\s\S]*?<\/td>/g) || []).map(c => txt(c.replace(/<\/?td>/g, '')))).filter(x => x.length); };
const usd = s => { const m = String(s).match(/US\$\s?([\d,.]+)(?:[–-][\d,.]+)?\s?(tn|bn|m)\b/g); if (!m) return null; const x = m[m.length - 1].match(/US\$\s?([\d,.]+)(?:[–-][\d,.]+)?\s?(tn|bn|m)/);
  const v = parseFloat(x[1].replace(/,/g, '')); return x[2] === 'tn' ? v * 1000 : x[2] === 'm' ? v / 1000 : v; };
const fmtB = v => v >= 1000 ? 'US$' + (v / 1000).toFixed(v >= 10000 ? 1 : 2).replace(/\.?0+$/, '') + 'tn' : 'US$' + (v >= 100 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, '')) + 'bn';
const f1 = v => (Math.round(v * 10) / 10).toFixed(1);

const vcss = `#ipv{margin:6px 0 18px}#ipv .iv-h{font-size:16.5px;margin:6px 0 4px}#ipv .iv-lede{font-size:14px;color:var(--muted,#5a6170);margin:0 0 10px}
#ipv .iv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:12px}
#ipv .iv-c{border:1px solid var(--line,#d9dce3);border-radius:10px;padding:12px 14px;background:var(--surface,#fff);min-width:0}
#ipv .iv-tag{display:inline-block;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:2px 8px;border-radius:10px;background:rgba(31,58,95,.09);color:var(--navy,#1F3A5F)}
#ipv .iv-t{font-size:15.5px;font-weight:700;margin:6px 0 8px;line-height:1.3}
#ipv .iv-read{font-size:13.5px;line-height:1.5;margin:10px 0 4px}#ipv .iv-read b{color:var(--navy,#1F3A5F)}
#ipv .iv-src{font-size:12px;color:var(--muted,#5a6170);margin:4px 0 0}#ipv .iv-src a{color:inherit}
#ipv .iv-leg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;margin:0 0 4px}#ipv .iv-leg i{display:inline-block;width:16px;height:3px;vertical-align:middle;margin-right:5px;border-radius:2px}
#ipv svg{display:block;width:100%;overflow:visible}#ipv svg text{font-size:12px;fill:var(--muted,#5a6170)}#ipv .iv-plot{position:relative}
#ipv .iv-tip{font-size:12.5px;min-height:18px;color:var(--text,#1c2129)}
#ipv .iv-flow{margin:0;padding:0}#ipv .iv-e{position:relative;border:1px solid var(--line,#d9dce3);border-left:4px solid var(--navy,#1F3A5F);border-radius:6px;padding:7px 10px;margin:0 0 16px;font-size:13px;line-height:1.4}
#ipv .iv-e:not(:last-child)::after{content:'';position:absolute;left:18px;bottom:-15px;border:7px solid transparent;border-top:8px solid var(--line,#aab);}
#ipv .iv-e:last-child{border-left-color:var(--gold,#B8481F);margin-bottom:0}#ipv .iv-e b{display:block;font-size:13.5px;color:var(--text,#1c2129)}#ipv .iv-x{color:var(--muted,#5a6170)}#ipv .nw{display:inline}
#ipv .iv-bars{display:grid;grid-template-columns:minmax(0,max-content) minmax(0,1fr);gap:5px 8px;align-items:center;font-size:12.5px}
#ipv .iv-bars .l{line-height:1.25;max-width:150px;overflow-wrap:anywhere}#ipv .iv-bars .l.me{font-weight:700;color:var(--navy,#1F3A5F)}#ipv .iv-bars .l.ref{font-style:italic}
#ipv .iv-bars .b{display:flex;align-items:center;gap:6px;min-width:0}#ipv .iv-bars .b i{display:block;height:13px;border-radius:2px;background:rgba(31,58,95,.35);flex:none}
#ipv .iv-bars .b i.me{background:var(--navy,#1F3A5F)}#ipv .iv-bars .b i.ref{background:rgba(184,72,31,.55)}#ipv .iv-bars .b .v{white-space:nowrap}
#ipv .iv-sw{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}#ipv .iv-sw button{font:inherit;font-size:12.5px;padding:4px 10px;border:1px solid var(--line,#ccd);border-radius:14px;background:none;cursor:pointer;color:inherit}
#ipv .iv-sw button[aria-pressed=true]{background:var(--navy,#1F3A5F);color:#fff;border-color:var(--navy,#1F3A5F)}
@media(max-width:600px){#ipv .iv-c{padding:10px}#ipv .iv-bars .l{max-width:112px}}`;
const vst = document.createElement('style'); vst.textContent = vcss; document.head.appendChild(vst);

const cardV = (tag, title, body, read, src) => `<div class="iv-c"><span class="iv-tag">${tag}</span><div class="iv-t">${title}</div>${body}<p class="iv-read"><b>How to read this.</b> ${read}</p><p class="iv-src">${src}</p></div>`;

const lineChart = (el, series, name) => {
  const draw = () => {
    const W = Math.max(260, el.clientWidth), H = 210, L = 34, R = 10, T = 8, Bm = 24;
    const all = series.flatMap(s => s.d); if (!all.length) return;
    const x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0]));
    const ymax = Math.ceil(Math.max(...all.map(p => p[1])) / 5) * 5 || 5;
    const X = v => L + (v - x0) / Math.max(1, x1 - x0) * (W - L - R), Y = v => T + (1 - v / ymax) * (H - T - Bm);
    let g = '';
    for (let v = 0; v <= ymax; v += ymax > 30 ? 10 : 5) g += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(120,130,150,.25)"/><text x="${L - 5}" y="${Y(v) + 4}" text-anchor="end">${v}%</text>`;
    const step = (x1 - x0) > 24 ? 10 : 5; for (let y = Math.ceil(x0 / step) * step; y <= x1; y += step) g += `<text x="${X(y)}" y="${H - 6}" text-anchor="middle">${y}</text>`;
    series.forEach(s => { if (s.d.length) g += `<polyline fill="none" stroke="${s.c}" stroke-width="${s.w}" ${s.dash ? 'stroke-dasharray="5 4"' : ''} points="${s.d.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}"/>`; });
    g += `<line class="cur" x1="0" x2="0" y1="${T}" y2="${H - Bm}" stroke="rgba(120,130,150,.6)" visibility="hidden"/>`;
    el.innerHTML = `<svg height="${H}" role="img" aria-label="Manufacturing as a share of GDP: ${esc(name)}, its region and the world">${g}</svg>`;
    const svg = el.firstChild, tip = el.nextElementSibling, cur = svg.querySelector('.cur');
    const show = e => { const r = svg.getBoundingClientRect(), px = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      const yr = Math.round(x0 + (px - L) / (W - L - R) * (x1 - x0)); if (yr < x0 || yr > x1) return;
      cur.setAttribute('x1', X(yr)); cur.setAttribute('x2', X(yr)); cur.setAttribute('visibility', 'visible');
      tip.textContent = yr + ': ' + series.map(s => { const p = s.d.find(q => q[0] === yr); return s.n + ' ' + (p ? f1(p[1]) + '%' : 'n/a'); }).join(' · '); };
    svg.addEventListener('pointermove', show); svg.addEventListener('touchstart', show, {passive: true});
  };
  draw(); let to; window.addEventListener('resize', () => { clearTimeout(to); to = setTimeout(() => { if (document.body.contains(el)) draw(); }, 150); });
};

const bars = (items, unit) => { const mx = Math.max(...items.map(i => i.v)) || 1;
  return `<div class="iv-bars">${items.map(i => `<span class="l${i.me ? ' me' : ''}${i.ref ? ' ref' : ''}" title="${esc(i.n)}">${esc(i.n)}</span><span class="b"><i class="${i.me ? 'me' : i.ref ? 'ref' : ''}" style="width:calc(${(i.v / mx * 100).toFixed(1)}% - ${Math.round(i.v / mx * 74)}px)"></i><span class="v">${unit(i)}</span></span>`).join('')}</div>`; };

const ipVis = (host, D, r, name, ind) => {
  const iso = D.iso, all = ind.secs.map(s => s.h).join(' ');
  wbget().then(W => {
    if (!document.body.contains(host)) return;
    const me = W.mk[iso], rg = me && W.rg[me.rg], wl = W.rg.WLD, cards = [];
    /* 1. Eras */
    const eras = rowsOf(all, '<th>Era</th>').filter(x => x.length > 1 && x[0]);
    if (eras.length) cards.push(cardV('Timeline', `How ${esc(name)}'s industrial policy evolved, era by era`,
      `<div class="iv-flow">${eras.map(e => `<div class="iv-e"><b>${esc(e[0])}</b>${e[1] ? `<div class="iv-x">Tools: ${esc(e[1])}</div>` : ''}${e[2] ? `<div class="iv-x">Result: ${esc(e[2])}</div>` : ''}</div>`).join('')}</div>`,
      `Read from top to bottom. Each box is one era of policy: the main tools the state used and the signature result. The last box, in orange, is the most recent era; Part III below says where each tool stands at the end of 2026.`,
      `Source: Part I of this guide, where each era is sourced. ${eras.length} eras.`));
    /* 2. Manufacturing over time */
    if (me && me.m.length) {
      const pk = me.m.reduce((a, p) => p[1] > a[1] ? p : a, me.m[0]), ls = me.ml;
      cards.push(cardV('History', `Manufacturing as a share of GDP, ${me.m[0][0]} to ${ls[0]}: ${esc(name)} against ${esc(rg.n)} and the world`,
        `<div class="iv-leg"><span><i style="background:#1F3A5F"></i>${esc(name)}</span><span><i style="background:#B8481F"></i>${esc(rg.n)}</span><span><i style="background:#8a93a3"></i>World</span></div><div class="iv-plot" data-k="line"></div><div class="iv-tip">Move across the chart to read any year.</div>`,
        `Each line shows factory output as a percentage of everything the economy produces. ${esc(name)} peaked at ${f1(pk[1])}% in ${pk[0]} and was ${f1(ls[1])}% in ${ls[0]}, against ${f1(rg.ml[1])}% for ${esc(rg.n)} and ${f1(wl.ml[1])}% for the world. A falling line does not always mean factories closing: services can simply grow faster.`,
        `Source: <a target="_blank" rel="noopener" href="${WB}NV.IND.MANF.ZS">World Bank, manufacturing value added (% of GDP)</a>; ${esc(W.asof)}.`));
    } else if (me) {
      cards.push(cardV('History', `Manufacturing as a share of GDP: ${esc(name)} against ${esc(rg.n)} and the world`,
        bars([{n: name, v: me.ml[1], y: me.ml[0], me: 1}, {n: rg.n, v: rg.ml[1], y: rg.ml[0], ref: 1}, {n: 'World', v: wl.ml[1], y: wl.ml[0], ref: 1}], i => f1(i.v) + '% (' + i.y + ')'),
        `Factory output as a percentage of everything the economy produces. At ${f1(me.ml[1])}% in ${me.ml[0]}, ${esc(name)}'s share is about ${(me.ml[1] / wl.ml[1]).toFixed(1)} times the world's ${f1(wl.ml[1])}%. ${esc(name)} is not in the World Bank's series, so its long history is told in Part II below.`,
        `Sources: Taiwan, DGBAS national accounts, as cited in this guide's scorecard; region and world from the <a target="_blank" rel="noopener" href="${WB}NV.IND.MANF.ZS">World Bank</a>; ${esc(W.asof)}.`));
    }
    /* 3. Champions */
    const ch = rowsOf(all, '<th>Market value</th>').filter(x => x.length > 1).map(x => ({n: x[0].replace(/\s*\(.*?\)\s*$/, ''), v: usd(x[1]), lc: !/^\s*US\$/.test(x[1])})).filter(x => x.n && x.v).sort((a, b) => b.v - a.v).slice(0, 10);
    if (ch.length >= 3) { const tot = ch.reduce((a, x) => a + x.v, 0);
      cards.push(cardV('Champions', `${esc(name)}'s biggest listed champions by market value`,
        bars(ch.map((x, i) => Object.assign({me: i === 0}, x)), i => fmtB(i.v)),
        `Each bar is one company's stock-market value in US dollars, largest first. ${esc(ch[0].n)} leads at ${fmtB(ch[0].v)}${ch.length > 1 ? `, ${(ch[0].v / ch[1].v).toFixed(1)} times the next, ${esc(ch[1].n)}` : ''}. Together the ${ch.length} shown are worth about ${fmtB(tot)}.${ch.some(x => x.lc) ? ' Values quoted in local currency are converted at the rate given in the table.' : ''}`,
        `Source: the champions table in Part IV of this guide, where each value is sourced and dated.`)); }
    /* 4. Peers */
    const peers = REG[r].filter(k => W.mk[k]);
    const MET = [['m', 'Manufacturing, % of GDP', 'NV.IND.MANF.ZS', 'ml'], ['h', 'High-tech, % of manufactured exports', 'TX.VAL.TECH.MF.ZS', 'h'], ['r', 'R&D spending, % of GDP', 'GB.XPD.RSDV.GD.ZS', 'r']];
    const peerHTML = k => { const m = MET.find(x => x[0] === k), f = m[3];
      const it = peers.filter(p => W.mk[p][f]).map(p => ({n: W.mk[p].n, v: W.mk[p][f][1], y: W.mk[p][f][0], me: p === iso})).sort((a, b) => b.v - a.v);
      const refs = [[rg.n, rg[f]], ['World', wl[f]]].filter(x => x[1]).map(x => ({n: x[0], v: x[1][1], y: x[1][0], ref: 1}));
      const rk = it.findIndex(i => i.me) + 1, mine = it[rk - 1];
      const rd = mine ? `${esc(name)} ranks ${rk} of ${it.length} markets in this Bible at ${f1(mine.v)}% (${mine.y})${refs.length ? `, against ${refs.map(x => esc(x.n) + ' ' + f1(x.v) + '%').join(' and ')}` : ''}.` : `${esc(name)} has no figure in this series.`;
      return {b: bars(it.concat(refs), i => f1(i.v) + '%' + (i.y < 2024 ? ' (' + i.y + ')' : '')), rd, src: m[2], t: m[1]}; };
    if (peers.length > 2) { const p0 = peerHTML('m');
      cards.push(cardV('Peers', `How ${esc(name)} compares with the other markets in this Bible`,
        `<div class="iv-sw" role="group" aria-label="Choose a measure">${MET.map((m, i) => `<button data-k="${m[0]}" aria-pressed="${i === 0}">${esc(m[1])}</button>`).join('')}</div><div class="iv-pb">${p0.b}</div>`,
        `<span class="iv-pr">Pick a measure. ${esc(name)} is in dark blue; the region and world averages, in orange and italics, sit at the bottom. ${p0.rd} Years are shown where the latest figure is older than 2024.</span>`,
        `<span class="iv-ps">Source: <a target="_blank" rel="noopener" href="${WB}NV.IND.MANF.ZS">World Bank, manufacturing value added (% of GDP)</a></span>${iso === 'TWN' || peers.indexOf('TWN') >= 0 ? '; Taiwan from DGBAS and the National Science and Technology Council, as cited in its guide' : ''}; ${esc(W.asof)}.`)); }
    host.innerHTML = `<h4 class="iv-h">The picture in ${cards.length} charts</h4><p class="iv-lede">The main facts of the guide at a glance. Each chart has a note on how to read it and its source; the full story follows in the parts below.</p><div class="iv-grid">${cards.join('')}</div>`;
    const lp = host.querySelector('[data-k=line]');
    if (lp) lineChart(lp, [{n: 'World', d: wl.m, c: '#8a93a3', w: 1.6, dash: 1}, {n: rg.n, d: rg.m, c: '#B8481F', w: 1.8}, {n: name, d: me.m, c: '#1F3A5F', w: 2.8}], name);
    const sw = host.querySelector('.iv-sw');
    if (sw) sw.onclick = e => { const b = e.target.closest('button'); if (!b) return; sw.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const p = peerHTML(b.dataset.k), c = sw.closest('.iv-c'); c.querySelector('.iv-pb').innerHTML = p.b;
      c.querySelector('.iv-pr').innerHTML = `Pick a measure. ${esc(name)} is in dark blue; the region and world averages, in orange and italics, sit at the bottom. ${p.rd} Years are shown where the latest figure is older than 2024.`;
      c.querySelector('.iv-ps').innerHTML = `Source: <a target="_blank" rel="noopener" href="${WB}${p.src}">World Bank, ${esc(p.t.toLowerCase().replace('r&d', 'R&D'))}</a>`; };
  }).catch(e => { host.innerHTML = ''; if (window.console) console.warn('ipv', e); });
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
    `<span class="es-t">${esc(ind.q)}</span>${/^A country guide/.test(ind.dek || '') ? '' : `<span class="es-dek">${esc(ind.dek)}</span>`}<span class="es-meta"><span>${mins(ind.words)} min read · ${ind.figs + 4} charts</span></span></div>` +
    `<div class="es-body"><nav class="es-links">${links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('')}</nav>` +
    `<nav class="es-toc" aria-label="Parts of this guide">${toc}</nav><div id="ipv"></div>` +
    `<div class="es-tools"><button data-a="open">Open all parts</button><button data-a="close">Close all parts</button></div>${abs(ind.lead || '', r)}${secs}</div></div>`;
  box.querySelector('.es-tools').onclick = e => { const a = e.target.dataset && e.target.dataset.a; if (!a) return; box.querySelectorAll('details.es-sec').forEach(x => { x.open = a === 'open'; if (x.open && !x.dataset.m) { x.dataset.m = 1; math(x); } }); };
  box.querySelector('.es-toc').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const x = document.getElementById(id + '-s' + a.dataset.i); x.open = true; if (!x.dataset.m) { x.dataset.m = 1; math(x); } x.scrollIntoView({behavior: 'smooth', block: 'start'}); };
  box.querySelectorAll('details.es-sec').forEach(x => { x.addEventListener('toggle', () => { if (x.open && !x.dataset.m) { x.dataset.m = 1; math(x); } }); if (x.open) { x.dataset.m = 1; math(x); } });
  math(box.querySelector('.es-body'));
  ipVis(box.querySelector('#ipv'), D, r, name, ind);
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
  const h = document.createElement('h3'); h.className = 'sd-bu-h'; h.textContent = 'Behind the essays: the data build-up of government debt and the national balance sheet, with its own topics for this market and its region';
  sd.parentNode.insertBefore(h, sd);
  get(r, iso).then(D => { if (document.body.contains(box)) render(box, D, r, name || D.name); })
    .catch(() => { box.innerHTML = '<p class="es-lede">The essays could not be loaded. Reload the page to try again, or read them in the <a target="_blank" rel="noopener" href="' + BASE + r + '/#' + iso + '">online reader</a>.</p>'; });
};
})();
