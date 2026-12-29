/* eXPRTSOL interactions. Everything is progressive: the page is complete HTML without this file. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var BRAND = 'eXPRTSOL';
  root.classList.add('js');

  /* ---------- global motion pause (WCAG 2.2.2) ---------- */
  var motionBtn = $('#motionBtn');
  function setPaused(p) {
    root.classList.toggle('paused', p);
    if (motionBtn) {
      motionBtn.setAttribute('aria-pressed', String(p));
      var mt = $('.mt', motionBtn); if (mt) mt.textContent = p ? 'Resume motion' : 'Pause motion';
    }
    $$('svg').forEach(function (s) { try { p ? s.pauseAnimations() : s.unpauseAnimations(); } catch (e) {} });
    doc.dispatchEvent(new CustomEvent('motionchange'));
  }
  if (motionBtn) motionBtn.addEventListener('click', function () { setPaused(!root.classList.contains('paused')); });
  if (reduce) setPaused(true);
  var motionOn = function () { return !reduce && !root.classList.contains('paused'); };

  /* ---------- nav + dropdowns ---------- */
  var nav = $('#nav'), burger = $('#burger');
  function onScroll() { if (nav) nav.classList.toggle('solid', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (burger) burger.addEventListener('click', function () {
    var o = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(o));
    burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
  });
  var dds = $$('.dd');
  function closeDd(except) {
    dds.forEach(function (d) { if (d !== except) { d.classList.remove('open'); var b = $('.dd-btn', d); if (b) b.setAttribute('aria-expanded', 'false'); } });
  }
  dds.forEach(function (d) {
    var b = $('.dd-btn', d);
    b.addEventListener('click', function (e) { e.stopPropagation(); closeDd(d); var o = d.classList.toggle('open'); b.setAttribute('aria-expanded', String(o)); });
    $$('.dd-panel a', d).forEach(function (a) { a.addEventListener('click', function () { closeDd(); if (nav) nav.classList.remove('open'); if (burger) burger.setAttribute('aria-expanded', 'false'); }); });
  });
  doc.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.dd')) closeDd(); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDd(); if (nav) nav.classList.remove('open'); if (burger) burger.setAttribute('aria-expanded', 'false'); } });
  $$('#navlinks > a').forEach(function (a) { a.addEventListener('click', function () { if (nav) nav.classList.remove('open'); if (burger) burger.setAttribute('aria-expanded', 'false'); }); });

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.rv').forEach(function (el) { rio.observe(el); });
  } else { $$('.rv').forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- counters ---------- */
  $$('[data-count]').forEach(function (el) {
    var n = +el.dataset.count, suf = el.dataset.suffix || '', pre = el.dataset.prefix || '', done = false;
    if (reduce || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (es, o) {
      if (!es[0].isIntersecting || done) return; done = true; o.disconnect();
      var t0 = performance.now(), d = 1300;
      (function f(t) {
        var p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(n * e).toLocaleString('en-US') + suf;
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    }, { threshold: 0.6 }).observe(el);
  });

  /* ---------- typing effect for answers ---------- */
  var typers = new WeakMap();
  function typeIn(item) {
    $$('[data-type]', item).forEach(function (sp) {
      var full = sp.getAttribute('data-full') || sp.textContent;
      sp.setAttribute('data-full', full);
      clearInterval(typers.get(sp));
      if (!sp.__sr) { var s = doc.createElement('span'); s.className = 'sr'; s.textContent = full; sp.parentNode.insertBefore(s, sp); sp.__sr = s; }
      if (!motionOn()) { sp.textContent = full; sp.classList.remove('typing'); sp.removeAttribute('aria-hidden'); if (sp.__sr) sp.__sr.hidden = true; return; }
      sp.setAttribute('aria-hidden', 'true'); sp.__sr.hidden = false;
      sp.textContent = ''; sp.classList.add('typing');
      var k = 0, step = Math.max(1, Math.ceil(full.length / 160));
      var id = setInterval(function () {
        k = Math.min(full.length, k + step); sp.textContent = full.slice(0, k);
        if (k >= full.length) { clearInterval(id); sp.classList.remove('typing'); }
      }, 22);
      typers.set(sp, id);
    });
  }
  function typeDone(item) {
    $$('[data-type]', item).forEach(function (sp) {
      var full = sp.getAttribute('data-full'); clearInterval(typers.get(sp));
      if (full) { sp.textContent = full; sp.classList.remove('typing'); sp.removeAttribute('aria-hidden'); if (sp.__sr) sp.__sr.hidden = true; }
    });
  }

  /* ---------- scene engine: looping, steppable animations ----------
     Modes: cumulative (steps stack up, default) or tabs (one step shown at a time).
     Complete at rest: the final state is shown first and the loop starts when the scene is on screen.
     Emits a bubbling "scene:cycle" event each time the loop wraps. */
  function Scene(el) {
    var mode = el.dataset.mode || 'cumulative', N = +el.dataset.steps, ms = +el.dataset.interval || 2400;
    var items = $$('[data-s]', el), btns = $$('[data-go]', el), bar = $('[data-bar]', el);
    var label = $$('[data-label]', el).filter(function (x) { return !x.hasAttribute('data-go'); })[0];
    var tog = $('[data-toggle]', el), track = $('.vsl-rail', el) || $('.wf-nodes', el) || $('.o-track', el);
    var i = 0, timer = null, vis = false, userPaused = false, started = false, last = -1;
    function set(n) {
      i = n; el.dataset.step = n;
      items.forEach(function (it) {
        var s = +it.dataset.s, eq = mode === 'tabs' || it.hasAttribute('data-only');
        var on = eq ? s === n : s <= n, was = it.classList.contains('on');
        it.classList.toggle('on', on);
        if (it.querySelector && it.querySelector('[data-type]')) {
          if (on && !was && n !== last) typeIn(it); else if (!on) typeDone(it);
        }
      });
      last = n;
      btns.forEach(function (b) {
        var k = +b.dataset.go, cur = k === n, on = mode === 'tabs' ? cur : k <= n;
        b.classList.toggle('on', on); b.classList.toggle('cur', cur);
        if (b.getAttribute('role') === 'tab') { b.setAttribute('aria-selected', String(cur)); b.tabIndex = cur ? 0 : -1; }
        else b.setAttribute('aria-pressed', String(cur));
        if (cur && label) label.textContent = b.dataset.label || b.textContent.trim();
      });
      if (bar) el.style.setProperty('--p', n / N);
      if (track) el.style.setProperty('--prog', Math.max(0, (n - 1) / (N - 1)));
    }
    function durFor(n) {
      var it = items.filter(function (x) { return +x.dataset.s === n && x.dataset.dur; })[0];
      return it ? +it.dataset.dur : ms;
    }
    var manual = el.hasAttribute('data-manual'); // shows its finished state and moves only when a visitor clicks
    function running() { return !manual && vis && !userPaused && motionOn(); }
    function tick() {
      clearTimeout(timer); if (!running()) return;
      var wrap = i >= N, delay = wrap ? (mode === 'tabs' ? durFor(i) : ms * 1.8) : (mode === 'tabs' ? durFor(i) : ms);
      timer = setTimeout(function () {
        if (wrap) el.dispatchEvent(new CustomEvent('scene:cycle', { bubbles: true }));
        set(wrap ? 1 : i + 1); tick();
      }, delay);
    }
    function syncTog() { el.dataset.paused = String(userPaused); }
    btns.forEach(function (b) { b.addEventListener('click', function () { userPaused = true; syncTog(); clearTimeout(timer); last = -1; set(+b.dataset.go); }); });
    if (tog) tog.addEventListener('click', function () { userPaused = !userPaused; syncTog(); if (!userPaused) tick(); else clearTimeout(timer); });
    doc.addEventListener('motionchange', function () {
      if (motionOn()) tick(); else { clearTimeout(timer); items.forEach(function (it) { if (it.querySelector && it.querySelector('[data-type]')) typeDone(it); }); }
    });
    el.classList.add('ready'); syncTog();
    // complete at rest
    set(+el.dataset.start || (mode === 'tabs' ? 1 : N));
    if (mode === 'tabs') items.forEach(function (it) { if (it.querySelector && it.querySelector('[data-type]')) typeDone(it); });
    el.sceneApi = {
      restart: function (n) { userPaused = false; syncTog(); clearTimeout(timer); last = -1; set(n || 1); tick(); },
      isRunning: running
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        vis = es[0].isIntersecting;
        if (vis && !started && !manual && motionOn()) { started = true; last = -1; set(+el.dataset.start || 1); }
        if (vis) tick(); else clearTimeout(timer);
      }, { threshold: 0.25 }).observe(el);
    }
    // arrow keys on tab-like rails
    el.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('[role="tablist"]') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        var k = Math.min(N, Math.max(1, i + (e.key === 'ArrowRight' ? 1 : -1))); userPaused = true; syncTog(); last = -1; set(k);
        var b = btns.filter(function (x) { return +x.dataset.go === k; })[0]; if (b) b.focus();
      }
    });
  }
  $$('[data-scene]').forEach(Scene);

  /* ---------- redesign: workflow board tabs ---------- */
  (function () {
    var board = $('[data-board]'); if (!board) return;
    var tabs = $$('[data-flow-tab]', board), panels = $$('[data-flow]', board);
    function show(id, focus) {
      tabs.forEach(function (t) { var on = t.dataset.flowTab === id; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
      panels.forEach(function (p) {
        var on = p.dataset.flow === id; p.hidden = !on;
        if (on) { var sc = $('[data-scene]', p); if (sc && sc.sceneApi) sc.sceneApi.restart(1); }
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t.dataset.flowTab); });
      t.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault(); var k = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length; show(tabs[k].dataset.flowTab, true);
      });
    });
  })();

  /* ---------- redesign: AI Opportunity Check (runs in the browser, nothing is sent) ---------- */
  (function () {
    var f = $('#assessForm'); if (!f) return;
    var err = $('#asErr'), res = $('#asResult');
    var bands = [
      { min: 15, t: 'Strong first candidate', x: 'This workflow looks clear, repeatable and safe enough to start with. The next step is to write the scope and the acceptance criteria.', l: ['Pick one owner who can decide and review exceptions', 'Gather a small set of real examples to test on', 'Agree in writing what “good enough” means before anything is built'], k: 'Discuss this workflow' },
      { min: 9, t: 'Promising, but map it first', x: 'There is something worth automating here, but parts are unclear. A short mapping exercise will tell you what to fix before building anything.', l: ['Write the steps down, including the exceptions', 'List which rules decide the easy cases', 'Find out which systems the work touches and who can grant access'], k: 'Ask about a workflow Blueprint' },
      { min: 0, t: 'Not yet, and that is a useful answer', x: 'This workflow is probably too unclear, too rare or too risky to automate well right now. Fixing the basics first will save money later.', l: ['Describe the process in plain steps', 'Collect real examples', 'Decide who owns it and who reviews mistakes'], k: 'Talk it through with us' }
    ];
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var total = 0, ok = true;
      for (var i = 0; i < 10; i++) { var c = f.querySelector('input[name="q' + i + '"]:checked'); if (!c) { ok = false; break; } total += +c.value; }
      err.hidden = ok;
      if (!ok) { var first = f.querySelector('.o-q input:not(:checked)'); var grp = $$('.o-q', f).filter(function (q) { return !q.querySelector('input:checked'); })[0]; if (grp) { var inp = $('input', grp); if (inp) inp.focus(); } return; }
      var b = bands.filter(function (x) { return total >= x.min; })[0];
      $('#asTitle').textContent = b.t; $('#asScore').textContent = total + ' out of 20'; $('#asText').textContent = b.x;
      $('#asList').innerHTML = b.l.map(function (x) { return '<li><svg class="ic sm" aria-hidden="true"><use href="#i-check"/></svg><span>' + x + '</span></li>'; }).join('');
      $('#asCta').innerHTML = '<a class="btn btn-brass btn-lg" href="../#contact">' + b.k + '</a><a class="btn btn-ghost btn-lg" href="../how-we-work/">How we work</a>';
      res.hidden = false; res.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });
    f.addEventListener('reset', function () { res.hidden = true; err.hidden = true; });
  })();

  /* ---------- hero slider: plays itself, in order, then loops ----------
     Slide 1 advances when its walkthrough finishes (scene:cycle). Slides 2 and 3 advance after their data-dur.
     Controls: tabs, arrows, and a pause button. Honors the global pause and reduced motion. */
  var hero = $('.hero'), slides = $$('.slide'), tabs = $$('[data-slide]'), cur = 0;
  var heroPlay = $('#heroPlay'), heroPaused = false, heroVis = false, heroFocus = false, elapsed = 0, lastT = 0, raf = 0;
  function dur(k) { return +(slides[k] && slides[k].dataset.dur) || 10000; }
  function setProg(p) { var t = tabs[cur]; if (t) t.style.setProperty('--hp', p); }
  function show(n, manual) {
    cur = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { var on = k === cur; s.hidden = !on; s.classList.toggle('on', on); });
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === cur)); t.tabIndex = k === cur ? 0 : -1; t.style.setProperty('--hp', k < cur ? 1 : 0); });
    elapsed = 0; lastT = 0;
    var sc = $('[data-scene]', slides[cur]); if (sc && sc.sceneApi) sc.sceneApi.restart(1);
    if (manual) { /* keep playing from the selected slide unless the visitor paused */ }
    heroLoop();
  }
  function heroRunning() { return heroVis && !heroPaused && !heroFocus && motionOn() && slides.length > 1; }
  function heroLoop() {
    cancelAnimationFrame(raf); lastT = 0;
    if (!heroRunning()) return;
    raf = requestAnimationFrame(function f(t) {
      if (!heroRunning()) { lastT = 0; return; }
      if (lastT) elapsed += t - lastT; lastT = t;
      var d = dur(cur), p = Math.min(1, elapsed / d);
      setProg(p);
      if (elapsed >= (cur === 0 ? d * 1.15 : d)) { show(cur + 1); return; }
      raf = requestAnimationFrame(f);
    });
  }
  if (slides.length) {
    slides.forEach(function (s) { if (s.hidden) s.classList.remove('on'); });
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { show(k, true); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
        show(cur + d, true); tabs[cur].focus(); e.preventDefault();
      });
    });
    var pv = $('#prevSlide'), nx = $('#nextSlide');
    if (pv) pv.addEventListener('click', function () { show(cur - 1, true); });
    if (nx) nx.addEventListener('click', function () { show(cur + 1, true); });
    // slide 1: move on as soon as its walkthrough completes a full pass
    slides[0].addEventListener('scene:cycle', function () { if (cur === 0 && heroRunning() && elapsed > 4000) show(1); });
    if (heroPlay) {
      heroPlay.addEventListener('click', function () {
        heroPaused = !heroPaused;
        heroPlay.setAttribute('aria-pressed', String(heroPaused));
        heroPlay.setAttribute('aria-label', heroPaused ? 'Resume slide rotation' : 'Pause slide rotation');
        heroLoop();
      });
    }
    var ctl = $('.hero-ctl');
    if (ctl) { ctl.addEventListener('focusin', function () { heroFocus = true; heroLoop(); }); ctl.addEventListener('focusout', function () { heroFocus = false; heroLoop(); }); }
    doc.addEventListener('motionchange', heroLoop);
    if ('IntersectionObserver' in window && hero) {
      new IntersectionObserver(function (es) { heroVis = es[0].isIntersecting; heroLoop(); }, { threshold: 0.35 }).observe(hero);
    }
    if (tabs[0]) tabs[0].style.setProperty('--hp', 0);
  }

  /* ---------- ten-agent slider: moves by itself, pauses on hover, focus, the pause button and the global pause ---------- */
  $$('[data-rail]').forEach(function (rail) {
    var track = $('.ar-track', rail), cards = $$('.ar-card', rail), bar = $('[data-rail-bar]', rail), play = $('[data-rail-play]', rail);
    var prev = $('[data-rail-prev]', rail), next = $('[data-rail-next]', rail);
    var idx = 0, vis = false, user = false, hov = false, foc = false, raf = 0, t0 = 0, MS = 3800, settle = 0;
    function stepPx() { var c = cards[0]; return c ? c.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 16) : 300; }
    function perView() { return Math.max(1, Math.round((track.clientWidth + 16) / stepPx())); }
    function maxIdx() { return Math.max(0, cards.length - perView()); }
    var manual = rail.hasAttribute('data-manual');
    function running() { return !manual && vis && !user && !hov && !foc && motionOn(); }
    function kick() { cancelAnimationFrame(raf); t0 = 0; if (bar) bar.style.width = '0'; if (running()) raf = requestAnimationFrame(loop); }
    function go(n) {
      var m = maxIdx(); idx = n < 0 ? m : n > m ? 0 : n;
      track.scrollTo({ left: idx * stepPx(), behavior: reduce ? 'auto' : 'smooth' }); kick();
    }
    function loop(ts) {
      if (!running()) { raf = 0; return; }
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / MS); if (bar) bar.style.width = (p * 100) + '%';
      if (p >= 1) { go(idx + 1); return; }
      raf = requestAnimationFrame(loop);
    }
    track.addEventListener('scroll', function () { clearTimeout(settle); settle = setTimeout(function () { idx = Math.min(maxIdx(), Math.round(track.scrollLeft / stepPx())); }, 120); }, { passive: true });
    if (prev) prev.addEventListener('click', function () { go(idx - 1); });
    if (next) next.addEventListener('click', function () { go(idx + 1); });
    if (play) play.addEventListener('click', function () {
      user = !user; play.setAttribute('aria-pressed', String(user));
      play.setAttribute('aria-label', user ? 'Resume the slider' : 'Pause the slider'); kick();
    });
    rail.addEventListener('mouseenter', function () { hov = true; kick(); });
    rail.addEventListener('mouseleave', function () { hov = false; kick(); });
    rail.addEventListener('focusin', function () { foc = true; kick(); });
    rail.addEventListener('focusout', function () { foc = false; kick(); });
    doc.addEventListener('motionchange', kick);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; kick(); }, { threshold: 0.3 }).observe(rail);
  });

  /* ---------- agents page: the film (ten chapters, one per agent) ---------- */
  $$('[data-film]').forEach(function (f) {
    var chs = $$('.film-ch', f), N = chs.length, CH = 9000, TOTAL = N * CH, t = 0, cur = 0, playing = false, vis = false, raf = 0, last = 0;
    var fill = $('[data-film-fill]', f), time = $('[data-film-time]', f), title = $('[data-film-title]', f), cnt = $('[data-film-count]', f), big = $('[data-film-big]', f), bigT = $('[data-film-big-t]', f);
    var pbtn = $('[data-film-play]', f), track = $('[data-film-track]', f), cb = $$('[data-film-ch]', f), names = cb.map(function (b) { return b.textContent.trim(); });
    function fmt(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
    function show(k, restart) {
      if (k !== cur || restart) {
        chs.forEach(function (c, i) { c.classList.toggle('on', i === k); if (i === k) c.removeAttribute('aria-hidden'); else c.setAttribute('aria-hidden', 'true'); });
        cb.forEach(function (b, i) { if (i === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
        title.textContent = 'AI ' + names[k]; cnt.textContent = (k + 1) + ' / ' + N;
        var sc = $('[data-scene]', chs[k]); if (sc && sc.sceneApi) sc.sceneApi.restart(1);
        cur = k;
      }
    }
    function paint() {
      var pct = Math.min(100, t / TOTAL * 100); fill.style.width = pct + '%'; time.textContent = fmt(t) + ' / ' + fmt(TOTAL);
      track.setAttribute('aria-valuenow', String(Math.round(pct)));
    }
    function setPlaying(on) {
      playing = on; f.classList.toggle('playing', on); f.classList.remove('idle'); pbtn.setAttribute('aria-pressed', String(on));
      f.classList.toggle('paused-film', !on && t > 0 && t < TOTAL); cancelAnimationFrame(raf); last = 0; if (on) raf = requestAnimationFrame(loop);
    }
    function loop(ts) {
      if (!playing) return;
      if (!last) last = ts;
      var dt = ts - last; last = ts;
      if (vis && motionOn()) {
        t += Math.min(dt, 120);
        if (t >= TOTAL) { t = TOTAL; paint(); end(); return; }
        show(Math.min(N - 1, Math.floor(t / CH)));
        paint();
      }
      raf = requestAnimationFrame(loop);
    }
    function end() { playing = false; f.classList.remove('playing'); f.classList.add('ended'); pbtn.setAttribute('aria-pressed', 'false'); bigT.textContent = 'Watch again'; }
    function goto(k, autoplay) {
      t = k * CH; f.classList.remove('ended'); bigT.textContent = 'Watch the 90 second film'; show(k, true); paint();
      if (autoplay) setPlaying(true);
    }
    big.addEventListener('click', function () { if (t >= TOTAL || f.classList.contains('ended')) goto(0, true); else setPlaying(true); });
    pbtn.addEventListener('click', function () { if (f.classList.contains('ended')) goto(0, true); else setPlaying(!playing); });
    cb.forEach(function (b, i) { b.addEventListener('click', function () { goto(i, true); }); });
    function seek(e) { var r = track.getBoundingClientRect(); var x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); t = Math.min(TOTAL - 1, x * TOTAL); f.classList.remove('ended'); show(Math.floor(t / CH), true); paint(); }
    track.addEventListener('click', seek);
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); goto(Math.max(0, Math.min(N - 1, cur + (e.key === 'ArrowRight' ? 1 : -1)))); }
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }, { threshold: 0.3 }).observe(f); else vis = true;
    f.filmApi = { goto: goto };
    paint();
  });
  doc.addEventListener('click', function (e) {
    var j = e.target.closest && e.target.closest('[data-film-jump]');
    if (j) { var f = $('[data-film]'); if (f && f.filmApi) { f.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); f.filmApi.goto(+j.getAttribute('data-film-jump'), true); } return; }
    var c = e.target.closest && e.target.closest('[data-cfg-pick]');
    if (c) { var sel = $('[data-cfg]'); if (sel) { sel.value = c.getAttribute('data-cfg-pick'); sel.dispatchEvent(new Event('change')); } }
  });

  /* ---------- home hero: soft light that follows the pointer (fine pointers only) ---------- */
  var heroEl = $('.hero');
  if (heroEl && window.matchMedia && window.matchMedia('(pointer:fine)').matches && !reduce) {
    heroEl.addEventListener('pointermove', function (e) {
      var r = heroEl.getBoundingClientRect(); heroEl.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); heroEl.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    }, { passive: true });
  }

  /* ---------- agents page: plan configurator and sticky sub-nav highlight ---------- */
  var cfg = $('[data-cfg]');
  if (cfg) cfg.addEventListener('change', function () { $$('.cfg-panel').forEach(function (p) { p.hidden = p.getAttribute('data-agent') !== cfg.value; }); });
  var sn = $('.sn nav');
  if (sn && 'IntersectionObserver' in window) {
    var links = $$('a', sn), secs = links.map(function (a) { return doc.getElementById((a.getAttribute('href') || '').slice(1)); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a, i) { a.setAttribute('aria-current', String(secs[i] === e.target)); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { if (s) io.observe(s); });
  }

  /* ---------- generic tabs (data-tabs), optional auto-advance (data-autotabs) ---------- */
  $$('[data-tabs]').forEach(function (box) {
    var list = $('[role="tablist"]', box), bs = $$('[role="tab"]', box), auto = box.hasAttribute('data-autotabs'), idx = 0;
    function sel(b, fromAuto) {
      idx = bs.indexOf(b);
      bs.forEach(function (x) {
        var on = x === b; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
        var p = doc.getElementById(x.getAttribute('aria-controls')); if (p) {
          p.hidden = !on; p.classList.toggle('on', on);
          if (on) { var sc = $('[data-scene]', p); if (sc && sc.sceneApi) sc.sceneApi.restart(1); }
        }
      });
      if (!fromAuto) auto = false;                                  // a visitor's own choice ends auto-advance
    }
    bs.forEach(function (b, k) {
      b.addEventListener('click', function () { sel(b); });
      b.addEventListener('keydown', function (e) {
        var vert = list.getAttribute('aria-orientation') === 'vertical';
        var nextK = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (e.key === 'Home') nextK = -k; if (e.key === 'End') nextK = bs.length - 1 - k;
        if (nextK === undefined) return;
        if (vert && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
        var t = bs[(k + nextK + bs.length) % bs.length]; sel(t); t.focus(); e.preventDefault();
      });
    });
    if (auto) box.addEventListener('scene:cycle', function (e) {
      if (!auto || !motionOn() || !e.target.closest || !e.target.closest('.tab-panel,[role="tabpanel"]')) return;
      sel(bs[(idx + 1) % bs.length], true);
    });
  });

  /* ---------- inquiry context: remember what the visitor picked ---------- */
  var fId = $('#fId'), fInt = $('#fInt'), fMsg = $('#fMsg');
  function pickInterest(id) {
    if (fId) fId.value = id;
    if (fInt && $('option[value="' + id + '"]', fInt)) fInt.value = id;
  }
  var autoMsg = '';
  $$('[data-pick]').forEach(function (a) {
    a.addEventListener('click', function () {
      pickInterest(a.dataset.pick);
      if (a.dataset.note && fMsg && (!fMsg.value || fMsg.value === autoMsg)) { autoMsg = 'I am interested in ' + a.dataset.note + '.'; fMsg.value = autoMsg; }
    });
  });
  $$('[data-chip]').forEach(function (c) {
    c.addEventListener('click', function () {
      var on = c.getAttribute('aria-pressed') !== 'true';
      $$('[data-chip]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      c.setAttribute('aria-pressed', String(on));
      pickInterest(on ? c.dataset.chip : 'general');
    });
  });
  function syncChips() { $$('[data-chip]').forEach(function (c) { c.setAttribute('aria-pressed', String(fInt && fInt.value === c.dataset.chip)); }); }
  if (fInt) fInt.addEventListener('change', function () { if (fId) fId.value = fInt.value; syncChips(); });
  // arriving from a service or package page: ?pick=<id> pre-selects the inquiry
  try {
    var pk = new URLSearchParams(location.search).get('pick');
    if (pk && fInt && $('option[value="' + pk.replace(/[^a-z0-9-]/gi, '') + '"]', fInt)) {
      pickInterest(pk); syncChips();
      if (fMsg && !fMsg.value) { autoMsg = 'I am interested in ' + $('option[value="' + pk + '"]', fInt).text + '.'; fMsg.value = autoMsg; }
    }
  } catch (e) {}
  $('#fUrl') && ($('#fUrl').value = location.href.split('#')[0]);
  try { var q = new URLSearchParams(location.search), u = []; ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (k) { if (q.get(k)) u.push(k + '=' + q.get(k)); }); $('#fUtm') && ($('#fUtm').value = u.join('&')); } catch (e) {}

  /* ---------- quote calculator: service + level, add-ons, care plan ---------- */
  var cSvc = $('#cSvc'), cTier = $('#cTier');
  if (cSvc) {
    var oStart = $('#oStart'), oRange = $('#oRange'), oCare = $('#oCare'), oQuote = $('#oQuote');
    var lastCfg = '', TIER = ['', 'Starter', 'Standard', 'Premium'];
    var calc = function () {
      var opt = cSvc.options[cSvc.selectedIndex], fixed = opt.hasAttribute('data-fixed');
      if (cTier) { cTier.disabled = fixed; if (fixed) cTier.value = '1'; }
      var t = cTier ? +cTier.value : 1, base = +(opt.dataset['p' + t] || opt.dataset.p1), lo = base, hi = base, quotes = [], names = [];
      $$('input[name="cAdd"]:checked').forEach(function (c) {
        var em = c.nextElementSibling, label = em ? em.firstChild.textContent.trim() : c.value; names.push(label);
        if (c.dataset.quote) quotes.push(label); else { lo += +c.dataset.min; hi += +c.dataset.max; }
      });
      var care = $('input[name="cCare"]:checked'), cv = care ? +care.value : 0;
      oStart.textContent = money(base);
      oRange.textContent = lo === hi ? money(lo) : money(lo) + ' to ' + money(hi);
      oQuote.textContent = quotes.length ? 'Plus, by quote: ' + quotes.join(', ') : '';
      oCare.textContent = cv ? money(cv) + ' per month (' + care.dataset.name + ')' : 'None';
      var name = opt.textContent.replace(/\s*\(from\)$/, ''), fromWord = (!fixed || /\(from\)$/.test(opt.textContent)) ? 'from ' : '';
      lastCfg = 'I would like an indicative quote.\n\nStarting point: ' + name + (fixed ? '' : ', ' + TIER[t] + ' level') + ' (' + fromWord + money(base) + ')\nAdd-ons: ' + (names.length ? names.join(', ') : 'none') + '\nIndicative range: ' + oRange.textContent + (quotes.length ? ' plus by-quote items' : '') + '\nCare plan: ' + (cv ? care.dataset.name + ' (' + money(cv) + ' per month)' : 'none') + '\n\nI understand this is indicative and not a binding quotation. The final scope and price are confirmed in a written proposal.';
    };
    $$('#calc select, #calc input').forEach(function (x) { x.addEventListener('change', calc); }); calc();
    var send = $('#oSend');
    if (send) send.addEventListener('click', function () { calc(); if (fMsg) { fMsg.value = lastCfg; autoMsg = ''; } pickInterest(cSvc.value); if (fId && !(fInt && $('option[value="' + cSvc.value + '"]', fInt))) fId.value = 'calculator'; syncChips(); });
  }

  /* ---------- lead form: success is shown only after a confirmed submission ---------- */
  var form = $('#leadForm');
  if (form) {
    var err = $('#fErr'), btn = $('#fBtn'), okMsg = $('#fOk'), fb = $('#fFallback');
    var fields = [['fName', 'your name'], ['fEmail', 'a valid business email']];
    var selText = function () { return (fInt.options[fInt.selectedIndex] || {}).text || 'General inquiry'; };
    var msgFor = function () {
      var g = function (id) { var e = doc.getElementById(id); return e ? e.value.trim() : ''; };
      return 'Hello ' + BRAND + ',\n\n' + (g('fMsg') || 'I would like to discuss a project.') + '\n\nName: ' + g('fName') + '\nEmail: ' + g('fEmail') + '\nCompany: ' + g('fCo') + '\nWebsite: ' + g('fWeb') + '\nPhone: ' + g('fPh') + '\nRegion: ' + g('fReg') + '\nInterested in: ' + selText() + '\nPreferred contact: ' + g('fCm');
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault(); err.hidden = true; fb.hidden = true; okMsg.hidden = true;
      var bad = [];
      fields.forEach(function (f) { var el = doc.getElementById(f[0]), v = el.value.trim(), ok = f[0] === 'fEmail' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : v.length > 1; el.setAttribute('aria-invalid', String(!ok)); if (!ok) bad.push(f[1]); });
      var cons = $('#fConsent'); if (!cons.checked) bad.push('your consent to be contacted');
      if ($('input[name="bot-field"]', form).value) return;                 // honeypot
      if (bad.length) { err.textContent = 'Please provide ' + bad.join(' and ') + '.'; err.hidden = false; var first = $('[aria-invalid="true"]', form) || cons; first.focus(); return; }
      btn.disabled = true; btn.textContent = 'Sending...';
      var data = new URLSearchParams(new FormData(form)).toString();
      var done = function (okFlag) {
        btn.disabled = false; btn.textContent = 'Send inquiry';
        if (okFlag) { okMsg.hidden = false; form.reset(); syncChips(); if (window.dataLayer) window.dataLayer.push({ event: 'lead_form_submit_success' }); return; }
        var m = msgFor(), subj = 'Inquiry: ' + selText();
        $('p', fb).textContent = 'We could not send this form from here, so nothing has been sent yet. Use one of these to reach us instead.';
        $('#fMail', fb).href = 'mailto:info@exprtsol.com?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(m);
        $('#fWa', fb).href = 'https://wa.me/923060999927?text=' + encodeURIComponent(m);
        fb.hidden = false;
      };
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data })
        .then(function (r) { done(r.ok && r.status < 300); }).catch(function () { done(false); });
    });
    var copy = $('#fCopy');
    if (copy) copy.addEventListener('click', function () {
      var t = msgFor();
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy message'; }, 2000); }, function () { copy.textContent = 'Select and copy manually'; });
    });
  }


  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Karachi clock (real, local to the visitor's browser) ---------- */
  [['#khiTime', 'Asia/Karachi', 'UTC+5'], ['#klTime', 'Asia/Kuala_Lumpur', 'UTC+8']].forEach(function (c) {
    var el = $(c[0]);
    if (!el || !window.Intl || !Intl.DateTimeFormat) return;
    var tick = function () {
      try { el.textContent = new Intl.DateTimeFormat('en-US', { timeZone: c[1], weekday: 'long', hour: 'numeric', minute: '2-digit' }).format(new Date()) + ' (' + c[2] + ')'; } catch (e) { el.textContent = c[2]; }
    };
    tick(); setInterval(tick, 30000);
  });

  /* ---------- theme preview: ?theme=daylight | split | dusk (default look is unchanged without it) ---------- */
  (function () {
    var t = new URLSearchParams(location.search).get('theme');
    if (!t || !/^(daylight|split|dusk)$/.test(t)) return;
    var root = document.documentElement; root.setAttribute('data-theme', t);
    var light = [];
    if (t === 'daylight') { $$('.hero,.strip,.sec').forEach(function (e) { light.push(e); e.classList.remove('dark'); }); }
    if (t === 'split') { ['catalog', 'services', 'solutions', 'work', 'pricing', 'faq', 'resources'].forEach(function (id) { var e = document.getElementById(id); if (e) light.push(e); }); }
    light.forEach(function (e) { e.classList.add('lt'); });
  })();
})();

