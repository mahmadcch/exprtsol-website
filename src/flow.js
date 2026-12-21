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
      parallax();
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
  function parallax() {
    if (reduce) return;
    ribs.forEach(function (r) {
      var b = r.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight) return;
      r.firstElementChild.style.transform = 'translate3d(0,' + Math.round(-b.top * 0.08) + 'px,0)';
    });
  }

  /* ---------- spotlight cards ---------- */
  var spotSel = '.o-path,.lp-card,.pt,.ar-card,.o-why li,.o-flow,.lu-card';
  $$(spotSel).forEach(function (el) { el.classList.add('fx-spot'); });
  var sp;
  doc.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var t = e.target.closest && e.target.closest('.fx-spot'); if (!t) return;
    if (sp) return; sp = requestAnimationFrame(function () { sp = 0; var b = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - b.left) + 'px'); t.style.setProperty('--my', (e.clientY - b.top) + 'px'); });
  }, { passive: true });
  onScroll();
})();
