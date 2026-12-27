// หน้าจอแอพ EasyLife by CHIVAS (React ไม่ต้อง build) ข้อมูลแบบอยู่ plans.js ตารางเบี้ย rates.js กฎคิดเบี้ย calc.js
(function () {
var h = React.createElement, F = React.Fragment, useState = React.useState, useEffect = React.useEffect, useRef = React.useRef, useLayout = React.useLayoutEffect;
var C = window.CALC, BY = window.PLAN_BY, num = C.num, CAT = {};
window.CATS.forEach(function (c) { CAT[c.id] = c; });
var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var wide = window.matchMedia ? matchMedia('(min-width:960px)') : { matches: false, addEventListener: function () {} };
function copyOf(x) { return JSON.parse(JSON.stringify(x)); }
function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

// ---------- ไอคอน ----------
var IC = {
  life: 'M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.400 12 20 12 20z', health: 'M9.500 4h5v5.500H20v5h-5.500V20h-5v-5.500H4v-5h5.500z',
  ci: 'M12 3.500 19 6v5.500c0 4.300-2.900 7.300-7 9-4.100-1.700-7-4.700-7-9V6zM8.500 12h2l1.200-2.500 1.600 5 1.100-2.500h1.600', cash: 'M3.500 18v-7.500M3.500 15.500h17V18M20.500 15.500V13a3 3 0 0 0-3-3H10v5.500M6.800 12.300a1.500 1.500 0 1 0 0-.1',
  acc: 'M13 3 5.500 13.500H11L10 21l8.500-11H13z', save: 'M4 19.500h16M6 16v-3.500M10 16V9.500M14 16v-5M18 16V5.500', annuity: 'M12 21V11M12 11a7.500 7.500 0 0 0-7.500-6c0 4.500 3 7 7.500 7M12 13.500c0-3.500 2.500-5.500 7-5.500 0 4-2.700 6.300-7 6.300',
  ul: 'M4 17l5-5.500 3.500 3L20 7M15 7h5v5', prestige: 'M7.500 4.500h9L21 10l-9 10L3 10zM3 10h18M12 20 8.500 10 11 4.500M12 20l3.500-10L13 4.500',
  calc: 'M6 3.500h12a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H6A1.500 1.500 0 0 1 4.500 19V5A1.500 1.500 0 0 1 6 3.500zM8 7.500h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01', list: 'M8.500 6.500H20M8.500 12H20M8.500 17.500H20M4 6.500h.01M4 12h.01M4 17.500h.01',
  time: 'M4 19.500h16M5.500 16l4-4 3 2.500L19 8M19 8v4M19 8h-4', tool: 'M4 8h9M17 8h3M4 16h3M11 16h9M15 6v4M9 14v4',
  search: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM20 20l-4.700-4.700', x: 'M6 6l12 12M18 6 6 18', plus: 'M12 5v14M5 12h14', check: 'M5 12.500l4.700 4.700L19 7.500', chev: 'M6 9l6 6 6-6', minus: 'M5 12h14',
  man: 'M12 11a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400zM5 20.500c.4-4 3.200-6.500 7-6.500s6.600 2.500 7 6.500', woman: 'M12 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400zM8.300 8c-.5 2-1 3.500-2 4.800M15.700 8c.5 2 1 3.500 2 4.800M5 20.500c.6-3.700 3.300-6 7-6s6.400 2.300 7 6',
  bin: 'M4.500 7h15M9.500 7V4.500h5V7M6.500 7l.8 12.500h9.400L17.500 7M10.200 11v5M13.800 11v5', swap: 'M7 4.500 3.500 8 7 11.500M4 8h14.500M17 12.500l3.500 3.500-3.500 3.500M20 16H5.500',
  share: 'M12 15V4M8 7.500 12 3.500l4 4M6 11.500v7a1.500 1.500 0 0 0 1.500 1.500h9a1.500 1.500 0 0 0 1.500-1.500v-7', copy: 'M9 9h10v11H9zM5.500 15H5V4h10v1.500', edit: 'M5 19l1-4L16.500 4.500l3 3L9 18z'
};
function Ic(p) { return h('svg', { className: 'i ' + (p.c || ''), viewBox: '0 0 24 24', 'aria-hidden': true }, h('path', { d: IC[p.n] })); }
function CatIc(p) { return h('span', { className: 'ico', style: { '--c': CAT[p.cat].c } }, h(Ic, { n: p.cat })); }

// ---------- ตัวเลขวิ่ง ----------
function Num(p) {
  var el = useRef(null), cur = useRef(p.v), raf = useRef(0);
  function put(v) { if (el.current) el.current.textContent = p.dp ? v.toFixed(p.dp) : num(v); }
  useLayout(function () {
    cancelAnimationFrame(raf.current);
    var a = cur.current, b = p.v, t0 = performance.now();
    if (calm || a === b || document.hidden) { cur.current = b; put(b); return; }
    function step(t) { var k = clamp((t - t0) / 480, 0, 1), e = 1 - Math.pow(1 - k, 4); cur.current = k === 1 ? b : a + (b - a) * e; put(cur.current); if (k < 1) raf.current = requestAnimationFrame(step); }
    step(t0); raf.current = requestAnimationFrame(step);
    return function () { cancelAnimationFrame(raf.current); };
  }, [p.v]);
  return h('span', { ref: el });
}

// ---------- ปุ่มเลือกแบบเลื่อน ----------
function Seg(p) {
  var box = useRef(null), [r, setR] = useState(null);
  function place() { var b = box.current && box.current.querySelector('[aria-pressed=true]'); setR(b ? { l: b.offsetLeft, w: b.offsetWidth } : null); }
  useLayout(place, [p.v, p.items.length]);
  useEffect(function () { if (!window.ResizeObserver) return; var ro = new ResizeObserver(place); ro.observe(box.current); return function () { ro.disconnect(); }; }, []);
  return h('div', { className: 'seg', ref: box, role: 'group', 'aria-label': p.label }, r && h('i', { style: { width: r.w, transform: 'translateX(' + r.l + 'px)' } }),
    p.items.map(function (i) { return h('button', { key: i.v, type: 'button', 'aria-pressed': i.v === p.v, onClick: function () { p.on(i.v); } }, i.t, i.s && h('small', null, i.s)); }));
}

// กดค้างแล้วเดินต่อ
function hold(fn) {
  var t, n;
  function stop() { clearTimeout(t); removeEventListener('pointerup', stop); removeEventListener('pointercancel', stop); }
  return {
    onPointerDown: function (e) { if (e.button) return; n = 0; fn.current(); (function again(w) { t = setTimeout(function () { n++; fn.current(); again(n > 12 ? 45 : 95); }, w); })(420); addEventListener('pointerup', stop); addEventListener('pointercancel', stop); },
    onClick: function (e) { if (e.detail === 0) fn.current(); }, onContextMenu: function (e) { e.preventDefault(); }
  };
}
function Step(p) { var fn = useRef(p.on), b = useRef(null); fn.current = p.on; if (!b.current) b.current = hold(fn); return h('button', Object.assign({ type: 'button', className: 'sq', 'aria-label': p.label }, b.current), h(Ic, { n: p.n })); }

// ช่องเงิน: พิมพ์แล้วใส่ลูกน้ำให้
function Money(p) {
  var [s, set] = useState(null);
  return h('input', { className: p.cls || 'field', id: p.id, inputMode: 'numeric', autoComplete: 'off', placeholder: p.ph || '0', 'aria-label': p.label,
    value: s != null ? s : p.v ? num(p.v) : '',
    onFocus: function (e) { var t = e.target; setTimeout(function () { try { t.select(); } catch (x) {} }, 20); },
    onChange: function (e) { var v = +e.target.value.replace(/[^0-9]/g, '').slice(0, 11) || 0; set(v ? num(v) : ''); p.on(v); }, onBlur: function () { set(null); if (p.blur) p.blur(); } });
}

// ---------- แผ่นเลื่อนขึ้น ลากลงเพื่อปิด ----------
var openSheets = 0;
function Sheet(p) {
  var [bye, setBye] = useState(false), el = useRef(null), y0 = useRef(null), dy = useRef(0), back = useRef(null);
  function close() { if (bye) return; setBye(true); setTimeout(p.onClose, calm ? 0 : 250); }
  var cl = useRef(close); cl.current = close;
  if (p.closer) p.closer.current = close;
  useEffect(function () {
    back.current = document.activeElement; el.current.focus({ preventScroll: true });
    if (!openSheets++) { document.documentElement.style.overflow = 'hidden'; }
    function key(e) { if (e.key === 'Escape') { e.stopPropagation(); cl.current(); } }
    var node = el.current; node.addEventListener('keydown', key);
    return function () { node.removeEventListener('keydown', key); if (!--openSheets) document.documentElement.style.overflow = ''; try { back.current && back.current.focus({ preventScroll: true }); } catch (x) {} };
  }, []);
  function down(e) { if (wide.matches || e.target.closest('button')) return; y0.current = e.clientY; dy.current = 0; e.currentTarget.setPointerCapture(e.pointerId); el.current.style.transition = 'none'; }
  function move(e) { if (y0.current == null) return; dy.current = Math.max(-14, e.clientY - y0.current); el.current.style.transform = 'translateY(' + (dy.current < 0 ? dy.current / 3 : dy.current) + 'px)'; }
  function up() { if (y0.current == null) return; y0.current = null; el.current.style.transition = ''; if (dy.current > 110) close(); else el.current.style.transform = ''; }
  return h(F, null, h('div', { className: 'veil' + (bye ? ' bye' : ''), onClick: close }),
    h('section', { ref: el, className: 'sheet ' + (p.cls || '') + (bye ? ' bye' : ''), role: 'dialog', 'aria-modal': true, 'aria-label': p.title, tabIndex: -1 },
      h('div', { className: 'grab', onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up }, h('h2', null, p.title), h('button', { className: 'sq', 'aria-label': 'ปิด', onClick: close }, h(Ic, { n: 'x' }))),
      h('div', { className: 'body' }, p.children), p.foot && h('div', { className: 'foot' }, p.foot)));
}

// ---------- ลูกค้า ----------
function Wheel(p) {
  var box = useRef(null), t = useRef(0), mine = useRef(p.v), first = useRef(true), hand = useRef(false);
  useLayout(function () { if (first.current || mine.current !== p.v) { mine.current = p.v; hand.current = false; box.current.scrollTo({ left: p.v * 64, behavior: first.current || calm ? 'auto' : 'smooth' }); first.current = false; } }, [p.v]);
  function grab() { hand.current = true; }
  function scroll() { if (!hand.current) return; clearTimeout(t.current); t.current = setTimeout(function () { if (!box.current || !hand.current) return; var a = clamp(Math.round(box.current.scrollLeft / 64), 0, 98); if (a !== mine.current) { mine.current = a; p.on(a); } }, 70); }
  var list = []; for (var a = 0; a <= 98; a++) list.push(a);
  return h('div', { className: 'wheel' }, h('div', { ref: box, onScroll: scroll, onPointerDown: grab, onTouchStart: grab, onWheel: grab }, list.map(function (a) { return h('button', { key: a, type: 'button', tabIndex: a === p.v ? 0 : -1, 'aria-pressed': a === p.v, 'aria-label': 'อายุ ' + a, onClick: function () { p.on(a); } }, a); })));
}
var MON = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
function ageOf(b) { if (!b || !b.d || !b.m || !b.y) return null; var n = new Date(), a = n.getFullYear() - (b.y - 543); if (n.getMonth() + 1 < b.m || (n.getMonth() + 1 === b.m && n.getDate() < b.d)) a--; return clamp(a, 0, 98); }
function AgeBox(p) {
  var [s, set] = useState(null);
  return h('label', { className: 'agebox' }, h('span', null, 'อายุ'), h('input', { id: 'age', inputMode: 'numeric', pattern: '[0-9]*', autoComplete: 'off', enterKeyHint: 'done', 'aria-label': 'พิมพ์อายุ', value: s != null ? s : String(p.v),
    placeholder: String(p.v), onFocus: function () { set(''); },
    onChange: function (e) { var t = e.target.value.replace(/[^0-9]/g, '').slice(0, 2); if (+t > 98) t = '98'; set(t); if (t !== '') p.on(+t); },
    onKeyDown: function (e) { if (e.key === 'Enter') e.target.blur(); }, onBlur: function () { set(null); } }), h('span', null, 'ปี'));
}
function Client(p) {
  var c = p.cl, b = c.dob || {}, yNow = new Date().getFullYear() + 543;
  function age(a) { p.set({ sex: c.sex, age: clamp(a, 0, 98), dob: null }); }
  function dob(k, v) { var n = Object.assign({}, b); n[k] = +v || 0; var a = ageOf(n); p.set({ sex: c.sex, age: a == null ? c.age : a, dob: n }); }
  function opts(from, to, f) { var o = [], s = from < to ? 1 : -1; for (var i = from; i !== to + s; i += s) o.push(h('option', { key: i, value: i }, f ? f(i) : i)); return o; }
  var close = useRef(null);
  return h(Sheet, { title: 'ลูกค้า', onClose: p.onClose, closer: close, foot: h('button', { className: 'btn main', onClick: function () { close.current(); } }, 'ใช้ข้อมูลนี้') },
    h('p', { className: 'mut sm', style: { marginBottom: 14 } }, 'กรอกครั้งเดียว ใช้กับทุกหน้า'),
    h('div', { className: 'sexes' }, [['m', 'ชาย', 'man'], ['f', 'หญิง', 'woman']].map(function (s) { return h('button', { key: s[0], className: 'cell', 'aria-pressed': c.sex === s[0], style: { display: 'flex', alignItems: 'center', gap: 10 }, onClick: function () { p.set({ sex: s[0], age: c.age, dob: c.dob }); } }, h(Ic, { n: s[2] }), s[1]); })),
    h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '20px 0 0' } }, h(Step, { n: 'minus', label: 'ลดอายุ', on: function () { age(c.age - 1); } }), h(AgeBox, { v: c.age, on: age }), h(Step, { n: 'plus', label: 'เพิ่มอายุ', on: function () { age(c.age + 1); } })),
    h(Wheel, { v: c.age, on: age }),
    h('p', { className: 'mut xs', style: { textAlign: 'center', marginTop: 6 } }, c.age === 0 ? 'อายุ 15 วัน ถึงก่อนครบ 1 ปี' : 'พิมพ์ตัวเลข หรือเลื่อนซ้ายขวา'),
    h('p', { className: 'lab', style: { marginTop: 22 } }, 'หรือเลือกวันเกิด แล้วคิดอายุให้'),
    h('div', { className: 'dob' },
      h('select', { id: 'dob-d', 'aria-label': 'วันเกิด', value: b.d || '', onChange: function (e) { dob('d', e.target.value); } }, h('option', { value: '' }, 'วัน'), opts(1, 31)),
      h('select', { id: 'dob-m', 'aria-label': 'เดือนเกิด', value: b.m || '', onChange: function (e) { dob('m', e.target.value); } }, h('option', { value: '' }, 'เดือน'), opts(1, 12, function (i) { return MON[i - 1]; })),
      h('select', { id: 'dob-y', 'aria-label': 'ปีเกิด พ.ศ.', value: b.y || '', onChange: function (e) { dob('y', e.target.value); } }, h('option', { value: '' }, 'พ.ศ.'), opts(yNow, yNow - 99))));
}

