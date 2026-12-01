/* ==========================================================
   MathKit test suite — runs against the exact branch copy of
   vendor/mathkit/mathkit.js (verified same SHA1 as repo).
   Covers: Sci / Cx / Poly / Frac + Arabic error messages
           + numeric re-verification of Chap2 QCM facts.
   Exit code 0 only if ALL tests pass.
   ========================================================== */
"use strict";
const MK = require(require("path").join(__dirname, "..", "vendor", "mathkit", "mathkit.js"));

let pass = 0, fail = 0;
const rows = [];

function near(a, b, tol) { return Math.abs(a - b) <= (tol || 1e-9); }
function cxOK(z, re, im, tol) { return near(z.re, re, tol || 1e-9) && near(z.im, im, tol || 1e-9); }
function fracStr(f) { return f.d === 1n ? String(f.n) : f.n + "/" + f.d; }
function polyStr(P) { return P.map(fracStr).join(", "); }
function polyHas(P, coefStr, mult) {
  const want = coefStr; // "n/d" or int string
  return P.exact.some(e => e.root === want && (mult === undefined || e.mult === mult));
}

function T(id, mode, input, expected, check) {
  try {
    const got = check();
    const ok = got === true;
    if (ok) { pass++; rows.push([id, mode, input, expected, got === true ? "ok" : String(got), "PASS"]); }
    else { fail++; rows.push([id, mode, input, expected, "FAILED: " + got, "FAIL"]); }
  } catch (e) {
    fail++; rows.push([id, mode, input, expected, "THREW: " + e.message, "FAIL"]);
  }
}
function TE(id, mode, input, expectedMsg, fn) {
  try {
    fn();
    fail++; rows.push([id, mode, input, "error: " + expectedMsg, "no error thrown", "FAIL"]);
  } catch (e) {
    const ok = e.message === expectedMsg;
    if (ok) { pass++; rows.push([id, mode, input, "error: " + expectedMsg, e.message, "PASS"]); }
    else { fail++; rows.push([id, mode, input, "error: " + expectedMsg, e.message, "FAIL"]); }
  }
}

/* ================= 1) SCI ================= */
T("S01","sci","2^10","1024",        () => MK.Sci.eval("2^10").value === 1024);
T("S02","sci","sqrt(144)","12",     () => MK.Sci.eval("sqrt(144)").value === 12);
T("S03","sci","sin(30) [deg]","0.5",() => near(MK.Sci.eval("sin(30)",{angle:"deg"}).value, 0.5, 1e-12));
T("S04","sci","cos(0)","1",         () => MK.Sci.eval("cos(0)").value === 1);
T("S05","sci","tan(45) [deg]","1",  () => near(MK.Sci.eval("tan(45)",{angle:"deg"}).value, 1, 1e-9));
T("S06","sci","5!","120",           () => MK.Sci.eval("5!").value === 120 && fracStr(MK.Sci.eval("5!").exact) === "120");
T("S07","sci","(2+3)*4","20",       () => MK.Sci.eval("(2+3)*4").value === 20);
T("S08","sci","ln(e)","1",          () => near(MK.Sci.eval("ln(e)").value, 1, 1e-12));
T("S09","sci","log(1000)","3",      () => MK.Sci.eval("log(1000)").value === 3);
T("S10","sci","0.1+0.2","exact 3/10",() => fracStr(MK.Sci.eval("0.1+0.2").exact) === "3/10");
T("S11","sci","2^-1","0.5",         () => MK.Sci.eval("2^-1").value === 0.5);
T("S12","sci","cbrt(27)","3",       () => near(MK.Sci.eval("cbrt(27)").value, 3, 1e-12));
T("S13","sci","asin(0.5) [deg]","30",() => near(MK.Sci.eval("asin(0.5)",{angle:"deg"}).value, 30, 1e-9));
T("S14","sci","abs(-7)","7",        () => MK.Sci.eval("abs(-7)").value === 7);
T("S15","sci","10!","3628800",      () => MK.Sci.eval("10!").value === 3628800);
T("S16","sci","sin(π/2) [rad]","1", () => MK.Sci.eval("sin(π/2)").value === 1);
T("S17","sci","3(4+5) implicit","27",() => MK.Sci.eval("3(4+5)").value === 27);
T("S18","sci","π","Math.PI",        () => MK.Sci.eval("π").value === Math.PI);
TE("E01","sci","(2+3","أغلق القوس",          () => MK.Sci.eval("(2+3"));
TE("E02","sci","2+","التعبير غير مكتمل",     () => MK.Sci.eval("2+"));
TE("E03","sci","5/0","القسمة على صفر غير معرّفة", () => MK.Sci.eval("5/0"));
TE("E04","sci","(-3)!","العاملي معرّف للأعداد الصحيحة غير السالبة فقط", () => MK.Sci.eval("(-3)!"));
TE("E05","sci","x+1","دالة غير معروفة",      () => MK.Sci.eval("x+1"));

