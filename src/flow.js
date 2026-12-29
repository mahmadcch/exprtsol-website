/* Flow layer behaviour: pinned scroll stories, word reveals, mission scrub, spotlight, ribbon parallax.
   Progressive enhancement: with no JS, or on small screens, or with reduced motion, the page is a normal static page. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var big = function () { return window.innerWidth >= 981 && window.innerHeight >= 640; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ---------- word split (headlines) and mission words ---------- */
  function splitWords(el, cls) {
    var out = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.nodeValue.split(/(\s+)/), frag = doc.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(doc.createTextNode(p)); return; }
            var w = doc.createElement('span'); w.className = cls;
            if (cls === 'fx-w') { var i = doc.createElement('span'); i.textContent = p; w.appendChild(i); w.style.setProperty('--wi', out.length); }
            else w.textContent = p;
            out.push(w); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !/^(SCRIPT|STYLE|SVG)$/i.test(n.tagName)) walk(n);
      });
    })(el);
    return out;
  }

  if (!reduce) {
    var heads = $$('.o-hero .h-xl, .o-sec .h-lg[id], .o-sec h2.h-md[id]');
    heads.forEach(function (h) { h.classList.add('fx-split'); splitWords(h, 'fx-w'); });
    root.classList.add('fx-ready');
    function gradSlice() {
      $$('.hero .h-xl.fx-split').forEach(function (h) {
        var hr = h.getBoundingClientRect(), w = Math.max(1, hr.width);
        h.querySelectorAll('.fx-w').forEach(function (word) {
          var wr = word.getBoundingClientRect(), x = wr.left - hr.left;
          var i = word.firstElementChild; if (!i) return;
          i.style.setProperty('--gw', w + 'px'); i.style.setProperty('--gx', x + 'px');
        });
      });
    }
    gradSlice(); window.addEventListener('resize', gradSlice);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(gradSlice);
    if ('IntersectionObserver' in window) {
      var hio = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); hio.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
      heads.forEach(function (h) { hio.observe(h); });
    } else heads.forEach(function (h) { h.classList.add('in'); });
  }

  /* ---------- pinned stories ---------- */
  var pins = [];
  function setupPin(sec) {
    var n = parseInt(sec.getAttribute('data-fx-pin'), 10) || 0, mission = sec.hasAttribute('data-fx-mission');
    var rec = { sec: sec, n: n, mission: mission, on: false, idx: -1, words: mission ? splitWords(sec.querySelector('[data-fx-words]'), 'fx-w2') : [] };
    if (n) sec.style.setProperty('--n', n);
    rec.items = n ? $$('[data-i]', sec) : [];
    pins.push(rec);
    return rec;
  }
  $$('[data-fx-pin]').forEach(setupPin);
  $$('[data-fx-mission]').forEach(setupPin);

  function enable(rec) {
    if (reduce || !big()) { rec.sec.classList.remove('fx-on'); rec.on = false; return; }
    rec.sec.classList.add('fx-on');
    var stick = rec.sec.querySelector('.fx-stick');
    if (!rec.mission && stick && stick.scrollHeight > stick.clientHeight + 4) { rec.sec.classList.remove('fx-on'); rec.on = false; return; }
    rec.on = true; update(rec);
  }
  function setActive(rec, i) {
    if (i === rec.idx) return; rec.idx = i;
    rec.items.forEach(function (el) { el.classList.toggle('on', +el.getAttribute('data-i') === i); });
  }
  function update(rec) {
    if (!rec.on) return;
    var r = rec.sec.querySelector('.fx-pin').getBoundingClientRect(), total = r.height - window.innerHeight;
    var p = total > 0 ? clamp(-r.top / total, 0, 1) : 0;
    if (rec.mission) {
      var lit = Math.round(clamp((p - 0.06) / 0.72, 0, 1) * rec.words.length);
      if (lit !== rec.idx) { rec.idx = lit; rec.words.forEach(function (w, k) { w.classList.toggle('on', k < lit); }); }
    } else {
      setActive(rec, Math.min(rec.n - 1, Math.floor(p * rec.n * 0.999)));
      rec.sec.style.setProperty('--p', (p).toFixed(3));
    }
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var vh = window.innerHeight;
      pins.forEach(function (rec) { if (!rec.on) return; var r = rec.sec.getBoundingClientRect(); if (r.bottom > -vh && r.top < vh * 2) update(rec); });
      parallax(); mobileTick();
    });
  }
  function enableAll() { pins.forEach(enable); }
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { pins.forEach(function (r) { r.idx = -1; }); enableAll(); onScroll(); }, 150); });
  window.addEventListener('scroll', onScroll, { passive: true });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { enableAll(); onScroll(); });
  enableAll();

  /* hover and keyboard focus can wake a row too; scrolling takes over again */
  pins.forEach(function (rec) {
    if (rec.mission) return;
    rec.items.forEach(function (el) {
      if (el.tagName !== 'LI' && !el.classList.contains('fx-pv')) return;
      ['mouseenter', 'focusin'].forEach(function (ev) { el.addEventListener(ev, function () { if (rec.on && el.tagName === 'LI' && rec.sec.id === 'paths') setActive(rec, +el.getAttribute('data-i')); }); });
    });
  });

  /* ---------- ribbons: pause off screen, drift with scroll ---------- */
  var ribs = $$('.fx-rib');
  if ('IntersectionObserver' in window) {
    var rio2 = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('paused', !e.isIntersecting); }); }, { threshold: 0 });
    ribs.forEach(function (r) { rio2.observe(r); });
  }
  /* weight: ribbons do not jump with the wheel, they close 7% of the gap each frame, so they lag and settle */
  var ribY = ribs.map(function () { return null; }), ribRaf = 0;
  function ribStep() {
    ribRaf = 0; var moving = false;
    if (root.classList.contains('paused')) return;
    ribs.forEach(function (r, i) {
      var b = r.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight) return;
      var to = -b.top * 0.12, y = ribY[i] === null ? to : ribY[i] + (to - ribY[i]) * 0.07;
      if (Math.abs(to - y) > 0.3) moving = true; else y = to;
      ribY[i] = y; r.firstElementChild.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
    });
    if (moving) ribRaf = requestAnimationFrame(ribStep);
  }
  function parallax() { if (!reduce && !ribRaf) ribRaf = requestAnimationFrame(ribStep); }

  /* ---------- spotlight cards ---------- */
  var spotSel = '.o-path,.lp-card,.pt,.ar-card,.o-why li,.o-flow,.lu-card';
  $$(spotSel).forEach(function (el) { el.classList.add('fx-spot'); });
  var sp;
  doc.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var t = e.target.closest && e.target.closest('.fx-spot'); if (!t) return;
    if (sp) return; sp = requestAnimationFrame(function () { sp = 0; var b = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - b.left) + 'px'); t.style.setProperty('--my', (e.clientY - b.top) + 'px'); });
  }, { passive: true });
  /* ---------- compact screens (phones, small tablets, short windows): same story, no pinning ----------
     The pinned versions need a big tall window. Here the sections stay in normal flow and react to scroll instead:
     mission words light up as the paragraph crosses the screen, the list item nearest the middle of the screen wakes,
     cards rise in one after another, and a tap makes the spotlight glow. Only transform, opacity and colour change. */
  var mob = false;
  function setMode() {
    var m = !reduce && !big();
    if (m === mob) return; mob = m;
    root.classList.toggle('fx-mob', m);
  }
  setMode();
  var focusLists = $$('.fx-paths .o-paths, .fx-how .o-steps').map(function (ul) { return { ul: ul, items: $$(':scope > li', ul), steps: ul.classList.contains('o-steps'), cur: -1 }; });
  var mrec = pins.filter(function (r) { return r.mission; })[0];
  var rvSel = '.fx-spot, .counts li, .o-facts > *, .fx-how .o-steps li, .fx-paths .o-aside, .o-hero .o-actions, .final .btn';
  var rvEls = $$(rvSel).filter(function (el, i, a) { return a.indexOf(el) === i; });
  if (!reduce && 'IntersectionObserver' in window) {
    rvEls.forEach(function (el) {
      var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.style.setProperty('--rd', Math.min(sib, 5) * 70 + 'ms');
    });
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; rio.unobserve(el);
        el.classList.add('in');
        setTimeout(function () { el.classList.remove('fx-rv', 'in'); el.style.removeProperty('--rd'); }, 1300);
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 });
    rvEls.forEach(function (el) { if (mob) el.classList.add('fx-rv'); rio.observe(el); });
    window.addEventListener('resize', function () { setMode(); }, { passive: true });
  }
  function mobileTick() {
    if (!mob) return;
    var vh = window.innerHeight, line = vh * 0.52;
    if (mrec && mrec.words.length) {
      var t = mrec.sec.querySelector('[data-fx-words]'), r = t.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        var lit = Math.round(clamp((vh * 0.9 - r.top) / (r.height + vh * 0.42), 0, 1) * mrec.words.length);
        if (lit !== mrec.midx) { mrec.midx = lit; mrec.words.forEach(function (w, k) { w.classList.toggle('on', k < lit); }); }
      }
    }
    focusLists.forEach(function (L) {
      if (!L.items.length) return;
      var first = L.items[0].getBoundingClientRect(), last = L.items[L.items.length - 1].getBoundingClientRect();
      if (last.bottom < 0 || first.top > vh) return;
      var best = -1, bd = 1e9;
      L.items.forEach(function (li, i) { var b = li.getBoundingClientRect(), d = Math.abs((b.top + b.bottom) / 2 - line); if (d < bd) { bd = d; best = i; } });
      if (best !== L.cur) { L.cur = best; L.items.forEach(function (li, i) { li.classList.toggle('on', i === best); li.classList.toggle('done', L.steps && i < best); }); }
      if (L.steps) L.ul.style.setProperty('--p', clamp((line - first.top) / Math.max(1, last.bottom - first.top), 0, 1).toFixed(3));
    });
  }
  /* a tap lights the spotlight where the finger landed */
  doc.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'touch') return;
    var t = e.target.closest && e.target.closest('.fx-spot'); if (!t) return;
    var b = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - b.left) + 'px'); t.style.setProperty('--my', (e.clientY - b.top) + 'px');
    t.classList.add('tap'); clearTimeout(t.__tp); t.__tp = setTimeout(function () { t.classList.remove('tap'); }, 900);
  }, { passive: true });
  /* footer wordmark and back-to-top rise in */
  var mk = doc.querySelector('.fx-mark');
  if (mk && 'IntersectionObserver' in window) { var mio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { mk.classList.add('in'); mio.disconnect(); } }); }, { threshold: 0.25 }); mio.observe(mk); } else if (mk) mk.classList.add('in');


  onScroll();
})();
