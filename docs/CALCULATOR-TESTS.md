# Calculator tests — MathKit engine (vendor/mathkit/mathkit.js)

## Automated verification

GitHub Actions workflow `.github/workflows/mathkit-tests.yml` now runs on every push to `ad-and-chap2` and on relevant pull-request changes targeting `main`. It checks JavaScript syntax and runs `node tests/mathkit.test.js`. The latest run for the current branch head is being checked before final review.

Run locally with Node (no dependencies):

```bash
node tests/mathkit.test.js
```

**Result of the last full run: TOTAL 86 · PASS 86 · FAIL 0 — ALL TESTS PASSED.**

The suite covers the four calculator modes (علمية / عقدية / متعددات حدود / كسور),
the Arabic error messages, deg/rad handling, exact fractions (BigInt), polynomial
division steps, GCD, roots with multiplicity, and re-verifies the numeric facts
used in the Chapitre 2 QCM (QF1–QF14).

| # | Mode | Input | Expected | Result | Status |
|---|------|-------|----------|--------|--------|
| 1 | S01 | `2^10` | 1024 | ok | ✅ PASS |
| 2 | S02 | `sqrt(144)` | 12 | ok | ✅ PASS |
| 3 | S03 | `sin(30) [deg]` | 0.5 | ok | ✅ PASS |
| 4 | S04 | `cos(0)` | 1 | ok | ✅ PASS |
| 5 | S05 | `tan(45) [deg]` | 1 | ok | ✅ PASS |
| 6 | S06 | `5!` | 120 | ok | ✅ PASS |
| 7 | S07 | `(2+3)*4` | 20 | ok | ✅ PASS |
| 8 | S08 | `ln(e)` | 1 | ok | ✅ PASS |
| 9 | S09 | `log(1000)` | 3 | ok | ✅ PASS |
| 10 | S10 | `0.1+0.2` | exact 3/10 | ok | ✅ PASS |
| 11 | S11 | `2^-1` | 0.5 | ok | ✅ PASS |
| 12 | S12 | `cbrt(27)` | 3 | ok | ✅ PASS |
| 13 | S13 | `asin(0.5) [deg]` | 30 | ok | ✅ PASS |
| 14 | S14 | `abs(-7)` | 7 | ok | ✅ PASS |
| 15 | S15 | `10!` | 3628800 | ok | ✅ PASS |
| 16 | S16 | `sin(π/2) [rad]` | 1 | ok | ✅ PASS |
| 17 | S17 | `3(4+5) implicit` | 27 | ok | ✅ PASS |
| 18 | S18 | `π` | Math.PI | ok | ✅ PASS |
| 19 | E01 | `(2+3` | error: أغلق القوس | أغلق القوس | ✅ PASS |
| 20 | E02 | `2+` | error: التعبير غير مكتمل | التعبير غير مكتمل | ✅ PASS |
| 21 | E03 | `5/0` | error: القسمة على صفر غير معرّفة | القسمة على صفر غير معرّفة | ✅ PASS |
| 22 | E04 | `(-3)!` | error: العاملي معرّف للأعداد الصحيحة غير السالبة فقط | العاملي معرّف للأعداد الصحيحة غير السالبة فقط | ✅ PASS |
| 23 | E05 | `x+1` | error: دالة غير معروفة | دالة غير معروفة | ✅ PASS |
| 24 | C01 | `(1+i)^2` | 2i | ok | ✅ PASS |
| 25 | C02 | `1/(1+i)` | 0.5-0.5i | ok | ✅ PASS |
| 26 | C03 | `i^3` | -i | ok | ✅ PASS |
| 27 | C04 | `(1+2j)*(3-i)` | 5+5i | ok | ✅ PASS |
| 28 | C05 | `sqrt(-4)` | 2i | ok | ✅ PASS |
| 29 | C06 | `exp(i*pi)` | -1 | ok | ✅ PASS |
| 30 | C07 | `abs(3+4i)` | 5 | ok | ✅ PASS |
| 31 | C08 | `arg(1+i) [rad]` | π/4 | ok | ✅ PASS |
| 32 | C09 | `conj(2-5i)` | 2+5i | ok | ✅ PASS |
| 33 | C10 | `2(1+i) implicit` | 2+2i | ok | ✅ PASS |
| 34 | C11 | `nthRoots(8,3)` | 2, -1±√3i | ok | ✅ PASS |
| 35 | C12 | `nthRoots(0,5)` | [0] | ok | ✅ PASS |
| 36 | C13 | `toLatex(exp(iπ))` | -1 | ok | ✅ PASS |
| 37 | E06 | `(1+i` | error: أغلق القوس | أغلق القوس | ✅ PASS |
| 38 | E07 | `i^0.5` | error: الأُس العقدي مدعوم للأعداد الصحيحة فقط | الأُس العقدي مدعوم للأعداد الصحيحة فقط | ✅ PASS |
| 39 | E08 | `1/(0)` | error: القسمة على صفر غير معرّفة | القسمة على صفر غير معرّفة | ✅ PASS |
| 40 | P01 | `(x^2+1)+(x-1)` | X^{2}+X | ok | ✅ PASS |
| 41 | P02 | `(x^2+1)-(x^2-1)` | 2 | ok | ✅ PASS |
| 42 | P03 | `(x^2+1)*(x-1)` | X^{3}-X^{2}+X-1 | ok | ✅ PASS |
| 43 | P04 | `divmod(x^3-1, x-1)` | Q=X^{2}+X+1, R=0 | ok | ✅ PASS |
| 44 | P05 | `divmod(2x^3+x+1, x^2+1)` | Q=2X, R=-X+1 | ok | ✅ PASS |
| 45 | P06 | `gcd(x^2-1, x^2+2x+1)` | X+1 | ok | ✅ PASS |
| 46 | P07 | `gcd(x-1, x)` | 1 | ok | ✅ PASS |
| 47 | P08 | `roots(x^3-3x+2)` | 1(m2), -2(m1) | ok | ✅ PASS |
| 48 | P09 | `roots((x-1)(x+1)^2(x-2)^3)` | 1(1), -1(2), 2(3) | ok | ✅ PASS |
| 49 | P10 | `roots(x^2-5x+6)` | 3, 2 | ok | ✅ PASS |
| 50 | P11 | `roots(x^2-2x+1)` | 1 (m2) Δ=0 | ok | ✅ PASS |
| 51 | P12 | `roots(x^2+x+1)` | -0.5±0.866i approx | ok | ✅ PASS |
| 52 | P13 | `roots(x^2-2)` | ±1.41421356 approx | ok | ✅ PASS |
| 53 | P14 | `eval x^2+1 at 2/3` | 13/9 | ok | ✅ PASS |
| 54 | P15 | `remainder of 3x^3+5x^2-2x+1 on x-1` | 7 | ok | ✅ PASS |
| 55 | P16 | `parse x^3 - 1` | coeffs ok | ok | ✅ PASS |
| 56 | E09 | `2y+1` | error: استعمل الحرف x فقط كمتغير | استعمل الحرف x فقط كمتغير | ✅ PASS |
| 57 | E10 | `divmod by 0` | error: لا يمكن القسمة على كثيرة الحدود المعدومة | لا يمكن القسمة على كثيرة الحدود المعدومة | ✅ PASS |
| 58 | E11 | `(x^2+1)/(x-1) in expression` | error: ناتج القسمة ليس كثيرة حدود — القسمة غير تامة | ناتج القسمة ليس كثيرة حدود — القسمة غير تامة | ✅ PASS |
| 59 | E12 | `(x+1` | error: أغلق القوس | أغلق القوس | ✅ PASS |
| 60 | F01 | `1/3 + 1/6` | 1/2 | ok | ✅ PASS |
| 61 | F02 | `0.1 + 0.2` | 3/10 | ok | ✅ PASS |
| 62 | F03 | `2/3 * 9/4` | 3/2 | ok | ✅ PASS |
| 63 | F04 | `(1/2)/(3/4)` | 2/3 | ok | ✅ PASS |
| 64 | F05 | `2^10` | 1024 | ok | ✅ PASS |
| 65 | F06 | `5!/(3!*2!)` | 10 | ok | ✅ PASS |
| 66 | F07 | `1/3 - 1/3` | 0 | ok | ✅ PASS |
| 67 | F08 | `-2.75` | -11/4 | ok | ✅ PASS |
| 68 | F09 | `(2+3)(4+5)` | 45 | ok | ✅ PASS |
| 69 | F10 | `7^-2` | 1/49 | ok | ✅ PASS |
| 70 | E13 | `1/0` | error: القسمة على صفر غير معرّفة | القسمة على صفر غير معرّفة | ✅ PASS |
| 71 | E14 | `2^0.5` | error: في الوضع الدقيق يجب أن يكون الأس عدداً صحيحاً | في الوضع الدقيق يجب أن يكون الأس عدداً صحيحاً | ✅ PASS |
| 72 | E15 | `` | error: التعبير فارغ — اكتب عملياً أولاً | التعبير فارغ — اكتب عملياً أولاً | ✅ PASS |
| 73 | QF1 | `Q2: P+Q for 2X^3+5X-1 and -2X^3+X^2` | deg 2 | ok | ✅ PASS |
| 74 | QF2 | `Q6: A=(X^2+1)·2X + (-X+1)` | ok | ok | ✅ PASS |
| 75 | QF3 | `Q10: distinct=3, counted=6` | ok | ok | ✅ PASS |
| 76 | QF4 | `Q11: P=X^3-3X+2=(X-1)^2(X+2)` | ok | ok | ✅ PASS |
| 77 | QF5 | `Q18: F=(X^3-1)/(X^2-1) reduced=(X^2+X+1)/(X+1); 1 not root/pole` | ok | ok | ✅ PASS |
| 78 | QF6 | `Q19: (2X^2+1)=(X^2-1)·2+3 → E=2` | ok | ok | ✅ PASS |
| 79 | QF7 | `Q20: -X/(X^2+1)+(X+1)/(X^2+X+1) identity` | ok | ok | ✅ PASS |
| 80 | QF8 | `Q21/Q22 + flashcard: j=e^{2iπ/3}: j^3=1, 1+j+j²=0, conj(j)=j²` | ok | ok | ✅ PASS |
| 81 | QF9 | `Q15: X^2+1=(X-i)(X+i) over C` | ok | ok | ✅ PASS |
| 82 | QF10 | `Q16: X^3-1=(X-1)(X-j)(X-j̄) numeric` | ok | ok | ✅ PASS |
| 83 | QF11 | `Q21 ex: cube roots of 8 = 2, 2j, 2j̄` | ok | ok | ✅ PASS |
| 84 | QF12 | `Flashcard: X^5+1=(X+1)(X^2-2cos(π/5)X+1)(X^2-2cos(3π/5)X+1) numeric` | ok | ok | ✅ PASS |
| 85 | QF13 | `Q4: deg(P∘Q)=6 for P=X^2+1, Q=X^3 → X^{6}+1` | ok | ok | ✅ PASS |
| 86 | QF14 | `Q5: remainder A(1)=7 for 3X^3+5X^2-2X+1` | 7 | ok | ✅ PASS |
