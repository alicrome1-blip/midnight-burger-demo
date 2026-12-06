/* ميدنايت — طبقة الحركة (GSAP + ScrollTrigger محلياً). تُحمَّل بعد أول رسم. المحتوى ظاهر بدونها. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var hero = $('#hero');
  if (!window.gsap) return;
  var gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  var ST = window.ScrollTrigger;
  var mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    var light = matchMedia('(max-width: 799px)').matches;

    // 1-2. نجوم الهيرو + سقوط الكيس مع ارتداد: CSS في site.css (يبدأ مع أول رسم)
    
    // 3. شارة التحذير تهتز كل 6 ثوان
    var wiggle = gsap.timeline({ repeat: -1, repeatDelay: 6, delay: 2 });
    wiggle.to('#warn-badge', { rotate: 4, duration: .06 }).to('#warn-badge', { rotate: -6, duration: .06, repeat: 5, yoyo: true }).to('#warn-badge', { rotate: -2, duration: .1 });
    if (ST && hero) ST.create({ trigger: hero, start: 'top top', end: 'bottom top', onToggle: function (s) { s.isActive ? wiggle.resume() : wiggle.pause(); } });

    // 6. عناوين الأقسام: قص clip-path بكسلي
    $$('.reveal-h').forEach(function (el) {
      gsap.from(el, { clipPath: 'inset(0 0 100% 0)', duration: .55, ease: 'steps(6)', clearProps: 'clipPath', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });

    // 7. بطاقات المنيو + 8. عدّاد السعر
    function countPrice(card) {
      var b = $('[data-price]', card); if (!b) return;
      var target = +b.dataset.price, o = { v: 0 };
      gsap.to(o, { v: target, duration: .6, ease: 'steps(8)', onUpdate: function () { b.textContent = Math.round(o.v); }, onComplete: function () { b.textContent = target; } });
    }
    if (ST) ST.batch('.mcard', {
      start: 'top 92%', once: true,
      onEnter: function (els) {
        gsap.from(els, { y: 26, opacity: 0, duration: .5, stagger: .06, ease: 'power3.out', clearProps: 'all' });
        els.forEach(countPrice);
      }
    });
    function onMenu() {
      var vis = $$('.mcard:not([hidden])');
      gsap.fromTo(vis, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .035, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true });
    }
    window.addEventListener('menu:render', onMenu);

    // 9. المعرض: parallax خفيف (ديسكتوب)
    if (!light && ST) $$('.g img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    gsap.from('.g', { y: 30, opacity: 0, duration: .6, stagger: .1, ease: 'power3.out', clearProps: 'opacity,transform', scrollTrigger: { trigger: '#gallery', start: 'top 85%', once: true } });

    // 10. بطاقات الطلب
    gsap.from('.ocard', { y: 30, opacity: 0, duration: .5, stagger: .09, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: '.order__grid', start: 'top 88%', once: true } });

    // 11. رقم التقييم 0 → 4.9
    var rn = $('#rate-num');
    if (rn && ST) {
      var o = { v: 0 };
      ST.create({ trigger: rn, start: 'top 85%', once: true, onEnter: function () {
        gsap.to(o, { v: 4.9, duration: 1.2, ease: 'steps(14)', onUpdate: function () { rn.textContent = o.v.toFixed(1); }, onComplete: function () { rn.textContent = '4.9'; } });
        gsap.from('.stars5 .s', { scale: 0, duration: .4, stagger: .12, ease: 'back.out(2)', clearProps: 'transform' });
      } });
    }
    return function () { };
  });

  // reduced motion: كل شيء ظاهر وثابت
  mm.add('(prefers-reduced-motion: reduce)', function () { /* لا حركة غير ضرورية: CSS يوقف الحلقات */ });
})();
