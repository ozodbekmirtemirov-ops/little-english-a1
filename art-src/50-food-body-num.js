// ---- food -----------------------------------------------------------------
function glass(fill, lvl) {
  return shadow(50, 94, 22) + P('M28 18 L72 18 L66 88 Q50 92 34 88Z', '#EAF6FD') + Pf('M' + (30 + (18 - lvl) * 0.1) + ' ' + lvl + ' L' + (70 - (18 - lvl) * 0.1) + ' ' + lvl + ' L66 88 Q50 92 34 88Z', fill) + P('M28 18 L72 18 L66 88 Q50 92 34 88Z', 'none') + shine(36, 46, 2.5, 16);
}
W.milk = function () {
  return shadow(50, 96, 26) + P('M30 34 L50 16 L70 34 L70 92 L30 92Z', '#fff') + P('M30 34 L50 16 L70 34Z', '#5FB7E8') + R(42, 8, 16, 10, 2, '#5FB7E8') +
    R(30, 50, 40, 26, 0, '#DFF1FB', 0) + P('M30 34 L70 34', 'none') + T('MILK', 50, 68, 13, '#3E8EDE') + eyes(43, 57, 82, 2.4) + E(76, 80, 10, 7, '#fff', 2) + Pf('M74 72 q4 -6 6 0Z', '#fff');
};
W.water = function () { return glass('#7FCBF5', 34) + sparkle(80, 30, 1, '#7FCBF5') + Pf('M82 50 q-5 8 0 10 q5 -2 0 -10Z', '#5FB7E8') + eyes(43, 57, 62, 2.4) + smile(50, 68, 3, 2); };
W.bread = function () {
  return shadow(50, 92, 34) + P('M14 50 Q10 26 34 26 Q50 16 66 26 Q90 26 86 50 L82 84 Q50 92 18 84Z', '#E8A65A') + P('M22 50 Q20 36 34 36 Q50 28 66 36 Q80 36 78 50 L76 80 Q50 86 24 80Z', '#FFE3B3', 0) + eyes(42, 58, 56, 2.8) + smile(50, 62, 3, 2) + shine(30, 32, 8, 3, -15);
};
W.cheese = function () {
  return shadow(50, 90, 36) + P('M12 76 L12 48 L84 30 L88 76Z', '#FFD45C') + P('M12 48 L84 30 L60 22 Z', '#FFE58A') + Cf(30, 64, 6, '#F5BE33') + Cf(60, 56, 5, '#F5BE33') + Cf(72, 68, 4, '#F5BE33') + Cf(44, 50, 3, '#F5BE33') + P('M12 76 L12 48 L84 30 L88 76Z', 'none');
};
W.egg = function () {
  return shadow(50, 92, 32) + P('M14 60 Q8 44 22 40 Q30 28 46 34 Q60 22 74 34 Q92 34 88 54 Q94 72 76 78 Q60 90 40 82 Q16 82 14 60Z', '#fff') + C(52, 56, 15, '#FFC233') + shine(46, 50, 4, 2.5, -30) + eyes(47, 57, 56, 2.2) + smile(52, 60, 2.4, 1.8);
};
W.cake = function () {
  return shadow(50, 94, 36) + R(16, 50, 68, 38, 8, '#F7C9D6') + P('M16 58 Q24 66 32 58 Q40 66 50 58 Q60 66 68 58 Q76 66 84 58 L84 52 Q84 46 78 46 L22 46 Q16 46 16 52Z', '#fff') +
    R(46, 26, 8, 20, 2, '#5FB7E8') + Pf('M50 12 Q57 20 50 25 Q43 20 50 12Z', '#FFB347') + C(30, 44, 4, '#EF5350', 2) + C(70, 44, 4, '#EF5350', 2) + Rf(22, 72, 56, 4, 2, '#F28FA6');
};
W.juice = function () { return glass('#FFA53C', 30) + C(68, 20, 10, '#FFA53C') + Cf(68, 20, 7, '#FFD08A') + L(56, 6, 46, 50, 3.4, '#EF5350'); };
W.tea = function () {
  return shadow(50, 92, 32) + P('M30 6 Q24 14 30 22 M44 4 Q38 12 44 20', 'none', 2.2) + P('M16 40 L72 40 L66 78 Q44 88 22 78Z', '#fff') + P('M70 48 Q90 46 86 62 Q82 72 66 70', 'none', 4.5) +
    Ef(44, 42, 26, 4, '#B5793F') + E(44, 86, 34, 6, '#DFF1FB', 2) + Rf(22, 56, 46, 6, 0, '#5FB7E8', 0.6);
};
W.pizza = function () {
  return shadow(50, 92, 32) + P('M50 92 L14 22 Q50 6 86 22Z', '#FFD45C') + P('M14 22 Q50 6 86 22 L82 30 Q50 16 18 30Z', '#E8A65A') +
    C(46, 38, 6, '#E2483B', 2) + C(62, 46, 6, '#E2483B', 2) + C(50, 62, 5.5, '#E2483B', 2) + C(36, 50, 3, '#7CC36E', 1.6) + C(58, 30, 3, '#7CC36E', 1.6);
};
W.icecream = function () {
  return shadow(50, 96, 14) + P('M32 50 L50 94 L68 50Z', '#E8A65A') + L(38, 60, 60, 54, 1.6) + L(42, 72, 64, 58, 1.6) + L(34, 54, 54, 84, 1.6) +
    C(40, 44, 14, '#F7A8C8') + C(60, 44, 14, '#FFF0C2') + C(50, 30, 15, '#C8915E') + C(50, 14, 4, '#EF5350', 2) + shine(44, 24, 4, 2.5, -30) + eyes(44, 34, 2.2).slice(0, 0);
};
W.carrot = function () {
  return shadow(48, 94, 22) + P('M50 22 L42 6 L50 14 L54 2 L56 16 L66 8 L58 24Z', '#5FB35A') + P('M36 26 Q50 16 64 26 L52 92 Q48 96 46 90Z', '#FF8A2E') + P('M42 40 L50 40 M46 56 L54 56 M48 72 L54 72', 'none', 2) + eyes(44, 56, 32, 2.4);
};
W.soup = function () {
  return shadow(50, 94, 38) + P('M30 22 Q24 14 30 6 M50 22 Q44 14 50 6 M70 22 Q64 14 70 6', 'none', 2.2) + E(50, 46, 40, 10, '#F6A04D') + P('M10 46 Q12 86 50 88 Q88 86 90 46', '#5FB7E8') + E(50, 46, 40, 10, 'none') +
    C(36, 46, 4, '#7CC36E', 1.6) + C(56, 44, 3.4, '#FF8A2E', 1.6) + C(66, 48, 3, '#FFD45C', 1.6) + L(74, 40, 92, 14, 4) + shine(26, 62, 4, 8, 20);
};
W.rice = function () {
  var g = '', i; for (i = 0; i < 16; i++) g += E(24 + (i * 37) % 52, 36 + (i * 13) % 18, 3.4, 1.8, '#fff', 1.2);
  return shadow(50, 94, 38) + P('M24 40 Q50 6 76 40Z', '#fff') + g + P('M10 46 Q12 86 50 88 Q88 86 90 46Z', '#F28FA6') + E(50, 46, 40, 6, 'none') + L(70, 32, 94, 10, 3) + L(76, 36, 98, 16, 3) + kawaii(50, 64, 0.8);
};
W.biscuit = function () {
  return shadow(50, 92, 30) + C(50, 52, 32, '#E8A65A') + C(50, 52, 26, '#F2BE7A', 1.6) + Cf(38, 42, 3, '#8B5A33') + Cf(62, 40, 3, '#8B5A33') + Cf(50, 56, 3, '#8B5A33') + Cf(36, 64, 3, '#8B5A33') + Cf(64, 64, 3, '#8B5A33') + Cf(52, 30, 2.4, '#8B5A33') + Cf(30, 52, 2.4, '#8B5A33') + Cf(72, 52, 2.4, '#8B5A33');
};
W.chocolate = function () {
  var g = '', r, c; for (r = 0; r < 3; r++) for (c = 0; c < 2; c++) g += R(34 + c * 16, 26 + r * 16, 14, 14, 2, '#7A4A2A', 1.8) + Rf(36 + c * 16, 28 + r * 16, 10, 3, 1, '#A06A42');
  return shadow(50, 94, 30) + R(30, 22, 40, 52, 4, '#6B3E22') + g + P('M26 60 L74 60 L74 92 L26 92Z', '#EF5350') + T('CHOC', 50, 82, 11, '#fff') + P('M26 60 L34 54 L42 60 L50 54 L58 60 L66 54 L74 60', 'none', 2);
};
W.sandwich = function () {
  return shadow(50, 92, 38) + P('M10 66 L50 40 L90 66 L50 88Z', '#F2BE7A') + P('M10 60 L50 34 L90 60 L50 82Z', '#7CC36E', 2) + P('M10 56 L50 30 L90 56 L50 78Z', '#EF5350', 2) + P('M12 50 L50 26 L88 50 L50 74Z', '#FFE58A', 2) + P('M10 44 L50 18 L90 44 L50 68Z', '#F2BE7A') + Pf('M18 44 L50 24 L82 44 L50 62Z', '#FFE3B3');
};
W.honey = function () {
  return shadow(50, 94, 30) + P('M26 30 Q16 30 18 54 Q18 90 50 90 Q82 90 82 54 Q84 30 74 30Z', '#F5B026') + R(24, 18, 52, 14, 5, '#C8915E') + R(30, 46, 40, 26, 6, '#FFF4D2', 2) + T('HONEY', 50, 64, 10, '#C77A12') +
    Pf('M26 30 Q30 40 34 32 Q38 44 44 32 L26 32Z', '#F5B026') + G(E(0, 0, 7, 5, '#FFD45C', 2) + L(-2, -5, -2, 5, 2) + L(2, -5, 2, 5, 2) + E(-2, -7, 4, 3, '#DFF1FB', 1.5) + E(3, -7, 4, 3, '#DFF1FB', 1.5), 'translate(82 18)');
};
W.potato = function () {
  return shadow(50, 92, 34) + P('M18 52 Q14 28 42 26 Q66 20 80 36 Q92 54 76 72 Q58 88 34 80 Q18 74 18 52Z', '#D6A266') + Cf(34, 44, 1.8, '#9B6A3A') + Cf(66, 40, 1.8, '#9B6A3A') + Cf(70, 66, 1.8, '#9B6A3A') + Cf(30, 66, 1.8, '#9B6A3A') + kawaii(50, 54, 0.85);
};
W.tomato = function () {
  return shadow(50, 92, 30) + P('M50 26 C22 20 14 50 20 66 C28 88 72 88 80 66 C86 50 78 20 50 26Z', '#EF4A3C') + P('M50 30 L40 20 L48 24 L50 14 L52 24 L60 20 L58 30 Q50 34 50 30Z', '#5FB35A', 2) + shine(32, 42, 6, 4, -40) + kawaii(50, 58, 0.85);
};
W.cucumber = function () {
  return shadow(50, 90, 36) + G(R(-40, -14, 80, 28, 14, '#5DB043') + Rf(-30, -9, 50, 5, 3, '#8BD17C') + Cf(-20, 4, 1.6, '#3E8A33') + Cf(0, 6, 1.6, '#3E8A33') + Cf(20, 2, 1.6, '#3E8A33') + Cf(-10, -2, 1.6, '#3E8A33'), 'translate(46 50) rotate(-25)') +
    C(78, 74, 12, '#5DB043') + Cf(78, 74, 9, '#D9F2B0') + Cf(78, 74, 2, '#B5E37A') + eyes(40, 52, 50, 2.4);
};