/* ---------- floating dock: shows after scrolling, back-to-top ---------- */
(function () {
  var dock = document.getElementById('dock'), up = document.getElementById('toTop');
  if (!dock) return;
  var ticking = false;
  function sync() {
    ticking = false;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    dock.classList.toggle('on', y > Math.max(360, window.innerHeight * 0.5));
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
  window.addEventListener('resize', sync);
  sync();
  if (up) up.addEventListener('click', function () {
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    var h = document.querySelector('.skip'); if (h) { try { h.focus({ preventScroll: true }); h.blur(); } catch (e) {} }
  });
})();

/* Guides page: filter the article list by topic. Without JS every guide is listed. */
(function () {
  var bar = document.querySelector('.bfilter'), grid = document.getElementById('blogGrid');
  if (!bar || !grid) return;
  var empty = document.getElementById('blogEmpty');
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-blog-cat]'); if (!b) return;
    var cat = b.getAttribute('data-blog-cat'), shown = 0;
    bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); x.classList.toggle('on', x === b); });
    grid.querySelectorAll('.bcard').forEach(function (c) { var on = cat === 'all' || c.getAttribute('data-cat') === cat; c.hidden = !on; if (on) shown++; });
    if (empty) empty.hidden = shown > 0;
  });
})();

/* Home: arrow buttons for the Latest guides row. Swipe, trackpad and keyboard scrolling work without them. */
(function () {
  var tr = document.getElementById('latTrack'), pv = document.getElementById('latPrev'), nx = document.getElementById('latNext');
  if (!tr || !pv || !nx) return;
  var step = function () { var c = tr.querySelector('.lat-card'); return c ? c.getBoundingClientRect().width + 18 : 300; };
  var sync = function () { pv.disabled = tr.scrollLeft < 4; nx.disabled = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4; };
  pv.addEventListener('click', function () { tr.scrollBy({ left: -step() }); });
  nx.addEventListener('click', function () { tr.scrollBy({ left: step() }); });
  tr.addEventListener('scroll', sync, { passive: true }); window.addEventListener('resize', sync); sync();
})();

/* Opening the files straight from a folder (file://) has no web server to serve a folder's index.html, so
   folder links show a directory listing. Point them at index.html there. On the live site this does nothing. */
(function () {
  if (location.protocol !== 'file:') return;
  document.querySelectorAll('a[href]').forEach(function (a) {
    var h = a.getAttribute('href'), m = h.match(/^([^?#:]*\/)([?#].*)?$/);
    if (m) a.setAttribute('href', m[1] + 'index.html' + (m[2] || ''));
  });
})();