// ---------- ปรับแผนหนึ่งแบบ ----------
function fixOpts(p, it) { (p.opts || []).forEach(function (s) { var l = C.val(s.items, it.o); if (!l.some(function (x) { return x.v === it.o[s.k]; })) it.o[s.k] = l[0].v; }); if (p.cov) { var mn = C.val(p.cov.min, it.o); if (it.cov < mn) it.cov = mn; } return it; }
function stepOf(p, v) { if (p.cov.step) return p.cov.step; if (p.cov.unit) return 100; return v < 1000000 ? 50000 : v < 10000000 ? 100000 : 1000000; }
function Edit(x) {
  var it = x.it, p = BY[it.id];
  function put(k, v) { var n = copyOf(it); n[k] = v; x.set(n); }
  function opt(k, v) { var n = copyOf(it); n.o[k] = v; x.set(fixOpts(p, n)); }
  var linked = it.id === 'citopup' && x.all && x.all.some(function (i) { return i.id === 'ciplus'; });
  return h(F, null,
    (p.opts || []).map(function (s) {
      var l = C.val(s.items, it.o), small = l.length <= 3 && !l.some(function (i) { return i.s && i.s.length > 22; }) || (l.length <= 5 && !l.some(function (i) { return i.s; }));
      return h('div', { key: s.k }, h('p', { className: 'lab' }, s.label),
        small ? h(Seg, { items: l, v: it.o[s.k], label: s.label, on: function (v) { opt(s.k, v); } })
          : h('div', { className: 'cells' + (l.length > 6 ? ' x' : '') }, l.map(function (i) { return h('button', { key: i.v, type: 'button', className: 'cell', 'aria-pressed': i.v === it.o[s.k], onClick: function () { opt(s.k, i.v); } }, i.t, i.s && h('small', null, i.s)); })));
    }),
    p.cov && (linked ? h('div', { className: 'kv', style: { border: 0, padding: 0 } }, h('span', null, 'ทุน 40% ของ CI Plus'), h('b', null, num(C.covOf(it, x.all)) + ' บาท')) : (function () {
      var v = it.cov, mn = C.val(p.cov.min, it.o), mx = p.cov.max || 1e9;
      function go(d) { var s = stepOf(p, d < 0 ? v - 1 : v), n = d > 0 ? Math.floor(v / s) * s + s : Math.ceil(v / s) * s - s; put('cov', clamp(n, mn, mx)); }
      return h('div', null, h('p', { className: 'lab' }, h('span', null, p.cov.label || 'ทุนประกัน'), h('span', null, 'เริ่ม ' + num(mn) + (p.cov.unit ? ' ' + p.cov.unit : ''))),
        h('div', { className: 'cov' }, h(Step, { n: 'minus', label: 'ลดทุน', on: function () { go(-1); } }), h(Money, { id: 'cov-' + (x.pre || '') + it.id, v: v, label: p.cov.label || 'ทุนประกัน', on: function (n) { put('cov', n); } }), h(Step, { n: 'plus', label: 'เพิ่มทุน', on: function () { go(1); } })),
        h('div', { className: 'scroll', style: { marginTop: 9 } }, p.cov.quick.filter(function (q) { return q >= mn; }).map(function (q) { return h('button', { key: q, type: 'button', className: 'chip', 'aria-pressed': q === v, onClick: function () { put('cov', q); } }, C.shortN(q)); })));
    })()),
    p.manual && h(F, null,
      h('p', { className: 'sm mut' }, 'ยูนิตลิงค์ไม่มีตารางเบี้ยตายตัว คิดในแอพ AIA แล้วกรอกตรงนี้เพื่อรวมยอด'),
      h('div', { className: 'num2' }, h('div', null, h('label', { className: 'lab', htmlFor: 'my-' + it.id }, p.once ? 'เบี้ยครั้งเดียว' : 'เบี้ยต่อปี'), h(Money, { id: 'my-' + it.id, v: it.y, on: function (n) { put('y', n); } })),
        h('div', null, h('label', { className: 'lab', htmlFor: 'mc-' + it.id }, 'ทุนประกัน'), h(Money, { id: 'mc-' + it.id, v: it.cov, on: function (n) { put('cov', n); } }))),
      !p.once && !p.term && h('div', null, h('p', { className: 'lab' }, 'จ่ายกี่ปี (ใช้ในหน้าตลอดสัญญา)'), h(Seg, { items: [5, 10, 15, 20, 30].map(function (n) { return { v: n, t: n + ' ปี' }; }), v: it.n, on: function (n) { put('n', n); } }))));
}
function badge(p) {
  var d = today();
  if (p.until) return h('span', { className: 'badge' }, d > p.until ? 'ปิดรับใหม่แล้ว' : p.endNote);
  if (p.from && d < p.from) return h('span', { className: 'badge new' }, p.startNote);
  return null;
}