// ---- body ------------------------------------------------------------------
function bigFace(extra, o) { o = o || {}; return shadow(50, 96, 26) + headFace({ hair: o.hair || '#8B4A2B', hs: o.hs || 'short', face: o.face, skin: o.skin }, 50, 52, 34) + (extra || ''); }
function pointer(x, y) { return G(Pf('M0 0 L-9 -6 L-6 0 L-9 6Z', '#EF5350') + P('M0 0 L-9 -6 L-6 0 L-9 6Z', 'none', 1.6) + L(-6, 0, -18, 0, 3, '#EF5350'), 'translate(' + x + ' ' + y + ')'); }
function ring(x, y, r) { return C(x, y, r, 'none', 3).replace('stroke="' + O + '"', 'stroke="#EF5350"'); }
W.head = function () { return bigFace(ring(50, 50, 42)); };
W.face = function () { return bigFace('', { face: 'open' }) + sparkle(90, 16, 1.2) + sparkle(10, 22, 1); };
W.hair = function () { return shadow(50, 96, 26) + headFace({ hair: '#E8A23A', hs: 'curly' }, 50, 56, 28) + ring(50, 30, 24) + sparkle(84, 16, 1.2); };
W.eye = function () {
  return shadow(50, 90, 30) + P('M8 52 Q50 8 92 52 Q50 96 8 52Z', '#fff') + C(50, 52, 18, '#5FB7E8') + Cf(50, 52, 9, O) + Cf(55, 47, 4, '#fff') + P('M20 30 L14 22 M36 20 L34 10 M50 17 L50 7 M64 20 L66 10 M80 30 L86 22', 'none', 2.6);
};
W.ear = function () { return shadow(50, 94, 22) + P('M36 20 Q72 6 74 44 Q76 64 60 72 Q56 90 42 86 Q34 82 38 74', SKIN) + P('M48 34 Q62 28 62 44 Q62 54 54 58 Q50 62 52 68', 'none', 2.4) + P('M84 40 Q90 50 84 60 M90 34 Q100 50 90 66', 'none', 2); };
W.nose = function () { return bigFace(ring(50, 60, 12) + Ef(50, 62, 5, 3, '#E8B48C')); };
W.mouth = function () {
  return shadow(50, 90, 30) + P('M12 50 Q50 18 88 50 Q50 96 12 50Z', '#E2576A') + P('M20 52 Q50 44 80 52 Q50 84 20 52Z', '#8B2B3B', 2) + R(32, 46, 36, 9, 3, '#fff', 2) + E(50, 72, 14, 7, '#F28FA6', 0) + L(41, 46, 41, 55, 1.4) + L(50, 46, 50, 55, 1.4) + L(59, 46, 59, 55, 1.4);
};
W.teeth = function () {
  return shadow(50, 90, 30) + P('M14 40 Q50 22 86 40 Q90 72 50 78 Q10 72 14 40Z', '#E2576A') + R(24, 34, 52, 16, 6, '#fff') + L(37, 34, 37, 50, 1.6) + L(50, 34, 50, 50, 1.6) + L(63, 34, 63, 50, 1.6) +
    R(28, 56, 44, 12, 5, '#fff') + L(42, 56, 42, 68, 1.6) + L(58, 56, 58, 68, 1.6) + sparkle(82, 20, 1.3, '#7FCBF5') + sparkle(18, 18, 1, '#7FCBF5');
};
function handShape(col) { return P('M30 92 L30 56 Q30 50 26 46 L14 34 Q10 28 16 26 Q20 24 26 30 L32 38 L32 18 Q32 12 37 12 Q42 12 42 18 L42 40 L43 12 Q43 6 48 6 Q53 6 53 12 L53 40 L55 16 Q55 10 60 10 Q65 10 65 16 L64 42 L67 24 Q67 18 72 18 Q77 18 77 24 L74 60 Q72 74 66 80 L66 92Z', col || SKIN); }
W.hand = function () { return shadow(48, 96, 24) + handShape() + P('M38 70 Q48 76 58 70', 'none', 2); };
W.finger = function () { return shadow(50, 96, 22) + P('M34 92 L34 62 Q28 56 32 50 Q38 46 44 52 L44 14 Q44 6 51 6 Q58 6 58 14 L58 50 Q66 46 70 52 Q74 58 68 64 L66 92Z', SKIN) + E(51, 16, 4, 5, '#FFF0E6', 1.6) + ring(51, 22, 15); };
W.thumb = function () { return shadow(50, 96, 26) + P('M24 92 L24 54 Q24 46 32 44 L44 42 L46 18 Q46 8 55 8 Q64 10 62 22 L60 44 L74 44 Q84 46 82 56 L80 84 Q78 92 70 92Z', SKIN) + P('M60 44 L74 44 M58 58 L80 58 M58 70 L80 70', 'none', 2) + E(54, 18, 5, 6, '#FFF0E6', 1.6) + sparkle(84, 18, 1.3); };
W.foot = function () { return shadow(50, 92, 36) + P('M22 20 L46 20 L48 60 Q60 62 76 66 Q90 70 88 82 Q86 90 74 90 L26 90 Q16 90 16 78Z', SKIN) + C(78, 68, 4, '#FFF0E6', 1.6) + C(68, 64, 3.4, '#FFF0E6', 1.6) + C(60, 62, 3, '#FFF0E6', 1.6); };
W.toes = function () { return shadow(50, 92, 36) + P('M10 80 Q10 50 40 50 L74 50 Q92 50 92 68 Q92 84 76 86 L20 88 Q10 88 10 80Z', SKIN) + C(84, 54, 7, SKIN, 2) + C(72, 46, 6, SKIN, 2) + C(61, 44, 5.5, SKIN, 2) + C(51, 44, 5, SKIN, 2) + C(42, 46, 4.5, SKIN, 2) + ring(64, 48, 26); };
W.leg = function () { return shadow(50, 96, 26) + P('M36 6 L60 6 L60 56 Q60 66 56 74 L58 84 Q78 82 82 90 L82 94 L36 94 L38 70 Q34 60 36 50Z', SKIN) + R(32, 4, 32, 18, 4, '#3E6FB0') + P('M36 94 L82 94 Q80 84 58 84 L38 84Z', '#EF5350') + E(50, 58, 6, 4, '#FFE3D0', 0); };
W.arm = function () { return shadow(50, 96, 30) + P('M12 30 Q30 24 46 34 L60 46 Q66 34 74 30 Q80 24 86 30 Q90 36 84 44 L78 58 Q70 70 58 64 L40 52 Q24 46 14 46Z', SKIN) + R(4, 26, 18, 22, 6, '#F6A04D') + P('M66 40 Q72 40 74 48', 'none', 2); };
W.knee = function () { return shadow(50, 96, 26) + P('M20 10 L46 10 Q66 30 70 50 L74 92 L52 92 L48 62 Q40 46 22 36Z', SKIN) + R(14, 6, 36, 14, 4, '#3E6FB0') + C(56, 52, 9, '#FFE3D0', 0) + ring(56, 50, 14) + E(62, 92, 18, 5, '#EF5350'); };
W.tummy = function () { return shadow(50, 96, 26) + E(50, 58, 32, 34, SKIN) + Cf(50, 62, 2.6, '#C98B6A') + P('M44 62 Q50 68 56 62', 'none', 0) + R(18, 76, 64, 16, 8, '#3E6FB0') + P('M18 34 Q50 22 82 34 L82 44 Q50 34 18 44Z', '#F6A04D') + P(heartPath(50, 52, 0.3), '#F28FA6', 1.4); };
W.neck = function () { return shadow(50, 96, 26) + P('M14 96 Q14 74 34 70 L38 52 L62 52 L66 70 Q86 74 86 96Z', '#7CC36E') + R(38, 40, 24, 34, 8, SKIN) + headFace({ hair: '#8B4A2B', hs: 'short' }, 50, 30, 20) + ring(50, 58, 15); };
W.shoulders = function () { return shadow(50, 96, 30) + P('M8 94 Q6 62 30 58 L42 54 L58 54 L70 58 Q94 62 92 94Z', '#B48CE0') + R(43, 44, 14, 14, 4, SKIN) + headFace({ hair: '#E8A23A', hs: 'short' }, 50, 30, 18) + ring(24, 66, 12) + ring(76, 66, 12); };
W.chin = function () { return bigFace(ring(50, 82, 10)); };

