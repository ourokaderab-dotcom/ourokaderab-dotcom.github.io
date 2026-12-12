/* Portfolio · Abdel-Kader Ouro-Yondou
   Langue, galeries + visionneuse, vidéos en lecture auto, copie de l'e-mail, animations */
(function () {
  'use strict';

  var root = document.documentElement;
  var G = window.GALLERIES || {};
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TITLES = {
    fr: 'Abdel-Kader Ouro-Yondou · Automatisme, robotique & embarqué',
    en: 'Abdel-Kader Ouro-Yondou · Automation, robotics & embedded'
  };
  var UI = {
    fr: { close: 'Fermer', prev: 'Précédent', next: 'Suivant', viewer: 'Visionneuse', open: 'Agrandir' },
    en: { close: 'Close', prev: 'Previous', next: 'Next', viewer: 'Viewer', open: 'Enlarge' }
  };
  var lang = function () { return root.getAttribute('data-lang') === 'en' ? 'en' : 'fr'; };

  /* ---------- Langue FR / EN ---------- */
  function setLang(l, save) {
    if (!TITLES[l]) l = 'fr';
    root.setAttribute('data-lang', l);
    root.lang = l;
    document.title = TITLES[l];
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === l));
    });
    if (save) { try { localStorage.setItem('lang', l); } catch (e) { /* stockage indisponible */ } }
    refreshLightboxText();
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-set-lang]');
    if (btn) setLang(btn.getAttribute('data-set-lang'), true);
  });

  /* ---------- Miniatures générées depuis galleries.js ---------- */
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
  document.querySelectorAll('[data-thumbs]').forEach(function (box) {
    var name = box.getAttribute('data-thumbs');
    var skip = parseInt(box.getAttribute('data-skip') || '0', 10);
    (G[name] || []).forEach(function (item, i) {
      if (i < skip) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'thumb';
      b.setAttribute('data-open', name); b.setAttribute('data-index', i);
      b.setAttribute('aria-label', item.fr);
      b.innerHTML = '<img src="' + item.thumb + '" alt="" loading="lazy">' + (item.type === 'video' ? '<span class="play">' + PLAY + '</span>' : '');
      box.appendChild(b);
    });
  });

  /* ---------- Visionneuse ---------- */
  var lb = document.getElementById('lightbox');
  var stage = lb.querySelector('.lb-stage');
  var cap = lb.querySelector('.lb-caption');
  var count = lb.querySelector('.lb-count');
  var strip = lb.querySelector('.lb-strip');
  var cur = { name: null, index: 0 }, lastFocus = null;

  function render() {
    var items = G[cur.name] || [], item = items[cur.index];
    if (!item) return;
    stage.innerHTML = '';
    var el;
    if (item.type === 'video') {
      el = document.createElement('video');
      el.src = (lang() === 'en' && item.srcEn) || item.src; el.controls = true; el.autoplay = true; el.muted = true; el.loop = true;
      el.playsInline = true; el.setAttribute('playsinline', '');
      if (item.poster) el.poster = (lang() === 'en' && item.posterEn) || item.poster;
    } else {
      el = document.createElement('img');
      el.src = item.src; el.alt = item[lang()] || '';
    }
    stage.appendChild(el);
    cap.textContent = item[lang()] || '';
    count.textContent = (cur.index + 1) + ' / ' + items.length;
    lb.classList.toggle('single', items.length < 2);
    strip.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-current', String(i === cur.index)); });
    var active = strip.children[cur.index];
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center' });
    /* précharge la suivante */
    var nx = items[(cur.index + 1) % items.length];
    if (nx && nx.type === 'image') { var p = new Image(); p.src = nx.src; }
  }

  function refreshLightboxText() {
    var t = UI[lang()];
    lb.setAttribute('aria-label', t.viewer);
    lb.querySelector('.lb-close').setAttribute('aria-label', t.close);
    lb.querySelector('.lb-prev').setAttribute('aria-label', t.prev);
    lb.querySelector('.lb-next').setAttribute('aria-label', t.next);
    if (!lb.hidden) render();
  }

  function open(name, index) {
    if (!G[name]) return;
    cur.name = name; cur.index = index || 0;
    strip.innerHTML = '';
    G[name].forEach(function (item, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', (i + 1) + ' / ' + G[name].length);
      b.innerHTML = '<img src="' + item.thumb + '" alt="">';
      b.addEventListener('click', function () { cur.index = i; render(); });
      strip.appendChild(b);
    });
    lastFocus = document.activeElement;
    lb.hidden = false;
    root.classList.add('lb-open');
    pauseInlineVideos();
    render();
    lb.querySelector('.lb-close').focus();
  }

  function close() {
    lb.hidden = true;
    stage.innerHTML = '';
    root.classList.remove('lb-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    resumeInlineVideos();
  }

  function step(d) {
    var n = (G[cur.name] || []).length;
    if (n < 2) return;
    cur.index = (cur.index + d + n) % n;
    render();
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-open]');
    if (t) { e.preventDefault(); open(t.getAttribute('data-open'), parseInt(t.getAttribute('data-index') || '0', 10)); }
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target === stage) close(); });

  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'Tab') {             /* garde le focus dans la visionneuse */
      var f = lb.querySelectorAll('button:not([disabled]), video[controls]');
      var vis = Array.prototype.filter.call(f, function (x) { return x.offsetParent !== null; });
      if (!vis.length) return;
      var first = vis[0], last = vis[vis.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* balayage sur mobile */
  var tx = null, ty = null;
  stage.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    tx = ty = null;
  }, { passive: true });

  /* ---------- Vidéos de la page : lecture quand elles sont visibles ---------- */
  var inline = Array.prototype.slice.call(document.querySelectorAll('video.autoplay'));
  function pauseInlineVideos() { inline.forEach(function (v) { v.pause(); }); }
  function resumeInlineVideos() { inline.forEach(function (v) { if (v.dataset.visible === '1' && !reduceMotion) v.play().catch(function () {}); }); }
  if ('IntersectionObserver' in window && !reduceMotion) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        v.dataset.visible = en.isIntersecting ? '1' : '0';
        if (en.isIntersecting && lb.hidden) { v.preload = 'auto'; v.play().catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.35 });
    inline.forEach(function (v) { vio.observe(v); });
  }

  /* ---------- Copier l'adresse e-mail ---------- */
  var copyBtn = document.querySelector('[data-copy]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = copyBtn.getAttribute('data-copy');
      var done = function () {
        copyBtn.classList.add('copied');
        setTimeout(function () { copyBtn.classList.remove('copied'); }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { window.location.href = 'mailto:' + text; });
      } else {
        window.location.href = 'mailto:' + text;
      }
    });
  }

  /* ---------- Apparition au défilement ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Lien actif dans le menu ---------- */
  var sections = [];
  document.querySelectorAll('.menu a[href^="#"]').forEach(function (a) {
    var s = document.querySelector(a.getAttribute('href'));
    if (s) sections.push({ link: a, el: s });
  });
  var top = document.getElementById('top');
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        /* en haut de page (#top), aucun lien n'est actif */
        sections.forEach(function (s) { s.link.classList.toggle('active', s.el === entry.target); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s.el); });
    if (top) spy.observe(top);
  }

  /* ---------- Année du pied de page ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  setLang(lang(), false);
})();
