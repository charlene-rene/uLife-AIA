// สูตรภาษีเงินได้บุคคลธรรมดา ปีภาษี 2569 (ลำดับตามแบบ ภ.ง.ด.90/91 ปี 2569 ของกรมสรรพากร)
(function (root) {
  const STEPS = [[150000, 0], [300000, .05], [500000, .10], [750000, .15], [1000000, .20], [2000000, .25], [5000000, .30], [Infinity, .35]];
  const CAP = { life: 100000, health: 25000, annuity: 200000, parentHealth: 15000, spouseLife: 10000, retire: 500000, nsf: 30000, esg: 300000, esgx: 50000,
    birth: 60000, home: 100000, solar: 200000, floodHome: 100000, floodCar: 30000, art: 100000, se: 100000, party: 10000, senior: 190000 };
  const n = v => Math.max(0, +v || 0), min = Math.min;

  function rows(net) {            // ภาษีแยกตามขั้น
    let lo = 0;
    return STEPS.map(([hi, r]) => { const part = Math.max(0, min(net, hi) - lo), o = { lo, hi, r, part, tax: part * r }; lo = hi; return o; });
  }
  const stepTax = net => rows(net).reduce((a, b) => a + b.tax, 0);
  const rateAt = net => STEPS.find(([hi]) => net <= hi)[1];

  // ประกันสังคม ม.33: 5% ของค่าจ้าง ฐาน 1,650 ถึง 17,500 บาทต่อเดือน
  const sso33 = wage => wage > 0 ? Math.round(min(17500, Math.max(1650, wage)) * .05) * 12 : 0;

  function calc(s, extra = 0) {
    const wage = s.per === 'y' ? n(s.pay) / 12 : n(s.pay);
    const salary = wage * 12 + n(s.bonus), comm = n(s.comm);
    const other = [['rent', .3], ['prof30', .3], ['prof60', .6], ['biz', .6]].map(([k, r]) => [n(s[k]), r]);
    const gross = salary + comm + other.reduce((a, b) => a + b[0], 0);

    // เงินได้ที่ยกเว้นก่อนหักค่าใช้จ่าย
    let room = CAP.retire;
    const take = (v, ...caps) => { const x = min(n(v), room, ...caps); room -= x; return x; };
    const pvd = take(s.pvd, salary * .15), gpf = take(s.gpf, salary);
    const pvd10 = min(pvd, 10000), pvdEx = pvd - pvd10;
    let salLeft = salary - pvdEx - gpf; if (salLeft < 0) salLeft = 0;
    const senior = s.senior ? min(CAP.senior, salLeft + comm + other.reduce((a, b) => a + b[0], 0)) : 0;
    let cut = senior; const off = v => { const x = min(v, cut); cut -= x; return v - x; };
    const sal2 = off(salLeft), comm2 = off(comm), oth2 = other.map(([v, r]) => [off(v), r]);
    const exempt = pvdEx + gpf + senior;
    const exp12 = min((sal2 + comm2) * .5, 100000), expO = oth2.reduce((a, [v, r]) => a + v * r, 0), expense = exp12 + expO;

    // ฐานร้อยละ 15 และ 30: เงินได้ทั้งปีไม่รวมส่วนยกเว้น 190,000 (ตามตัวอย่างกรมสรรพากร ไม่หักกองทุนสำรองฯ ออก)
    const base = gross - senior;
    const nsf = take(s.nsf, CAP.nsf), rmf = take(s.rmf, base * .3);
    const life = min(n(s.life), CAP.life), health = min(n(s.health), CAP.health, CAP.life - life);
    const ann1 = min(n(s.annuity), CAP.life - life - health);      // บำนาญเติมช่องประกันชีวิตที่เหลือก่อน
    const annCap = min(base * .15, CAP.annuity, room), ann2 = min(n(s.annuity) - ann1, annCap);
    const sp = !!s.spouse, pMax = sp ? 4 : 2;
    const sso = s.ssoMode === 'none' ? 0 : s.ssoMode === 'own' ? min(n(s.sso), 10500) : sso33(wage);
    const c = k => min(n(s[k]), CAP[k]);
    const allow = {
      self: 60000, spouse: sp ? 60000 : 0, kids: n(s.kids) * 30000 + n(s.kids2) * 60000, parents: min(n(s.parents), pMax) * 30000, disabled: n(s.disabled) * 60000, birth: c('birth'),
      sso, life, health, ann1, ann2, parentHealth: c('parentHealth'), spouseLife: sp ? c('spouseLife') : 0,
      pvd10, nsf, rmf, esg: min(n(s.esg), base * .3, CAP.esg), esgx: c('esgx'),
      home: c('home'), solar: c('solar'), floodHome: c('floodHome'), floodCar: c('floodCar'), art: c('art'), se: c('se'), party: c('party')
    };
    const allowSum = Object.values(allow).reduce((a, b) => a + b, 0);
    const after = Math.max(0, gross - exempt - expense - allowSum - extra);
    const don2 = min(n(s.don2) * 2, after * .1), don1 = min(n(s.don1), (after - don2) * .1);
    const net = after - don2 - don1;
    const taxA = stepTax(net);
    const nonSal = comm2 + oth2.reduce((a, b) => a + b[0], 0);
    const flat = nonSal >= 120000 && nonSal * .005 > 5000 ? nonSal * .005 : 0;   // วิธีที่ 2
    const tax = Math.max(taxA, flat), wht = n(s.wht);
    return { gross, salary, wage, exempt, pvdEx, pvd, gpf, senior, expense, exp12, expO, allow, allowSum, base, annCap, after, don1, don2, net, rows: rows(net), taxA, flat, tax, rate: rateAt(net), avg: gross ? tax / gross : 0, wht, due: tax - wht };
  }

  // สิทธิ์ประกันที่ยังเหลือ และภาษีที่ลดได้ถ้าใช้จนเต็ม
  function rights(s) {
    const r = calc(s), a = r.allow, save = x => r.tax - calc(s, x).tax;
    const life = CAP.life - a.life - a.health - a.ann1, ann = Math.max(0, r.annCap - a.ann2), par = CAP.parentHealth - a.parentHealth;
    return { life: { room: life, save: save(life) }, ann: { room: ann, cap: r.annCap, save: save(ann) }, both: { room: life + ann, save: save(life + ann) }, par: { room: par, save: save(par) } };
  }
  const api = { STEPS, CAP, stepTax, rateAt, sso33, calc, rights };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.TAX = api;
})(this);