// ---- numbers ----------------------------------------------------------------
var NUMCOL = ['#EF5350', '#F6A04D', '#F3C64B', '#7CC36E', '#5FB7E8', '#9B6FD0', '#F28FA6', '#6CC5D6', '#EE7F6B', '#8A9BE8'];
function numArt(n) {
  var col = NUMCOL[(n - 1) % 10], dots = '', i;
  var cols = n <= 5 ? n : (n <= 10 ? 5 : 10), rows = Math.ceil(n / cols), sz = n <= 10 ? 7 : 4.4, gap = n <= 10 ? 16 : 8.6;
  var y0 = 82 - (rows - 1) * gap * 0.5;
  for (i = 0; i < n; i++) {
    var c = i % cols, r = Math.floor(i / cols);
    var inRow = Math.min(cols, n - r * cols); var x = 50 + (c - (inRow - 1) / 2) * gap, y = y0 + r * gap;
    dots += Pf(star5(x, y, sz, sz * 0.45), (n > 10 && i >= 10) ? '#F6A04D' : '#FFD45C') + P(star5(x, y, sz, sz * 0.45), 'none', 1.4);
  }
  var fs = n >= 10 ? 46 : 56;
  return R(10, 6, 80, 62, 18, col, 2.6) + shine(26, 14, 10, 3, -10) + T(String(n), 50, n >= 10 ? 54 : 58, fs, '#fff', 4) + dots;
}
['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'].forEach(function (nm, i) {
  W[nm] = function () { return numArt(i + 1); };
});