// ---------- กราฟเบี้ยรายปี ลากดูได้ ----------
function Chart(p) {
  var rows = p.rows, box = useRef(null), [on, setOn] = useState(null), max = 1;
  rows.forEach(function (r) { max = Math.max(max, r.m + r.d); });
  function at(e) { var b = box.current.getBoundingClientRect(); setOn(clamp(Math.floor((e.clientX - b.left) / b.width * rows.length), 0, rows.length - 1)); }
  var i = on == null ? (p.idle || 0) : Math.min(on, rows.length - 1), r = rows[i];
  if (!r) return null;
  var ticks = [rows[0].a, rows[Math.floor((rows.length - 1) / 2)].a, rows[rows.length - 1].a];
  return h('div', null, h('div', { className: 'read' }, h('div', null, h('div', { className: 'mut sm' }, 'อายุ ' + r.a + ' ปี'), h('b', null, num(r.m + r.d)), h('span', { className: 'mut sm' }, ' บาท' + (p.unit || '/ปี'))), h('div', { className: 'mut xs r' }, r.note || (on == null ? 'ลากบนกราฟเพื่อดูแต่ละปี' : ''))),
    h('div', { className: 'chart' + (on == null ? ' idle' : ''), ref: box, role: 'slider', tabIndex: 0, 'aria-label': 'เบี้ยแต่ละอายุ', 'aria-valuemin': rows[0].a, 'aria-valuemax': rows[rows.length - 1].a, 'aria-valuenow': r.a, 'aria-valuetext': 'อายุ ' + r.a + ' เบี้ย ' + num(r.m + r.d) + ' บาท',
      onPointerDown: at, onPointerMove: function (e) { if (e.pointerType === 'mouse' || e.buttons) at(e); }, onPointerLeave: function (e) { if (e.pointerType === 'mouse') setOn(null); },
      onKeyDown: function (e) { var d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); setOn(clamp(i + d, 0, rows.length - 1)); } } },
      h('div', { className: 'bars', style: { height: p.h || 170, gap: rows.length > 45 ? 1 : 2 } }, rows.map(function (q, k) { return h('div', { key: q.a, className: k === i && on != null ? 'on' : '' }, q.d > 0 && h('i', { className: 'd', style: { height: Math.max(.6, q.d / max * 100) + '%' } }), q.m > 0 && h('i', { className: 'm', style: { height: Math.max(.6, q.m / max * 100) + '%' } })); })),
      h('div', { className: 'axis' }, ticks.map(function (t, k) { return h('span', { key: k }, t); }))));
}

// ---------- รายละเอียดแบบ ----------
function priceView(p, e) {
  if (p.manual) return e.y ? h('div', null, h('div', { className: 'n' }, h(Num, { v: e.y })), h('div', { className: 'mut sm' }, p.once ? 'บาท จ่ายครั้งเดียว' : 'บาท/ปี ที่กรอกเอง')) : h('div', { className: 'b' }, 'เช็กเบี้ยในแอพ AIA');
  if (!(e.y > 0)) return h('div', { className: 'b' }, e.msg);
  return h('div', null, h('div', { className: 'n' }, h(Num, { v: e.y })), h('div', { className: 'mut sm' }, 'บาท/ปี'));
}
function Detail(x) {
  var p = BY[x.id], had = x.items.filter(function (i) { return i.id === x.id; })[0], [it, set] = useState(function () { return copyOf(had || x.draft || C.newItem(x.id)); });
  var cl = x.cl, all = had ? x.items.map(function (i) { return i.id === x.id ? it : i; }) : x.items.concat([it]), e = C.evalItem(it, cl, all), c = CAT[p.cat].c, close = useRef(null), btn = useRef(null);
  var ben = p.ben && e.y > 0 ? p.ben({ age: cl.age, sex: cl.sex, cov: e.cov, o: it.o }, e.y) : p.ben && !p.calc ? p.ben({ age: cl.age, sex: cl.sex, cov: e.cov, o: it.o }, 0) : [];
  var g = C.range(p, it.o), curve = [];
  if (p.kind !== 'main' && !p.yearly && e.y > 0) for (var a = cl.age; a <= g.renew; a++) { var q = C.evalItem(it, { age: a, sex: cl.sex }, all, true); if (q.y > 0) curve.push({ a: a, m: 0, d: q.y }); }
  function save() { if (had) x.put(it); else x.add(it, btn.current); close.current(); }
  var facts = [['รับอายุ', p.entry], ['จ่ายเบี้ย', p.pay], ['คุ้มครอง', p.cover], ['ระยะรอคอย', p.wait], ['ภาษี', p.tax], ['เริ่มต้น', p.start], ['Vitality', C.VIT.indexOf(p.id) >= 0 ? 'ลด 5% ปีแรก เมื่อครบ 3 แผน' + (p.id === 'ci' ? ' แบบนี้นับเป็น 2' : p.id === 'ahc' ? ' ต้อง 5 หน่วยขึ้นไป' : '') : C.VIT_NO.indexOf(p.id) >= 0 ? 'ไม่มีส่วนลดปีแรก' : '']].filter(function (f) { return f[1]; });
  return h(Sheet, { title: p.name, cls: 'wide', onClose: x.onClose, closer: close,
    foot: [had && h('button', { key: 'd', className: 'btn min red', onClick: function () { x.drop(x.id); close.current(); } }, h(Ic, { n: 'bin' }), 'เอาออก'), h('button', { key: 's', ref: btn, className: 'btn main', onClick: save, disabled: !p.manual && !(e.y > 0) }, had ? 'บันทึก' : p.kind === 'main' && mainOf(x.items) ? 'เปลี่ยนมาใช้แบบนี้' : 'ใส่ในแผน')] },
    h('div', { className: 'cols' }, h('div', null,
      h('p', { className: 'b', style: { fontSize: 17 } }, p.one), h('p', { className: 'mut sm' }, p.sub), badge(p),
      h('div', { className: 'calcbox' }, h('div', { className: 'price' }, priceView(p, e), h('div', { className: 'mut sm r' }, (cl.sex === 'm' ? 'ชาย ' : 'หญิง ') + cl.age + ' ปี')),
        e.msg && (p.manual || e.y > 0) && h('div', { className: 'sm', style: { color: 'var(--warn)' } }, e.msg), h(Edit, { it: it, set: set, cl: cl, all: all, pre: 'd-' })),
      ben.length > 0 && h('div', null, h('h3', { className: 'h3' }, 'ลูกค้าได้รับ'), ben.map(function (b, i) { return h('div', { key: i, className: 'kv' + (b[2] ? ' hi' : '') }, h('span', null, b[0]), h('b', null, b[1])); }))),
      h('div', null,
        curve.length > 2 && h('div', { style: { marginBottom: 8 } }, h('h3', { className: 'h3', style: { marginTop: 8 } }, 'เบี้ยเมื่ออายุเพิ่ม'), h(Chart, { rows: curve, h: 110 })),
        h('h3', { className: 'h3' }, 'เหมาะกับ'), h('p', null, p.who),
        h('h3', { className: 'h3' }, 'จุดเด่น'), h('ul', { style: { '--c': c } }, p.gets.map(function (t, i) { return h('li', { key: i, className: 'li' }, t); })),
        h('h3', { className: 'h3' }, 'ข้อควรระวัง'), h('ul', { style: { '--c': 'var(--warn)' } }, p.care.map(function (t, i) { return h('li', { key: i, className: 'li' }, t); })),
        h('h3', { className: 'h3' }, 'เงื่อนไข'), facts.map(function (f, i) { return h('div', { key: i, className: 'kv' }, h('span', null, f[0]), h('b', null, f[1])); }),
        h('p', { className: 'fine' }, 'ที่มา: ' + p.src, e.how ? h(F, null, h('br'), 'วิธีคิด: ' + e.how) : null))));
}

