/* المنيو: رسم من data/menu-data.js + أيقونات بكسل + تبويبات + بحث بتطبيع عربي */
(function () {
  'use strict';
  var M = window.MIDNIGHT_MENU;
  if (!M) return;

  /* ---------- أيقونات بكسل (شبكة 16×16) بأسلوب lt-2: حدود داكنة، وردي/أصفر/برتقالي/أخضر ---------- */
  var C = { k: '#0B0B1A', p: '#FB6EB2', P: '#FDACCD', b: '#1943E5', w: '#FFFFFF', y: '#FDE32A', o: '#F84816', d: '#8A3A12', g: '#3DBE5A', a: '#9FD3FF', r: '#D62839', c: '#FFE9A8' };
  function icon(o, f) { return { o: o, f: f }; }
  function checkerCup(x, y, w, h) {
    var out = [[x, y, w, h, 'b']];
    for (var j = 0; j < h; j += 2) for (var i = 0; i < w; i += 2) if (((i + j) / 2) % 2 === 0) out.push([x + i, y + j, 2, 2, 'w']);
    return out;
  }
  function sticks(color, xs, top) {
    var f = [];
    xs.forEach(function (x, i) { f.push([x, top + (i % 2) * 2, 2, 9 - (i % 2) * 2, color]); });
    return f;
  }
  var xs4 = [3, 6, 9, 12];
  function burger(patty, extra) {
    var f = [[4, 3, 8, 1, 'p'], [3, 4, 10, 3, 'p'], [5, 4, 1, 1, 'w'], [8, 4, 1, 1, 'w'], [10, 5, 1, 1, 'w'], [6, 5, 1, 1, 'w'],
      [2, 7, 12, 1, 'g'], [3, 8, 10, 1, 'y'], [3, 9, 10, 2, patty], [4, 9, 2, 1, 'y'], [3, 11, 10, 2, 'p'], [4, 13, 8, 1, 'p']];
    if (extra) f = f.concat(extra);
    return icon([[4, 3, 8, 1], [3, 4, 10, 9], [2, 7, 12, 1], [4, 13, 8, 1]], f);
  }
  function can(col, stripe) {
    return icon([[5, 2, 6, 13]], [[5, 2, 6, 13, col], [5, 2, 6, 1, 'w'], [5, 14, 6, 1, 'w'], [5, 7, 6, 2, stripe || 'w'], [6, 4, 1, 2, 'w']]);
  }
  function sauce(col) {
    return icon([[4, 8, 8, 7], [5, 5, 6, 3]], [[5, 5, 6, 3, col], [6, 5, 2, 1, 'w']].concat(checkerCup(4, 8, 8, 7)));
  }
  var ICONS = {
    'Midnight Burger': burger('d'),
    'Chicken Burger': burger('o', [[4, 9, 1, 1, 'd'], [7, 10, 1, 1, 'd'], [10, 9, 1, 1, 'd']]),
    'Tenders': icon([[3, 3, 3, 6], [7, 1, 3, 8], [11, 3, 3, 6], [3, 9, 10, 6]],
      [[3, 3, 3, 6, 'o'], [7, 1, 3, 8, 'o'], [11, 3, 3, 6, 'o'], [4, 4, 1, 1, 'd'], [8, 2, 1, 1, 'd'], [12, 5, 1, 1, 'd'], [8, 5, 1, 1, 'd']].concat(checkerCup(3, 9, 10, 6))),
    'Mozzarella Sticks': icon([[3, 3, 3, 6], [7, 2, 3, 7], [11, 3, 3, 6], [3, 9, 10, 6]],
      [[3, 3, 3, 6, 'd'], [7, 2, 3, 7, 'd'], [11, 3, 3, 6, 'd'], [4, 3, 1, 2, 'c'], [8, 2, 1, 3, 'c'], [12, 3, 1, 2, 'c'], [6, 6, 1, 3, 'w'], [10, 7, 1, 2, 'w']].concat(checkerCup(3, 9, 10, 6))),
    'Sweet Potato Fries': icon([[2, 3, 2, 6], [5, 2, 2, 7], [8, 3, 2, 6], [11, 2, 2, 7], [3, 9, 10, 6]],
      sticks('o', xs4.map(function (x) { return x - 1; }), 2).concat(checkerCup(3, 9, 10, 6))),
    'Fries': icon([[2, 3, 2, 6], [5, 2, 2, 7], [8, 3, 2, 6], [11, 2, 2, 7], [3, 9, 10, 6]],
      sticks('y', xs4.map(function (x) { return x - 1; }), 2).concat(checkerCup(3, 9, 10, 6))),
    'Pepsi': can('b', 'p'),
    'Pepsi Diet': can('a', 'b'),
    '7 UP': can('g', 'y'),
    'Citrus': can('y', 'o'),
    'Mirinda': can('o', 'y'),
    'Water': icon([[7, 1, 2, 2], [5, 3, 6, 12]], [[7, 1, 2, 2, 'b'], [6, 3, 4, 2, 'w'], [5, 5, 6, 10, 'a'], [5, 8, 6, 3, 'w'], [6, 6, 1, 6, 'w']]),
    'Midnight Sauce': sauce('p'),
    'Hot Sauce': sauce('r'),
    'BBQ Sauce': sauce('d'),
    'Pickles': icon([[3, 3, 5, 5], [8, 8, 5, 5], [6, 5, 5, 5]], [[3, 3, 5, 5, 'g'], [8, 8, 5, 5, 'g'], [6, 5, 5, 5, 'g'], [4, 4, 1, 1, 'y'], [9, 9, 1, 1, 'y'], [8, 6, 1, 1, 'y'], [6, 6, 1, 1, 'c'], [10, 11, 1, 1, 'c']]),
    'Bacon Slice': icon([[1, 4, 14, 3], [1, 9, 14, 3]], [[1, 4, 14, 3, 'r'], [1, 9, 14, 3, 'r'], [3, 4, 2, 3, 'P'], [8, 4, 3, 3, 'P'], [13, 4, 1, 3, 'P'], [2, 9, 3, 3, 'P'], [7, 9, 2, 3, 'P'], [11, 9, 3, 3, 'P']]),
    'Cheese Slice': icon([[2, 3, 12, 10]], [[2, 3, 12, 10, 'y'], [4, 6, 2, 2, 'o'], [9, 9, 3, 2, 'o'], [8, 4, 1, 1, 'o'], [11, 12, 3, 1, 'o']])
  };
  function px(name) {
    var ic = ICONS[name] || ICONS['Midnight Burger'];
    var s = '';
    ic.o.forEach(function (r) { s += '<rect x="' + (r[0] - 1) + '" y="' + (r[1] - 1) + '" width="' + (r[2] + 2) + '" height="' + (r[3] + 2) + '" fill="' + C.k + '"/>'; });
    ic.f.forEach(function (r) { s += '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" fill="' + C[r[4]] + '"/>'; });
    return s;
  }
  var GRIDS = {
    heart: { pal: { k: '#0B0B1A', p: '#FB6EB2', w: '#FFFFFF' }, rows: ['..kkk.kkk..', '.kpppkpppk.', 'kpwwppppppk', 'kpwpppppppk', 'kpppppppppk', '.kpppppppk.', '..kpppppk..', '...kpppk...', '....kpk....', '.....k.....'] },
    pin: { pal: { k: '#0B0B1A', p: '#FB6EB2', w: '#FFFFFF' }, rows: ['...kkkkk...', '..kpppppk..', '.kpppppppk.', '.kppwwwppk.', '.kppwwwppk.', '.kpppppppk.', '..kpppppk..', '..kpppppk..', '...kpppk...', '...kpppk...', '....kpk....', '....kpk....', '.....k.....'] },
    moon: { pal: { y: '#FDE32A' }, rows: ['...yyyyyy.', '..yyyy....', '.yyyy.....', '.yyy......', 'yyyy......', 'yyyy......', '.yyy......', '.yyyy.....', '..yyyy....', '...yyyyyy.'] }
  };
  function gridSvg(el, g) {
    var s = '';
    g.rows.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (g.pal[r[x]]) s += '<rect x="' + x + '" y="' + y + '" width="1.02" height="1.02" fill="' + g.pal[r[x]] + '"/>'; });
    el.setAttribute('viewBox', '0 0 ' + g.rows[0].length + ' ' + g.rows.length); el.innerHTML = s;
  }
  function pxSvg(el, name) {
    if (GRIDS[name]) gridSvg(el, GRIDS[name]);
    else if (name === 'pin') { el.setAttribute('viewBox', '0 0 16 16'); el.innerHTML = '<rect x="4" y="1" width="8" height="1" fill="#0B0B1A"/><rect x="3" y="2" width="10" height="9" fill="#0B0B1A"/><rect x="4" y="2" width="8" height="8" fill="#FB6EB2"/><rect x="7" y="4" width="2" height="2" fill="#fff"/><rect x="4" y="11" width="8" height="1" fill="#0B0B1A"/><rect x="5" y="12" width="6" height="1" fill="#0B0B1A"/><rect x="6" y="13" width="4" height="1" fill="#0B0B1A"/><rect x="7" y="14" width="2" height="1" fill="#0B0B1A"/><rect x="5" y="10" width="6" height="1" fill="#FB6EB2"/><rect x="6" y="11" width="4" height="1" fill="#FB6EB2"/><rect x="7" y="12" width="2" height="1" fill="#FB6EB2"/>'; }
    else { el.setAttribute('viewBox', '0 0 16 16'); el.setAttribute('shape-rendering', 'crispEdges'); el.innerHTML = px(name); }
  }
  window.PXI = { svg: pxSvg };
  document.querySelectorAll('[data-pxi]').forEach(function (el) { el.setAttribute('shape-rendering', 'crispEdges'); pxSvg(el, el.getAttribute('data-pxi')); });

  /* ---------- تطبيع البحث ---------- */
  var DIAC = /[\u064B-\u065F\u0670\u0640]/g;
  function norm(s) {
    return String(s || '').toLowerCase().replace(DIAC, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\u0600-\u06FFa-z0-9 ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  // مرادفات كتابة (لا تُعرض): برجر/برغر/همبرجر تقابل "برقر" كما كُتبت في المنيو
  var ALIAS = [[/هامبورجر|هامبورغر|همبورجر|همبورغر|همبرجر|همبرغر/g, 'برقر'], [/برجر|برغر/g, 'برقر'], [/تندر\b|تيندرز/g, 'تندرز'], [/فرايز/g, 'بطاطس'], [/بيبسى/g, 'بيبسي']];
  function qnorm(q) { var s = norm(q); ALIAS.forEach(function (a) { s = s.replace(a[0], a[1]); }); return s; }

  /* ---------- رسم ---------- */
  var root = document.getElementById('menu-root');
  var tabsEl = document.getElementById('tabs');
  var cardsAll = [];
  var PHOTO = 'assets/img/burger-bag-800.webp';
  var FLAME = '<svg viewBox="0 0 5 7" aria-hidden="true" shape-rendering="crispEdges"><path fill="#F84816" d="M2 0h1v1h1v2h1v3H4v1H1V6H0V3h1V2h1z"/><path fill="#FDE32A" d="M2 4h1v1h1v1H1V5h1z"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function priceHtml(p) { return '<span class="price"><b data-price="' + p + '">' + p + '</b><span>' + esc(M.currency) + '</span></span>'; }
  function calHtml(c) { return '<span class="cal">' + FLAME + '<bdi>' + c + '</bdi> سعرة</span>'; }
  function card(it, sec, wide) {
    var el = document.createElement('article');
    var key = norm([it.ar, it.en, it.descAr, it.descEn, sec.ar, sec.en].join(' '));
    el.dataset.key = key; el.dataset.sec = sec.id; el.dataset.price = it.price; el.dataset.cal = it.cal; el.dataset.en = it.en;
    if (it.signature) {
      el.className = 'mcard mcard--sig';
      el.innerHTML = '<div class="mcard__photo"><span class="sigflag"><svg class="ico" aria-hidden="true"><use href="#i-warn"/></svg>التوقيع</span><img src="' + PHOTO + '" srcset="assets/img/burger-bag-800.webp 800w, assets/img/burger-bag.webp 1400w" sizes="(min-width:900px) 420px, 92vw" width="800" height="1046" loading="lazy" decoding="async" alt="برقر ميدنايت في ورق التغليف الوردي"></div>' +
        '<div class="mcard__body"><h4 class="mcard__ar">' + esc(it.ar) + '</h4><p class="mcard__en">' + esc(it.en) + '</p>' +
        '<p class="mcard__d">' + esc(it.descAr) + '<small>' + esc(it.descEn) + '</small></p>' +
        '<div class="mcard__f">' + priceHtml(it.price) + calHtml(it.cal) + '</div></div>';
    } else {
      el.className = 'mcard' + (wide ? ' mcard--wide' : '');
      var desc = it.descAr ? '<p class="mcard__d">' + esc(it.descAr) + '<small>' + esc(it.descEn) + '</small></p>' : '';
      el.innerHTML = '<div class="mcard__ico"><svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges">' + px(it.en) + '</svg></div>' +
        '<div class="mcard__txt"><h4 class="mcard__ar">' + esc(it.ar) + '</h4><p class="mcard__en">' + esc(it.en) + '</p>' + desc +
        '<div class="mcard__f">' + priceHtml(it.price) + calHtml(it.cal) + '</div></div>';
      if (!wide) { /* بطاقة عمودية: نُخرج txt من الغلاف المرن */ }
    }
    return el;
  }
  M.sections.forEach(function (sec) {
    var s = document.createElement('section');
    s.className = 'msec'; s.id = 'sec-' + sec.id; s.dataset.sec = sec.id; s.setAttribute('aria-labelledby', 'h-' + sec.id);
    s.innerHTML = '<div class="msec__h"><h3 id="h-' + sec.id + '">' + esc(sec.ar) + '</h3><span>' + esc(sec.en) + ' :</span></div>';
    var g = document.createElement('div');
    g.className = 'mgrid mgrid--' + sec.id;
    sec.items.forEach(function (it) {
      var c = card(it, sec, sec.id === 'main' && !it.signature);
      g.appendChild(c); cardsAll.push(c);
    });
    s.appendChild(g); root.appendChild(s);
  });

  /* تبويبات */
  var TABS = [{ id: 'all', ar: 'الكل' }].concat(M.sections.map(function (s) { return { id: s.id, ar: s.ar.replace('الأطباق ', '') }; }));
  var current = 'all';
  TABS.forEach(function (t, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tab'; b.setAttribute('role', 'tab'); b.id = 'tab-' + t.id; b.dataset.tab = t.id;
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false'); b.setAttribute('aria-controls', 'menu-root'); b.tabIndex = i === 0 ? 0 : -1;
    b.textContent = t.ar; tabsEl.appendChild(b);
  });
  tabsEl.addEventListener('click', function (e) { var b = e.target.closest('.tab'); if (b) setTab(b.dataset.tab, true); });
  tabsEl.addEventListener('keydown', function (e) {
    var tabs = [].slice.call(tabsEl.children), i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;   // RTL: اليسار = التالي
    if (!d) return; e.preventDefault();
    var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); setTab(n.dataset.tab, true);
  });

  var input = document.getElementById('q'), clearBtn = document.getElementById('q-clear'), emptyEl = document.getElementById('menu-empty'), countEl = document.getElementById('menu-count');
  function setTab(id, animate) {
    current = id;
    [].forEach.call(tabsEl.children, function (b) { var on = b.dataset.tab === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    if (input.value) { input.value = ''; clearBtn.hidden = true; }
    apply(animate);
  }
  function apply(animate) {
    var q = qnorm(input.value), shown = 0;
    clearBtn.hidden = !q;
    cardsAll.forEach(function (c) {
      var ok = q ? c.dataset.key.indexOf(q) !== -1 || c.dataset.key.indexOf(norm(input.value)) !== -1 : (current === 'all' || c.dataset.sec === current);
      c.hidden = !ok; if (ok) shown++;
    });
    [].forEach.call(root.children, function (s) { s.hidden = !s.querySelector('.mcard:not([hidden])'); });
    emptyEl.hidden = shown > 0;
    countEl.textContent = q ? (shown ? shown + ' نتيجة' : 'لا توجد نتائج') : '';
    if (animate) window.dispatchEvent(new CustomEvent('menu:render'));
  }
  var debounce;
  input.addEventListener('input', function () { clearTimeout(debounce); debounce = setTimeout(function () { apply(true); }, 90); });
  clearBtn.addEventListener('click', function () { input.value = ''; apply(true); input.focus(); });
  document.getElementById('empty-reset').addEventListener('click', function () { input.value = ''; setTab('all', true); });

  /* الحساسية */
  var A = M.allergens || {};
  document.getElementById('allergen-ar').textContent = A.ar || '';
  document.getElementById('allergen-en').textContent = 'Allergens: ' + (A.en || '');
  document.getElementById('allergen-note').textContent = A.noteAr || '';

  window.MenuUI = { norm: norm, qnorm: qnorm, apply: apply, setTab: setTab, search: function (q) { input.value = q; apply(true); return cardsAll.filter(function (c) { return !c.hidden; }).length; } };
})();
