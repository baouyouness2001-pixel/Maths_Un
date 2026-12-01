/* ==========================================================================
   mathkit.js — مكتبة حسابية محلية بالكامل (vendored — بدون أي CDN)
   كُتبت خصيصاً لموقع Uness لتعمل offline داخل وضع «الأدوات».
   الاسم: MathKit — واجهتها العامة:
     MathKit.Sci.eval(expr, {angle})            → الوضع العلمي (double + دقيق عند الإمكان)
     MathKit.Exact.eval(expr)                   → كسور دقيقة (BigInt rationals)
     MathKit.Cx.eval(expr)                      → أعداد عقدية (i أو j)
     MathKit.Cx.nthRoots(z, n)                  → الجذور n-ية
     MathKit.Poly.parse / add / sub / mul / divmod / gcd / derivative / roots
     MathKit.Poly.divmod و Poly.gcd تُرجعان خطوات العملية خطوة بخطوة (KaTeX).
   لا تعتمد على أي ملف خارجي؛ الأخطاء ترمَى كـ Error برسائل عربية واضحة.
   ========================================================================== */
(function (root, factory) {
  var MK = factory();
  if (typeof module === "object" && module.exports) { module.exports = MK; }
  root.MathKit = MK;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /* ================= 0) رسائل الخطأ بالعربية ================= */
  var ERR = {
    EMPTY:          "التعبير فارغ — اكتب عملياً أولاً",
    BAD_CHAR:       "رمز غير معروف في التعبير",
    UNCLOSED_PAREN: "أغلق القوس",
    UNEXPECTED_END: "التعبير غير مكتمل",
    UNEXPECTED_TOK: "تعبير غير صحيح — تحقق من الأرقام والعمليات",
    DIV_ZERO:       "القسمة على صفر غير معرّفة",
    NEG_FACT:       "العاملي معرّف للأعداد الصحيحة غير السالبة فقط",
    BIG_FACT:       "العاملي كبير جداً (الحد 170)",
    FRAC_POW:       "في الوضع الدقيق يجب أن يكون الأس عدداً صحيحاً",
    POLY_POW:       "أس كثيرة الحدود يجب أن يكون عدداً صحيحاً غير سالب",
    POLY_DIV0:      "لا يمكن القسمة على كثيرة الحدود المعدومة",
    POLY_NON_EXACT_DIV: "ناتج القسمة ليس كثيرة حدود — القسمة غير تامة",
    COMPLEX_POW:    "الأُس العقدي مدعوم للأعداد الصحيحة فقط",
    BAD_NUMBER:     "عدد غير صحيح",
    FUNC_UNKNOWN:   "دالة غير معروفة",
    TWO_VARS:       "استعمل الحرف x فقط كمتغير",
    NO_RESULT:      "لا يمكن حساب النتيجة بهذه المدخلات",
  };
  function fail(code) { var e = new Error(ERR[code] || code); e.code = code; throw e; }

  /* ================= 1) الكسور الدقيقة (BigInt) ================= */
  function bggcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { var t = a % b; a = b; b = t; } return a; }

  var Frac = {};
  /** بناء كسر من جزأين مع التبسيط */
  Frac.make = function (n, d) {
    n = BigInt(n); d = (d === undefined) ? 1n : BigInt(d);
    if (d === 0n) fail("DIV_ZERO");
    if (d < 0n) { n = -n; d = -d; }
    var g = bggcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  };
  Frac.ZERO = { n: 0n, d: 1n };
  Frac.ONE  = { n: 1n, d: 1n };
  /** من نص أو عدد: "3", "-2.75", 0.1 → 1/10 بدقة */
  Frac.from = function (v) {
    if (typeof v === "object" && v && "n" in v) return v;
    if (typeof v === "number") {
      if (!isFinite(v)) fail("BAD_NUMBER");
      v = String(v);
    }
    var s = String(v).trim();
    var m = /^([+-]?)(\d*)(?:\.(\d+))?$/.exec(s);
    if (!m || (!m[2] && !m[3])) fail("BAD_NUMBER");
    var sign = m[1] === "-" ? -1n : 1n;
    var intPart = m[2] || "0", decPart = m[3] || "";
    var n = BigInt(intPart + decPart) * sign;
    var d = 10n ** BigInt(decPart.length);
    return Frac.make(n, d);
  };
  Frac.add = function (a, b) { return Frac.make(a.n * b.d + b.n * a.d, a.d * b.d); };
  Frac.sub = function (a, b) { return Frac.make(a.n * b.d - b.n * a.d, a.d * b.d); };
  Frac.mul = function (a, b) { return Frac.make(a.n * b.n, a.d * b.d); };
  Frac.div = function (a, b) { if (b.n === 0n) fail("DIV_ZERO"); return Frac.make(a.n * b.d, a.d * b.n); };
  Frac.neg = function (a) { return { n: -a.n, d: a.d }; };
  Frac.abs = function (a) { return { n: a.n < 0n ? -a.n : a.n, d: a.d }; };
  Frac.isZero = function (a) { return a.n === 0n; };
  Frac.isInt  = function (a) { return a.d === 1n; };
  /** أُس صحيح فقط (موجب أو سالب) */
  Frac.pow = function (a, k) {
    var e = BigInt(k);
    if (e < 0n) { if (a.n === 0n) fail("DIV_ZERO"); return Frac.make(a.d ** (-e), a.n ** (-e)); }
    var r = { n: 1n, d: 1n }, base = a;
    while (e > 0n) { if (e & 1n) r = Frac.mul(r, base); base = Frac.mul(base, base); e >>= 1n; }
    return r;
  };
  Frac.cmp = function (a, b) { var l = a.n * b.d, r = b.n * a.d; return l < r ? -1 : (l > r ? 1 : 0); };
  Frac.toNumber = function (a) { return Number(a.n) / Number(a.d); };
  Frac.toString = function (a) { return Frac.isInt(a) ? a.n.toString() : a.n.toString() + "/" + a.d.toString(); };
  Frac.toLatex = function (a) {
    if (Frac.isInt(a)) return String(a.n);
    return "\\frac{" + a.n + "}{" + a.d + "}";
  };
  /** الجذر التربيعي الدقيق إن كان المربع كاملاً، وإلا null */
  Frac.sqrtExact = function (a) {
    if (a.n < 0n) return null;
    var sn = BigInt(Math.round(Math.sqrt(Number(a.n))));
    while (sn * sn > a.n) sn -= 1n; while ((sn + 1n) * (sn + 1n) <= a.n) sn += 1n;
    var sd = BigInt(Math.round(Math.sqrt(Number(a.d))));
    while (sd * sd > a.d) sd -= 1n; while ((sd + 1n) * (sd + 1n) <= a.d) sd += 1n;
    if (sn * sn === a.n && sd * sd === a.d) return Frac.make(sn, sd);
    return null;
  };

  /* ================= 2) المحلل اللغوي المشترك (AST) ================= */
  /* الأنماط: mode = "exact" | "float" | "complex" | "poly" */
  function tokenize(src) {
    var toks = [], i = 0;
    while (i < src.length) {
      var c = src[i];
      if (c === " " || c === "\t" || c === "\n") { i++; continue; }
      if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(src[i + 1] || ""))) {
        var j = i, seenDot = false;
        while (j < src.length && (/[0-9]/.test(src[j]) || (src[j] === "." && !seenDot))) { if (src[j] === ".") seenDot = true; j++; }
        toks.push({ t: "num", v: src.slice(i, j) }); i = j; continue;
      }
      if (/[a-zA-Z]/.test(c)) {
        var k = i;
        while (k < src.length && /[a-zA-Z]/.test(src[k])) k++;
        toks.push({ t: "id", v: src.slice(i, k) }); i = k; continue;
      }
      if (c === "π") { toks.push({ t: "id", v: "pi" }); i++; continue; }
      if ("+-*/^!(),×÷−".indexOf(c) >= 0) {
        var norm = c === "×" ? "*" : c === "÷" ? "/" : c === "−" ? "-" : c;
        toks.push({ t: norm }); i++; continue;
      }
      fail("BAD_CHAR");
    }
    return toks;
  }

  function parse(src, opts) {
    var toks = tokenize(src);
    var pos = 0;
    function peek() { return toks[pos]; }
    function next() { return toks[pos++]; }
    function expect(t) { var tok = next(); if (!tok || tok.t !== t) fail(t === ")" ? "UNCLOSED_PAREN" : "UNEXPECTED_TOK"); return tok; }

    function parseExpr() {
      var node = parseTerm();
      while (peek() && (peek().t === "+" || peek().t === "-")) {
        var op = next().t;
        node = { type: "bin", op: op, l: node, r: parseTerm() };
      }
      return node;
    }
    function parseTerm() {
      var node = parseUnary();
      for (;;) {
        var p = peek();
        if (p && (p.t === "*" || p.t === "/")) { var op = next().t; node = { type: "bin", op: op, l: node, r: parseUnary() }; }
        else if (p && (p.t === "num" || p.t === "id" || p.t === "(")) {
          /* ضرب ضمني: 2(3+1)، 2x، 3sin(2)، 2i */
          node = { type: "bin", op: "*", l: node, r: parseUnary() };
        }
        else break;
      }
      return node;
    }
    function parseUnary() {
      var p = peek();
      if (p && p.t === "-") { next(); return { type: "neg", v: parseUnary() }; }
      if (p && p.t === "+") { next(); return parseUnary(); }
      return parsePower();
    }
    function parsePower() {
      var base = parsePostfix();
      var p = peek();
      if (p && p.t === "^") { next(); return { type: "bin", op: "^", l: base, r: parseUnary() }; }
      return base;
    }
    function parsePostfix() {
      var node = parsePrimary();
      while (peek() && peek().t === "!") { next(); node = { type: "fact", v: node }; }
      return node;
    }
    function parsePrimary() {
      var p = peek();
      if (!p) fail("UNEXPECTED_END");
      if (p.t === "num") { next(); return { type: "num", v: p.v }; }
      if (p.t === "(") { next(); var e = parseExpr(); expect(")"); return e; }
      if (p.t === "id") {
        next();
        var w = p.v.toLowerCase();
        if (opts.allowVar && w === "x") return { type: "var" };
        if (opts.allowI && (w === "i" || w === "j")) return { type: "iunit" };
        var FUNCS = ["sin","cos","tan","asin","acos","atan","sqrt","cbrt","ln","log","abs","exp","re","im","arg","conj"];
        if (FUNCS.indexOf(w) >= 0) { expect("("); var a = parseExpr(); expect(")"); return { type: "func", name: w, v: a }; }
        if (w === "pi") return { type: "const", name: "pi" };
        if (w === "e") return { type: "const", name: "e" };
        fail("FUNC_UNKNOWN");
      }
      fail("UNEXPECTED_TOK");
    }

    var ast = parseExpr();
    if (pos !== toks.length) fail("UNEXPECTED_TOK");
    return ast;
  }

  /* ================= 3) تقييم الوضع الدقيق (كسور) ================= */
  var Exact = {};
  Exact.evalNode = function (n) {
    switch (n.type) {
      case "num": return Frac.from(n.v);
      case "neg": return Frac.neg(Exact.evalNode(n.v));
      case "bin": {
        var a = Exact.evalNode(n.l), b = Exact.evalNode(n.r);
        if (n.op === "+") return Frac.add(a, b);
        if (n.op === "-") return Frac.sub(a, b);
        if (n.op === "*") return Frac.mul(a, b);
        if (n.op === "/") return Frac.div(a, b);
        if (n.op === "^") {
          if (!Frac.isInt(b)) fail("FRAC_POW");
          return Frac.pow(a, Number(b.n));
        }
        fail("UNEXPECTED_TOK");
      }
      case "fact": {
        var v = Exact.evalNode(n.v);
        if (!Frac.isInt(v)) fail("NEG_FACT");
        var k = Number(v.n);
        if (k < 0) fail("NEG_FACT");
        if (k > 170) fail("BIG_FACT");
        var r = { n: 1n, d: 1n };
        for (var i = 2; i <= k; i++) r = Frac.mul(r, Frac.from(i));
        return r;
      }
      default: fail("UNEXPECTED_TOK");
    }
  };
  Exact.eval = function (src) {
    var s = String(src || "").trim();
    if (!s) fail("EMPTY");
    return Exact.evalNode(parse(s, { allowVar: false, allowI: false }));
  };

  /* ================= 4) الوضع العلمي (doubles + دقيق عند الإمكان) ================= */
  var Sci = {};
  Sci.isPureRational = function (src) {
    return /^[0-9+\-*/^!().\s]+$/.test(String(src)) && /[0-9]/.test(String(src));
  };
  Sci.evalNode = function (n, ctx) {
    var ang = ctx.angle === "deg";
    function toRad(x) { return ang ? x * Math.PI / 180 : x; }
    function fromRad(x) { return ang ? x * 180 / Math.PI : x; }
    switch (n.type) {
      case "num": return parseFloat(n.v);
      case "neg": return -Sci.evalNode(n.v, ctx);
      case "const": return n.name === "pi" ? Math.PI : Math.E;
      case "bin": {
        var a = Sci.evalNode(n.l, ctx), b = Sci.evalNode(n.r, ctx);
        switch (n.op) {
          case "+": return a + b;
          case "-": return a - b;
          case "*": return a * b;
          case "/": if (b === 0) fail("DIV_ZERO"); return a / b;
          case "^": return Math.pow(a, b);
        }
        fail("UNEXPECTED_TOK");
      }
      case "fact": {
        var v = Sci.evalNode(n.v, ctx);
        if (v < 0 || Math.floor(v) !== v) fail("NEG_FACT");
        if (v > 170) fail("BIG_FACT");
        var r = 1;
        for (var i = 2; i <= v; i++) r *= i;
        return r;
      }
      case "func": {
        var x = Sci.evalNode(n.v, ctx);
        switch (n.name) {
          case "sin":  return Math.sin(toRad(x));
          case "cos":  return Math.cos(toRad(x));
          case "tan":  return Math.tan(toRad(x));
          case "asin": return fromRad(Math.asin(x));
          case "acos": return fromRad(Math.acos(x));
          case "atan": return fromRad(Math.atan(x));
          case "sqrt": if (x < 0) fail("NO_RESULT"); return Math.sqrt(x);
          case "cbrt": return Math.cbrt(x);
          case "ln":   if (x <= 0) fail("NO_RESULT"); return Math.log(x);
          case "log":  if (x <= 0) fail("NO_RESULT"); return Math.log10(x);
          case "abs":  return Math.abs(x);
          case "exp":  return Math.exp(x);
        }
        fail("FUNC_UNKNOWN");
      }
      default: fail("UNEXPECTED_TOK");
    }
  };
  /** يُرجع { value, exact (Frac|null), latexExact } */
  Sci.eval = function (src, opts) {
    var s = String(src || "").trim();
    if (!s) fail("EMPTY");
    var ctx = { angle: (opts && opts.angle) || "rad" };
    var ast = parse(s, { allowVar: false, allowI: false });
    var value = Sci.evalNode(ast, ctx);
    var exact = null;
    if (Sci.isPureRational(s)) {
      try { exact = Exact.eval(s); } catch (e) { exact = null; }
    }
    return { value: value, exact: exact, latexExact: exact ? Frac.toLatex(exact) : null };
  };

  /* ================= 5) الأعداد العقدية ================= */
  var Cx = {};
  Cx.make = function (re, im) { return { re: re, im: im }; };
  Cx.add = function (a, b) { return Cx.make(a.re + b.re, a.im + b.im); };
  Cx.sub = function (a, b) { return Cx.make(a.re - b.re, a.im - b.im); };
  Cx.mul = function (a, b) { return Cx.make(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re); };
  Cx.div = function (a, b) {
    var d = b.re * b.re + b.im * b.im;
    if (d === 0) fail("DIV_ZERO");
    return Cx.make((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
  };
  Cx.neg = function (a) { return Cx.make(-a.re, -a.im); };
  Cx.abs = function (a) { return Math.hypot(a.re, a.im); };
  Cx.arg  = function (a) { return Math.atan2(a.im, a.re); };
  Cx.conj = function (a) { return Cx.make(a.re, -a.im); };
  Cx.powInt = function (a, k) {
    k = Math.round(k);
    if (Math.abs(k) > 4096) fail("COMPLEX_POW");
    if (k < 0) { if (a.re === 0 && a.im === 0) fail("DIV_ZERO"); return Cx.powInt(Cx.div(Cx.make(1, 0), a), -k); }
    var r = Cx.make(1, 0), base = a;
    while (k > 0) { if (k & 1) r = Cx.mul(r, base); base = Cx.mul(base, base); k >>= 1; }
    return r;
  };
  /** الجذور n-ية: ζ_k = r^{1/n} e^{i(θ+2kπ)/n}، k=0..n-1 */
  Cx.nthRoots = function (z, n) {
    n = Math.round(Number(n));
    if (!(n >= 1 && n <= 64)) fail("NO_RESULT");
    var r = Cx.abs(z), th = Cx.arg(z);
    if (r === 0) return [Cx.make(0, 0)];
    var nr = Math.pow(r, 1 / n), out = [];
    for (var k = 0; k < n; k++) {
      var a = (th + 2 * Math.PI * k) / n;
      out.push(Cx.make(nr * Math.cos(a), nr * Math.sin(a)));
    }
    return out;
  };
  Cx.evalNode = function (n) {
    switch (n.type) {
      case "num": return Cx.make(parseFloat(n.v), 0);
      case "iunit": return Cx.make(0, 1);
      case "neg": return Cx.neg(Cx.evalNode(n.v));
      case "const": return Cx.make(n.name === "pi" ? Math.PI : Math.E, 0);
      case "bin": {
        var a = Cx.evalNode(n.l), b = Cx.evalNode(n.r);
        switch (n.op) {
          case "+": return Cx.add(a, b);
          case "-": return Cx.sub(a, b);
          case "*": return Cx.mul(a, b);
          case "/": return Cx.div(a, b);
          case "^": {
            if (Math.abs(b.im) > 1e-12 || Math.floor(b.re) !== b.re) fail("COMPLEX_POW");
            return Cx.powInt(a, b.re);
          }
        }
        fail("UNEXPECTED_TOK");
      }
      case "fact": {
        var v = Cx.evalNode(n.v);
        if (v.im !== 0 || v.re < 0 || Math.floor(v.re) !== v.re) fail("NEG_FACT");
        var r = 1;
        for (var i = 2; i <= v.re; i++) r *= i;
        return Cx.make(r, 0);
      }
      case "func": {
        var x = Cx.evalNode(n.v);
        switch (n.name) {
          case "re":   return Cx.make(x.re, 0);
          case "im":   return Cx.make(x.im, 0);
          case "abs":  return Cx.make(Cx.abs(x), 0);
          case "arg":  return Cx.make(Cx.arg(x), 0);
          case "conj": return Cx.conj(x);
          case "sqrt": {
            if (x.im === 0 && x.re >= 0) return Cx.make(Math.sqrt(x.re), 0);
            var r = Cx.abs(x);
            var re2 = Math.sqrt((r + x.re) / 2);
            var im2 = (x.im >= 0 ? 1 : -1) * Math.sqrt((r - x.re) / 2);
            return Cx.make(re2, im2);
          }
          case "exp": {
            var rr = Math.exp(x.re);
            return Cx.make(rr * Math.cos(x.im), rr * Math.sin(x.im));
          }
          case "sin": return Cx.make(Math.sin(x.re) * Math.cosh(x.im), Math.cos(x.re) * Math.sinh(x.im));
          case "cos": return Cx.make(Math.cos(x.re) * Math.cosh(x.im), -Math.sin(x.re) * Math.sinh(x.im));
          case "tan": return Cx.div(Cx.evalNode({ type: "func", name: "sin", v: n.v }), Cx.evalNode({ type: "func", name: "cos", v: n.v }));
        }
        fail("FUNC_UNKNOWN");
      }
      default: fail("UNEXPECTED_TOK");
    }
  };
  Cx.eval = function (src) {
    var s = String(src || "").trim();
    if (!s) fail("EMPTY");
    return Cx.evalNode(parse(s, { allowVar: false, allowI: true }));
  };
  Cx.toLatex = function (z, sig) {
    sig = sig || 6;
    function f(x) {
      if (Math.abs(x) < 1e-12) return "0";
      return String(parseFloat(x.toPrecision(sig)));
    }
    var re = f(z.re), im = f(z.im);
    if (im === "0") return re;
    var imPart = (im === "1") ? "i" : (im === "-1") ? "-i" : im + "i";
    if (re === "0") return imPart;
    return re + (im[0] === "-" ? "" : "+") + imPart;
  };
  Cx.toExpLatex = function (z, angle, sig) {
    sig = sig || 6;
    var r = Cx.abs(z), th = Cx.arg(z);
    if (r < 1e-12) return "0";
    var thOut = (angle === "deg") ? th * 180 / Math.PI : th;
    var thStr = (angle === "deg") ? String(parseFloat(thOut.toPrecision(6))) + "^\\circ" : String(parseFloat(thOut.toPrecision(6)));
    return String(parseFloat(r.toPrecision(sig))) + "e^{i" + thStr + "}";
  };

  /* ================= 6) كثيرات الحدود (معاملات كسرية دقيقة) ================= */
  var Poly = {};
  Poly.trim = function (a) {
    var c = a.slice();
    while (c.length > 1 && Frac.isZero(c[c.length - 1])) c.pop();
    return c;
  };
  Poly.make = function (coeffs) {
    return Poly.trim(coeffs.map(function (c) { return (typeof c === "object" && c && "n" in c) ? c : Frac.from(c); }));
  };
  Poly.degree = function (a) { return (a.length === 1 && Frac.isZero(a[0])) ? -1 : a.length - 1; };
  Poly.isZero = function (a) { return Poly.degree(a) < 0; };
  Poly.leading = function (a) { return a[a.length - 1]; };
  Poly.add = function (a, b) {
    var n = Math.max(a.length, b.length), out = [];
    for (var i = 0; i < n; i++) out.push(Frac.add(a[i] || Frac.ZERO, b[i] || Frac.ZERO));
    return Poly.trim(out);
  };
  Poly.sub = function (a, b) {
    var n = Math.max(a.length, b.length), out = [];
    for (var i = 0; i < n; i++) out.push(Frac.sub(a[i] || Frac.ZERO, b[i] || Frac.ZERO));
    return Poly.trim(out);
  };
  Poly.mul = function (a, b) {
    if (Poly.isZero(a) || Poly.isZero(b)) return [Frac.ZERO];
    var out = new Array(a.length + b.length - 1);
    for (var i = 0; i < out.length; i++) out[i] = Frac.ZERO;
    for (var i2 = 0; i2 < a.length; i2++)
      for (var j = 0; j < b.length; j++)
        out[i2 + j] = Frac.add(out[i2 + j], Frac.mul(a[i2], b[j]));
    return Poly.trim(out);
  };
  Poly.scale = function (a, λ) { return Poly.trim(a.map(function (c) { return Frac.mul(c, λ); })); };
  Poly.eval = function (a, x) {
    var r = Frac.ZERO;
    for (var i = a.length - 1; i >= 0; i--) r = Frac.add(Frac.mul(r, x), a[i]);
    return r;
  };
  Poly.derivative = function (a) {
    if (a.length <= 1) return [Frac.ZERO];
    var out = [];
    for (var i = 1; i < a.length; i++) out.push(Frac.mul(a[i], Frac.from(i)));
    return Poly.trim(out);
  };
  /**
   * القسمة الإقليدية A = B·Q + R مع خطوات مفصلة (KaTeX).
   * تُرجع { q, r, steps: [ { head, latex } ] }.
   */
  Poly.divmod = function (A, B) {
    A = Poly.trim(A); B = Poly.trim(B);
    if (Poly.isZero(B)) fail("POLY_DIV0");
    var R = A.slice();
    var dB = Poly.degree(B);
    var Q = new Array(Math.max(1, A.length - dB));
    for (var qi = 0; qi < Q.length; qi++) Q[qi] = Frac.ZERO;
    var steps = [];
    var stepNo = 0;
    var dA = Poly.degree(R);
    while (dA >= dB && dA >= 0) {
      stepNo++;
      var lc = Frac.div(Poly.leading(R), Poly.leading(B));
      var shift = dA - dB;
      Q[shift] = lc;
      var term = Poly.scale(B, lc);
      var shifted = new Array(shift).fill(Frac.ZERO).concat(term);
      var newR = Poly.sub(R, shifted);
      var lcLat = Frac.isInt(lc) ? Frac.toLatex(lc) : "\\left(" + Frac.toLatex(lc) + "\\right)";
      steps.push({
        head: "الخطوة " + stepNo + ": اقسم الحد المسير على الحد المسير، اضرب بـ B، ثم اطرح",
        latex: "R_{" + stepNo + "} = \\left(" + Poly.toLatex(R) + "\\right) - " +
               lcLat + (shift ? "X^{" + shift + "}" : "") +
               "\\left(" + Poly.toLatex(B) + "\\right) = " + Poly.toLatex(newR)
      });
      R = newR;
      dA = Poly.degree(R);
    }
    return { q: Poly.trim(Q), r: Poly.trim(R), steps: steps };
  };
  /** A∧B بخوارزمية إقليدس + خطوات — يُرجع { g (وحيد القياس), steps } */
  Poly.gcd = function (A, B) {
    A = Poly.trim(A); B = Poly.trim(B);
    if (Poly.isZero(A) && Poly.isZero(B)) fail("POLY_DIV0");
    var a = A.slice(), b = B.slice();
    var steps = [];
    var stepNo = 0;
    while (!Poly.isZero(b)) {
      stepNo++;
      var dm = Poly.divmod(a, b);
      steps.push({
        head: "الخطوة " + stepNo + ": اقسم وأبقِ الباقي (القسمة الإقليدية)",
        latex: Poly.toLatex(a) + " = \\left(" + Poly.toLatex(b) + "\\right)\\cdot\\left(" + Poly.toLatex(dm.q) + "\\right) + \\left(" + Poly.toLatex(dm.r) + "\\right)"
      });
      a = b; b = dm.r;
    }
    var g = a;
    if (!Poly.isZero(g)) {
      var lc = Poly.leading(g);
      var lcNum = Frac.toNumber(lc);
      if (lcNum !== 1) {
        g = Poly.scale(g, Frac.div(Frac.ONE, lc));
        steps.push({ head: "التنظيم: نجعل الناتج وحيد القياس", latex: "A \\wedge B = " + Poly.toLatex(g) });
      }
    }
    return { g: g, steps: steps };
  };
  Poly.numToLatex = function (f) {
    if (Frac.isInt(f)) return String(f.n);
    return "\\frac{" + f.n + "}{" + f.d + "}";
  };
  /** جذر نسبي p/q (معاملات صحيحة BigInt) — null إن لم يوجد */
  Poly.tryRationalRoot = function (p) {
    var a0 = p[0], an = Poly.leading(p);
    if (a0.n === 0n) return Frac.ZERO;
    function divisors(v) {
      v = v < 0n ? -v : v;
      var out = [], x = 1n;
      while (x * x <= v) {
        if (v % x === 0n) { out.push(x); if (x !== v / x) out.push(v / x); }
        x += 1n;
        if (out.length > 256) break;
      }
      return out;
    }
    var ps = divisors(a0.n), qs = divisors(an.n);
    var cands = [];
    ps.forEach(function (pp) { qs.forEach(function (qq) { cands.push(Frac.make(pp, qq)); cands.push(Frac.make(-pp, qq)); }); });
    for (var i = 0; i < cands.length; i++) {
      if (Frac.isZero(Poly.eval(p, cands[i]))) return cands[i];
    }
    return null;
  };
  /* Durand–Kerner simultané : chaque racine est corrigée avec le produit
     de ses différences par TOUTES les autres approximations. */
  Poly.durandKerner = function (p) {
    var deg = Poly.degree(p);
    var c = p.map(Frac.toNumber);
    var ln = c[deg];
    c = c.map(function (x) { return x / ln; });

    /* Rayon de Cauchy : toutes les racines sont dans ce disque. */
    var radius = 1;
    for (var ci = 0; ci < deg; ci++) radius = Math.max(radius, 1 + Math.abs(c[ci]));
    var rootsArr = [];
    var phase = Math.atan2(0.9, 0.4);
    for (var k = 0; k < deg; k++) {
      var theta = phase + 2 * Math.PI * (k + 0.25) / deg;
      rootsArr.push(Cx.make(radius * Math.cos(theta), radius * Math.sin(theta)));
    }

    for (var it = 0; it < 1200; it++) {
      var next = [];
      var maxStep = 0;
      for (var k2 = 0; k2 < deg; k2++) {
        var zk = rootsArr[k2];
        var pv = Cx.make(0, 0);
        for (var i = deg; i >= 0; i--) pv = Cx.add(Cx.mul(pv, zk), Cx.make(c[i], 0));
        var prod = Cx.make(1, 0);
        for (var j = 0; j < deg; j++) {
          if (j !== k2) prod = Cx.mul(prod, Cx.sub(zk, rootsArr[j]));
        }
        if (Cx.abs(prod) < 1e-24) {
          /* تفادي القسمة غير المستقرة إذا تقاربت نقطتان عددياً. */
          next.push(zk);
          continue;
        }
        var step = Cx.div(pv, prod);
        var stepAbs = Cx.abs(step);
        if (!isFinite(stepAbs)) {
          next.push(zk);
          continue;
        }
        if (stepAbs > radius * 4) {
          step = Cx.mul(step, Cx.make(radius * 4 / stepAbs, 0));
          stepAbs = radius * 4;
        }
        next.push(Cx.sub(zk, step));
        if (stepAbs > maxStep) maxStep = stepAbs;
      }
      rootsArr = next;
      if (maxStep < 1e-12) break;
    }

    return rootsArr.map(function (z) {
      var re = Math.abs(z.re) < 1e-10 ? 0 : z.re;
      var im = Math.abs(z.im) < 1e-10 ? 0 : z.im;
      return { re: re, im: im };
    });
  };
  Poly.mergeApprox = function (arr) {
    var out = [];
    arr.forEach(function (z) {
      var hit = null;
      for (var i = 0; i < out.length; i++) {
        if (Math.abs(out[i].re - z.re) < 1e-6 && Math.abs(out[i].im - z.im) < 1e-6) { hit = out[i]; break; }
      }
      if (hit) hit.mult += z.mult || 1;
      else out.push({ re: z.re, im: z.im, mult: z.mult || 1 });
    });
    return out;
  };
  /** الجذور مع التعّدد: دقيقة عندما تُعرف (نظرية الجذر النسبي + الثنائية) وتقريبية otherwise */
  Poly.roots = function (A) {
    A = Poly.trim(A);
    if (Poly.isZero(A)) fail("POLY_DIV0");
    var notes = [];
    var exact = [], approx = [];
    /* تحويل المعاملات إلى صحيحة (ضرب بالمضاعف المشترك للمقامات) */
    var L = 1n;
    A.forEach(function (c) { L = L * c.d / bggcd(L, c.d); });
    var cur = Poly.trim(A.map(function (c) { return Frac.make(c.n * L / c.d, 1n); }));
    var guard = 0;
    while (Poly.degree(cur) > 0 && guard++ < 64) {
      var d = Poly.degree(cur);
      if (d === 1) {
        var r1 = Frac.div(Frac.neg(cur[0]), cur[1]);
        exact.push({ root: Poly.numToLatex(r1), mult: 1, val: r1 });
        cur = [Frac.ONE];
        break;
      }
      if (d === 2) {
        var b = cur[1], c2 = cur[0], aa = cur[2];
        var Δ = Frac.sub(Frac.mul(b, b), Frac.mul(Frac.from(4), Frac.mul(aa, c2)));
        var twoA = Frac.mul(Frac.from(2), aa);
        if (Δ.n >= 0n) {
          var sq = Frac.sqrtExact(Δ);
          if (sq) {
            if (Frac.isZero(sq)) {
              /* Δ = 0 : جذر مزدوج — جذر واحد بتعّدد 2 (وليس جذرين متطابقين) */
              var r0 = Frac.div(Frac.neg(b), twoA);
              exact.push({ root: Poly.numToLatex(r0), mult: 2, val: r0 });
            } else {
              /* الصيغة: (-b ± √Δ) / (2a) — نحسب القيمتين ونُبسّطهما */
              var sqL = sq;
              var rA = Frac.div(Frac.add(Frac.neg(b), sqL), twoA);
              var rB = Frac.div(Frac.sub(Frac.neg(b), sqL), twoA);
              exact.push({ root: Poly.numToLatex(rA), mult: 1, val: rA });
              exact.push({ root: Poly.numToLatex(rB), mult: 1, val: rB });
            }
          } else {
            var sqrtD = Math.sqrt(Frac.toNumber(Δ));
            var rr1 = (-Frac.toNumber(b) + sqrtD) / Frac.toNumber(twoA);
            var rr2 = (-Frac.toNumber(b) - sqrtD) / Frac.toNumber(twoA);
            approx.push({ re: rr1, im: 0, mult: 1 });
            approx.push({ re: rr2, im: 0, mult: 1 });
            notes.push("\\Delta = " + Frac.toLatex(Δ) + " \\text{ ليس مربعاً كاملاً — جذر حقيقي بقيمة تقريبية}");
          }
        } else {
          var dNum = Number(Δ.n) / Number(Δ.d);
          var rePart = -Frac.toNumber(b) / Frac.toNumber(twoA);
          var imPart = Math.sqrt(-dNum) / Frac.toNumber(twoA);
          approx.push({ re: rePart, im: Math.abs(imPart), mult: 1 });
          approx.push({ re: rePart, im: -Math.abs(imPart), mult: 1 });
          notes.push("\\Delta = " + Frac.toLatex(Δ) + " < 0 \\Rightarrow \\text{ جذران عقديان مرافقان}");
        }
        cur = [Frac.ONE];
        break;
      }
      /* درجة ≥ 3: الجذور النسبية أولاً */
      var found = Poly.tryRationalRoot(cur);
      if (found) {
        var mult = 0;
        while (Poly.degree(cur) > 0 && Frac.isZero(Poly.eval(cur, found))) {
          var dm2 = Poly.divmod(cur, [Frac.neg(found), Frac.ONE]);
          cur = Poly.trim(dm2.q);
          mult++;
          if (mult > 16) break;
        }
        exact.push({ root: Poly.numToLatex(found), mult: mult, val: found });
        continue;
      }
      var dr = Poly.degree(cur);
      var ap = Poly.durandKerner(cur);
      ap.forEach(function (z) { approx.push({ re: z.re, im: z.im, mult: 1 }); });
      notes.push("\\deg P = " + dr + " \\text{ بدون جذور نسبية — الجذور الباقية محسوبة عددياً (تقريبية)}");
      cur = [Frac.ONE];
      break;
    }
    approx = Poly.mergeApprox(approx);
    return { exact: exact, approx: approx, notes: notes };
  };
  /** قراءة كثيرة حدود من نص مثل "x^3 - 1" */
  Poly.parse = function (src) {
    var s = String(src || "").trim();
    if (!s) fail("EMPTY");
    if (/(^|[^a-zA-Z])y([^a-zA-Z]|$)/.test(s)) fail("TWO_VARS");
    var ast = parse(s, { allowVar: true, allowI: false });
    return Poly.trim(Poly.evalNode(ast));
  };
  Poly.evalNode = function (n) {
    switch (n.type) {
      case "num": { var c = Frac.from(n.v); return [c]; }
      case "var": return [Frac.ZERO, Frac.ONE];
      case "neg": return Poly.scale(Poly.evalNode(n.v), Frac.make(-1));
      case "bin": {
        var a = Poly.evalNode(n.l), b = Poly.evalNode(n.r);
        if (n.op === "+") return Poly.add(a, b);
        if (n.op === "-") return Poly.sub(a, b);
        if (n.op === "*") return Poly.mul(a, b);
        if (n.op === "/") {
          var dm = Poly.divmod(a, b);
          if (!Poly.isZero(dm.r)) fail("POLY_NON_EXACT_DIV"); /* الناتج ليس كثيرة حدود */
          return dm.q;
        }
        if (n.op === "^") {
          if (!(n.r.type === "num" && Math.floor(parseFloat(n.r.v)) === parseFloat(n.r.v))) fail("POLY_POW");
          var e2 = parseInt(n.r.v, 10);
          if (e2 < 0 || e2 > 64) fail("POLY_POW");
          var r = [Frac.ONE], base = a;
          for (var i = 0; i < e2; i++) r = Poly.mul(r, base);
          return r;
        }
        fail("UNEXPECTED_TOK");
      }
      case "fact": fail("NEG_FACT");
      default: fail("UNEXPECTED_TOK");
    }
  };
  Poly.toLatex = function (a) {
    a = Poly.trim(a);
    if (Poly.isZero(a)) return "0";
    var parts = [];
    for (var i = a.length - 1; i >= 0; i--) {
      var c = a[i];
      if (Frac.isZero(c)) continue;
      var sign = (c.n < 0n) ? "-" : (parts.length ? "+" : "");
      var av = { n: c.n < 0n ? -c.n : c.n, d: c.d };
      var cLatex = (Frac.isInt(av) && av.n === 1n && i > 0) ? "" : Frac.toLatex(av);
      var xPart = i === 0 ? "" : (i === 1 ? "X" : "X^{" + i + "}");
      parts.push(sign + cLatex + xPart);
    }
    return parts.join("") || "0";
  };

  /* ================= 7) الواجهة العامة ================= */
  return {
    ERR: ERR,
    Frac: Frac,
    Sci: Sci,
    Exact: Exact,
    Cx: Cx,
    Poly: Poly,
    fracEval: function (src) {
      var f = Exact.eval(src);
      return { frac: f, latex: Frac.toLatex(f), decimal: Frac.toNumber(f) };
    },
    fmt: function (x, sig) {
      sig = sig || 10;
      if (!isFinite(x)) return "∞";
      if (Math.abs(x) < 1e-12) return "0";
      return String(parseFloat(x.toPrecision(sig)));
    },
  };
});