// ---------- หน้า 1 คิดเบี้ย ----------
function warnings(x) {
  var its = x.items, out = [], has = function (id) { return its.some(function (i) { return i.id === id; }); };
  var mains = its.filter(function (i) { return BY[i.id].kind === 'main'; }), riders = its.filter(function (i) { return BY[i.id].kind === 'rider'; });
  if (riders.length && !mains.length) out.push(['สัญญาเพิ่มเติมต้องแนบกับแบบหลัก', 'ใส่ 20 Pay Life', function () { x.put(C.newItem('20pay')); }]);
  else if (mains.length && mains.every(function (i) { return BY[i.id].accOnly; }) && riders.some(function (i) { return BY[i.id].cat !== 'acc'; })) out.push(['แบบบำนาญแนบได้เฉพาะสัญญาอุบัติเหตุ สัญญาอื่นต้องใช้แบบหลักอื่น', 'เปลี่ยนเป็น 20 Pay Life', function () { x.put(C.newItem('20pay')); }]);
  if (has('citopup') && !has('ciplus')) out.push(['CI Top Up ต้องมี CI Plus ก่อน', 'ใส่ CI Plus', function () { x.put(C.newItem('ciplus')); }]);
  its.forEach(function (i) { var p = BY[i.id]; if (p.until && today() > p.until) out.push([p.name + ' ปิดรับใหม่แล้ว ใช้ดูเบี้ยต่ออายุได้', i.id === 'hh' ? 'ดูตัวใหม่' : 'เอาออก', function () { if (i.id === 'hh') x.detail('hhnew'); else x.drop(i.id); }]); });
  return out;
}
function Item(x) {
  var r = x.r, p = r.p, e = r.e, [bye, setBye] = useState(false), open = x.open;
  function drop() { setBye(true); setTimeout(function () { x.drop(r.it.id); }, calm ? 0 : 280); }
  return h('div', { className: 'grow' + (bye ? ' shut' : '') }, h('div', null, h('div', { id: 'it-' + r.it.id, className: 'item box' + (open ? ' open' : '') },
    h('button', { className: 'head', 'aria-expanded': open, onClick: x.toggle }, h(CatIc, { cat: p.cat }),
      h('span', { className: 't' }, h('b', null, p.name), h('span', { style: e.msg && !open && !(e.st === 'manual' && !e.msg) ? { color: 'var(--warn)' } : null }, e.msg && e.st !== 'ok' ? e.msg : p.kind === 'main' && p.cov && p.id !== 'max3' ? 'ทุน ' + num(e.cov) + (r.it.o.t ? ' จ่าย\u00a0' + r.it.o.t + '\u00a0ปี' : '') : (C.covText(r.it, x.items) || p.sub) + (p.kind === 'solo' ? ' ซื้อเดี่ยวได้' : ''))),
      h('span', { className: 'v' }, e.y > 0 ? h(Num, { v: e.y }) : '-', h('small', null, p.once ? 'ครั้งเดียว' : 'ต่อปี')), h(Ic, { n: 'chev', c: 'chev' })),
    h('div', { className: 'grow' + (open ? '' : ' shut') }, h('div', { inert: open ? undefined : '' }, h('div', { className: 'edit' }, h(Edit, { it: r.it, set: x.put, cl: x.cl, all: x.items }),
      h('div', { style: { display: 'flex', gap: 8 } }, h('button', { className: 'btn', onClick: function () { x.detail(r.it.id); } }, 'ดูรายละเอียด'), h('button', { className: 'btn red', onClick: drop }, h(Ic, { n: 'bin' }), 'เอาออก'))))))));
}
function desk0() { return wide.matches; }
// กล่องส่วนลด AIA Vitality: รายละเอียดครบเหมือนแอพเดิม
function Vital(x) {
  var v = x.pl.vit, bars = []; v.list.forEach(function (r) { var c = CAT[BY[r.id].cat].c; bars.push(c); if (r.two) bars.push(c); }); // แท่งใช้สีเดียวกับจุดของแผนที่นับ
  if (!v.list.length) return null;
  return h('section', { className: 'vit item', id: 'vit', 'aria-label': 'ส่วนลด AIA Vitality' },
    h('div', { className: 'vh' }, h('div', null, h('b', null, 'AIA Vitality'), h('span', { className: 'mut' }, 'ส่วนลดปีแรกเท่านั้น')),
      h('span', { key: v.on, className: 'vb pop' + (v.on ? ' on' : '') }, v.on ? h(F, null, h(Ic, { n: 'check' }), 'ครบ 3 แผน') : v.n + '/3 แผน')),
    h('div', { className: 'vp', 'aria-hidden': true }, [0, 1, 2].map(function (i) { return h('i', { key: i }, h('u', { style: { background: bars[i], transform: 'scaleX(' + (bars[i] ? 1 : 0) + ')', transitionDelay: i * 70 + 'ms' } })); })),
    v.list.map(function (r) {
      var p = BY[r.id];
      return h('div', { className: 'vr', key: r.id }, h('span', { className: 'd', style: { '--c': CAT[p.cat].c } }),
        h('span', { className: 't' }, p.name, r.two && h('small', null, ' นับเป็น 2 แผน'), r.low > 0 && h('small', { className: 'low' }, 'AIA กำหนดทุนขั้นต่ำ ' + num(r.low) + ' ควรเช็กก่อน')),
        (r.ok || v.on) && h('span', { className: 'vt' + (r.ok ? ' on' : '') }, r.ok ? 'ลด 5%' : 'ต้อง 5 หน่วยขึ้นไป'), h('b', { className: r.ok ? '' : 'mut' }, r.d ? '-' : '', h(Num, { v: r.d })));
    }),
    v.list.length > 0 && !v.on && h('p', { className: 'sm mut', style: { padding: '4px 0 2px' } }, 'ครบ 3 แผนแล้วลด 5% ทุกแผนในกล่องนี้'),
    v.list.length > 0 && x.cl.age < 16 && h('p', { className: 'sm', style: { color: 'var(--warn)', padding: '4px 0 2px' } }, 'AIA รับเข้า Vitality ตั้งแต่อายุ 16 ปี ควรเช็กก่อนเสนอ'),
    h('div', { className: 'vs' },
      h('div', null, h('small', null, 'เบี้ยก่อนลด'), h('b', { className: v.off ? 'was' : '' }, h(Num, { v: x.pl.total }))),
      h('div', null, h('small', null, 'ส่วนลดรวม'), h('b', { className: v.off ? 'off' : '' }, v.off ? '-' : '', h(Num, { v: v.off }))),
      h('div', null, h('small', null, 'หลังลด ปีแรก'), h('b', { className: 'end' }, h(Num, { v: x.pl.net })))));
}
var SIDES = [{ id: 'main', t: 'แบบประกันหลัก', s: 'เลือกได้ 1 แบบ' }, { id: 'rider', t: 'สัญญาเพิ่มเติม', s: 'แนบกับแบบหลัก' }];
function mainOf(l) { return l.filter(function (i) { return BY[i.id].kind === 'main'; })[0]; }
function sideOf(p) { return p.kind === 'main' ? 'main' : 'rider'; }
function PageCalc(x) {
  var pl = x.plan, [open, setOpen] = useState(null), seen = x.fresh && Date.now() - x.fresh.k < 2500 ? x.fresh : null, pos = pl.rows.filter(function (r) { return r.e.y > 0; });
  var order = { main: 0, rider: 1, solo: 2 }, rows = pl.rows.slice().sort(function (a, b) { return order[a.p.kind] - order[b.p.kind]; });
  useEffect(function () {
    var n = seen && document.getElementById('it-' + seen.id); if (!n) return;
    n.classList.add('fresh'); var b = n.getBoundingClientRect(), t = setTimeout(function () { n.classList.remove('fresh'); }, 1700);
    if (b.bottom > window.innerHeight - 110 || b.top < 70) window.scrollTo({ top: window.scrollY + b.top - window.innerHeight * .4, behavior: calm ? 'auto' : 'smooth' });
    return function () { clearTimeout(t); n.classList.remove('fresh'); };
  }, [x.fresh && x.fresh.k]);
  var propose = h('button', { className: 'btn main glow', id: 'propose', disabled: !pos.length, onClick: x.propose }, h(Ic, { n: 'share' }), 'ทำใบเสนอลูกค้า');
  return h('div', { className: 'two calc' },
    h('div', { className: 'side' }, h('div', { className: 'hero' },
      h('div', { className: 'hl' }, h('p', { className: 'mut' }, 'เบี้ยปีแรก' + (pl.vit.off ? ' หลังลด Vitality ' + num(pl.vit.off) : '')), x.items.length > 0 && h('button', { className: 'mut sm', onClick: x.clear }, 'ล้างทั้งหมด')),
      h('div', { className: 'big', 'aria-live': 'polite' }, h(Num, { v: pl.net }), h('small', null, 'บาท/ปี')),
      h('div', { className: 'bar' + (pos.length ? '' : ' none'), 'aria-hidden': true }, pos.map(function (r) { return h('i', { key: r.it.id, style: { flexGrow: r.e.y, '--c': CAT[r.p.cat].c } }); }))),
      desk0() && h(Vital, { pl: pl, cl: x.cl }), desk0() && propose),
    h('div', null,
      x.cut && x.cut.length > 0 && mainOf(x.items) && h('div', { className: 'note cut', role: 'status' }, h('span', null, 'แบบประกันหลักใส่ได้แบบเดียว ตอนนี้ใช้ ' + BY[mainOf(x.items).id].name + ' ส่วนที่เอาออกคือ ' + x.cut.map(function (i) { return BY[i.id].name; }).join(', ')),
        h('div', null, x.cut.map(function (i) { return h('button', { key: i.id, onClick: function () { x.put(i); } }, 'ใช้ ' + BY[i.id].name + ' แทน'); }), h('button', { onClick: x.cutOk }, 'ตกลง'))),
      warnings(x).map(function (w) { return h('div', { className: 'note', key: w[0] }, h('span', null, w[0]), h('button', { onClick: w[2] }, w[1])); }),
      SIDES.map(function (g) {
        var l = rows.filter(function (r) { return (r.p.kind === 'main') === (g.id === 'main'); }), sum = l.reduce(function (s, r) { return s + r.e.y; }, 0);
        return h('section', { key: g.id, className: 'side2' }, h('div', { className: 'gh' }, h('h3', null, g.t), l.length > 1 && h('span', { className: 'mut sm' }, h(Num, { v: sum }), ' /ปี'),
            l.length > 0 && h('button', { className: 'mini', 'aria-label': (g.id === 'main' ? 'เปลี่ยน' : 'เพิ่ม') + g.t, onClick: function () { x.browse(g.id); } }, h('span', null, h(Ic, { n: g.id === 'main' ? 'swap' : 'plus' }), g.id === 'main' ? 'เปลี่ยน' : 'เพิ่ม'))),
          l.map(function (r) { return h(Item, Object.assign({}, x, { key: r.it.id, r: r, open: open === r.it.id, toggle: function () { setOpen(open === r.it.id ? null : r.it.id); } })); }),
          !l.length && h('button', { className: 'btn line', onClick: function () { x.browse(g.id); } }, h(Ic, { n: 'plus' }), 'เพิ่ม' + g.t));
      }),
      !desk0() && h(Vital, { pl: pl, cl: x.cl }), !desk0() && propose));
}