/* ================= 2) COMPLEX ================= */
T("C01","cx","(1+i)^2","2i",            () => cxOK(MK.Cx.eval("(1+i)^2"), 0, 2, 1e-12));
T("C02","cx","1/(1+i)","0.5-0.5i",      () => cxOK(MK.Cx.eval("1/(1+i)"), 0.5, -0.5, 1e-12));
T("C03","cx","i^3","-i",                () => cxOK(MK.Cx.eval("i^3"), 0, -1, 1e-12));
T("C04","cx","(1+2j)*(3-i)","5+5i",     () => cxOK(MK.Cx.eval("(1+2j)*(3-i)"), 5, 5, 1e-12));
T("C05","cx","sqrt(-4)","2i",           () => cxOK(MK.Cx.eval("sqrt(-4)"), 0, 2, 1e-12));
T("C06","cx","exp(i*pi)","-1",          () => cxOK(MK.Cx.eval("exp(i*pi)"), -1, 0, 1e-12));
T("C07","cx","abs(3+4i)","5",           () => MK.Cx.abs(MK.Cx.eval("abs(3+4i)")) === 5);
T("C08","cx","arg(1+i) [rad]","π/4",    () => near(MK.Cx.arg(MK.Cx.eval("1+i")), Math.PI/4, 1e-12));
T("C09","cx","conj(2-5i)","2+5i",       () => cxOK(MK.Cx.conj(MK.Cx.eval("2-5i")), 2, 5, 1e-12));
T("C10","cx","2(1+i) implicit","2+2i",  () => cxOK(MK.Cx.eval("2(1+i)"), 2, 2, 1e-12));
T("C11","cx","nthRoots(8,3)","2, -1±√3i",() => {
  const z = MK.Cx.eval("8"); const rs = MK.Cx.nthRoots(z, 3);
  return rs.length === 3 && cxOK(rs[0], 2, 0, 1e-9) &&
         rs.every(w => near(MK.Cx.abs(w), 2, 1e-9)) &&
         cxOK(rs[1], -1, Math.sqrt(3), 1e-9) && cxOK(rs[2], -1, -Math.sqrt(3), 1e-9);
});
T("C12","cx","nthRoots(0,5)","[0]",     () => MK.Cx.nthRoots(MK.Cx.eval("0"), 5).length === 1);
T("C13","cx","toLatex(exp(iπ))","-1",   () => MK.Cx.toLatex(MK.Cx.eval("exp(i*pi)"), 6) === "-1");
TE("E06","cx","(1+i","أغلق القوس",            () => MK.Cx.eval("(1+i"));
TE("E07","cx","i^0.5","الأُس العقدي مدعوم للأعداد الصحيحة فقط", () => MK.Cx.eval("i^0.5"));
TE("E08","cx","1/(0)","القسمة على صفر غير معرّفة", () => MK.Cx.eval("1/(0)"));

