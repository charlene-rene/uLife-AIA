// กฎการคิดเบี้ยรวม ใช้ร่วมกันทั้งหน้าแอพและชุดทดสอบ (ไม่มีส่วนหน้าจอ)
(function () {
var BY = window.PLAN_BY;
function val(x, o) { return typeof x === 'function' ? x(o || {}) : x; }
function ageT(a) { return a === 0 ? '15 วัน' : a + ' ปี'; }
function num(n) { return Math.round(n).toLocaleString('en-US'); }

function newItem(id) {
  var p = BY[id], o = {};
  (p.opts || []).forEach(function (s) { o[s.k] = s.def; });
  var it = { id: id, o: o };
  if (p.cov) it.cov = p.cov.def;
  if (p.manual) { it.y = 0; it.cov = 0; it.n = p.once ? 1 : p.term || 20; }
  return it;
}
// ทุนที่ใช้จริง: CI Top Up ตาม CI Plus เสมอเมื่ออยู่ในแผนเดียวกัน
function covOf(it, all) {
  if (it.id === 'citopup' && all) for (var i = 0; i < all.length; i++) if (all[i].id === 'ciplus') return Math.min(all[i].cov * 0.4, 5000000);
  return it.cov || 0;
}
function range(p, o) { var mx = val(p.max, o); return { min: val(p.min, o), max: mx, renew: val(p.renew, o) || mx }; }

// คืน { y: เบี้ยต่อปี, st: ok|renew|warn|age|cov|norate|manual, msg, how }
function evalItem(it, cl, all, asRenewal) {
  var p = BY[it.id], o = it.o || {}, g = range(p, o), cov = covOf(it, all), age = cl.age;
  if (p.manual) {
    var bad = age < g.min || age > g.max;
    return { y: it.y || 0, st: 'manual', cov: cov, msg: bad ? 'รับอายุ ' + p.entry : p.low && it.y && it.y < p.low ? 'เบี้ยเริ่มที่ ' + num(p.low) + ' บาท' : '' };
  }
  if (age < g.min || age > g.renew) return { y: 0, st: 'age', cov: cov, msg: 'รับอายุ ' + ageT(g.min) + ' - ' + g.max + ' ปี' };
  if (p.cov) {
    var mn = val(p.cov.min, o), u = p.cov.unit || 'บาท';
    if (cov < mn) return { y: 0, st: 'cov', cov: cov, msg: 'ขั้นต่ำ ' + num(mn) + ' ' + u };
  }
  var r = p.calc({ age: age, sex: cl.sex, cov: cov, o: o });
  if (!r && age > g.max && !asRenewal) return { y: 0, st: 'age', cov: cov, msg: 'รับอายุ ' + ageT(g.min) + ' - ' + g.max + ' ปี' };
  if (!r) return { y: 0, st: 'norate', cov: cov, msg: 'ไม่มีตารางเบี้ยอายุนี้ เช็กในแอพ AIA' };
  var out = { y: r.y, how: r.how, st: 'ok', cov: cov, msg: '' };
  if (age > g.max && !asRenewal) { out.st = 'renew'; out.msg = 'เป็นเบี้ยปีต่ออายุ รับใหม่ถึง ' + g.max + ' ปี'; }
  if (p.cov && p.cov.max && cov > p.cov.max) { out.st = 'warn'; out.msg = 'เกินทุนสูงสุด ' + num(p.cov.max); }
  return out;
}

// AIA Vitality ปีแรก: ครบ 3 แผนลด 5% (Multi-Pay นับ 2, Health Cancer ต้อง 5 หน่วยขึ้นไปจึงได้ลด) กฎเดียวกับแอพเดิม
// สูตร 5% ปีแรก เมื่อนับได้ครบ 3 แผน (HB ไม่ลด)
// VIT_NO = เจ้าของแอพยืนยัน 27 ธ.ค. 2569 ว่าไม่ได้ส่วนลด Vitality ปีแรก
var VIT_NO = ['saver', 'starter', 'hero', 'infinite', 'cfc', 'hhnew'];
var VIT_MIN = { ci: 500000, ciplus: 500000, citopup: 200000 }; // ทุนขั้นต่ำที่เข้าโครงการได้ ตามเว็บ AIA ใช้ขึ้นเตือนเท่านั้น
var VIT = ['ci', 'ciplus', 'citopup', 'ahc', 'hh', 'hbextra'];
function vitality(rows) {
  var n = 0, list = rows.filter(function (r) { return VIT.indexOf(r.it.id) >= 0 && r.e.y > 0; });
  list.forEach(function (r) { n += r.it.id === 'ci' ? 2 : 1; });
  var on = n >= 3, sum = 0;
  list = list.map(function (r) { var ok = on && (r.it.id !== 'ahc' || r.e.cov >= 5), d = ok ? Math.round(r.e.y * 0.05) : 0; sum += d; return { id: r.it.id, d: d, ok: ok, y: r.e.y, two: r.it.id === 'ci', low: VIT_MIN[r.it.id] > r.e.cov ? VIT_MIN[r.it.id] : 0 }; });
  return { n: n, on: on, off: sum, list: list };
}


function plan(items, cl) {
  var rows = items.map(function (it) { return { it: it, p: BY[it.id], e: evalItem(it, cl, items) }; });
  var total = rows.reduce(function (s, r) { return s + r.e.y; }, 0), v = vitality(rows);
  return { rows: rows, total: total, vit: v, net: total - v.off };
}

function payYears(it, startAge) {
  var p = BY[it.id];
  if (p.manual) return it.n || 1;
  if (p.payTo) return Math.max(0, p.payTo - startAge);
  return val(p.term, it.o) || 0;
}
// เบี้ยรายปีจากอายุปัจจุบันถึงอายุ to: แบบหลักคงที่ตามปีที่ต้องจ่าย สัญญาเพิ่มเติมคิดตามอายุ
function yearly(items, cl, to) {
  var out = [];
  for (var a = cl.age; a <= to; a++) {
    var row = { a: a, main: 0, rider: 0, miss: [] };
    items.forEach(function (it) {
      var p = BY[it.id];
      if (p.kind === 'main') { if (a < cl.age + payYears(it, cl.age)) row.main += evalItem(it, cl, items).y; return; }
      var first = evalItem(it, cl, items);
      if (first.st === 'age' || first.st === 'cov') return;
      var g = range(p, it.o);
      if (a > g.renew) return;
      var e = evalItem(it, { age: a, sex: cl.sex }, items, true);
      if (e.st === 'norate') row.miss.push(it.id); else row.rider += e.y;
    });
    out.push(row);
  }
  return out;
}

function shortN(n) { return n >= 1e6 ? +(n / 1e6).toFixed(3) + ' ล้าน' : n >= 1e5 && n % 1e5 === 0 ? n / 1e5 + ' แสน' : num(n); }
function covText(it, all) {
  var p = BY[it.id], c = covOf(it, all), t = p.covText ? p.covText(it.o) : '';
  if (p.cov) t = (p.id === 'max3' ? 'เบี้ย ' + shortN(c) : p.cov.unit ? num(c) + ' ' + p.cov.unit : 'ทุน ' + shortN(c)) + (it.o.t ? ' จ่าย ' + it.o.t + ' ปี' : '') + (it.id === 'ahc' && it.o.s ? ' สูบบุหรี่' : '');
  if (p.manual) t = c ? 'ทุน ' + shortN(c) : 'กรอกเบี้ยเอง';
  return t;
}
window.CALC = { VIT: VIT, VIT_NO: VIT_NO, val: val, newItem: newItem, covOf: covOf, range: range, evalItem: evalItem, plan: plan, vitality: vitality, yearly: yearly, payYears: payYears, covText: covText, shortN: shortN, num: num, ageT: ageT };
})();