// ---------- หน้า 2 แบบประกัน ----------
function PageList(x) {
  var [q, setQ] = useState(''), cat = x.cat, [fit, setFit] = useState(false), chips = useRef(null);
  var words = q.toLowerCase().split(/\s+/).filter(Boolean);
  useEffect(function () { var b = chips.current && chips.current.querySelector('[aria-pressed=true]'); if (b && b.scrollIntoView) { var box = chips.current; box.scrollTo({ left: b.offsetLeft - box.offsetLeft - 20, behavior: calm ? 'auto' : 'smooth' }); } }, [cat]);
  var list = window.PLANS.map(function (p) {
    var it = x.items.filter(function (i) { return i.id === p.id; })[0], d = it || C.newItem(p.id), e = C.evalItem(d, x.cl, it ? x.items : null);
    return { p: p, it: it, d: d, e: e };
  }).filter(function (r) {
    var p = r.p; if (!words.length && (sideOf(p) !== x.kind || (cat && p.cat !== cat))) return false;
    var g = C.range(p, r.d.o); if (fit && (x.cl.age < g.min || x.cl.age > g.max || (p.until && today() > p.until))) return false;
    if (!words.length) return true;
    var s = [p.name, p.sub, p.one, p.who, CAT[p.cat].t, p.gets.join(' '), p.id].join(' ').toLowerCase(); return words.every(function (w) { return s.indexOf(w) >= 0; });
  });
  if (words.length) list.sort(function (a, b) { function k(r) { return r.p.name.toLowerCase().indexOf(words[0]) >= 0 ? 0 : (r.p.sub + r.p.one).toLowerCase().indexOf(words[0]) >= 0 ? 1 : 2; } return k(a) - k(b); });
  function row(r) {
    var p = r.p, e = r.e, add = useBtn(r);
    return h('div', { className: 'row', key: p.id }, h('button', { className: 'go', onClick: function () { x.detail(p.id); } }, h(CatIc, { cat: p.cat }),
      h('span', { className: 't' }, h('b', null, p.name), h('span', { className: 'd' }, p.one), badge(p)),
      e.y > 0 ? h('span', { className: 'p' }, h(Num, { v: e.y }), h('small', null, C.covText(r.d, x.items).replace(/ จ่าย \d+ ปี/, '') || 'ต่อปี')) : h('span', { className: 'p no' }, p.manual ? 'เช็กเบี้ยในแอพ AIA' : e.msg)), add);
  }
  function useBtn(r) {
    var on = !!r.it; return h('button', { className: 'plus', 'aria-pressed': on, 'aria-label': (on ? 'เอา ' : 'ใส่ ') + r.p.name + (on ? ' ออก' : ' ในแผน'), onClick: function (ev) {
      if (on) return x.drop(r.p.id); if (r.p.manual || !(r.e.y > 0)) return x.detail(r.p.id); x.add(r.d, ev.currentTarget); } }, h('i', null, h(Ic, { n: on ? 'check' : 'plus' })));
  }
  var cats = window.CATS.filter(function (c) { return window.PLANS.some(function (p) { return p.cat === c.id && sideOf(p) === x.kind; }); });
  var groups = words.length ? SIDES.map(function (g) { return { id: g.id, t: g.t, l: list.filter(function (r) { return sideOf(r.p) === g.id; }) }; }) : cat ? [{ id: 'x', t: CAT[cat].t, l: list }] : cats.map(function (c) { return { id: c.id, t: c.t, l: list.filter(function (r) { return r.p.cat === c.id; }) }; });
  var yr = x.plan.net;
  return h('div', null, h('div', { className: 'find' }, h('div', { className: 'search' }, h(Ic, { n: 'search' }), h('input', { id: 'q', type: 'text', value: q, placeholder: 'ค้นหา เช่น มะเร็ง ลูก บำนาญ', 'aria-label': 'ค้นหาแบบประกัน', enterKeyHint: 'search', onChange: function (e) { setQ(e.target.value); } }), q && h('button', { 'aria-label': 'ล้างคำค้น', onClick: function () { setQ(''); } }, h(Ic, { n: 'x' }))),
    h('div', { className: 'kinds' }, h(Seg, { label: 'ประเภท', items: SIDES.map(function (g) { return { v: g.id, t: g.t, s: g.s }; }), v: words.length ? '' : x.kind, on: function (k) { setQ(''); x.setKind(k); } })),
    h('div', { className: 'scroll', ref: chips }, h('button', { className: 'chip', 'aria-pressed': !cat, onClick: function () { x.setCat(''); } }, 'ทั้งหมด'), cats.map(function (c) { return h('button', { key: c.id, className: 'chip', 'aria-pressed': cat === c.id, onClick: function () { setQ(''); x.setCat(cat === c.id ? '' : c.id); } }, c.t, h('small', null, window.PLANS.filter(function (p) { return p.cat === c.id; }).length)); }))),
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '4px 0 2px' } }, h('span', { className: 'mut sm' }, !words.length && !fit ? 'เบี้ยสำหรับ' + (x.cl.sex === 'm' ? 'ชาย ' : 'หญิง ') + x.cl.age + ' ปี' : list.length + ' แบบ'), h('button', { className: 'chip', 'aria-pressed': fit, onClick: function () { setFit(!fit); } }, 'อายุนี้ซื้อได้')),
    h('div', { key: x.kind + cat + fit + (words.length ? 's' : ''), className: 'page', style: { '--dir': 0 } }, groups.filter(function (g) { return g.l.length; }).map(function (g) { return h('section', { key: g.id, className: 'sec', style: { marginTop: 14 } }, h('h2', { className: 'h2', style: { marginBottom: 4 } }, g.t), h('div', { className: 'plans' }, g.l.map(row))); }),
      !list.length && h('div', { className: 'empty' }, h('p', null, 'ไม่เจอแบบที่ตรงกับ "' + q + '"'), h('button', { className: 'btn', style: { width: 'auto', margin: '14px auto 0' }, onClick: function () { setQ(''); setFit(false); x.setCat(''); } }, 'ดูทั้งหมด'))),
    x.items.length > 0 && h('button', { className: 'float', key: 'f', id: 'float', onClick: function () { x.go(0); } }, h('span', null, x.items.length + ' แบบในแผน'), h('b', null, h(Num, { v: yr }), ' บาท/ปี')));
}

// ---------- หน้า 3 ตลอดสัญญา ----------
function PageLife(x) {
  var cl = x.cl, to = clamp(x.to, Math.min(98, cl.age + 1), 98), rows = C.yearly(x.items, cl, to), [sum, setSum] = useState('y'), [tab, setTab] = useState(false), run = 0, rm = 0, rd = 0, miss = {};
  rows.forEach(function (r) { run += r.main + r.rider; r.miss.forEach(function (id) { if (miss[id] == null) miss[id] = r.a; }); });
  var data = rows.map(function (r) { rm += r.main; rd += r.rider; var a = r.miss.length ? 'ไม่รวม ' + r.miss.map(function (i) { return BY[i].name; }).join(', ') : ''; return sum === 'y' ? { a: r.a, m: r.main, d: r.rider, note: a } : { a: r.a, m: rm, d: rd, note: a }; });
  if (!x.items.length) return h('div', { className: 'empty', style: { paddingTop: '18vh' } }, h('p', null, 'ใส่แบบประกันก่อน แล้วจะเห็นเบี้ยทุกปีตลอดสัญญา'), h('button', { className: 'btn main', style: { width: 'auto', margin: '16px auto 0' }, onClick: function () { x.browse(''); } }, 'เลือกแบบประกัน'));
  var acc = 0;
  return h('div', null, h('div', { className: 'two' }, h('div', { className: 'side' }, h('div', { className: 'hero' }, h('p', { className: 'mut' }, 'เบี้ยรวมทั้งหมด อายุ ' + cl.age + ' ถึง ' + to), h('div', { className: 'big' }, h(Num, { v: run }), h('small', null, 'บาท')),
      h('p', { className: 'mut sm', style: { marginTop: 6 } }, 'ปีแรก ' + num(rows[0].main + rows[0].rider) + ' บาท จ่ายทั้งหมด ' + rows.filter(function (r) { return r.main + r.rider > 0; }).length + ' ปี'),
      h('p', { className: 'lab', style: { margin: '20px 0 0' } }, h('span', null, 'คิดถึงอายุ'), h('b', { style: { color: 'var(--ink)' } }, to + ' ปี')),
      h('input', { type: 'range', id: 'to', 'aria-label': 'คิดถึงอายุ', min: Math.min(97, cl.age + 1), max: 98, value: to, style: { '--f': (98 - cl.age - 1 ? (to - cl.age - 1) / (98 - cl.age - 1) * 100 : 100) + '%' }, onChange: function (e) { x.setTo(+e.target.value); } }))),
    h('div', null, h('div', { style: { maxWidth: 260, marginBottom: 18 } }, h(Seg, { items: [{ v: 'y', t: 'ปีต่อปี' }, { v: 's', t: 'สะสม' }], v: sum, on: setSum })),
      h(Chart, { rows: data, unit: sum === 'y' ? '/ปี' : ' สะสม', h: 210 }),
      h('div', { className: 'key' }, h('span', null, h('i', { style: { background: '#4fa8f7' } }), 'แบบหลัก'), h('span', null, h('i', { style: { background: '#ee6db5' } }), 'สัญญาเพิ่มเติม')),
      Object.keys(miss).map(function (id) { return h('div', { className: 'note', style: { marginTop: 14 }, key: id }, BY[id].name + ' ไม่มีตารางเบี้ยตั้งแต่อายุ ' + miss[id] + ' ยอดจริงจะสูงกว่านี้'); }),
      h('button', { className: 'btn', style: { margin: '20px 0 6px' }, 'aria-expanded': tab, onClick: function () { setTab(!tab); } }, tab ? 'ซ่อนตาราง' : 'ดูตารางทุกปี'),
      h('div', { className: 'grow' + (tab ? '' : ' shut') }, h('div', { inert: tab ? undefined : '' }, h('table', null, h('thead', null, h('tr', null, ['อายุ', 'แบบหลัก', 'เพิ่มเติม', 'รวม', 'สะสม'].map(function (t) { return h('th', { key: t }, t); }))),
        h('tbody', null, rows.map(function (r) { acc += r.main + r.rider; return h('tr', { key: r.a }, h('td', null, r.a + (r.miss.length ? '*' : '')), h('td', null, r.main ? num(r.main) : '-'), h('td', null, r.rider ? num(r.rider) : '-'), h('td', { className: 'b' }, num(r.main + r.rider)), h('td', { className: 'mut' }, num(acc))); }))))),
      h('p', { className: 'fine' }, 'ใช้อัตราเบี้ยปัจจุบันของแต่ละอายุ บริษัทอาจปรับได้ ยังไม่หักส่วนลด Vitality'))));
}