/* ================= 3) POLY ================= */
T("P01","poly","(x^2+1)+(x-1)","X^{2}+X",   () => MK.Poly.toLatex(MK.Poly.add(MK.Poly.parse("x^2+1"), MK.Poly.parse("x-1"))) === "X^{2}+X");
T("P02","poly","(x^2+1)-(x^2-1)","2",       () => MK.Poly.toLatex(MK.Poly.sub(MK.Poly.parse("x^2+1"), MK.Poly.parse("x^2-1"))) === "2");
T("P03","poly","(x^2+1)*(x-1)","X^{3}-X^{2}+X-1",() => MK.Poly.toLatex(MK.Poly.mul(MK.Poly.parse("x^2+1"), MK.Poly.parse("x-1"))) === "X^{3}-X^{2}+X-1");
T("P04","poly","divmod(x^3-1, x-1)","Q=X^{2}+X+1, R=0", () => {
  const dm = MK.Poly.divmod(MK.Poly.parse("x^3-1"), MK.Poly.parse("x-1"));
  return MK.Poly.toLatex(dm.q) === "X^{2}+X+1" && MK.Poly.isZero(dm.r) && dm.steps.length >= 1;
});
T("P05","poly","divmod(2x^3+x+1, x^2+1)","Q=2X, R=-X+1", () => {
  const dm = MK.Poly.divmod(MK.Poly.parse("2x^3+x+1"), MK.Poly.parse("x^2+1"));
  return MK.Poly.toLatex(dm.q) === "2X" && MK.Poly.toLatex(dm.r) === "-X+1";
});
T("P06","poly","gcd(x^2-1, x^2+2x+1)","X+1",() => MK.Poly.toLatex(MK.Poly.gcd(MK.Poly.parse("x^2-1"), MK.Poly.parse("x^2+2x+1")).g) === "X+1");
T("P07","poly","gcd(x-1, x)","1",           () => MK.Poly.toLatex(MK.Poly.gcd(MK.Poly.parse("x-1"), MK.Poly.parse("x")).g) === "1");
T("P08","poly","roots(x^3-3x+2)","1(m2), -2(m1)", () => {
  const R = MK.Poly.roots(MK.Poly.parse("x^3-3x+2"));
  return R.exact.length === 2 && polyHas(R, "1", 2) && polyHas(R, "-2", 1) && R.approx.length === 0;
});
T("P09","poly","roots((x-1)(x+1)^2(x-2)^3)","1(1), -1(2), 2(3)", () => {
  const R = MK.Poly.roots(MK.Poly.parse("(x-1)*(x+1)^2*(x-2)^3"));
  return R.exact.length === 3 && polyHas(R, "1", 1) && polyHas(R, "-1", 2) && polyHas(R, "2", 3);
});
T("P10","poly","roots(x^2-5x+6)","3, 2",    () => {
  const R = MK.Poly.roots(MK.Poly.parse("x^2-5x+6"));
  return R.exact.length === 2 && polyHas(R, "2", 1) && polyHas(R, "3", 1) && R.approx.length === 0;
});
T("P11","poly","roots(x^2-2x+1)","1 (m2) Δ=0",() => {
  const R = MK.Poly.roots(MK.Poly.parse("x^2-2x+1"));
  return R.exact.length === 1 && polyHas(R, "1", 2);
});
T("P12","poly","roots(x^2+x+1)","-0.5±0.866i approx",() => {
  const R = MK.Poly.roots(MK.Poly.parse("x^2+x+1"));
  return R.exact.length === 0 && R.approx.length === 2 &&
         near(R.approx[0].re, -0.5, 1e-6) && near(Math.abs(R.approx[0].im), Math.sqrt(3)/2, 1e-6) &&
         R.notes.length >= 1;
});
T("P13","poly","roots(x^2-2)","±1.41421356 approx",() => {
  const R = MK.Poly.roots(MK.Poly.parse("x^2-2"));
  return R.exact.length === 0 && R.approx.length === 2 &&
         near(R.approx[0].re, 1.4142135623730951, 1e-6) && R.approx.every(a => a.im === 0);
});
T("P17","poly","roots(x^3+x+1)","3 finite approximate roots with small residual",() => {
  const P = MK.Poly.parse("x^3+x+1");
  const R = MK.Poly.roots(P);
  if (R.exact.length !== 0 || R.approx.length !== 3) return false;
  return R.approx.every(z => {
    if (!Number.isFinite(z.re) || !Number.isFinite(z.im)) return false;
    const value = MK.Cx.add(
      MK.Cx.add(MK.Cx.mul(MK.Cx.mul(z,z),z), z),
      MK.Cx.make(1,0)
    );
    return MK.Cx.abs(value) < 1e-7;
  });
});
T("P14","poly","eval x^2+1 at 2/3","13/9",  () => {
  const x = MK.Frac.div(MK.Frac.from("2"), MK.Frac.from("3"));
  return fracStr(MK.Poly.eval(MK.Poly.parse("x^2+1"), x)) === "13/9";
});
T("P15","poly","remainder of 3x^3+5x^2-2x+1 on x-1","7", () => {
  const dm = MK.Poly.divmod(MK.Poly.parse("3x^3+5x^2-2x+1"), MK.Poly.parse("x-1"));
  return fracStr(dm.r[0]) === "7";
});
T("P16","poly","parse x^3 - 1","coeffs ok", () => polyStr(MK.Poly.parse("x^3 - 1")) === "-1, 0, 0, 1");
TE("E09","poly","2y+1","استعمل الحرف x فقط كمتغير", () => MK.Poly.parse("2y+1"));
TE("E10","poly","divmod by 0","لا يمكن القسمة على كثيرة الحدود المعدومة", () => MK.Poly.divmod(MK.Poly.parse("x"), MK.Poly.parse("0")));
TE("E11","poly","(x^2+1)/(x-1) in expression","ناتج القسمة ليس كثيرة حدود — القسمة غير تامة", () => MK.Poly.parse("(x^2+1)/(x-1)"));
TE("E12","poly","(x+1","أغلق القوس", () => MK.Poly.parse("(x+1"));

