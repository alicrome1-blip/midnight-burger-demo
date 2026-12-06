/* ميدنايت — سلوك عام + حركة (GSAP محلي). المحتوى ظاهر بدون JS. */
(function () {
  'use strict';
  var L = window.MIDNIGHT_LINKS || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* روابط من data/links.js (HTML يحمل نسخة احتياطية تعمل بدون JS) */
  var WA_TEXT = 'السلام عليكم، حاب أطلب من ميدنايت 🍔';
  if (L.whatsapp) $$('[data-wa]').forEach(function (a) { a.href = L.whatsapp.url + '?text=' + encodeURIComponent(WA_TEXT); });
  if (L.keeta) $$('[data-keeta]').forEach(function (a) { a.href = L.keeta.url; });
  if (L.directions) $$('[data-dir]').forEach(function (a) { a.href = L.directions.url; });

  /* نجوم بكسل */
  $$('[data-stars]').forEach(function (el, k) {
    var n = el.closest('.foot') ? 14 : 26, h = '';
    for (var i = 0; i < n; i++) {
      var x = (i * 37 + k * 13 + (i * i * 7) % 29) % 100, y = (i * 53 + k * 29 + (i * i * 11) % 31) % 100;
      h += '<i style="left:' + x + '%;top:' + y + '%;animation-delay:-' + ((i * 0.37) % 2.8).toFixed(2) + 's"></i>';
    }
    el.innerHTML = h;
  });

  /* marquee */
  var track = $('#marquee-track');
  if (track) {
    var unit = '<span>MEET ME AT MIDNIGHT <svg class="ico" aria-hidden="true"><use href="#i-warn"/></svg> STILL HUNGRY? <svg class="ico" aria-hidden="true"><use href="#i-warn"/></svg></span>';
    var half = ''; for (var i = 0; i < 4; i++) half += unit;
    track.innerHTML = half + half;
  }

  /* جدول الدوام: اليوم الحالي (توقيت الرياض) */
  var days = [['Sun', 'الأحد'], ['Mon', 'الاثنين'], ['Tue', 'الثلاثاء'], ['Wed', 'الأربعاء'], ['Thu', 'الخميس'], ['Fri', 'الجمعة'], ['Sat', 'السبت']];
  var hb = $('#hours-body');
  if (hb) {
    var nowSt = window.MidnightClock ? window.MidnightClock.stateAt(new Date()) : { weekday: '' };
    // بعد منتصف الليل (حتى 4ص) نعدّ اليوم السابق هو اليوم الجاري للدوام
    var wd = nowSt.weekday, idx = days.findIndex(function (d) { return d[0] === wd; });
    if (nowSt.state === 'midnight' && idx >= 0) idx = (idx + 6) % 7;
    hb.innerHTML = days.map(function (d, i) {
      return '<tr' + (i === idx ? ' class="today" aria-current="date"' : '') + '><td>' + d[1] + '</td><td>4:00 م – 4:00 ص</td></tr>';
    }).join('');
  }

  /* الخريطة: تُنشأ عند الاقتراب */
  var map = $('#map');
  if (map && 'IntersectionObserver' in window) {
    var mo = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; mo.disconnect();
      if (navigator.onLine === false) return;
      var f = document.createElement('iframe');
      f.src = map.dataset.src; f.title = 'خريطة موقع ميدنايت برجر في الروابي، المدينة المنورة'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
      f.setAttribute('allowfullscreen', '');
      map.appendChild(f);
    }, { rootMargin: '600px' });
    mo.observe(map);
  }

  /* الشريط السفلي بعد الهيرو + إيقاف marquee خارج الشاشة */
  var hero = $('#hero'), bbar = $('#bbar');
  if ('IntersectionObserver' in window) {
    if (hero && bbar) new IntersectionObserver(function (es) { bbar.classList.toggle('on', !es[0].isIntersecting); }).observe(hero);
    var mq = $('.marquee');
    if (mq) new IntersectionObserver(function (es) { mq.classList.toggle('paused', !es[0].isIntersecting); }).observe(mq);
  } else if (bbar) bbar.classList.add('on');

  /* offline: فقط عند navigator.onLine === false */
  var off = $('#offline');
  function net() { if (off) off.hidden = navigator.onLine !== false; }
  window.addEventListener('online', net); window.addEventListener('offline', net); net();

  /* service worker: ليس على localhost / file: */
  var h = location.hostname;
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && h !== 'localhost' && h !== '127.0.0.1' && h !== '[::1]') {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }

  /* ---------- الحركة: GSAP محلي يُحمَّل بعد أول رسم (لا يؤخر LCP) ---------- */
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function startMotion() {
    load('assets/vendor/gsap.min.js').then(function () { return load('assets/vendor/ScrollTrigger.min.js'); })
      .then(function () { return load('assets/js/motion.js'); }).catch(function () { /* المحتوى ظاهر بدون حركة */ });
  }
  if (document.readyState === 'complete') setTimeout(startMotion, 50); else window.addEventListener('load', function () { setTimeout(startMotion, 50); });
})();