// ---------- หน้า 4 เครื่องมือ ----------
var BMI = [[18.5, 'น้ำหนักน้อย', '#4fa8f7', 'ควรเพิ่มน้ำหนักให้อยู่ในเกณฑ์ปกติ', 'น้อยกว่า 18.5'], [23, 'น้ำหนักปกติ', '#28b487', 'น้ำหนักอยู่ในเกณฑ์ดี รักษาไว้', '18.5 - 22.9'], [25, 'น้ำหนักเกิน', '#f2b233', 'เริ่มคุมอาหารและออกกำลังกาย', '23 - 24.9'], [30, 'อ้วนระดับ 1', '#ff8a4c', 'ควรลดน้ำหนัก ปรึกษาแพทย์', '25 - 29.9'], [999, 'อ้วนระดับ 2', '#e5484d', 'เสี่ยงต่อโรค ควรพบแพทย์', '30 ขึ้นไป']];
function Bmi(x) {
  var b = x.bmi, w = parseFloat(b.w) || 0, m = (parseFloat(b.h) || 0) / 100, v = w && m > .3 ? w / m / m : 0, k = v ? BMI.filter(function (r) { return v < r[0]; })[0] : null;
  function pos(n) { return clamp((n - 15) / 20 * 100, 0, 100) + '%'; }
  function inp(key, t, ph) { return h('div', null, h('label', { className: 'lab', htmlFor: 'bmi-' + key }, t), h('input', { id: 'bmi-' + key, className: 'field', inputMode: 'decimal', autoComplete: 'off', placeholder: ph, value: b[key], onChange: function (e) { var n = Object.assign({}, b); n[key] = e.target.value.replace(/[^0-9.]/g, '').slice(0, 5); x.setBmi(n); } })); }
  return h('div', null, h('div', { className: 'num2' }, inp('w', 'น้ำหนัก (กก.)', '60'), inp('h', 'ส่วนสูง (ซม.)', '170')),
    h('div', { className: 'hero', style: { paddingTop: 22 } }, h('div', { className: 'big' }, v ? h(Num, { v: v, dp: 1 }) : '-', h('small', null, k ? k[1] : 'BMI')), h('p', { className: 'mut', style: { marginTop: 5 } }, k ? k[3] : 'กรอกน้ำหนักและส่วนสูง'),
      h('div', { className: 'bmi' }, v > 0 && h('i', { style: { left: pos(v), '--c': k[2] } })), h('div', { className: 'scale' }, [18.5, 23, 25, 30].map(function (n) { return h('span', { key: n, style: { left: pos(n) } }, n); }))),
    m > .3 && h('div', { className: 'kv hi' }, h('span', null, 'น้ำหนักที่เหมาะสม'), h('b', null, num(18.5 * m * m) + ' - ' + num(22.9 * m * m) + ' กก.')),
    h('h3', { className: 'h3' }, 'เกณฑ์คนเอเชีย'), BMI.map(function (r) { return h('div', { className: 'kv', key: r[4], style: k === r ? { fontWeight: 600 } : null }, h('span', { style: { color: 'inherit' } }, h('i', { style: { display: 'inline-block', width: 10, height: 10, borderRadius: 3, background: r[2], marginRight: 9 } }), r[1]), h('b', null, r[4])); }),
    h('p', { className: 'fine' }, 'BMI เป็นค่าประมาณเบื้องต้น ไม่ใช่การวินิจฉัยทางการแพทย์'));
}
var FFG = [['inc', 'รายรับ', '#28b487'], ['fix', 'รายจ่ายคงที่', '#9b7bf0'], ['var', 'รายจ่ายผันแปร', '#ff8a4c']];
var FFD = { inc: [['เงินเดือน', 'm'], ['โบนัส', 'y'], ['รายได้อื่น', 'm']], fix: [['ค่าบ้าน / ค่าเช่า', 'm'], ['ค่างวดรถ', 'm'], ['โทรศัพท์ / เน็ต', 'm'], ['ประกันเดิม', 'y', 1], ['ประกันรถ', 'y'], ['น้ำมัน / เดินทาง', 'm'], ['ให้พ่อแม่', 'm'], ['บัตรเครดิต / สินเชื่อ', 'm']], 'var': [['ค่าอาหาร', 'm'], ['ช้อปปิ้ง', 'm'], ['อื่น ๆ', 'm']] };
var FFE = { inc: [40000, 40000, 0], fix: [0, 10000, 1000, 0, 12000, 2000, 2000, 0], 'var': [5000, 3000, 0] };
function ffNew(ex) { var s = { client: ex ? 'ตัวอย่าง' : '', pct: 15 }; FFG.forEach(function (g) { s[g[0]] = FFD[g[0]].map(function (d, i) { return { name: d[0], per: d[1], ins: d[2] ? 1 : 0, amt: ex ? FFE[g[0]][i] : 0, custom: 0 }; }); }); return s; }
function per(i) { return i.per === 'y' ? i.amt / 12 : i.amt; }
function Fact(x) {
  var s = x.ff, T = {}; FFG.forEach(function (g) { T[g[0]] = s[g[0]].reduce(function (a, i) { return a + per(i); }, 0); });
  var left = T.inc - T.fix - T['var'], L = Math.max(0, left), exist = s.fix.reduce(function (a, i) { return a + (i.ins ? per(i) : 0); }, 0), pct = s.pct || 15, pick = L * pct / 100;
  function up(fn) { var n = copyOf(s); fn(n); x.setFf(n); }
  function summary() {
    var o = ['Fact-finding · ตรวจสุขภาพการเงิน' + (s.client ? ' · ' + s.client : '')];
    FFG.forEach(function (g) { o.push(g[1] + ': ' + num(T[g[0]]) + ' บาท/เดือน'); s[g[0]].forEach(function (i) { if (i.amt) o.push('  • ' + (i.name || 'รายการ') + ' ' + num(i.amt) + (i.per === 'y' ? ' /ปี (' + num(i.amt / 12) + '/เดือน)' : ' /เดือน')); }); });
    o.push('เงินเหลือต่อเดือน: ' + num(left) + ' บาท'); if (left > 0) o.push('งบประกันที่เสนอ (' + pct + '% ของเงินเหลือ): ' + num(pick * 12) + ' บาท/ปี');
    o.push('EasyLife by CHIVAS'); return o.join('\n');
  }
  function copy() {
    var t = summary(); function old() { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); x.say(ok ? 'คัดลอกแล้ว วางใน LINE ได้เลย' : 'คัดลอกไม่ได้ในหน้านี้'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { x.say('คัดลอกแล้ว วางใน LINE ได้เลย'); }, old); else old();
  }
  return h('div', null, h('div', { className: 'hero' }, h('p', { className: 'mut' }, 'เงินเหลือต่อเดือน' + (s.client ? ' · ' + s.client : '')), h('div', { className: 'big', style: left < 0 ? { color: '#e5484d' } : null }, h(Num, { v: left }), h('small', null, 'บาท')),
      h('p', { className: 'mut sm', style: { marginTop: 5 } }, T.inc <= 0 ? 'กรอกรายรับเพื่อเริ่มคำนวณ' : left < 0 ? 'รายจ่ายเกินรายรับ วางแผนลดรายจ่ายก่อน' : Math.round(left / T.inc * 100) + '% ของรายรับ ทั้งปี ' + num(left * 12)),
      h('div', { className: 'bar' + (T.fix + T['var'] + L ? '' : ' none') }, T.fix > 0 && h('i', { key: 'a', style: { flexGrow: T.fix, '--c': FFG[1][2] } }), T['var'] > 0 && h('i', { key: 'b', style: { flexGrow: T['var'], '--c': FFG[2][2] } }), L > 0 && h('i', { key: 'c', style: { flexGrow: L, '--c': FFG[0][2] } })),
      h('div', { className: 'key' }, [['คงที่', 1], ['ผันแปร', 2], ['เหลือ', 0]].map(function (k) { return h('span', { key: k[0] }, h('i', { style: { background: FFG[k[1]][2] } }), k[0]); }))),
    h('input', { id: 'ff-name', className: 'field l', placeholder: 'ชื่อลูกค้า (ไม่ใส่ก็ได้)', 'aria-label': 'ชื่อลูกค้า', autoComplete: 'off', value: s.client, onChange: function (e) { var v = e.target.value; up(function (n) { n.client = v; }); } }),
    h('div', { className: 'num2', style: { marginTop: 10 } }, h('button', { className: 'btn', onClick: function () { x.swapFf(ffNew(1), 'ใส่ตัวอย่างแล้ว'); } }, 'ดูตัวอย่าง'), h('button', { className: 'btn', onClick: function () { x.swapFf(ffNew(), 'ล้างแล้ว'); } }, 'ล้างข้อมูล')),
    FFG.map(function (g) { var k = g[0]; return h('section', { className: 'sec', key: k }, h('h2', { className: 'h2' }, g[1], h('span', { className: 'sm mut', style: { fontWeight: 400 } }, T[k] ? num(T[k]) + ' /เดือน' : '')),
      s[k].map(function (i, j) { return h('div', { className: 'ff', key: j }, i.custom ? h('span', { className: 'nmw' }, h('input', { className: 'nm', id: 'ffn-' + k + j, placeholder: 'ชื่อรายการ', 'aria-label': 'ชื่อรายการ', value: i.name, onChange: function (e) { var v = e.target.value; up(function (n) { n[k][j].name = v; }); } }), h('button', { 'aria-label': 'ลบรายการ', onClick: function () { up(function (n) { n[k].splice(j, 1); }); } }, h(Ic, { n: 'x' }))) : h('span', { style: { fontSize: 15, lineHeight: 1.35 } }, i.name),
        h(Seg, { label: 'ต่อเดือนหรือต่อปี', items: [{ v: 'm', t: 'เดือน' }, { v: 'y', t: 'ปี' }], v: i.per, on: function (v) { up(function (n) { n[k][j].per = v; }); } }), h(Money, { cls: '', id: 'ff-' + k + j, label: i.name || 'จำนวนเงิน', v: i.amt, on: function (v) { up(function (n) { n[k][j].amt = v; }); } })); }),
      h('button', { className: 'btn line', style: { marginTop: 8 }, onClick: function () { up(function (n) { n[k].push({ name: '', per: 'm', ins: 0, amt: 0, custom: 1 }); }); } }, h(Ic, { n: 'plus' }), 'เพิ่ม' + g[1])); }),
    h('section', { className: 'sec' }, h('h2', { className: 'h2' }, 'งบประกันที่ไม่หนักเกินไป'), h('p', { className: 'mut sm' }, 'แนะนำ 10-20% ของเงินที่เหลือ'),
      h('p', { className: 'lab', style: { margin: '14px 0 0' } }, h('span', null, 'ใช้'), h('b', { style: { color: 'var(--ink)' } }, pct + '%')), h('input', { type: 'range', id: 'pct', 'aria-label': 'สัดส่วนงบประกัน', min: 5, max: 30, value: pct, style: { '--f': (pct - 5) / 25 * 100 + '%' }, onChange: function (e) { var v = +e.target.value; up(function (n) { n.pct = v; }); } }),
      h('div', { style: { marginTop: 10 } }, [['งบเบี้ยประกันต่อปี', pick * 12]].map(function (r) { return h('div', { key: r[0], style: { background: 'var(--well)', borderRadius: 18, padding: '13px 16px' } }, h('div', { className: 'mut sm' }, r[0]), h('div', { style: { fontSize: 26, fontWeight: 700, letterSpacing: '-.6px' } }, h(Num, { v: r[1] }))); })),
      exist > 0 && h('p', { className: 'mut sm', style: { marginTop: 10 } }, 'มีเบี้ยประกันเดิมปีละ ' + num(exist * 12) + ' หักไว้ในรายจ่ายแล้ว')),
    h('button', { className: 'btn main', style: { marginTop: 18 }, onClick: copy }, h(Ic, { n: 'copy' }), 'คัดลอกสรุป ส่ง LINE'), h('p', { className: 'fine' }, 'ข้อมูลเก็บไว้ในเครื่องนี้เท่านั้น'));
}
function PageTools(x) {
  return h('div', null, h('div', { style: { maxWidth: 420, margin: '4px auto 14px' } }, h(Seg, { label: 'เครื่องมือ', items: [{ v: 'bmi', t: 'BMI' }, { v: 'ff', t: 'Fact-finding' }], v: x.tool, on: x.setTool })), h('div', { key: x.tool, className: 'page', style: { '--dir': x.tool === 'ff' ? 1 : -1, maxWidth: 620, margin: 'auto' } }, x.tool === 'ff' ? h(Fact, x) : h(Bmi, x)));
}

