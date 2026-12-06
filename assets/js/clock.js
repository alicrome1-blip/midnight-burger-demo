/* ساعة ميدنايت — دالة نقية stateAt(date) + واجهة. الدوام يومياً 16:00 → 04:00 (بتوقيت الرياض) */
(function (root) {
  'use strict';
  var TZ = 'Asia/Riyadh';
  var fmt;
  function parts(date) {
    fmt = fmt || new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short' });
    var o = {};
    fmt.formatToParts(date).forEach(function (p) { o[p.type] = p.value; });
    return { h: +o.hour % 24, m: +o.minute, s: +o.second, wd: o.weekday };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function hms(sec) { sec = Math.max(0, sec); return pad(Math.floor(sec / 3600)) + ':' + pad(Math.floor(sec % 3600 / 60)) + ':' + pad(sec % 60); }

  /** @param {Date} date  @returns {{state:string,text:string,time:string,remaining:string,remainingLabel:string,hour:number,weekday:string}} */
  function stateAt(date) {
    var p = parts(date || new Date());
    var sec = p.h * 3600 + p.m * 60 + p.s;
    var OPEN = 16 * 3600, CLOSE = 4 * 3600, DAY = 86400;
    var state, text, rem, remLabel, label;
    if (sec >= OPEN) {                      // 16:00 → 23:59:59
      state = 'open'; rem = DAY - sec; remLabel = 'باقي على منتصف الليل';
      text = 'مفتوحين — باقي على منتصف الليل ' + hms(rem); label = 'مفتوحين';
    } else if (sec < CLOSE) {               // 00:00 → 03:59:59
      state = 'midnight'; rem = CLOSE - sec; remLabel = 'باقي على الإغلاق';
      text = 'الحين وقت ميدنايت 🌙 مفتوحين لين 4 الفجر'; label = text;
    } else {                                // 04:00 → 15:59:59
      state = 'closed'; rem = OPEN - sec; remLabel = 'باقي على الفتح';
      text = 'نفتح الساعة 4 العصر — باقي ' + hms(rem); label = 'نفتح الساعة 4 العصر';
    }
    return { state: state, text: text, label: label, time: pad(p.h) + ':' + pad(p.m) + ':' + pad(p.s), remaining: hms(rem), remainingLabel: remLabel, hour: p.h, weekday: p.wd };
  }
  var api = { stateAt: stateAt, TZ: TZ };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.MidnightClock = api;

  /* ---------- الواجهة ---------- */
  if (typeof document === 'undefined') return;
  function setDigits(el, str) {
    var chars = str.split('');
    var spans = el.children;
    if (!el._built) {
      el.innerHTML = chars.map(function (c) { return c === ':' ? '<i>:</i>' : '<span>' + c + '</span>'; }).join('');
      el._built = true; return;
    }
    for (var i = 0; i < chars.length; i++) {
      var s = spans[i];
      if (s && s.tagName === 'SPAN' && s.textContent !== chars[i]) {
        s.textContent = chars[i];
        s.classList.remove('flip'); void s.offsetWidth; s.classList.add('flip');
      }
    }
  }
  var prevHour = null, lastState = null, timer = null, visible = true;
  function tick(forceDate) {
    var st = stateAt(forceDate || new Date());
    var box = document.getElementById('clock-state');
    if (!box) return st;
    setDigits(document.getElementById('clock-now'), st.time);
    setDigits(document.getElementById('clock-rem'), st.remaining);
    document.getElementById('clock-cap').textContent = st.remainingLabel;
    box.dataset.state = st.state;
    var lab = document.getElementById('clock-label');
    // الملصق يتغير عند تغيّر الحالة فقط (الأرقام aria-hidden) فلا يُغرق قارئ الشاشة
    if (lab.textContent !== st.label) lab.textContent = st.label;
    lastState = st.state;
    if (prevHour === 23 && st.hour === 0) flash();
    prevHour = st.hour;
    return st;
  }
  function flash() {
    var f = document.getElementById('flash');
    if (!f || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
    setTimeout(function () { f.classList.remove('on'); }, 1300);
  }
  function loop() { tick(); timer = setTimeout(loop, 1000 - (Date.now() % 1000) + 5); }
  api.flash = flash; api.tick = tick;
  document.addEventListener('DOMContentLoaded', function () {
    loop();
    var c = document.getElementById('clock');
    if ('IntersectionObserver' in window && c) new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      if (visible && !timer) loop(); else if (!visible) { clearTimeout(timer); timer = null; }
    }).observe(c);
    document.addEventListener('visibilitychange', function () { if (document.hidden) { clearTimeout(timer); timer = null; } else if (!timer && visible) loop(); });
  });
})(typeof window !== 'undefined' ? window : globalThis);
