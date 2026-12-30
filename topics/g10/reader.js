(function () {
  var IDX = null, CACHE = {}, cur = null;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var mins = function (w) { return Math.max(3, Math.round(w / 230)); };
  function setHash(h) { try { history.replaceState(null, '', '#' + h); } catch (e) {} }
  function getHash() { try { return decodeURIComponent((location.hash || '').slice(1)); } catch (e) { return ''; } }
  function text(h) { var d = document.createElement('div'); d.innerHTML = h; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function preview(h) {
    var t = text(h.replace(/<div class="stats">[\s\S]*?<\/div><\/div>/, '').replace(/<figure[\s\S]*?<\/figure>/g, ''));
    t = t.replace(/^(Figure|Chart|Table)[^.]*\.?\s*/, '');
    var m = t.match(/^(.{60,240}?[.?])(\s|$)/); return m ? m[1] : t.slice(0, 200);
  }
  function typeset(el) { if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([el]).catch(function () {}); else setTimeout(function () { typeset(el); }, 600); }

  fetch('data/index.json').then(function (r) { return r.json(); }).then(function (d) {
    IDX = d;
    $('#bookname').textContent = d.title;
    document.title = 'Structural Debates · ' + d.title;
    var links = d.links || {};
    $('#toplinks').innerHTML = (links.pdf ? '<a href="' + esc(links.pdf) + '" target="_blank" rel="noopener">PDF</a>' : '') +
      (links.slides ? '<a class="opt" href="' + esc(links.slides) + '" target="_blank" rel="noopener">Slides (PDF)</a>' : '') +
      (links.pptx ? '<a class="opt" href="' + esc(links.pptx) + '" target="_blank" rel="noopener">PowerPoint</a>' : '') +
      (links.home ? '<a href="' + esc(links.home) + '" target="_blank" rel="noopener">Bible home</a>' : '');
    var nT = 0, nW = 0, nF = 0;
    var nI = 0;
    d.countries.forEach(function (c) { c.themes.forEach(function (t) { if (t.kind === 'industries') nI++; else nT++; nW += t.words; nF += t.figs; }); });
    $('#herostats').innerHTML = '<div><b>' + d.countries.length + '</b><span>Markets</span></div><div><b>' + nT + '</b><span>Debates</span></div>' + (nI ? '<div><b>' + nI + '</b><span>Industrial prowess guides</span></div>' : '') + '<div><b>' + nF + '</b><span>Charts and pictures</span></div><div><b>' + Math.round(nW / 1000) + 'k</b><span>Words</span></div>';
    $('#rail').innerHTML = d.countries.map(function (c) { return '<button data-iso="' + c.iso + '">' + esc(c.name) + '<small>' + c.themes.length + '</small></button>'; }).join('');
    $('#rail').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) showCountry(b.dataset.iso, null, true); });
    var h = getHash().split('/');
    var iso = d.countries.some(function (c) { return c.iso === h[0]; }) ? h[0] : d.countries[0].iso;
    showCountry(iso, h[1] ? +h[1] : null, false);
  });

  window.addEventListener('hashchange', function () {
    if (!IDX) return; var h = getHash().split('/');
    if (h[0] && h[0] !== cur && IDX.countries.some(function (c) { return c.iso === h[0]; })) showCountry(h[0], h[1] ? +h[1] : null, true);
  });
  function showCountry(iso, openN, scroll) {
    var c = IDX.countries.filter(function (x) { return x.iso === iso; })[0];
    cur = iso;
    [].forEach.call(document.querySelectorAll('#rail button'), function (b) {
      var on = b.dataset.iso === iso; b.setAttribute('aria-current', on); if (on && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center' });
    });
    var deb = c.themes.filter(function (t) { return t.kind !== 'industries'; });
    var ind = c.themes.filter(function (t) { return t.kind === 'industries'; });
    var words = deb.reduce(function (a, t) { return a + t.words; }, 0);
    var m = $('#main');
    m.innerHTML = '<div class="country-head"><div><span class="kicker">' + deb.length + ' structural debate' + (deb.length > 1 ? 's' : '') + ' · about ' + mins(words) + ' minutes of reading</span><h2>' + esc(c.name) + '</h2>' +
      '<p>Choose a debate to open the full essay.</p></div></div><div class="grid" id="grid">' +
      deb.map(function (t) { return cardHTML(t); }).join('') + '</div>' +
      (ind.length ? '<section class="indsec"><div class="country-head"><div><span class="kicker">Country guide · separate from the debates</span><h2>Industrial policy and industrial prowess</h2>' +
        '<p>Get up to speed on how this country makes its living: the industrial policy that shaped it, where that policy stands now, the global champions and domestic behemoths, and the key industries and conglomerates. It is a reference guide, kept separate from the structural debates above.</p></div></div><div class="grid">' +
        ind.map(function (t) { return cardHTML(t); }).join('') + '</div></section>' : '');
    m.querySelectorAll('.card').forEach(function (el) {
      el.querySelector('.card-btn').addEventListener('click', function () { toggle(el); });
    });
    setHash(iso);
    if (scroll) window.scrollTo({ top: $('.rail').offsetTop - 56, behavior: 'smooth' });
    if (openN) { var el = m.querySelector('.card[data-n="' + openN + '"]'); if (el) toggle(el); }
    fetchCountry(iso);
  }

  function cardHTML(t) {
    var s = t.stat ? '<div class="kstat"><b title="' + esc(t.stat[0]) + '">' + esc(t.stat[0].split(/[;(,]/)[0]) + '</b><span>' + esc(t.stat[1]) + '</span></div>' : '';
    return '<article class="card' + (t.words > 6000 ? ' flag' : '') + (t.kind === 'industries' ? ' ind' : '') + '" data-n="' + t.n + '"><button class="card-btn" aria-expanded="false">' +
      '<span class="num">' + (t.kind === 'industries' ? 'Country guide' : 'Debate ' + t.n) + '</span><h3>' + esc(t.q) + '</h3><p class="dek">' + esc(t.dek) + '</p>' + s +
      '<span class="meta"><span>' + mins(t.words) + ' min read · ' + t.figs + ' chart' + (t.figs === 1 ? '' : 's') + '</span><span class="go">Read the essay →</span></span></button></article>';
  }

  function fetchCountry(iso) {
    if (!CACHE[iso]) CACHE[iso] = fetch('data/' + iso + '.json').then(function (r) { return r.json(); });
    return CACHE[iso];
  }

  function closeCard(el) {
    el.classList.remove('open');
    var b = el.querySelector('.card-btn'); b.setAttribute('aria-expanded', 'false');
    b.querySelector('.go').textContent = el.classList.contains('ind') ? 'Read the guide →' : 'Read the essay →';
    var e = el.querySelector('.essay-wrap'); if (e) e.remove();
  }

  function toggle(el) {
    if (el.classList.contains('open')) { closeCard(el); setHash(cur); el.scrollIntoView({ block: 'start' }); return; }
    document.querySelectorAll('.card.open').forEach(closeCard);
    el.classList.add('open');
    var b = el.querySelector('.card-btn'); b.setAttribute('aria-expanded', 'true');
    b.querySelector('.go').textContent = 'Close ×';
    var n = +el.dataset.n, wrap = document.createElement('div');
    wrap.className = 'essay-wrap'; wrap.innerHTML = '<div class="essay"><div></div><div class="loading"></div></div>';
    el.appendChild(wrap);
    setHash(cur + '/' + n);
    requestAnimationFrame(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    fetchCountry(cur).then(function (d) {
      var t = d.themes.filter(function (x) { return x.n === n; })[0];
      var id = cur + '-' + n;
      var toc = t.secs.map(function (s, i) { return '<a href="#" data-i="' + i + '">' + esc(s.t) + '</a>'; }).join('');
      var secs = t.secs.map(function (s, i) {
        return '<details class="sec" id="' + id + '-s' + i + '"' + (i === 0 ? ' open' : '') + '><summary><span class="st">' + esc(s.t) + '</span><span class="sp">' + esc(preview(s.h)) + '</span></summary><div class="sbody">' + s.h + '</div></details>';
      }).join('');
      wrap.innerHTML = '<div class="essay"><nav class="toc" aria-label="Parts of this essay"><h5>In this essay</h5>' + toc + '</nav><div class="body">' +
        '<div class="tools"><button data-a="open">Open all parts</button><button data-a="close">Close all parts</button></div>' + t.lead + secs + '</div></div>' +
        '<div class="closebar"><button>Close this ' + (t.kind === 'industries' ? 'guide' : 'debate') + '</button></div>';
      wrap.querySelector('.closebar button').addEventListener('click', function () { toggle(el); });
      wrap.querySelector('.tools').addEventListener('click', function (e) {
        var a = e.target.dataset.a; if (!a) return;
        wrap.querySelectorAll('details.sec').forEach(function (x) { x.open = a === 'open'; });
        if (a === 'open') typeset(wrap);
      });
      wrap.querySelector('.toc').addEventListener('click', function (e) {
        var a = e.target.closest('a'); if (!a) return; e.preventDefault();
        var s = document.getElementById(id + '-s' + a.dataset.i); s.open = true; typeset(s);
        s.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(function () { window.dispatchEvent(new Event('scroll')); }, 900);
      });
      wrap.querySelectorAll('details.sec').forEach(function (x) { x.addEventListener('toggle', function () { if (x.open) typeset(x); }); });
      typeset(wrap.querySelector('.body'));
      var links = wrap.querySelectorAll('.toc a'), secsEl = wrap.querySelectorAll('details.sec');
      var onScroll = function () {
        if (!document.body.contains(wrap)) { window.removeEventListener('scroll', onScroll); return; }
        var k = 0; secsEl.forEach(function (x, j) { if (x.getBoundingClientRect().top < 170) k = j; });
        links.forEach(function (l, j) { l.classList.toggle('on', j === k); });
      };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    });
  }
})();