// ---------- ใบเสนอ ----------
var h2c;
function loadShot() { return h2c || (h2c = new Promise(function (ok, no) { if (window.html2canvas) return ok(window.html2canvas); var s = document.createElement('script'); s.src = 'html2canvas.min.js'; s.onload = function () { ok(window.html2canvas); }; s.onerror = function () { h2c = null; no(); }; document.head.appendChild(s); })); }
function Proposal(x) {
  var ref = useRef(null), [img, setImg] = useState(null), [busy, setBusy] = useState(false), [ed, setEd] = useState(false), [save, setSave] = useState(null), a = x.agent;
  useEffect(function () { loadShot().catch(function () {}); var gone = false; if (window.claude && window.claude.use) window.claude.use('downloads').then(function (d) { if (!gone && d) setSave(function () { return d; }); }, function () {}); return function () { gone = true; }; }, []);
  function make() {
    setBusy(true); setEd(false);
    loadShot().then(function (f) { return f(ref.current, { scale: Math.max(2, 1080 / ref.current.offsetWidth), backgroundColor: '#ffffff', logging: false, onclone: function (d, el) { el.style.animation = 'none'; el.style.transform = 'none'; el.style.boxShadow = 'none'; } }); })
      .then(function (c) { c.toBlob(function (b) { setImg({ url: c.toDataURL('image/png'), blob: b }); setBusy(false); }, 'image/png'); }).catch(function () { setBusy(false); x.say('สร้างรูปไม่สำเร็จ แคปหน้าจอแทนได้'); });
  }
  function keep() {
    var file = window.File && img.blob ? new File([img.blob], 'easylife-proposal.png', { type: 'image/png' }) : null;
    function link() { var l = document.createElement('a'); l.href = img.url; l.download = 'easylife-proposal.png'; l.click(); }
    if (save) return save.save({ filename: 'easylife-proposal.png', data: img.blob }).catch(function () { x.say('กดค้างที่รูปเพื่อบันทึกได้'); });
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file] }).catch(function () {});
    link();
  }
  function set(k) { return function (e) { var n = Object.assign({}, a); n[k] = e.target.value; x.setAgent(n); setImg(null); }; }
  return h(Sheet, { title: img ? 'รูปพร้อมส่ง' : 'ใบเสนอลูกค้า', onClose: x.onClose, foot: img ? [h('button', { key: 1, className: 'btn min', onClick: function () { setImg(null); } }, 'กลับ'), h('button', { key: 2, className: 'btn main', onClick: keep }, h(Ic, { n: 'share' }), 'บันทึกหรือแชร์')] : h('button', { className: 'btn main' + (busy ? ' busy' : ''), disabled: busy, onClick: make }, busy ? 'กำลังสร้างรูป' : 'สร้างรูปส่งลูกค้า') },
    img ? h(F, null, h('p', { className: 'mut sm', style: { textAlign: 'center', marginBottom: 14 } }, 'กดค้างที่รูปเพื่อบันทึกลงเครื่องได้'), h('img', { className: 'pimg', src: img.url, alt: 'ใบเสนอลูกค้า' }))
      : h(F, null, h('button', { className: 'btn', style: { maxWidth: 400, margin: '4px auto 14px', minHeight: 46 }, 'aria-expanded': ed, onClick: function () { setEd(!ed); } }, h(Ic, { n: 'edit' }), ed ? 'เสร็จแล้ว' : 'แก้ชื่อผู้ติดต่อ'),
        h('div', { className: 'grow' + (ed ? '' : ' shut') }, h('div', { inert: ed ? undefined : '' }, h('div', { style: { display: 'grid', gap: 8, maxWidth: 400, margin: '0 auto 16px' } }, [['name', 'ชื่อตัวแทน'], ['phone', 'เบอร์โทร'], ['line', 'LINE ID']].map(function (f) { return h('input', { key: f[0], id: 'ag-' + f[0], className: 'field l', placeholder: f[1], 'aria-label': f[1], value: a[f[0]], onChange: set(f[0]) }); })))),
        h('div', { className: 'pcard', ref: ref }, h(window.Card, { plan: x.plan, cl: x.cl, items: x.items, agent: a }))));
}