/* ================= 4) FRACTIONS (exact) ================= */
T("F01","frac","1/3 + 1/6","1/2",   () => fracStr(MK.fracEval("1/3 + 1/6").frac) === "1/2");
T("F02","frac","0.1 + 0.2","3/10",  () => fracStr(MK.fracEval("0.1 + 0.2").frac) === "3/10");
T("F03","frac","2/3 * 9/4","3/2",   () => fracStr(MK.fracEval("2/3 * 9/4").frac) === "3/2");
T("F04","frac","(1/2)/(3/4)","2/3", () => fracStr(MK.fracEval("(1/2)/(3/4)").frac) === "2/3");
T("F05","frac","2^10","1024",       () => fracStr(MK.fracEval("2^10").frac) === "1024");
T("F06","frac","5!/(3!*2!)","10",   () => fracStr(MK.fracEval("5!/(3!*2!)").frac) === "10");
T("F07","frac","1/3 - 1/3","0",     () => fracStr(MK.fracEval("1/3 - 1/3").frac) === "0");
T("F08","frac","-2.75","-11/4",     () => fracStr(MK.fracEval("-2.75").frac) === "-11/4");
T("F09","frac","(2+3)(4+5)","45",   () => fracStr(MK.fracEval("(2+3)(4+5)").frac) === "45");
T("F10","frac","7^-2","1/49",       () => fracStr(MK.fracEval("7^-2").frac) === "1/49");
TE("E13","frac","1/0","القسمة على صفر غير معرّفة", () => MK.fracEval("1/0"));
TE("E14","frac","2^0.5","في الوضع الدقيق يجب أن يكون الأس عدداً صحيحاً", () => MK.fracEval("2^0.5"));
TE("E15","frac","","التعبير فارغ — اكتب عملياً أولاً", () => MK.fracEval(""));

