/* ==========================================================================
   sha256.js — حساب بصمة SHA-256 لأي نص، داخل المتصفح مباشرة
   --------------------------------------------------------------------------
   تُستعمل لنظام قفل الشوابتر: نحفظ في config.js البصمة (hash) فقط،
   ولا نحفظ الرمز نفسه أبداً في أي ملف.
   تعمل بدون إنترنت وفي كل الحالات، حتى عند فتح الموقع بالنقر المزدوج
   (لأن مكتبة Web Crypto لا تعمل عند فتح الملف من القرص file://).

   الاستعمال:
     sha256Hex("النص الذي تريد بصمته")  ← يُرجع 64 حرفاً صغيراً مثل:
     sha256Hex("hello") = 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
   ========================================================================== */

"use strict";

function sha256Hex(input){

  /* 1) تحويل النص إلى سلسلة بايتات UTF-8 (لكي تُحسب العربية كما هي) */
  var ascii = unescape(encodeURIComponent(String(input)));

  /* 2) ثوابت الخوارزمية (معروفة وموحدة للجميع) */
  var K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  var H = [
    0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,
    0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19
  ];

  /* 3) الحشو (padding) وفق معيار الخوارزمية */
  var l = ascii.length;
  var padded = ascii + String.fromCharCode(0x80);
  var total = Math.ceil((padded.length + 8) / 64) * 64;
  while(padded.length < total - 8){
    padded += String.fromCharCode(0);
  }
  var lenHi = Math.floor(l / 0x20000000);          /* الجزء العلوي من عدد البتات */
  var lenLo = (l << 3) >>> 0;                      /* الجزء السفلي (l × 8) */
  padded += String.fromCharCode(
    (lenHi >>> 24) & 255, (lenHi >>> 16) & 255, (lenHi >>> 8) & 255, lenHi & 255,
    (lenLo >>> 24) & 255, (lenLo >>> 16) & 255, (lenLo >>> 8) & 255, lenLo & 255
  );

  function rotr(x, n){ return (x >>> n) | (x << (32 - n)); }

  /* 4) المعالجة كتلة كتلة (كل كتلة 64 بايت) */
  for(var blk = 0; blk < padded.length; blk += 64){
    var w = new Array(64);

    /* النسخ الـ16 الأولى كلمة-كلمة (4 بايتات لكل كلمة) */
    for(var t = 0; t < 16; t++){
      w[t] = ((padded.charCodeAt(blk + t*4)     & 255) << 24) |
             ((padded.charCodeAt(blk + t*4 + 1) & 255) << 16) |
             ((padded.charCodeAt(blk + t*4 + 2) & 255) <<  8) |
             ((padded.charCodeAt(blk + t*4 + 3) & 255));
    }

    /* توسيع الرسالة إلى 64 كلمة */
    for(var t2 = 16; t2 < 64; t2++){
      var s0 = rotr(w[t2-15], 7) ^ rotr(w[t2-15], 18) ^ (w[t2-15] >>> 3);
      var s1 = rotr(w[t2-2], 17) ^ rotr(w[t2-2], 19) ^ (w[t2-2] >>> 10);
      w[t2] = (w[t2-16] + s0 + w[t2-7] + s1) | 0;
    }

    /* 64 جولة ضغط */
    var a = H[0], bb = H[1], c = H[2], d = H[3];
    var e = H[4], f = H[5], g = H[6], h = H[7];

    for(var i = 0; i < 64; i++){
      var S1  = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      var ch  = (e & f) ^ ((~e) & g);
      var t1  = (h + S1 + ch + K[i] + w[i]) | 0;
      var S0  = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      var maj = (a & bb) ^ (a & c) ^ (bb & c);
      var t2b = (S0 + maj) | 0;

      h = g; g = f; f = e;
      e = (d + t1) | 0;
      d = c; c = bb; bb = a;
      a = (t1 + t2b) | 0;
    }

    H[0] = (H[0] + a)  | 0;
    H[1] = (H[1] + bb) | 0;
    H[2] = (H[2] + c)  | 0;
    H[3] = (H[3] + d)  | 0;
    H[4] = (H[4] + e)  | 0;
    H[5] = (H[5] + f)  | 0;
    H[6] = (H[6] + g)  | 0;
    H[7] = (H[7] + h)  | 0;
  }

  /* 5) النتيجة النهائية بصيغة hexadecimal (64 حرفاً) */
  var out = "";
  for(var j = 0; j < 8; j++){
    out += ((H[j] >>> 24) & 255).toString(16).padStart(2, "0") +
           ((H[j] >>> 16) & 255).toString(16).padStart(2, "0") +
           ((H[j] >>>  8) & 255).toString(16).padStart(2, "0") +
           ((H[j])        & 255).toString(16).padStart(2, "0");
  }
  return out;
}
