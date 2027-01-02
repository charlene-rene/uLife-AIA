// การ์ดใบเสนอลูกค้า: แบบ Health Happy (เหมือนแอพเดิม) และแบบทั่วไป
// ใช้สีแบบ hex ล้วน เพราะตัวสร้างรูปอ่านสีแบบใหม่ไม่ได้
(function () {
var h = React.createElement, C = window.CALC, num = C.num;
var RED = '#C8102E', INK = '#1e1e1e', FONT = "Anuphan,-apple-system,'Noto Sans Thai',sans-serif";
var TIERS = [
  { amt: 1000000, room: 1500, doc: 1000, med: 20000, dbl: '2 ล้าน' },
  { amt: 5000000, room: 3000, doc: 2000, med: 20000, dbl: '10 ล้าน' },
  { amt: 15000000, room: 6000, doc: 4000, med: 20000, dbl: '30 ล้าน' },
  { amt: 25000000, room: 9000, doc: 6000, med: 0, dbl: '50 ล้าน', opd: true }
];
var PLUS = [
  { amt: 1000000, room: 2000, doc: 1200, med: 20000, dbl: '2 ล้าน' },
  { amt: 5000000, room: 4000, doc: 2400, med: 20000, dbl: '10 ล้าน' },
  { amt: 10000000, room: 5000, doc: 3600, med: 20000, dbl: '20 ล้าน' }
];
function line(l, s, v, first, key) {
  return h('div', { key: key, style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '7px 0', borderTop: first ? 'none' : '1px solid #eeeeee' } },
    h('div', { style: { minWidth: 0 } }, h('div', { style: { fontSize: 12, lineHeight: 1.4 } }, l), s ? h('div', { style: { fontSize: 10.5, color: '#777777', lineHeight: 1.35 } }, s) : null),
    v ? h('div', { style: { fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' } }, v) : null);
}
function amount(v, unit, size, color) {
  return h('span', { style: { whiteSpace: 'nowrap' } }, h('span', { style: { fontSize: size, fontWeight: 700, color: color || '#222222', lineHeight: 1.1 } }, v), h('span', { style: { fontSize: 11.5, fontWeight: 600, marginLeft: 4 } }, unit));
}
var boxSt = { border: '1px solid #e6e6e6', borderRadius: 12, padding: '10px 12px', background: '#ffffff' };
function foot(a) {
  return h('div', { style: { marginTop: 16, background: INK, color: '#ffffff', padding: '13px 24px' } },
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 } }, h('div', { style: { fontSize: 13, fontWeight: 700 } }, a.name), h('div', { style: { fontSize: 11, color: '#bbbbbb', whiteSpace: 'nowrap' } }, 'EasyLife by CHIVAS')),
    h('div', { style: { fontSize: 11.5, color: '#dddddd', marginTop: 1 } }, [a.phone && 'โทร ' + a.phone, a.line && 'LINE: ' + a.line].filter(Boolean).join('  |  ')));
}
function who(cl) { return (cl.sex === 'm' ? 'ชาย' : 'หญิง') + ' อายุ ' + cl.age + ' ปี'; }
var fine = h('div', { style: { fontSize: 10.5, color: '#777777', lineHeight: 1.5, marginTop: 8 } }, 'เบี้ยเป็นค่าประมาณ เงื่อนไขความคุ้มครองเป็นไปตามกรมธรรม์');

function lifeOf(rows) {
  return rows.reduce(function (s, r) {
    var p = r.p, ok = r.it.id === 'ci' || r.it.id === 'ciplus' || (p.kind === 'main' && p.cat !== 'annuity' && (p.cat !== 'save' || p.id === 'endow'));
    return s + (ok && r.e.y > 0 ? r.e.cov || 0 : 0);
  }, 0);
}
window.Card = function (x) {
  var rows = x.plan.rows.filter(function (r) { return r.e.y > 0; }), cl = x.cl, all = x.items;
  function get(id) { return rows.filter(function (r) { return r.it.id === id; })[0]; }
  var hh = get('hh') || get('hhnew') || get('hplus');
  if (!hh) return General(x, rows);
  var plus = hh.it.id === 'hplus', t = (plus ? PLUS : TIERS)[hh.it.o.p] || TIERS[1], ACT = 'เหมาจ่ายตามจริง', beg = hh.it.id === 'hhnew' && hh.it.o.m === 'beg';
  var list = [
    ['ค่าห้อง อาหาร บริการ รพ.', 'ICU เหมาจ่ายตามจริง', num(t.room) + ' บาท/วัน'],
    ['ค่าแพทย์ตรวจรักษา (ผู้ป่วยใน)', '', num(t.doc) + ' บาท/วัน'],
    ['ค่ายากลับบ้าน', '', t.med ? num(t.med) + ' บาท/ครั้ง' : ACT],
    ['ค่ารักษา ตรวจวินิจฉัย ผ่าตัด Day Surgery', '', ACT],
    ['อุบัติเหตุ', 'ผู้ป่วยนอกฉุกเฉิน ภายใน 24 ชม.', ACT],
    ['รักษามะเร็ง ล้างไต', 'เคมีบำบัด ฉายแสง ล้างไตผ่านเส้นเลือด', ACT]
  ];
  if (t.opd) list.push(['ผู้ป่วยนอก (OPD)', 'สูงสุด 30 ครั้ง/ปี', '2,000 บาท/ครั้ง']);
  if (hh.it.id === 'hhnew') list.push(['ส่วนที่จ่ายเองใน รพ. เครือข่าย', 'นอกเครือข่าย ' + (beg ? '30% ไม่เกิน 90,000' : '20% ไม่เกิน 60,000') + ' บาท/ครั้ง', beg ? '10% ไม่เกิน 10,000' : 'ไม่มี']);
  if (plus) list.unshift(['ส่วนแรกที่จ่ายเอง', 'ใช้สวัสดิการบริษัทจ่ายส่วนนี้ได้', '20,000 บาท/ปี']);
  var ci = get('ci') || get('ciplus') || get('ciprocare') || get('cisc') || get('ciscp'), hb = get('hb') || get('hbextra'), life = lifeOf(rows);
  var ciName = ci && { ci: 'Multi-Pay CI', ciplus: 'CI Plus' }[ci.it.id] || ci && ci.p.name;
  var boxes = [];
  if (ci) boxes.push(['โรคร้ายแรง (' + ciName + ')', num(ci.e.cov), 'บาท']);
  if (hb) boxes.push(['ชดเชยนอน รพ.', num(hb.e.cov), 'บาท/วัน']);
  var seen = [hh, ci, hb], rest = rows.filter(function (r) { return seen.indexOf(r) < 0 && !(r.p.cat === 'life' && life) && !(r.it.id === 'ciplus' && life && ci !== r && false); });
  return h('div', { style: { background: '#ffffff', fontFamily: FONT, color: '#222222' } },
    h('div', { style: { background: RED, color: '#ffffff', padding: '22px 24px 18px' } },
      h('div', { style: { fontSize: 13, fontWeight: 500 } }, plus ? 'AIA Health Plus เหมาจ่าย เสริมประกันกลุ่ม AIA' : 'แผนประกันสุขภาพ เหมาจ่ายตามจริง'),
      h('div', null, h('span', { style: { fontSize: 42, fontWeight: 700, lineHeight: 1.1, letterSpacing: -.5 } }, num(t.amt)), h('span', { style: { fontSize: 14, fontWeight: 600, marginLeft: 7 } }, 'บาท/ปี'))),
    h('div', { style: { padding: '12px 24px 0' } },
      life ? h('div', { style: Object.assign({}, boxSt, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 9 }) },
        h('div', { style: { fontSize: 11.5, color: '#555555', lineHeight: 1.35 } }, 'ทุนประกันชีวิต', h('br'), '(เสียชีวิตทุกกรณี)'), amount(num(life), 'บาท', 21)) : null,
      boxes.length ? h('div', { style: { display: 'flex', gap: 9 } }, boxes.map(function (b, i) {
        return h('div', { key: i, style: Object.assign({ flex: 1, minWidth: 0 }, boxSt) }, h('div', { style: { fontSize: 11, color: '#555555', marginBottom: 4 } }, b[0]), amount(b[1], b[2], 20));
      })) : null,
      h('div', { style: { fontSize: 13, fontWeight: 700, color: RED, margin: '14px 0 2px' } }, 'ครอบคลุมค่ารักษา'),
      list.map(function (r, i) { return line(r[0], r[1], r[2], !i, i); }),
      h('div', { style: { margin: '8px 0 0', background: '#FCE8EA', borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 } },
        h('div', null, h('div', { style: { fontSize: 12, fontWeight: 700, color: '#A50E26' } }, 'โรคร้ายแรง เช่น มะเร็ง หัวใจ'), h('div', { style: { fontSize: 10.5, color: '#666666' } }, 'วงเงินเพิ่มเป็น 2 เท่า นาน 4 ปี')),
        h('div', { style: { fontSize: 21, fontWeight: 700, color: '#A50E26', whiteSpace: 'nowrap' } }, t.dbl)),
      rest.length ? h('div', { style: { marginTop: 14 } }, h('div', { style: { fontSize: 13, fontWeight: 700, color: RED } }, 'รวมในเบี้ยนี้ด้วย'),
        rest.map(function (r, i) { return line(r.p.name, '', C.covText(r.it, all), !i, i); })) : null,
      h('div', { style: { marginTop: 14, borderTop: '1.5px solid ' + INK, paddingTop: 12 } },
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 } },
          h('div', { style: { fontSize: 12, fontWeight: 700, lineHeight: 1.4 } }, who(cl), h('br'), 'เบี้ยประมาณ' + (x.plan.vit.off ? ' (หลังลด Vitality)' : '')), amount(num(x.plan.net), 'บาท/ปี', 26, RED)), plus ? h('div', { style: { fontSize: 10.5, color: '#777777', lineHeight: 1.5, marginTop: 8 } }, 'Health Plus สมัครได้เฉพาะคนที่มีประกันสุขภาพกลุ่มของ AIA ในวันที่สมัคร') : null, fine)),
    foot(x.agent));
};
function General(x, rows) {
  var cl = x.cl;
  return h('div', { style: { background: '#ffffff', fontFamily: FONT, color: '#222222' } },
    h('div', { style: { background: RED, color: '#ffffff', padding: '22px 24px 20px' } },
      h('div', { style: { fontSize: 13, fontWeight: 500 } }, 'เบี้ยประกันรวม · ' + who(cl)),
      h('div', null, h('span', { style: { fontSize: 42, fontWeight: 700, lineHeight: 1.15, letterSpacing: -.5 } }, num(x.plan.net)), h('span', { style: { fontSize: 14, fontWeight: 600, marginLeft: 7 } }, 'บาท/ปี')),
      x.plan.vit.off ? h('div', { style: { fontSize: 12 } }, 'รวมส่วนลด AIA Vitality ปีแรกแล้ว') : null),
    h('div', { style: { padding: '14px 24px 0' } },
      h('div', { style: { fontSize: 13, fontWeight: 700, color: RED } }, 'แผนความคุ้มครอง'),
      rows.map(function (r, i) {
        var p = r.p, c = { age: cl.age, sex: cl.sex, cov: r.e.cov, o: r.it.o }, n = p.kind === 'main' ? C.payYears(r.it, cl.age) : 0;
        var ben = p.ben ? p.ben(c, r.e.y).filter(function (b) { return b[2]; }).slice(0, 2) : [];
        return h('div', { key: i, style: { padding: '10px 0', borderTop: i ? '1px solid #eeeeee' : 'none' } },
          h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: 10 } },
            h('div', { style: { fontSize: 14, fontWeight: 700, lineHeight: 1.35 } }, p.name), h('div', { style: { fontSize: 13, fontWeight: 600, textAlign: 'right' } }, C.covText(r.it, x.items))),
          h('div', { style: { fontSize: 11.5, color: '#666666', lineHeight: 1.45 } }, n ? 'จ่ายเบี้ย ' + n + (n === 1 ? ' ครั้ง' : ' ปี') + ' คุ้มครอง' + p.cover : p.one),
          ben.map(function (b, j) { return h('div', { key: j, style: { display: 'flex', justifyContent: 'space-between', fontSize: 12, marginTop: 3 } }, h('span', { style: { color: '#444444' } }, b[0]), h('b', { style: { color: RED } }, b[1])); }));
      }), h('div', { style: { borderTop: '1.5px solid ' + INK } }, fine)),
    foot(x.agent));
}
})();
