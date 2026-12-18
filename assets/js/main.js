/* =========================================================
   Rizzo'sTur — Consultoria de Visto Americano (Premium)
   Configurações (Pixel, WhatsApp, planilha): assets/js/config.js
   ========================================================= */
(function () {
  'use strict';
  var CFG = window.LP_CONFIG || {};
  var track = window.track || function () {};
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia('(pointer: fine)').matches;
  var G = window.gsap, ST = window.ScrollTrigger;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var rand = function (a, b) { return a + Math.random() * (b - a); };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var html = document.documentElement;
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  if (!G) { html.classList.add('js-ready'); }
  if (G && ST) G.registerPlugin(ST);

  /* ---------------- Lenis (rolagem suave) ---------------- */
  var lenis = null;
  if (G && window.Lenis && !RM) {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on('scroll', ST.update);
    G.ticker.add(function (t) { lenis.raf(t * 1000); });
    G.ticker.lagSmoothing(0);
  }
  function scrollToEl(el, off) {
    off = off == null ? -70 : off;
    if (lenis) lenis.scrollTo(el, { offset: off, duration: 1.6 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + off, behavior: RM ? 'auto' : 'smooth' });
  }

  /* ---------------- header + fab ---------------- */
  var hdr = $('.hdr'), fab = $('.wa-fab'), lastY = 0;
  function onScroll() {
    var sy = window.scrollY;
    hdr.classList.toggle('is-solid', sy > 60);
    hdr.classList.toggle('is-hidden', sy > 500 && sy > lastY + 2);
    if (sy < lastY - 2) hdr.classList.remove('is-hidden');
    fab.classList.toggle('show', sy > window.innerHeight * 0.6);
    lastY = sy;
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // esconde o botão flutuante enquanto a ficha está na tela (não cobre o botão de enviar)
  var apply = $('#analise');
  if (apply && 'IntersectionObserver' in window) new IntersectionObserver(function (en) {
    fab.classList.toggle('off', en[0].isIntersecting);
  }, { threshold: 0.15 }).observe(apply);

  /* ---------------- WhatsApp direto ---------------- */
  var waBase = 'https://wa.me/' + CFG.WHATSAPP;
  var waDefault = waBase + '?text=' + encodeURIComponent("Olá, Rizzo'sTur! Vim pelo site e quero saber mais sobre a assessoria para visto americano.");
  $$('.js-wa').forEach(function (a) {
    a.href = waDefault; a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', function () { track('Contact', { content_name: CFG.CONTENT_NAME }); });
  });

  /* ---------------- âncoras ---------------- */
  $$('a[href^="#"]').forEach(function (a) {
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    a.addEventListener('click', function (e) {
      var t = $(id); if (!t) return;
      e.preventDefault(); scrollToEl(t, id === '#analise' ? -40 : -70);
    });
  });

  /* ---------------- ViewContent ---------------- */
  var svc = $('#servicos');
  if (svc && 'IntersectionObserver' in window) new IntersectionObserver(function (en, o) {
    if (en[0].isIntersecting) { track('ViewContent', { content_name: CFG.CONTENT_NAME }); o.disconnect(); }
  }, { threshold: 0.25 }).observe(svc);

  /* =========================================================
     CARIMBOS (SVG com textura de tinta)
     ========================================================= */
  var sid = 0;
  var INK = { blue: '#1f4fa8', red: '#9a2a3c', green: '#2c6a4d', purple: '#5a3e8e', gold: '#9c6d14' };
  var STAMPS = {
    perfil: { shape: 'circle', top: 'PERFIL', mid: 'ANALISADO', bot: "★ RIZZO'STUR ★", color: INK.blue, rot: -10 },
    ds160: { shape: 'rect', top: 'FORMULÁRIO', mid: 'DS-160', bot: 'REVISADO · OK', color: INK.red, rot: 7 },
    agenda: { shape: 'oval', top: 'CASV + CONSULADO', mid: 'AGENDADO', bot: '★ ★ ★', color: INK.green, rot: -5 },
    prep: { shape: 'circle', top: 'ENTREVISTA', mid: 'PREPARADO', bot: '★ SIMULAÇÃO ★', color: INK.purple, rot: 12 },
    acomp: { shape: 'rect', top: 'ACOMPANHAMENTO', mid: 'ATÉ O FIM', bot: "RIZZO'STUR", color: INK.gold, rot: -7 },
    brand: { shape: 'circle', top: "RIZZO'STUR", mid: 'ASSESSORIA', bot: '★ VISTO AMERICANO ★', color: INK.gold, rot: 8 },
    final: { shape: 'rect', top: "RIZZO'STUR · PRÉ-ANÁLISE", mid: 'SOLICITADA', bot: 'EM BREVE NO SEU WHATSAPP', color: INK.blue, rot: -9 }
  };
  function stampSVG(d) {
    var id = 'st' + (sid++), c = d.color, t;
    if (d.shape === 'circle') {
      t = '<svg viewBox="0 0 160 160"><g filter="url(#ink)">' +
        '<g fill="none" stroke="' + c + '"><circle cx="80" cy="80" r="74" stroke-width="4.5"/><circle cx="80" cy="80" r="66" stroke-width="1.4"/>' +
        '<path d="M12 64H148M12 96H148" stroke-width="1.6"/></g>' +
        '<path id="' + id + 't" d="M28,80 A52,52 0 0 1 132,80" fill="none"/><path id="' + id + 'b" d="M21,80 A59,59 0 0 0 139,80" fill="none"/>' +
        '<g fill="' + c + '"><text font-size="12.5" letter-spacing="2.4" text-anchor="middle"><textPath href="#' + id + 't" startOffset="50%">' + d.top + '</textPath></text>' +
        '<text font-size="10" letter-spacing="2" text-anchor="middle"><textPath href="#' + id + 'b" startOffset="50%">' + d.bot + '</textPath></text>' +
        '<text x="80" y="87.5" font-size="20" text-anchor="middle" textLength="112" lengthAdjust="spacingAndGlyphs">' + d.mid + '</text></g></g></svg>';
    } else if (d.shape === 'rect') {
      t = '<svg viewBox="0 0 220 130"><g filter="url(#ink)"><g fill="none" stroke="' + c + '"><rect x="4" y="4" width="212" height="122" rx="9" stroke-width="4.5"/><rect x="13" y="13" width="194" height="104" rx="5" stroke-width="1.3"/>' +
        '<path d="M26 48H194M26 96H194" stroke-width="1.3"/></g><g fill="' + c + '" text-anchor="middle">' +
        '<text x="110" y="38" font-size="12" letter-spacing="2.6"' + (d.top.length > 15 ? ' textLength="176" lengthAdjust="spacingAndGlyphs"' : '') + '>' + d.top + '</text>' +
        '<text x="110" y="84" font-size="32" textLength="168" lengthAdjust="spacingAndGlyphs">' + d.mid + '</text>' +
        '<text x="110" y="111" font-size="10.5" letter-spacing="2.4"' + (d.bot.length > 15 ? ' textLength="172" lengthAdjust="spacingAndGlyphs"' : '') + '>' + d.bot + '</text></g></g></svg>';
    } else {
      t = '<svg viewBox="0 0 220 140"><g filter="url(#ink)"><g fill="none" stroke="' + c + '"><ellipse cx="110" cy="70" rx="104" ry="64" stroke-width="4.5"/><ellipse cx="110" cy="70" rx="94" ry="54" stroke-width="1.3"/></g>' +
        '<g fill="' + c + '" text-anchor="middle"><text x="110" y="47" font-size="11.5" letter-spacing="2.2">' + d.top + '</text>' +
        '<text x="110" y="83" font-size="28" textLength="150" lengthAdjust="spacingAndGlyphs">' + d.mid + '</text>' +
        '<text x="110" y="104" font-size="11" letter-spacing="4">' + d.bot + '</text></g></g></svg>';
    }
    return t;
  }
  function makeStamp(key, parent, pos) {
    var d = STAMPS[key], el = document.createElement('div');
    el.className = 'stamp stamp--' + d.shape;
    el.innerHTML = stampSVG(d);
    if (pos) { el.style.left = pos[0] + '%'; el.style.top = pos[1] + '%'; }
    el._rot = (pos && pos[2] != null) ? pos[2] : d.rot;
    parent.appendChild(el);
    if (G) G.set(el, { rotation: el._rot, opacity: 0 });
    return el;
  }
  function slam(el, shakeTarget, delay) {
    if (!G || RM) { el.style.opacity = .92; return; }
    var r = el._rot || 0;
    return G.fromTo(el, { opacity: 0, scale: 2.6, rotation: r - 22, y: -30 },
      { opacity: .93, scale: 1, rotation: r, y: 0, duration: .34, delay: delay || 0, ease: 'power4.in',
        onComplete: function () {
          if (shakeTarget) G.fromTo(shakeTarget, { y: 0 }, { y: 4, duration: .05, yoyo: true, repeat: 1, ease: 'power1.out' });
          G.fromTo(el, { scale: 1.04 }, { scale: 1, duration: .25, ease: 'power2.out' });
        } });
  }
  function unstamp(el) { if (G) G.to(el, { opacity: 0, scale: 1.3, duration: .25, overwrite: true }); else el.style.opacity = 0; }

  /* =========================================================
     HERO — roseta guilloché + passaporte
     ========================================================= */
  (function rosette() {
    var g = $('#rosette'); if (!g) return;
    var svg = g.ownerSVGElement, ns = 'http://www.w3.org/2000/svg';
    var defs = document.createElementNS(ns, 'defs');
    defs.innerHTML = '<linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc93" stop-opacity=".55"/><stop offset=".5" stop-color="#e3b84f" stop-opacity=".25"/><stop offset="1" stop-color="#6f8fd6" stop-opacity=".35"/></linearGradient>';
    svg.insertBefore(defs, g);
    var paths = '';
    function curve(R, A, k, ph, steps) {
      var d = '';
      for (var i = 0; i <= steps; i++) {
        var t = i / steps * Math.PI * 2, r = R + A * Math.cos(k * t + ph);
        d += (i ? 'L' : 'M') + (r * Math.cos(t)).toFixed(1) + ',' + (r * Math.sin(t)).toFixed(1);
      }
      return '<path d="' + d + 'Z"/>';
    }
    for (var i = 0; i < 18; i++) paths += curve(230, 38, 24, i * Math.PI / 9, 720);
    for (var j = 0; j < 14; j++) paths += curve(150, 26, 18, j * Math.PI / 7, 540);
    for (var k = 0; k < 10; k++) paths += curve(80, 16, 12, k * Math.PI / 5, 360);
    g.innerHTML = paths;
    if (G && !RM) G.to(g, { rotation: 360, duration: 240, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
  })();

  var ppStamps = $('#ppStamps'), pp = $('#passport'), ppTilt = $('.pp-tilt');
  var heroStamps = [
    makeStamp('ds160', ppStamps, [0, 0, -8]),
    makeStamp('agenda', ppStamps, [38, 24, 9]),
    makeStamp('prep', ppStamps, [2, 47, -13]),
    makeStamp('brand', ppStamps, [50, 60, 7])
  ];
  var ppStatus = $('#ppStatus');

  function heroIntro() {
    html.classList.add('js-ready');
    if (!G || RM) {
      if (G) G.set(pp, { xPercent: 0 }), G.set('#ppCover', { rotationY: -178 });
      heroStamps.forEach(function (s) { s.style.opacity = .92; });
      ppStatus.textContent = 'PRONTO PARA A ENTREVISTA'; ppStatus.classList.add('is-ready');
      return;
    }
    G.set(pp, { xPercent: -25, x: 0 });
    var tl = G.timeline({ delay: .15 });
    tl.from('[data-ln]', { yPercent: 115, duration: 1.4, stagger: .12, ease: 'expo.out' })
      .from('[data-intro]', { y: 34, opacity: 0, duration: 1.2, stagger: .1, ease: 'expo.out' }, .35)
      .from('[data-intro-pp]', { y: 90, rotationX: 35, rotationZ: -6, opacity: 0, duration: 1.6, ease: 'expo.out' }, .25)
      .to('#ppCover', { rotationY: -178, duration: 1.7, ease: 'power3.inOut' }, 1.3)
      .to(pp, { xPercent: 0, duration: 1.7, ease: 'power3.inOut' }, 1.3);
    heroStamps.forEach(function (s, i) { tl.add(function () { slam(s, ppTilt); }, 3.0 + i * .55); });
    tl.add(function () {
      G.to(ppStatus, { opacity: 0, duration: .25, onComplete: function () {
        ppStatus.textContent = 'PRONTO PARA A ENTREVISTA'; ppStatus.classList.add('is-ready');
        G.to(ppStatus, { opacity: 1, duration: .4 });
      } });
    }, 5.4);

    // inclinação com o mouse
    if (FINE) {
      var rx = G.quickTo(ppTilt, 'rotationX', { duration: .9, ease: 'power3' }),
          ry = G.quickTo(ppTilt, 'rotationY', { duration: .9, ease: 'power3' });
      $('#hero').addEventListener('mousemove', function (e) {
        var px = e.clientX / innerWidth - .5, py = e.clientY / innerHeight - .5;
        ry(px * 16); rx(-py * 12);
      });
    }
    // parallax ao rolar
    G.to('.hero__bg img', { yPercent: 12, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.hero__copy', { y: -80, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.pp-stage', { y: -140, rotation: -4, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* =========================================================
     PAINEL DE PARTIDAS (split-flap)
     ========================================================= */
  (function board() {
    var rowsEl = $('#boardRows'); if (!rowsEl) return;
    var W = [11, 15, 20];
    var SETS = [
      [['ORLANDO', 'FÉRIAS', 'DS-160 REVISADO'], ['NOVA YORK', 'TURISMO', 'CASV AGENDADO'], ['MIAMI', 'NEGÓCIOS', 'PRONTO P/ ENTREVISTA']],
      [['LAS VEGAS', 'EVENTO', 'PERFIL ANALISADO'], ['WASHINGTON', 'VISITA FAMILIAR', 'RENOVAÇÃO EM CURSO'], ['LOS ANGELES', 'TURISMO', 'ENTREVISTA AGENDADA']],
      [['BOSTON', 'INTERCÂMBIO', 'DOCUMENTOS OK'], ['CHICAGO', 'NEGÓCIOS', 'DS-160 REVISADO'], ['HOUSTON', 'CONGRESSO', 'CASV AGENDADO']]
    ];
    var CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    var cells = [];
    for (var r = 0; r < 3; r++) {
      var row = document.createElement('div'); row.className = 'brow';
      var rc = [];
      ['de', 'mo', 'st'].forEach(function (cls, c) {
        var f = document.createElement('div'); f.className = 'fl fl--' + cls;
        var arr = [];
        for (var i = 0; i < W[c]; i++) { var s = document.createElement('span'); s.className = 'flap'; s.textContent = ' '; f.appendChild(s); arr.push(s); }
        row.appendChild(f); rc.push(arr);
      });
      rowsEl.appendChild(row); cells.push(rc);
    }
    function flipTo(el, ch, steps, delay) {
      if (RM) { el.textContent = ch; return; }
      setTimeout(function () {
        var n = 0;
        (function step() {
          el.classList.remove('f'); void el.offsetWidth; el.classList.add('f');
          el.textContent = n < steps ? CH[(Math.random() * CH.length) | 0] : ch;
          if (n++ < steps) setTimeout(step, 70);
        })();
      }, delay);
    }
    function show(set) {
      SETS[set].forEach(function (rowData, r) {
        rowData.forEach(function (txt, c) {
          var p = txt.padEnd(W[c], ' ');
          cells[r][c].forEach(function (el, i) {
            var ch = p[i] === ' ' ? '\u00a0' : p[i];
            if (el.textContent === ch) return;
            flipTo(el, ch, 3 + ((Math.random() * 5) | 0), r * 140 + i * 28 + c * 60);
          });
        });
      });
    }
    var k = 0, started = false;
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting && !started) {
        started = true; show(0);
        if (!RM) setInterval(function () { k = (k + 1) % SETS.length; show(k); }, 5200);
      }
    }, { threshold: .3 }).observe(rowsEl);
    var clk = $('#boardClock');
    function tick() { try { clk.textContent = new Date().toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' }) + ' BRT'; } catch (e) {} }
    tick(); setInterval(tick, 15000);
  })();

  /* =========================================================
     TEXTOS: títulos palavra a palavra, manifesto e entradas
     ========================================================= */
  function splitWords(el, cls, inner) {
    var out = [];
    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      var isEm = node.nodeType === 1, txt = node.textContent;
      var frag = document.createDocumentFragment();
      txt.split(/(\s+)/).forEach(function (w) {
        if (!w) return;
        if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); return; }
        var o = document.createElement('span'); o.className = cls;
        var content = isEm ? '<em>' + w + '</em>' : w;
        o.innerHTML = inner ? '<span>' + content + '</span>' : content;
        frag.appendChild(o); out.push(inner ? o.firstChild : o);
      });
      el.replaceChild(frag, node);
    });
    return out;
  }

  function scrollAnims() {
    if (!G || RM) return;
    $$('.split').forEach(function (el) {
      var w = splitWords(el, 'w', true);
      G.from(w, { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: el, start: 'top 86%' } });
    });
    var man = $('#manifesto');
    if (man) {
      var mw = splitWords(man, 'mw', false);
      G.to(mw, { opacity: 1, stagger: .08, ease: 'none', scrollTrigger: { trigger: man, start: 'top 78%', end: 'bottom 42%', scrub: .6 } });
    }
    G.set('.up', { y: 50, opacity: 0 });
    ST.batch('.up', { start: 'top 90%', once: true, onEnter: function (b) { G.to(b, { y: 0, opacity: 1, duration: 1.3, ease: 'expo.out', stagger: .1 }); } });

    $$('.svc__media').forEach(function (m) {
      G.fromTo(m, { clipPath: 'inset(14% 12% 14% 12% round 26px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: m, start: 'top 95%', end: 'top 35%', scrub: true } });
      G.fromTo(m.querySelector('img'), { yPercent: -8 }, { yPercent: 2, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    [['.renew__bg', '.renew'], ['.final__bg', '.final']].forEach(function (p) {
      G.fromTo(p[0], { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: p[1], start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    G.from('.ftr__big', { yPercent: 40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.ftr__big', start: 'top 95%' } });
  }

  /* =========================================================
     JORNADA — 5 carimbos
     ========================================================= */
  function journey() {
    var steps = $$('.jstep'), slots = $('#jStamps');
    var POS = [[4, 2, -10], [44, 6, 7], [6, 33, -4], [52, 38, 12], [12, 66, -7]];
    var pageStamps = steps.map(function (s, i) { return makeStamp(s.dataset.stamp, slots, POS[i]); });
    var cardStamps = steps.map(function (s) { return makeStamp(s.dataset.stamp, $('.jstep__stamp', s), null); });
    var idxEl = $('#jIdx'), bar = $('#jBar'), vpage = $('.vpage'), cur = -1;

    function setStep(i) {
      if (i === cur) return;
      steps.forEach(function (s, k) { s.classList.toggle('is-on', k === i); s.classList.toggle('is-past', k < i); });
      idxEl.textContent = '0' + (i + 1);
      bar.style.width = ((i + 1) / steps.length * 100) + '%';
      pageStamps.forEach(function (st, k) {
        if (k <= i && !st._on) { st._on = true; slam(st, vpage, k > cur ? 0 : 0); }
        if (k > i && st._on) { st._on = false; unstamp(st); }
      });
      cur = i;
    }

    if (!G || RM) {
      pageStamps.concat(cardStamps).forEach(function (s) { s.style.opacity = .92; });
      steps.forEach(function (s) { s.classList.add('is-on'); });
      return;
    }
    var mm = G.matchMedia();
    mm.add('(min-width: 1000px)', function () {
      ST.create({
        trigger: '.journey__pin', pin: true, start: 'top top', end: function () { return '+=' + innerHeight * 4; },
        onUpdate: function (self) { setStep(Math.min(steps.length - 1, Math.floor(self.progress * steps.length * .999))); },
        onEnter: function () { setStep(0); }
      });
      G.from('.vpage', { y: 120, rotation: -12, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.journey', start: 'top 60%' } });
      return function () { cur = -1; pageStamps.forEach(function (s) { s._on = false; G.set(s, { opacity: 0 }); }); };
    });
    mm.add('(max-width: 999px)', function () {
      cardStamps.forEach(function (st) {
        ST.create({ trigger: st.parentNode, start: 'top 80%', once: true, onEnter: function () { slam(st, st.parentNode.parentNode); } });
      });
    });
  }

  /* =========================================================
     BENTO — demonstrações animadas
     ========================================================= */
  function inView(el, fn) {
    var done = false;
    new IntersectionObserver(function (en, o) { if (en[0].isIntersecting && !done) { done = true; o.disconnect(); fn(); } }, { threshold: .35 }).observe(el);
  }

  // DS-160
  (function () {
    var body = $('#dsBody'); if (!body) return;
    var ROWS = [
      ['Purpose of trip to the U.S.', 'TEMP. BUSINESS/PLEASURE (B1/B2)'],
      ['Intended date of arrival', 'JULY 2027'],
      ['Address where you will stay', 'ORLANDO, FLORIDA'],
      ['Have you ever been refused a U.S. visa?', 'NO']
    ];
    var els = ROWS.map(function (r) {
      var d = document.createElement('div'); d.className = 'ds__row';
      d.innerHTML = '<small>' + r[0] + '</small><span class="ds__val"></span><span class="ds__ok">REVISADO</span>';
      body.appendChild(d); return { v: $('.ds__val', d), ok: $('.ds__ok', d), t: r[1] };
    });
    async function run() {
      while (true) {
        for (var i = 0; i < els.length; i++) {
          var e = els[i]; e.v.classList.add('typing');
          for (var c = 1; c <= e.t.length; c++) { e.v.textContent = e.t.slice(0, c); await wait(RM ? 0 : 42 + Math.random() * 40); }
          e.v.classList.remove('typing'); await wait(250); e.ok.classList.add('on'); await wait(350);
        }
        if (RM) return;
        await wait(3200);
        els.forEach(function (e) { e.v.textContent = ''; e.ok.classList.remove('on'); });
        await wait(500);
      }
    }
    inView(body, run);
  })();

  // Calendário
  (function () {
    var grid = $('#calGrid'); if (!grid) return;
    var now = new Date(), m = new Date(now.getFullYear(), now.getMonth() + 2, 1);
    var name = m.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    $('#calMonth').textContent = name.charAt(0).toUpperCase() + name.slice(1);
    'DSTQQSS'.split('').forEach(function (d) { var b = document.createElement('b'); b.textContent = d; grid.appendChild(b); });
    var first = m.getDay(), days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), cells = [];
    for (var i = 0; i < first; i++) grid.appendChild(document.createElement('span'));
    for (var d = 1; d <= days; d++) {
      var c = document.createElement('span'); c.className = 'cal__d'; c.textContent = d;
      var dow = (first + d - 1) % 7;
      if (dow > 0 && dow < 6 && (d * 7) % 5 < 2) c.classList.add('av');
      grid.appendChild(c); cells.push(c);
    }
    var badge = $('#calBadge'), calA = $('#calA'), calB = $('#calB');
    async function run() {
      while (true) {
        var av = cells.filter(function (c) { return c.classList.contains('av'); });
        badge.textContent = 'buscando datas…'; badge.classList.remove('ok'); calA.textContent = calB.textContent = '—';
        for (var i = 0; i < av.length; i++) { av[i].classList.add('scan'); await wait(RM ? 0 : 150); av[i].classList.remove('scan'); }
        var a = av[1], b = av[av.length - 2];
        a.classList.add('pick'); calA.textContent = 'dia ' + a.textContent; await wait(700);
        b.classList.add('pick'); calB.textContent = 'dia ' + b.textContent; await wait(400);
        badge.textContent = 'datas confirmadas ✓'; badge.classList.add('ok');
        if (RM) return;
        await wait(3500); a.classList.remove('pick'); b.classList.remove('pick'); await wait(400);
      }
    }
    inView(grid, run);
  })();

  // Simulação de entrevista
  (function () {
    var box = $('#chat'); if (!box) return;
    var SEQ = [['o', 'Qual o objetivo da sua viagem?'], ['y', 'Turismo. Vou com a minha família para Orlando.'], ['o', 'Quanto tempo pretende ficar?'], ['y', 'Dez dias, em julho.'], ['o', 'Com o que você trabalha?'], ['y', 'Tenho uma empresa há oito anos.']];
    function add(cls, html) {
      var m = document.createElement('div'); m.className = 'msg msg--' + cls; m.innerHTML = html; box.appendChild(m);
      requestAnimationFrame(function () { requestAnimationFrame(function () { m.classList.add('in'); }); });
      while (box.children.length > 4) box.removeChild(box.firstChild);
      return m;
    }
    async function run() {
      while (true) {
        for (var i = 0; i < SEQ.length; i++) {
          var s = SEQ[i];
          if (s[0] === 'o' && !RM) { var t = add('t', '<span class="dots"><i></i><i></i><i></i></span>'); await wait(1000); box.removeChild(t); }
          add(s[0], '<small>' + (s[0] === 'o' ? 'Oficial consular' : 'Você') + '</small>' + s[1]);
          await wait(RM ? 0 : (s[0] === 'o' ? 900 : 1400));
        }
        if (RM) return;
        await wait(2600); box.innerHTML = '';
      }
    }
    inView(box, run);
  })();

  // Notificações
  (function () {
    var box = $('#notifs'); if (!box) return;
    var MSG = ['Seu DS-160 foi revisado e está pronto.', 'Entrevista agendada! Enviamos o seu checklist.', 'Simulação de entrevista confirmada para amanhã, 19h.', 'Lembrete: leve o passaporte e a confirmação do DS-160.'];
    var ic = '<span class="nt__ic"><svg viewBox="0 0 32 32"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3Z"/></svg></span>';
    var els = MSG.map(function (t) {
      var n = document.createElement('div'); n.className = 'nt';
      n.innerHTML = ic + '<div><b>Rizzo\'sTur <span>agora</span></b><p>' + t + '</p></div>';
      box.appendChild(n); return n;
    });
    var head = 0;
    function layout() {
      els.forEach(function (n, i) {
        var age = (head - i + els.length) % els.length;
        if (age > 2) { n.style.opacity = 0; n.style.transform = 'translateY(150px) scale(.88)'; n.style.zIndex = 0; }
        else { n.style.opacity = [1, .7, .35][age]; n.style.transform = 'translateY(' + age * 66 + 'px) scale(' + (1 - age * .05) + ')'; n.style.zIndex = 10 - age; }
      });
    }
    inView(box, function () {
      if (RM) { head = 2; layout(); return; }
      layout(); setInterval(function () {
        head = (head + 1) % els.length;
        var n = els[head]; n.style.transition = 'none'; n.style.opacity = 0; n.style.transform = 'translateY(-30px) scale(.96)';
        void n.offsetWidth; n.style.transition = ''; layout();
      }, 2400);
    });
  })();

  // Checklist
  (function () {
    var list = $('#chk'); if (!list) return;
    var li = $$('li', list);
    async function run() {
      while (true) {
        for (var i = 0; i < li.length; i++) { await wait(RM ? 0 : 550); li[i].classList.add('on'); }
        if (RM) return;
        await wait(3000); li.forEach(function (l) { l.classList.remove('on'); }); await wait(600);
      }
    }
    inView(list, run);
  })();

  // brilho que segue o mouse nos cards
  if (FINE) $$('.tile').forEach(function (t) {
    t.addEventListener('mousemove', function (e) {
      var r = t.getBoundingClientRect();
      t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* =========================================================
     DESTINOS — rolagem horizontal
     ========================================================= */
  function destinations() {
    if (!G || RM) return;
    var track = $('#destTrack');
    G.matchMedia().add('(min-width: 1000px)', function () {
      var dist = function () { return track.scrollWidth - innerWidth + 60; };
      var tw = G.to(track, { x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: { trigger: '.dest__pin', pin: true, start: 'top top', end: function () { return '+=' + dist(); }, scrub: 1, invalidateOnRefresh: true } });
      $$('.dcard__img img', track).forEach(function (img) {
        G.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentNode, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
      });
      $$('.dcard', track).forEach(function (c) {
        G.from(c, { y: 60, rotation: 3, opacity: .3, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left 100%', end: 'left 65%', scrub: true } });
      });
    });
  }

  /* =========================================================
     VERIFICADOR DE RENOVAÇÃO
     ========================================================= */
  var verifSummary = '';
  (function () {
    var box = $('#verif'); if (!box) return;
    var ans = [null, null, null, null], fg = $('#ringFg'), txt = $('#ringTxt'), res = $('#verifRes');
    $$('.yn', box).forEach(function (yn) {
      $$('button', yn).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('button', yn).forEach(function (x) { x.classList.toggle('on', x === b); });
          ans[+yn.dataset.q] = +b.dataset.v; update();
        });
      });
    });
    function update() {
      var yes = ans.filter(function (a) { return a === 1; }).length, done = ans.filter(function (a) { return a !== null; }).length;
      fg.style.strokeDashoffset = 170 * (1 - yes / 4);
      txt.textContent = yes + '/4';
      if (done < 4) { res.textContent = 'Faltam ' + (4 - done) + ' resposta' + (4 - done > 1 ? 's' : '') + '.'; verifSummary = ''; return; }
      verifSummary = yes + '/4 critérios favoráveis';
      res.textContent = yes === 4
        ? 'Ótimos sinais! Pelo indicativo, você pode ter direito à renovação sem entrevista. Vamos confirmar?'
        : 'Talvez seja necessária uma nova entrevista — e nós preparamos você para ela, do início ao fim.';
      fg.style.stroke = yes === 4 ? '#3fb37f' : '#e3b84f';
      if (G && !RM) G.fromTo(res, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .6, ease: 'expo.out' });
    }
  })();

  /* =========================================================
     FICHA DE PRÉ-ANÁLISE (formulário qualificatório)
     ========================================================= */
  (function () {
    var form = $('#leadForm'); if (!form) return;
    var steps = $$('.qstep', form), total = steps.length, cur = 1, busy = false;
    var btnNext = $('#quizNext'), btnBack = $('#quizBack'), btnSubmit = $('#quizSubmit');
    var errBox = $('#quizError'), count = $('#quizCount'), slotsEl = $('#fichaSlots');
    var fichaNo = 'RZ-' + String(new Date().getFullYear()).slice(2) + '-' + String(Math.floor(1000 + Math.random() * 9000));
    $('#fichaNo').textContent = 'Nº ' + fichaNo; form.elements.ficha.value = fichaNo;

    // slots (carimbos de progresso)
    var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'], COLORS = [INK.blue, INK.red, INK.green, INK.purple, INK.gold, INK.blue];
    var slots = ROMAN.map(function (r, i) {
      var s = document.createElement('span'); s.className = 'slot'; s.textContent = r;
      var mini = document.createElement('span'); mini.className = 'mini';
      mini.innerHTML = '<svg viewBox="0 0 60 60"><g filter="url(#ink)" fill="none" stroke="' + COLORS[i] + '"><circle cx="30" cy="30" r="26" stroke-width="3"/><circle cx="30" cy="30" r="21" stroke-width="1"/><path d="M19 31l7 7 15-16" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
      mini.style.opacity = 0; mini._rot = rand(-18, 18); s.appendChild(mini); slotsEl.appendChild(s); return s;
    });
    function markSlot(i) {
      var s = slots[i]; if (!s || s.classList.contains('done')) return;
      s.classList.add('done'); var mini = $('.mini', s);
      if (G && !RM) G.fromTo(mini, { opacity: 0, scale: 2.2, rotation: mini._rot - 20 }, { opacity: .9, scale: 1, rotation: mini._rot, duration: .3, ease: 'power4.in' });
      else mini.style.opacity = .9;
    }
    function unmarkFrom(i) { for (var k = i; k < slots.length; k++) { slots[k].classList.remove('done'); $('.mini', slots[k]).style.opacity = 0; } }

    // UTMs, fbclid e página
    var qs = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach(function (k) {
      var v = qs.get(k) || sessionStorage.getItem('rz_' + k) || '';
      if (qs.get(k)) sessionStorage.setItem('rz_' + k, v);
      form.elements[k].value = v;
    });
    form.elements.pagina.value = location.href.split('#')[0];

    // pergunta 5 muda conforme o serviço
    var Q5 = {
      'Primeiro visto': { key: 'Passaporte', q: 'Você já tem passaporte válido?', o: ['Sim, válido', 'Vence em menos de 6 meses', 'Não tenho / vou tirar', 'Não sei'] },
      'Renovação de visto': { key: 'Visto anterior', q: 'Quando seu visto venceu (ou vai vencer)?', o: ['Ainda está válido', 'Venceu há menos de 12 meses', 'Venceu há mais de 12 meses', 'Não lembro'] },
      'Visto negado anteriormente': { key: 'Negativa', q: 'Há quanto tempo foi a negativa?', o: ['Menos de 6 meses', 'Entre 6 e 12 meses', 'Entre 1 e 3 anos', 'Mais de 3 anos'] },
      'Outro tipo de visto (estudante/trabalho)': { key: 'Tipo de visto', q: 'Qual tipo de visto você precisa?', o: ['Estudante (F/M)', 'Intercâmbio (J)', 'Trabalho', 'Ainda não sei'] }
    };
    var lastServ = null;
    function checked(n) { var el = form.querySelector('input[name="' + n + '"]:checked'); return el ? el.value : ''; }
    function buildQ5() {
      var s = checked('servico') || 'Primeiro visto';
      if (s === lastServ) return; lastServ = s;
      var d = Q5[s];
      $('#q5legend').textContent = d.q;
      $('#q5opts').innerHTML = d.o.map(function (o, k) {
        return '<label class="opt"><input type="radio" name="detalhe" data-key="' + d.key + '" value="' + o + '"' + (k === 0 ? ' required' : '') + '><span>' + o + '</span></label>';
      }).join('');
      unmarkFrom(4);
    }
    function answered(n) {
      var radios = $$('input[type=radio]', steps[n - 1]);
      return !radios.length || radios.some(function (r) { return r.checked; });
    }
    function ui() {
      count.textContent = cur < total ? 'Pergunta ' + cur + ' de ' + (total - 1) : 'Último passo · seus dados';
      slots.forEach(function (s, i) { s.classList.toggle('cur', i === cur - 1); });
      btnBack.hidden = cur === 1;
      btnSubmit.hidden = cur !== total;
      btnNext.hidden = cur === total || !answered(cur);
      errBox.textContent = '';
    }
    function go(n) {
      n = Math.max(1, Math.min(total, n));
      if (n === cur || busy) return;
      if (n === 5) buildQ5();
      var dir = n > cur ? 1 : -1, from = steps[cur - 1], to = steps[n - 1];
      cur = n; ui();
      if (!G || RM) { from.classList.remove('is-active'); to.classList.add('is-active'); return; }
      busy = true;
      G.to(from, { opacity: 0, x: -40 * dir, duration: .22, ease: 'power2.in', onComplete: function () {
        from.classList.remove('is-active'); G.set(from, { clearProps: 'all' });
        to.classList.add('is-active');
        G.fromTo(to, { opacity: 0, x: 40 * dir }, { opacity: 1, x: 0, duration: .6, ease: 'expo.out', onComplete: function () { busy = false; } });
        G.from($$('.opt, .fld, .consent', to), { y: 16, opacity: 0, duration: .6, stagger: .05, ease: 'expo.out' });
      } });
      var top = form.getBoundingClientRect().top;
      if (top < 0) scrollToEl(form, -90);
    }

    var started = false;
    function start() { if (!started) { started = true; track('InitiateCheckout', { content_name: CFG.CONTENT_NAME }); } }
    form.addEventListener('focusin', start);
    form.addEventListener('change', function (e) {
      start();
      if (e.target.type === 'radio') {
        markSlot(cur - 1);
        if (e.target.name === 'servico') { lastServ = lastServ === e.target.value ? lastServ : null; }
        setTimeout(function () { if (cur < total) go(cur + 1); }, 380);
      }
    });
    btnNext.addEventListener('click', function () { if (!answered(cur)) { errBox.textContent = 'Escolha uma opção para continuar.'; return; } go(cur + 1); });
    btnBack.addEventListener('click', function () { go(cur - 1); });

    // botões que já escolhem o serviço
    $$('[data-servico]').forEach(function (b) {
      b.addEventListener('click', function () {
        var r = form.querySelector('input[name="servico"][value="' + b.dataset.servico + '"]');
        if (!r) return;
        r.checked = true; lastServ = null; start(); markSlot(0);
        if (b.id === 'verifCta' && verifSummary) form.elements.verificador.value = verifSummary;
        setTimeout(function () { if (cur === 1) go(2); }, 900);
      });
    });

    // máscara do WhatsApp
    var tel = form.elements.whatsapp;
    tel.addEventListener('input', function () {
      var d = tel.value.replace(/\D/g, '').slice(0, 11), o = d;
      if (d.length > 2) o = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      if (d.length > 7) o = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
      tel.value = o;
    });
    function val(n) { var el = form.elements[n]; return el ? (el.value || '').trim() : ''; }
    function score() {
      var p = 0, q = checked('quando');
      if (q === 'Nos próximos 3 meses') p += 3; else if (q === 'Entre 3 e 6 meses') p += 2; else if (q === 'Entre 6 e 12 meses') p += 1;
      if (checked('profissao') !== 'Estudante / outro') p += 2;
      if (checked('pessoas') !== 'Só para mim') p += 1;
      return p >= 5 ? 'Quente' : p >= 3 ? 'Morno' : 'Frio';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ['nome', 'whatsapp', 'cidade'].forEach(function (n) {
        var el = form.elements[n];
        var bad = n === 'whatsapp' ? el.value.replace(/\D/g, '').length < 10 : el.value.trim().length < (n === 'nome' ? 3 : 2);
        el.classList.toggle('bad', bad); if (bad) ok = false;
      });
      var em = form.elements.email;
      if (em.value && !/^\S+@\S+\.\S+$/.test(em.value)) { em.classList.add('bad'); ok = false; } else em.classList.remove('bad');
      if (!ok) { errBox.textContent = 'Confira os campos destacados.'; return; }
      if (!form.elements.consentimento.checked) { errBox.textContent = 'Marque a autorização de contato para continuar.'; return; }

      var det = form.querySelector('input[name="detalhe"]:checked');
      form.elements.perfil.value = score();
      var L = [
        "Olá, Rizzo'sTur! Fiz a pré-análise no site e quero ajuda com meu visto americano.",
        '', '*Ficha:* ' + fichaNo,
        '*Nome:* ' + val('nome'), '*Cidade:* ' + val('cidade'),
        '*Serviço:* ' + checked('servico'), '*Pessoas:* ' + checked('pessoas'),
        '*Objetivo:* ' + checked('objetivo'), '*Quando pretendo viajar:* ' + checked('quando')
      ];
      if (det) L.push('*' + det.dataset.key + ':* ' + det.value);
      L.push('*Situação profissional:* ' + checked('profissao'));
      if (val('verificador')) L.push('*Verificador de renovação:* ' + val('verificador'));
      if (val('email')) L.push('*E-mail:* ' + val('email'));
      var waUrl = waBase + '?text=' + encodeURIComponent(L.join('\n'));

      btnSubmit.disabled = true; $('span', btnSubmit).textContent = 'Enviando…';
      try { sessionStorage.setItem('rz_wa', waUrl); sessionStorage.setItem('rz_lead', '1'); sessionStorage.setItem('rz_ficha', fichaNo); } catch (err) {}

      var fin = $('#fichaFinal'), big = makeStamp('final', fin, null);
      big.style.position = 'relative'; big.style.left = big.style.top = 'auto';
      slam(big, form);
      var gone = false, done = function () { if (!gone) { gone = true; location.href = 'obrigado.html'; } };
      var minDelay = RM ? 300 : 1500;
      if (CFG.APPS_SCRIPT_URL) {
        var fd = new FormData(form);
        fd.append('detalhe_tipo', det ? det.dataset.key : '');
        fd.append('data_envio', new Date().toLocaleString('pt-BR'));
        Promise.all([fetch(CFG.APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: fd }).catch(function () {}), wait(minDelay)]).then(done);
        setTimeout(done, 4000);
      } else setTimeout(done, minDelay);
    });

    ui();
  })();

  /* ---------------- FAQ ---------------- */
  $$('.acc__it').forEach(function (it) {
    var q = $('.acc__q', it);
    q.addEventListener('click', function () {
      var open = !it.classList.contains('open');
      $$('.acc__it.open').forEach(function (o) { o.classList.remove('open'); $('.acc__q', o).setAttribute('aria-expanded', 'false'); });
      it.classList.toggle('open', open); q.setAttribute('aria-expanded', open);
      setTimeout(function () { if (ST) ST.refresh(); }, 650);
    });
  });

  /* ---------------- código de barras ---------------- */
  (function () {
    var bc = $('#barcode'); if (!bc) return;
    var seed = 7, r = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (var i = 0; i < 58; i++) { var b = document.createElement('i'); b.style.width = (1 + Math.floor(r() * 4)) + 'px'; b.style.marginRight = Math.floor(r() * 3) + 'px'; bc.insertBefore(b, bc.lastElementChild); }
  })();

  /* ---------------- botões magnéticos ---------------- */
  if (G && FINE && !RM) $$('.magnetic').forEach(function (el) {
    var xTo = G.quickTo(el, 'x', { duration: .6, ease: 'power3' }), yTo = G.quickTo(el, 'y', { duration: .6, ease: 'power3' });
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * .25); yTo((e.clientY - r.top - r.height / 2) * .35);
    });
    el.addEventListener('mouseleave', function () { xTo(0); yTo(0); });
  });

  /* ---------------- inicialização ---------------- */
  heroIntro();
  scrollAnims();
  journey();
  destinations();
  if (ST) {
    window.addEventListener('load', function () { ST.refresh(); });
    if (document.fonts) document.fonts.ready.then(function () { ST.refresh(); });
  }
})();