/* ================= 5) QCM FACT RE-CHECKS (Chap2 content) ================= */
T("QF1","qcm","Q2: P+Q for 2X^3+5X-1 and -2X^3+X^2","deg 2",() => {
  const S = MK.Poly.add(MK.Poly.parse("2x^3+5x-1"), MK.Poly.parse("-2x^3+x^2"));
  return MK.Poly.degree(S) === 2 && MK.Poly.toLatex(S) === "X^{2}+5X-1";
});
T("QF2","qcm","Q6: A=(X^2+1)·2X + (-X+1)","ok",() => {
  const A = MK.Poly.parse("2x^3+x+1"), B = MK.Poly.parse("x^2+1");
  const dm = MK.Poly.divmod(A, B);
  return MK.Poly.toLatex(MK.Poly.add(MK.Poly.mul(B, dm.q), dm.r)) === MK.Poly.toLatex(A);
});
T("QF3","qcm","Q10: distinct=3, counted=6","ok",() => {
  const R = MK.Poly.roots(MK.Poly.parse("(x-1)*(x+1)^2*(x-2)^3"));
  const counted = R.exact.reduce((s, e) => s + e.mult, 0);
  return R.exact.length === 3 && counted === 6;
});
T("QF4","qcm","Q11: P=X^3-3X+2=(X-1)^2(X+2)","ok",() => {
  const R = MK.Poly.roots(MK.Poly.parse("x^3-3x+2"));
  const F = MK.Poly.mul(MK.Poly.mul(MK.Poly.parse("(x-1)^2"), MK.Poly.parse("x+2")), MK.Poly.parse("1"));
  return MK.Poly.toLatex(F) === MK.Poly.toLatex(MK.Poly.parse("x^3-3x+2"));
});
T("QF5","qcm","Q18: F=(X^3-1)/(X^2-1) reduced=(X^2+X+1)/(X+1); 1 not root/pole","ok",() => {
  const n1 = MK.Poly.divmod(MK.Poly.parse("x^3-1"), MK.Poly.parse("x-1")).q;
  const d1 = MK.Poly.divmod(MK.Poly.parse("x^2-1"), MK.Poly.parse("x-1")).q;
  const one = MK.Frac.from("1");
  return MK.Poly.toLatex(n1) === "X^{2}+X+1" && MK.Poly.toLatex(d1) === "X+1" &&
         fracStr(MK.Poly.eval(n1, one)) === "3" && fracStr(MK.Poly.eval(d1, one)) === "2";
});
T("QF6","qcm","Q19: (2X^2+1)=(X^2-1)·2+3 → E=2","ok",() => {
  const dm = MK.Poly.divmod(MK.Poly.parse("2x^2+1"), MK.Poly.parse("x^2-1"));
  return MK.Poly.toLatex(dm.q) === "2" && MK.Poly.toLatex(dm.r) === "3";
});
T("QF7","qcm","Q20: -X/(X^2+1)+(X+1)/(X^2+X+1) identity","ok",() => {
  const A = MK.Poly.mul(MK.Poly.parse("-x"), MK.Poly.parse("x^2+x+1"));
  const B = MK.Poly.mul(MK.Poly.parse("x+1"), MK.Poly.parse("x^2+1"));
  const D = MK.Poly.sub(MK.Poly.add(A, B), MK.Poly.parse("1"));
  return MK.Poly.isZero(D);
});
T("QF8","qcm","Q21/Q22 + flashcard: j=e^{2iπ/3}: j^3=1, 1+j+j²=0, conj(j)=j²","ok",() => {
  const th = 2*Math.PI/3;
  const j = MK.Cx.make(Math.cos(th), Math.sin(th));
  const j2 = MK.Cx.mul(j, j), j3 = MK.Cx.mul(j2, j);
  const s = MK.Cx.add(MK.Cx.add(MK.Cx.make(1,0), j), j2);
  return cxOK(j3, 1, 0, 1e-12) && cxOK(s, 0, 0, 1e-12) && cxOK(MK.Cx.conj(j), j2.re, j2.im, 1e-12);
});
T("QF9","qcm","Q15: X^2+1=(X-i)(X+i) over C","ok",() => {
  const A = MK.Cx.eval("i"); const prod = MK.Cx.sub(MK.Cx.make(0,0), MK.Cx.mul(A,A)); // (X-i)(X+i) at X=0 = -i*i = 1
  // verify identity numerically at X=2: (2-i)(2+i)=5 = 2^2+1
  const X = MK.Cx.make(2,0);
  const v = MK.Cx.mul(MK.Cx.sub(X, MK.Cx.eval("i")), MK.Cx.add(X, MK.Cx.eval("i")));
  return fracStr(MK.Frac.from(String(5))) === "5" && cxOK(v, 5, 0, 1e-12);
});
T("QF10","qcm","Q16: X^3-1=(X-1)(X-j)(X-j̄) numeric","ok",() => {
  // numeric: (x-1)(x^2+x+1) = x^3-1
  const P = MK.Poly.mul(MK.Poly.parse("x-1"), MK.Poly.parse("x^2+x+1"));
  return MK.Poly.toLatex(P) === MK.Poly.toLatex(MK.Poly.parse("x^3-1"));
});
T("QF11","qcm","Q21 ex: cube roots of 8 = 2, 2j, 2j̄","ok",() => {
  const rs = MK.Cx.nthRoots(MK.Cx.eval("8"), 3);
  const th = 2*Math.PI/3, j = MK.Cx.make(Math.cos(th), Math.sin(th));
  return cxOK(rs[0],2,0,1e-9) && cxOK(rs[1], 2*j.re, 2*j.im, 1e-9) && cxOK(rs[2], 2*j.re, -2*j.im, 1e-9);
});
T("QF12","fc","Flashcard: X^5+1=(X+1)(X^2-2cos(π/5)X+1)(X^2-2cos(3π/5)X+1) numeric","ok",() => {
  const c1 = 2*Math.cos(Math.PI/5), c2 = 2*Math.cos(3*Math.PI/5);
  const P = MK.Poly.mul(MK.Poly.mul(
    MK.Poly.parse("x+1"),
    MK.Poly.add(MK.Poly.parse("x^2+1"), MK.Poly.parse("-" + c1.toFixed(15) + "*x"))),
    MK.Poly.add(MK.Poly.parse("x^2+1"), MK.Poly.parse("-" + c2.toFixed(15) + "*x")));
  // compare numerically at several points vs x^5+1
  for (const xv of [0.3, 0.9, 1.7, -0.6]) {
    const x = MK.Frac.from(String(xv));
    const got = MK.Frac.toNumber(MK.Poly.eval(P, x));
    const want = Math.pow(xv, 5) + 1;
    if (Math.abs(got - want) > 1e-6) return false;
  }
  return true;
});
T("QF13","qcm","Q4: deg(P∘Q)=6 for P=X^2+1, Q=X^3 → X^{6}+1","ok",() => {
  const Q = MK.Poly.parse("x^3"), P = MK.Poly.parse("x^2+1");
  const comp = MK.Poly.add(MK.Poly.mul(Q, Q), MK.Poly.parse("1"));
  return MK.Poly.degree(comp) === 6 && MK.Poly.toLatex(comp) === "X^{6}+1";
});
T("QF14","qcm","Q5: remainder A(1)=7 for 3X^3+5X^2-2X+1","7",() =>
  fracStr(MK.Poly.divmod(MK.Poly.parse("3x^3+5x^2-2x+1"), MK.Poly.parse("x-1")).r[0]) === "7");

/* ================= report ================= */
console.log("MODE | ID | INPUT | EXPECTED | GOT | STATUS");
rows.forEach(r => console.log(r.join(" | ")));
console.log("------------------------------------------------------------");
console.log("TOTAL: " + rows.length + "   PASS: " + pass + "   FAIL: " + fail);
if (fail > 0) { console.log("FAILURES DETECTED"); process.exit(1); }
console.log("ALL TESTS PASSED");