// ---------- แอพ ----------
var KEY = 'ulife2-v1', OLD = 'ชีวาส ณัฐนัย สุขอนันต์', AG = { name: 'ชีวาส ณัฐดนัย สุขอนันต์', phone: '062-446-6944', line: 'chivasndn' };
function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function fresh() {
  var a = { name: ls('ulife_agent_name'), phone: ls('ulife_agent_phone'), line: ls('ulife_agent_line') }, f = null;
  try { f = JSON.parse(ls('ulife-factfinding-v1')); } catch (e) {}
  var hh = C.newItem(today() > '2026-12-31' ? 'hhnew' : 'hh'); hh.o.p = 1;
  return { tab: 0, cl: { sex: 'm', age: 35, dob: null }, items: [C.newItem('20pay'), hh], to: 70, tool: 'bmi', bmi: { w: '', h: '' }, ff: f && f.inc && f.fix && f['var'] ? f : ffNew(), agent: { name: !a.name || a.name === OLD ? AG.name : a.name, phone: a.phone == null ? AG.phone : a.phone, line: a.line == null ? AG.line : a.line } };
}
function heal(s) {
  var f = fresh(); if (!s || !s.cl || !Array.isArray(s.items)) return f;
  for (var k in f) if (s[k] == null) s[k] = f[k];
  s.items = s.items.filter(function (i) { return BY[i.id]; }).map(function (i) { return Object.assign(C.newItem(i.id), i, { o: Object.assign(C.newItem(i.id).o, i.o) }); });
  var mains = s.items.filter(function (i) { return BY[i.id].kind === 'main'; }); // แบบหลักได้แบบเดียว: เก็บแบบแรก ที่เหลือพักไว้ให้เลือกกลับ
  if (mains.length > 1) { s.cut = mains.slice(1); s.items = s.items.filter(function (i) { return s.cut.indexOf(i) < 0; }); }
  s.cut = (Array.isArray(s.cut) ? s.cut : []).filter(function (i) { return i && BY[i.id]; });
  s.tool = 'bmi'; // เปิดแอพใหม่ให้ BMI ขึ้นก่อนเสมอ
  if (s.cl.dob) { var a = ageOf(s.cl.dob); if (a != null) s.cl.age = a; }
  return s;
}
var TABS = [['calc', 'คิดเบี้ย'], ['list', 'แบบประกัน'], ['time', 'ตลอดสัญญา'], ['tool', 'เครื่องมือ']], live = { s: null };
function App(p0) {
  var [s, setS] = useState(p0.init), [sheet, setSheet] = useState(null), [cat, setCat] = useState(''), [kind, setKind] = useState('main'), [fresh, setFresh] = useState(null), [toast, setToast] = useState(null), tt = useRef(0), dir = useRef(1), pos = useRef([0, 0, 0, 0]), [desk, setDesk] = useState(wide.matches);
  live.s = s;
  useEffect(function () { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }, [s]);
  useEffect(function () { var f = function (e) { setDesk(e.matches); }; wide.addEventListener('change', f); return function () { wide.removeEventListener('change', f); }; }, []);
  function up(o) { setS(function (q) { return Object.assign({}, q, typeof o === 'function' ? o(q) : o); }); }
  function say(m, undo) { clearTimeout(tt.current); setToast({ m: m, undo: undo, k: Date.now() }); tt.current = setTimeout(function () { setToast(null); }, undo ? 5000 : 2200); }
  function go(t) { if (t === s.tab) return window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); pos.current[s.tab] = window.scrollY; dir.current = t > s.tab ? 1 : -1; up({ tab: t }); }
  useLayout(function () { window.scrollTo(0, pos.current[s.tab]); }, [s.tab]);
  // แบบหลักมีได้แบบเดียว: ใส่แบบหลักใหม่ = เปลี่ยนแทนแบบเดิม สัญญาเพิ่มเติมอยู่ครบ
  function put(it) {
    var was = s.items, cut = s.cut || [], main = BY[it.id].kind === 'main', old = main && !was.some(function (z) { return z.id === it.id; }) && mainOf(was);
    up(function (q) { var i = q.items.findIndex(function (z) { return z.id === it.id; }), l = q.items.slice(); if (i >= 0) { l[i] = it; return { items: l }; } if (main) l = l.filter(function (z) { return BY[z.id].kind !== 'main'; }); l.push(copyOf(it)); return main ? { items: l, cut: [] } : { items: l }; });
    if (old) say('เปลี่ยนแบบหลักจาก ' + BY[old.id].name + ' เป็น ' + BY[it.id].name + ' แล้ว', function () { up(function (q) { return { items: [old].concat(q.items.filter(function (z) { return BY[z.id].kind !== 'main'; })), cut: cut }; }); });
  }
  function drop(id) { var was = s.items; up({ items: s.items.filter(function (i) { return i.id !== id; }) }); say('เอา ' + BY[id].name + ' ออกแล้ว', function () { up({ items: was }); }); }
  // จุดสีบินจากปุ่มไปที่แผน
  function fly(from, color) {
    if (calm || !from || !from.animate) return; var a = from.getBoundingClientRect(), t = document.getElementById('tab0'); if (!t) return;
    var b = t.getBoundingClientRect(), d = document.createElement('div'); d.className = 'dot'; d.style.setProperty('--c', color); document.body.appendChild(d);
    var x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + b.width / 2, y1 = b.top + b.height / 2, up1 = Math.min(y0, y1) - 60;
    var an = d.animate([{ transform: 'translate(' + x0 + 'px,' + y0 + 'px) scale(1)', opacity: 1 }, { transform: 'translate(' + (x0 + x1) / 2 + 'px,' + up1 + 'px) scale(1.3)', opacity: 1, offset: .45 }, { transform: 'translate(' + x1 + 'px,' + y1 + 'px) scale(.4)', opacity: .5 }], { duration: 560, easing: 'cubic-bezier(.4,.1,.5,1)' });
    an.onfinish = an.oncancel = function () { d.remove(); };
  }
  // ใส่แบบใหม่แล้วไปหน้าคิดเบี้ยทันที เลื่อนให้เห็นแบบที่เพิ่งใส่
  function add(it, from) { fly(from, CAT[BY[it.id].cat].c); put(it); setFresh({ id: it.id, k: Date.now() }); if (s.tab !== 0) { pos.current[0] = 0; go(0); } }
  var pl = C.plan(s.items, s.cl), x = { cl: s.cl, items: s.items, plan: pl, to: s.to, ff: s.ff, bmi: s.bmi, tool: s.tool, agent: s.agent, cat: cat, kind: kind, setKind: function (k) { setKind(k); setCat(''); if (window.scrollY > 40) window.scrollTo(0, 0); }, setCat: function (c) { setCat(c); if (window.scrollY > 40) window.scrollTo(0, 0); }, put: put, drop: drop, cut: s.cut, cutOk: function () { up({ cut: [] }); }, add: add, fresh: fresh, say: say, go: go,
    setTo: function (n) { up({ to: n }); }, setFf: function (f) { up({ ff: f }); }, swapFf: function (f, m) { var was = s.ff; up({ ff: f }); say(m, function () { up({ ff: was }); }); }, setBmi: function (b) { up({ bmi: b }); }, setTool: function (t) { up({ tool: t }); }, setAgent: function (a) { up({ agent: a }); },
    detail: function (id) { setToast(null); setSheet({ k: 'plan', id: id }); }, propose: function () { setToast(null); setSheet({ k: 'card' }); }, browse: function (k) { setKind(k || 'main'); setCat(''); pos.current[1] = 0; go(1); }, clear: function () { var was = s.items; up({ items: [] }); say('ล้างแผนแล้ว', function () { up({ items: was }); }); } };
  var nav = h('nav', { className: 'nav', 'aria-label': 'เมนู' }, h('div', null, h('span', { className: 'glide', style: { transform: 'translateX(' + s.tab * 100 + '%)' } }), TABS.map(function (t, i) { return h('button', { key: i, id: 'tab' + i, 'aria-current': s.tab === i ? 'page' : undefined, onClick: function () { go(i); } }, h(Ic, { n: t[0] }), t[1], i === 0 && s.items.length > 0 && h('span', { key: s.items.length, className: 'cnt pop' }, s.items.length)); })));
  var off = function () { setSheet(null); };
  return h(F, null, h('header', { className: 'top' }, h('div', null, h('span', { className: 'logo' }, h('svg', { viewBox: '30 30 120 120', 'aria-hidden': true }, h('defs', null, h('linearGradient', { id: 'lg', x1: 42, y1: 48, x2: 140, y2: 132, gradientUnits: 'userSpaceOnUse' }, [['0', '#4fa8f7'], ['.38', '#9b7bf0'], ['.7', '#ee6db5'], ['1', '#ff8a4c']].map(function (c) { return h('stop', { key: c[0], offset: c[0], stopColor: c[1] }); }))), h('path', { d: 'M46 90H134A44 44 0 1 0 121.100 121.100', pathLength: 1 })), h('span', null, 'EasyLife', h('small', null, 'by CHIVAS'))), desk && nav, h('button', { className: 'pill', onClick: function () { setSheet({ k: 'client' }); }, 'aria-label': 'แก้ข้อมูลลูกค้า' }, h('em', null, h(Ic, { n: s.cl.sex === 'm' ? 'man' : 'woman' })), h('span', { key: s.cl.sex + s.cl.age, className: 'pop', style: { display: 'inline-block' } }, (s.cl.sex === 'm' ? 'ชาย ' : 'หญิง ') + s.cl.age), h(Ic, { n: 'chev' })))),
    h('main', { className: 'wrap' }, h('div', { key: s.tab, className: 'page', style: { '--dir': dir.current } }, h([PageCalc, PageList, PageLife, PageTools][s.tab], x))), !desk && nav,
    sheet && sheet.k === 'client' && h(Client, { cl: s.cl, set: function (c) { up({ cl: c }); }, onClose: off }),
    sheet && sheet.k === 'plan' && h(Detail, Object.assign({}, x, { key: sheet.id, id: sheet.id, onClose: off })),
    sheet && sheet.k === 'card' && h(Proposal, Object.assign({}, x, { onClose: off })),
    toast && h('div', { key: toast.k, className: 'toast' + (s.tab === 1 && s.items.length ? ' hi' : ''), role: 'status' }, h('span', null, toast.m), toast.undo && h('button', { onClick: function () { toast.undo(); setToast(null); } }, 'เลิกทำ')));
}
function start(data) {
  var saved = null; try { saved = JSON.parse(ls(KEY)); } catch (e) {}
  ReactDOM.createRoot(document.getElementById('root')).render(h(App, { init: heal(data && data.cl ? data : saved) }));
}
var hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(function () { return live.s; });
if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
})();
