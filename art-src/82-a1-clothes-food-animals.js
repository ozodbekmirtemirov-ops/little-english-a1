// ===== Clothes Castle ==========================================================
function tee(col, sleeve) { return P('M30 18 L42 14 Q50 22 58 14 L70 18 L90 34 L80 46 L72 40 L72 90 L28 90 L28 40 L20 46 L10 34Z', col) + P('M42 14 Q50 24 58 14', 'none', 2.4) + (sleeve || ''); }
function hanger() { return S('M50 14 L50 8 Q50 4 54 4 Q58 4 58 8', O, 2.4) + P('M50 14 L20 26 L80 26Z', 'none', 2.4); }
W.tshirt = function () { return shadow(50, 96, 32) + tee('#EF5350') + P(star5(50, 56, 12, 5), '#FFD45C', 2) + shine(36, 30, 6, 3); };
W.shirt = function () {
  var b = '', i; for (i = 0; i < 5; i++) b += Cf(50, 34 + i * 12, 1.8, O);
  return shadow(50, 96, 32) + tee('#fff') + P('M40 14 L50 30 L44 34 L36 20Z', '#fff') + P('M60 14 L50 30 L56 34 L64 20Z', '#fff') + L(50, 30, 50, 90, 1.6) + b + R(30, 44, 12, 10, 2, 'none', 1.6) + S('M10 34 L20 46 M90 34 L80 46', '#5FB7E8', 0) + R(10, 30, 0, 0, 0, 'none', 0) + Rf(72, 40, 0, 0, 0, '#fff').slice(0, 0) + shine(36, 26, 5, 2);
};
W.trousers = function () { return shadow(50, 96, 26) + P('M28 10 L72 10 L76 92 L56 92 L50 36 L44 92 L24 92Z', '#8A6A4A') + R(28, 10, 44, 8, 2, '#6E5236') + L(50, 18, 50, 36, 1.8) + S('M34 24 Q38 28 42 24 M58 24 Q62 28 66 24', O, 1.6); };
W.jeans = function () {
  return shadow(50, 96, 26) + P('M28 10 L72 10 L76 92 L56 92 L50 36 L44 92 L24 92Z', '#3E6FB0') + R(28, 10, 44, 8, 2, '#335C94') + Cf(50, 14, 2, '#FFD45C') +
    S('M32 18 Q36 30 46 28 M68 18 Q64 30 54 28', '#F3C64B', 1.6) + S('M30 88 L46 88 M54 88 L74 88 M48 38 L44 86 M52 38 L56 86', '#F3C64B', 1.2) + R(30, 40, 12, 12, 2, 'none', 1.4).replace('stroke="' + O + '"', 'stroke="#F3C64B"');
};
W.skirt = function () { return shadow(50, 96, 34) + R(30, 18, 40, 10, 3, '#9B6FD0') + P('M30 28 L70 28 L88 84 Q50 92 12 84Z', '#B48CE0') + S('M40 30 L32 86 M50 30 L50 88 M60 30 L68 86', '#9B6FD0', 2) + Cf(30, 60, 3, '#fff') + Cf(66, 70, 3, '#fff') + Cf(50, 50, 3, '#fff'); };
W.dress = function () { return shadow(50, 96, 34) + P('M36 10 L44 10 Q50 18 56 10 L64 10 L66 36 L86 88 Q50 96 14 88 L34 36Z', '#F28FA6') + R(34, 34, 32, 7, 3, '#fff') + P(heartPath(50, 64, 0.35), '#fff', 1.6) + Cf(30, 76, 2.6, '#fff') + Cf(70, 76, 2.6, '#fff') + Cf(42, 52, 2, '#fff') + Cf(60, 50, 2, '#fff'); };
W.jacket = function () { return shadow(50, 96, 32) + tee('#5FB7E8') + P('M42 14 L50 26 L58 14', '#3E8EDE', 2) + L(50, 26, 50, 90, 2.6) + R(30, 56, 14, 12, 3, '#3E8EDE', 1.8) + R(56, 56, 14, 12, 3, '#3E8EDE', 1.8) + R(48, 30, 4, 6, 1, '#C3C9D3', 1.4) + Rf(28, 84, 44, 6, 0, '#3E8EDE'); };
W.jumper = function () {
  var k = '', i, j; for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) k += P('M' + (34 + i * 9) + ' ' + (48 + j * 12) + ' l3 4 l3 -4', 'none', 1.4).replace('stroke="' + O + '"', 'stroke="#fff"');
  return shadow(50, 96, 32) + tee('#7CC36E') + Rf(28, 84, 44, 6, 0, '#5DB043') + Rf(10, 34, 0, 0, 0, '#fff') + R(40, 12, 20, 6, 3, '#5DB043', 2) + k + S('M14 40 L20 46 M86 40 L80 46', '#5DB043', 4);
};
W.shorts = function () { return shadow(50, 96, 30) + P('M22 24 L78 24 L86 70 L58 74 L50 46 L42 74 L14 70Z', '#F6A04D') + R(22, 20, 56, 9, 3, '#E08A35') + S('M44 24 L44 32 M56 24 L56 32', O, 1.8) + S('M22 64 L40 66 M60 66 L78 64', '#fff', 2); };
W.socks = function () {
  var one = P('M0 0 L18 0 L18 36 Q18 42 24 46 L34 52 Q40 58 34 64 Q30 68 22 64 L2 52 Q-2 48 0 40Z', '#fff') + Rf(0, 0, 18, 8, 0, '#EF5350') + Rf(0, 14, 18, 4, 0, '#EF5350') + R(0, 0, 18, 8, 2, 'none', 2);
  return shadow(50, 96, 34) + G(one, 'translate(18 18)') + G(one, 'translate(46 26)');
};
W.shoes = function () {
  var one = P('M0 30 L0 12 Q0 6 8 6 L20 6 Q26 18 40 22 L52 26 Q58 30 56 36 L4 36 Q0 36 0 30Z', '#5C4A42') + R(-2, 34, 60, 5, 2, '#3B2F2A') + shine(12, 12, 4, 2);
  return shadow(50, 92, 44) + G(one, 'translate(4 46) scale(.8)') + G(one, 'translate(46 50) scale(.8)') + Cf(14, 54, 1.5, '#FFD45C');
};
W.trainers = function () {
  var one = P('M0 30 L2 10 Q4 4 12 6 L22 8 Q28 20 42 22 L54 26 Q60 30 58 36 L2 36 Q-2 36 0 30Z', '#fff') + R(-2, 32, 62, 7, 3, '#EF5350') + S('M14 12 L24 18 M12 18 L22 22', O, 1.6) + P('M30 26 Q38 24 46 30', 'none', 2).replace('stroke="' + O + '"', 'stroke="#5FB7E8"');
  return shadow(50, 92, 44) + G(one, 'translate(2 30) scale(.82)') + G(one, 'translate(44 50) scale(.82)');
};
W.cap = function () { return shadow(50, 92, 36) + P('M18 60 Q18 22 52 22 Q84 22 84 58Z', '#5FB7E8') + P('M18 58 Q50 54 84 58 L96 70 Q60 64 18 68Z', '#3E8EDE') + C(52, 24, 4, '#FFD45C', 2) + S('M36 28 Q38 44 36 58 M66 26 Q70 42 68 58', '#3E8EDE', 1.8) + P(star5(52, 42, 7, 3), '#FFD45C', 1.6); };
W.belt = function () { return shadow(50, 92, 44) + R(4, 42, 92, 16, 4, '#8B5E3C') + R(36, 36, 24, 28, 4, '#FFD45C') + Rf(42, 42, 12, 16, 2, '#8B5E3C') + R(42, 42, 12, 16, 2, 'none', 2) + L(48, 50, 64, 50, 3) + Cf(74, 50, 2, O) + Cf(84, 50, 2, O); };
W.pyjamas = function () {
  var st2 = Pf(star5(40, 44, 4, 1.8), '#FFD45C') + Pf(star5(60, 54, 4, 1.8), '#FFD45C') + Pf(star5(44, 64, 4, 1.8), '#FFD45C');
  return shadow(50, 96, 32) + G(tee('#8A9BE8') + st2, 'translate(0 -6) scale(.72) translate(19 6)') + G(P('M28 10 L72 10 L76 92 L56 92 L50 36 L44 92 L24 92Z', '#8A9BE8') + Pf(star5(36, 50, 4, 1.8), '#FFD45C') + Pf(star5(64, 64, 4, 1.8), '#FFD45C'), 'translate(20 44) scale(.6)') +
    G(W.moon(), 'translate(70 4) scale(.24)');
};
W.uniform = function () {
  return shadow(50, 96, 32) + tee('#2E4E8A') + P('M42 14 L50 30 L58 14Z', '#fff') + P('M48 22 L52 22 L54 50 L50 56 L46 50Z', '#EF5350') + R(58, 40, 10, 12, 2, '#FFD45C', 1.6) + P(star5(63, 46, 3.4, 1.4), '#2E4E8A', 1) + L(42, 60, 42, 88, 1.4).replace('stroke="' + O + '"', 'stroke="#1E3A6E"');
};
W.raincoat = function () {
  return shadow(50, 96, 32) + P('M34 18 Q34 4 50 4 Q66 4 66 18 L68 28 L88 40 L80 52 L72 46 L74 92 L26 92 L28 46 L20 52 L12 40 L32 28Z', '#FFD45C') + P('M38 18 Q38 10 50 10 Q62 10 62 18 L58 24 L42 24Z', '#F3C64B', 2) +
    L(50, 24, 50, 92, 2) + Cf(54, 40, 2, O) + Cf(54, 56, 2, O) + Cf(54, 72, 2, O) + drops([10, 88], 60, '#5FB7E8') + drops([16, 92], 16, '#5FB7E8');
};
W.sandals = function () {
  var one = E(0, 0, 13, 32, '#F2D38A') + S('M-11 -10 L11 -6 M-11 6 L11 10', '#EF5350', 5) + S('M-11 -10 L11 -6 M-11 6 L11 10', O, 0) + C(0, -20, 2, '#fff', 1.4);
  return shadow(50, 94, 40) + G(one, 'translate(32 54) rotate(-8)') + G(one, 'translate(68 54) rotate(8)') + S('M24 42 L42 46 M24 58 L42 62 M58 46 L76 42 M58 62 L76 58', O, 1.4);
};
W.slippers = function () {
  var one = P('M0 0 Q0 -30 16 -30 Q32 -30 32 0 Q32 14 16 14 Q0 14 0 0Z', '#F7A8C4') + P('M2 -6 Q16 -14 30 -6 L30 4 Q16 10 2 4Z', '#fff') + E(8, -34, 4, 10, '#fff', 2) + E(24, -34, 4, 10, '#fff', 2) + eyes(12, 20, -18, 1.8) + Cf(16, -14, 1.6, '#F28FA6');
  return shadow(50, 94, 40) + G(one, 'translate(14 74)') + G(one, 'translate(54 78)');
};
W.tracksuit = function () {
  return shadow(50, 96, 30) + G(tee('#EF5350') + L(50, 14, 50, 90, 2.4) + S('M12 36 L22 48 M88 36 L78 48', '#fff', 3), 'translate(6 0) scale(.62) translate(-2 0)') +
    G(P('M28 10 L72 10 L76 92 L56 92 L50 36 L44 92 L24 92Z', '#EF5350') + S('M30 14 L26 90 M70 14 L74 90', '#fff', 3), 'translate(42 30) scale(.62)');
};

// ===== Food Market ==============================================================
function plateA(x, y, s, inner) { return G(E(0, 0, 40, 14, '#fff') + E(0, 0, 30, 9, '#EAF6FD', 1.6) + (inner || ''), 'translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')'); }
function egg(x, y, s) { return G(P('M-14 0 Q-16 -12 -4 -12 Q6 -16 12 -8 Q18 2 8 6 Q-10 10 -14 0Z', '#fff', 2) + C(0, -3, 5, '#FFC93C', 1.8), 'translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')'); }
function toast(x, y, s) { return G(P('M-12 10 L-12 -6 Q-14 -14 -6 -14 L6 -14 Q14 -14 12 -6 L12 10Z', '#E9B97A', 2) + Rf(-9, -10, 18, 18, 3, '#F6D7A0'), 'translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')'); }
W.breakfast = function () { return Rf(4, 4, 92, 92, 18, '#FFF4D2') + sunArt(78, 22, 8, false) + Pf('M4 42 Q50 30 96 42 L96 96 L4 96Z', '#FFE8B0', 0.6) + plateA(42, 66, 0.9, egg(-8, 0, 0.9) + toast(16, -2, 0.8)) + R(70, 54, 18, 20, 4, '#fff') + Rf(72, 56, 14, 6, 0, '#C8915E') + P('M88 58 Q96 60 92 68 L88 68', 'none', 2) + S('M76 50 q2 -6 0 -10 M82 50 q2 -6 0 -10', '#B7C4D8', 1.8) + R(4, 4, 92, 92, 18, 'none'); };
W.lunch = function () { return Rf(4, 4, 92, 92, 18, '#E3F5DA') + sunArt(50, 18, 7, false) + plateA(50, 66, 1, G(W.sandwich(), 'translate(-40 -50) scale(.5)') + E(18, -2, 8, 5, '#EF5350', 1.6)) + G(W.clock(), 'translate(70 4) scale(.22)') + R(4, 4, 92, 92, 18, 'none'); };
W.dinner = function () { return Rf(4, 4, 92, 92, 18, '#3E4A7A') + G(W.moon(), 'translate(66 4) scale(.26)') + sparkle(20, 18, 1) + sparkle(40, 10, 0.7) + R(8, 70, 84, 22, 4, '#C8915E') + plateA(48, 66, 1, P('M-18 2 Q-22 -12 -8 -12 L6 -10 Q14 -6 10 4 Q0 8 -18 2Z', '#C9773E', 2) + C(16, -2, 5, '#7CC36E', 1.6) + C(22, 2, 4, '#F6A04D', 1.6)) + R(14, 36, 6, 24, 2, '#fff') + Pf('M17 36 Q13 28 17 24 Q21 28 17 36Z', '#FFC93C') + R(4, 4, 92, 92, 18, 'none'); };
W.meat = function () { return shadow(50, 92, 36) + P('M24 30 Q40 10 64 20 Q86 30 80 54 Q74 78 48 78 Q20 76 18 54 Q16 40 24 30Z', '#C9534A') + P('M30 36 Q44 24 62 30 Q76 38 72 54 Q66 70 48 70 Q28 68 26 54Z', '#E57373', 0) + S('M36 40 Q50 50 64 44 M34 56 Q48 62 62 58', '#fff', 3) + C(68, 30, 5, '#fff', 2) + shine(36, 32, 6, 3, -30); };
W.salad = function () { return shadow(50, 94, 38) + leaf(30, 52, 22, -60, '#7CC36E') + leaf(50, 50, 24, -100, '#5DB043') + leaf(66, 54, 22, -130, '#8BD17C') + C(40, 50, 6, '#EF5350', 2) + C(62, 46, 5, '#EF5350', 2) + E(52, 54, 6, 3, '#E8F5C8', 1.6) + P('M10 56 L90 56 Q86 88 50 90 Q14 88 10 56Z', '#fff') + S('M18 66 Q50 72 82 66', '#5FB7E8', 2) + shine(26, 70, 5, 2); };
W.pasta = function () { var n = '', i; for (i = 0; i < 6; i++) n += S('M' + (26 + i * 8) + ' 62 Q' + (20 + i * 9) + ' 46 ' + (32 + i * 6) + ' 40 Q' + (44 + i * 4) + ' 36 ' + (40 + i * 6) + ' 56', '#F3C64B', 3); return shadow(50, 94, 40) + E(50, 66, 40, 16, '#fff') + E(50, 64, 30, 10, '#EAF6FD', 1.6) + n + C(48, 46, 7, '#EF5350', 2) + C(60, 52, 5, '#C9534A', 1.8) + leaf(42, 42, 8, -40, '#7CC36E') + L(74, 18, 66, 60, 3) + P('M70 14 L78 22', 'none', 2); };
W.pizza_a1 = function () { return shadow(50, 94, 36) + P('M16 50 Q16 26 50 26 Q84 26 84 50Z', '#E9A55A') + Cf(36, 38, 1.4, '#fff') + Cf(50, 34, 1.4, '#fff') + Cf(62, 40, 1.4, '#fff') + R(12, 50, 76, 8, 4, '#7CC36E') + R(14, 56, 72, 10, 3, '#8B4A2B') + P('M12 66 L88 66 L80 72 L20 72Z', '#FFC93C', 2) + R(14, 70, 72, 6, 3, '#EF5350') + P('M16 76 L84 76 Q84 90 50 90 Q16 90 16 76Z', '#E9A55A') + shine(36, 32, 8, 3); };
W.chips = function () { var f = '', i; for (i = 0; i < 7; i++) f += R(26 + i * 7, 12 + (i % 3) * 5, 6, 40, 2, '#FFD45C', 1.8); return shadow(50, 96, 30) + f + P('M20 40 L80 40 L72 92 L28 92Z', '#EF5350') + P(star5(50, 66, 9, 4), '#FFD45C', 1.8) + shine(32, 52, 3, 8); };
W.sausage = function () { return shadow(50, 92, 40) + G(R(-38, -11, 76, 22, 11, '#C9534A') + S('M-22 -6 Q-18 0 -22 6 M-4 -6 Q0 0 -4 6 M14 -6 Q18 0 14 6', '#E57373', 2) + shine(-16, -6, 10, 2) + Cf(-39, 0, 3, '#A63D35') + Cf(39, 0, 3, '#A63D35'), 'translate(50 46) rotate(-12)') + L(78, 70, 64, 88, 3) + P('M78 62 L74 72 M82 64 L78 74 M86 66 L82 76', 'none', 2); };
W.yoghurt = function () { return shadow(50, 96, 26) + P('M28 30 L72 30 L66 90 L34 90Z', '#fff') + R(24, 22, 52, 10, 3, '#F28FA6') + Rf(30, 50, 40, 20, 0, '#F7C3D3') + G(W.strawberry(), 'translate(38 46) scale(.24)') + L(66, 10, 56, 34, 3) + E(68, 8, 4, 6, '#C3C9D3', 2); };
W.cereal = function () { var f = '', i; for (i = 0; i < 9; i++) f += E(26 + (i % 5) * 12, 48 + Math.floor(i / 5) * 6, 4.5, 3, '#F3C64B', 1.4); return shadow(50, 94, 40) + R(56, 8, 34, 50, 3, '#EF5350') + T('CORN', 73, 26, 8, '#fff') + T('FLAKES', 73, 36, 6.5, '#FFD45C') + E(73, 46, 7, 4, '#F3C64B', 1.4) + f + P('M10 52 L90 52 Q86 88 50 90 Q14 88 10 52Z', '#5FB7E8') + Ef(50, 54, 38, 4, '#fff') + shine(24, 66, 5, 2); };
W.butter = function () { return shadow(50, 92, 40) + E(50, 70, 40, 12, '#fff') + P('M24 54 L64 46 L80 56 L40 66Z', '#FFE58A') + P('M24 54 L40 66 L40 76 L24 64Z', '#F3C64B') + P('M40 66 L80 56 L80 66 L40 76Z', '#FFD45C') + L(64, 22, 46, 54, 3) + R(60, 14, 10, 14, 3, '#C3C9D3', 1.8); };
W.jam = function () { return shadow(50, 96, 28) + R(26, 24, 48, 66, 10, '#C0394B') + R(22, 14, 56, 14, 4, '#fff') + Pf('M22 22 L30 28 L38 22 L46 28 L54 22 L62 28 L70 22 L78 28 L78 28 L22 28Z', '#EF5350') + R(32, 44, 36, 30, 4, '#fff', 2) + G(W.strawberry(), 'translate(36 42) scale(.28)') + shine(30, 38, 3, 10); };
W.coffee = function () { return shadow(50, 94, 34) + E(50, 84, 32, 8, '#fff') + P('M24 40 L76 40 L70 80 Q50 88 30 80Z', '#fff') + E(50, 40, 26, 6, '#8B5E3C') + P('M76 48 Q90 48 88 60 Q86 70 72 68', 'none', 4) + S('M40 30 q4 -8 0 -16 M52 30 q4 -8 0 -16 M64 30 q4 -8 0 -16', '#B7C4D8', 2.4) + P(heartPath(50, 40, 0.18), '#E9B97A', 1); };
W.lemonade = function () { return glass('#FFF08A', 30) + Rf(34, 40, 8, 8, 2, '#fff', 0.8) + Rf(54, 52, 8, 8, 2, '#fff', 0.8) + G(C(0, 0, 11, '#FFE14D') + C(0, 0, 7, '#FFF5B0', 1.4) + L(-7, 0, 7, 0, 1.2) + L(0, -7, 0, 7, 1.2), 'translate(72 18)') + L(56, 6, 46, 60, 3).replace('stroke="' + O + '"', 'stroke="#EF5350"'); };
W.vegetables = function () { return shadow(50, 94, 42) + G(W.carrot(), 'translate(-6 10) scale(.6) rotate(-10 50 50)') + G(W.tomato(), 'translate(40 40) scale(.5)') + C(64, 30, 10, '#5DB043') + C(74, 26, 8, '#5DB043') + C(70, 38, 8, '#5DB043') + R(66, 38, 6, 20, 2, '#8BD17C') + G(W.cucumber(), 'translate(10 50) scale(.45)'); };
W.sugar = function () { return shadow(50, 94, 40) + P('M10 56 L90 56 Q86 88 50 90 Q14 88 10 56Z', '#B48CE0') + G(R(0, 0, 16, 16, 2, '#fff') + P('M0 0 L6 -5 L22 -5 L16 0Z', '#F2F2F2') + P('M16 0 L22 -5 L22 11 L16 16Z', '#E6E6E6'), 'translate(24 38)') + G(R(0, 0, 16, 16, 2, '#fff') + P('M0 0 L6 -5 L22 -5 L16 0Z', '#F2F2F2') + P('M16 0 L22 -5 L22 11 L16 16Z', '#E6E6E6'), 'translate(46 34)') + G(R(0, 0, 14, 14, 2, '#fff'), 'translate(66 22) rotate(20)') + sparkle(80, 14, 0.8, '#fff') + S('M80 14 l0 0', O, 0); };
W.salt = function () { return shadow(50, 96, 24) + P('M32 32 Q32 18 50 18 Q68 18 68 32Z', '#C3C9D3') + P('M30 32 L70 32 L66 90 L34 90Z', '#fff') + Cf(44, 24, 1.6, O) + Cf(50, 22, 1.6, O) + Cf(56, 24, 1.6, O) + T('S', 50, 72, 26, '#5FB7E8') + Cf(70, 12, 1.5, '#B7C4D8') + Cf(78, 8, 1.2, '#B7C4D8') + Cf(74, 18, 1.2, '#B7C4D8'); };
W.onion = function () { return shadow(50, 94, 28) + P('M50 14 Q52 22 60 28 Q82 40 80 64 Q76 88 50 88 Q24 88 20 64 Q18 40 40 28 Q48 22 50 14Z', '#C98AD6') + S('M50 30 Q36 50 42 84 M50 30 Q64 50 58 84 M50 30 L50 86', '#A863B8', 1.6) + S('M44 88 L42 96 M50 88 L50 97 M56 88 L58 96', '#E9D2A0', 2) + leaf(50, 14, 14, -100, '#7CC36E') + shine(36, 50, 4, 9, 10); };
W.pancakes = function () { var p = '', i; for (i = 0; i < 4; i++) p += E(50, 72 - i * 10, 34, 9, '#E9B97A'); return shadow(50, 94, 40) + E(50, 80, 40, 10, '#fff') + p + Pf('M22 40 Q50 30 78 40 Q74 50 68 46 Q66 58 60 50 Q50 54 44 48 Q36 56 34 46 Q26 50 22 40Z', '#C9773E') + R(42, 26, 16, 10, 2, '#FFE58A') + shine(36, 40, 6, 2); };

// ===== Wild Animal Park =========================================================
W.zebra = function () {
  return shadow(50, 94, 26) + E(30, 28, 7, 13, '#fff') + E(70, 28, 7, 13, '#fff') + P('M34 18 L66 18 L66 34 Q50 26 34 34Z', '#3B2F2A', 0).replace(/fill="[^"]*"/, 'fill="#3B2F2A"') +
    P('M28 40 Q28 20 50 20 Q72 20 72 40 L68 78 Q50 92 32 78Z', '#fff') + S('M30 34 L42 38 M70 34 L58 38 M30 48 L42 50 M70 48 L58 50 M34 62 L44 62 M66 62 L56 62 M44 24 L48 34 M56 24 L52 34', O, 3.4) +
    E(50, 78, 16, 10, '#C9C2D6') + Cf(44, 78, 2, O) + Cf(56, 78, 2, O) + eyes(40, 60, 46, 3.6) + P('M44 84 Q50 88 56 84', 'none', 2) + Pf('M42 12 L46 22 L50 14 L54 22 L58 12 L54 6 L46 6Z', O);
};
W.kangaroo = function () {
  return shadow(50, 96, 30) + P('M20 90 Q8 70 26 66', 'none', 6) + P('M24 92 Q24 60 40 50 Q46 30 52 26 L58 10 L62 24 L66 10 L68 26 Q80 30 78 42 Q76 48 66 46 L62 60 Q72 74 62 92Z', '#C9915E') +
    E(52, 70, 10, 12, '#E9C8A0', 2) + headFace({ hs: 'bald', hair: '#C9915E', skin: '#E9C8A0', face: 'none' }, 54, 66, 6).slice(0, 0) + C(54, 62, 6, '#E9C8A0', 1.8) + Cf(52, 61, 1, O) + Cf(56, 61, 1, O) + Cf(54, 64, 0.9, O) +
    Cf(68, 34, 2.4, O) + Cf(78, 40, 1.8, O) + P('M48 52 L40 60 M54 52 L48 62', 'none', 3) + P('M30 92 L46 92 M50 92 L66 92', 'none', 4);
};
W.crocodile = function () {
  var t = '', i; for (i = 0; i < 6; i++) t += P('M' + (30 + i * 9) + ' 32 l3 -7 l3 7', '#5DB043', 1.6);
  return shadow(50, 90, 44) + t + P('M4 52 Q10 34 30 32 L84 30 Q96 32 94 42 Q92 50 82 50 L60 52 Q70 60 84 58 Q96 60 92 68 Q86 74 70 72 L30 70 Q10 70 4 52Z', '#7CC36E') +
    PL('62,52 66,56 70,52 74,56 78,52 82,56', 1.8) + E(72, 30, 7, 6, '#fff', 2) + Cf(73, 30, 3, O) + Cf(90, 40, 1.4, O) + C(26, 48, 3, '#5DB043', 1.4) + C(40, 46, 3, '#5DB043', 1.4) + C(34, 58, 3, '#5DB043', 1.4) + L(22, 70, 18, 80, 5) + L(46, 70, 46, 80, 5);
};
W.hippo = function () { return faceBase('#A9A3C6', { r: 26, cy: 46, behind: C(30, 24, 6, '#A9A3C6') + C(70, 24, 6, '#A9A3C6') }) + E(50, 70, 30, 20, '#BDB7D8') + E(40, 66, 3, 4, O, 0) + E(60, 66, 3, 4, O, 0) + eyes(38, 62, 40, 3.6) + P('M36 78 Q50 86 64 78', 'none', 2.2) + R(40, 80, 6, 6, 1, '#fff', 1.4) + R(54, 80, 6, 6, 1, '#fff', 1.4) + blush(28, 72, 56); };
W.parrot = function () {
  return shadow(50, 96, 22) + P('M46 66 L36 96 L50 80 L58 96 L56 66Z', '#5FB7E8') + E(52, 52, 20, 26, '#EF5350') + P('M60 46 Q76 60 64 80 Q56 64 60 46Z', '#7CC36E') + P('M62 54 Q72 64 66 76', 'none', 1.6) +
    C(50, 30, 16, '#EF5350') + P('M38 30 Q30 30 30 40 Q30 46 38 44 Q42 40 40 34Z', '#FFD45C') + E(48, 28, 6, 6, '#fff', 1.8) + Cf(48, 28, 2.6, O) + P('M38 22 Q50 10 62 20', 'none', 0) + L(42, 76, 36, 86, 3) + L(58, 76, 62, 86, 3) + L(20, 86, 80, 86, 4).replace('stroke="' + O + '"', 'stroke="#8B5E3C"');
};
W.wolf = function () { return faceBase('#9AA3B2', { behind: catEars('#9AA3B2', '#C3C9D3') }) + P('M30 56 Q50 92 70 56 Q60 72 50 72 Q40 72 30 56Z', '#E6E9EF') + eyes(39, 61, 50, 3.6) + E(50, 66, 6, 4.5, O, 0) + P('M44 74 Q50 78 56 74', 'none', 2) + P('M22 48 L30 54 M78 48 L70 54', 'none', 2) + S('M86 14 Q92 6 96 14', '#FFD45C', 0) + G(W.moon(), 'translate(76 -2) scale(.18)'); };
W.fox = function () { return faceBase('#F28A2E', { behind: catEars('#F28A2E', '#3B2F2A') }) + P('M22 56 Q50 70 78 56 Q66 88 50 88 Q34 88 22 56Z', '#fff') + eyes(38, 62, 52, 3.6) + E(50, 76, 4.5, 3.5, O, 0) + P('M46 81 Q50 84 54 81', 'none', 1.8); };
W.squirrel = function () { return shadow(50, 96, 26) + P('M66 90 Q96 80 90 46 Q86 20 66 26 Q80 38 72 58 Q66 70 66 90Z', '#D9823E') + S('M74 40 Q82 50 78 66', '#F2B07A', 3) + E(42, 68, 18, 22, '#D9823E') + E(40, 72, 10, 14, '#FFE3C2', 0) + C(40, 38, 15, '#D9823E') + P('M30 28 L28 16 L36 24Z', '#D9823E') + P('M48 26 L52 14 L54 26Z', '#D9823E') + eyes(34, 46, 38, 2.6) + Cf(40, 44, 1.6, O) + C(40, 60, 5, '#A66E44', 1.8) + R(37, 54, 6, 4, 2, '#7A4A2A', 1.4); };
W.hedgehog = function () { var sp = '', i; for (i = 0; i < 11; i++) { var a = (200 + i * 14) * Math.PI / 180; sp += P('M' + (52 + 30 * Math.cos(a)).toFixed(1) + ' ' + (62 + 30 * Math.sin(a)).toFixed(1) + ' L' + (52 + 44 * Math.cos(a + 0.12)).toFixed(1) + ' ' + (62 + 44 * Math.sin(a + 0.12)).toFixed(1) + ' L' + (52 + 30 * Math.cos(a + 0.24)).toFixed(1) + ' ' + (62 + 30 * Math.sin(a + 0.24)).toFixed(1) + 'Z', '#8B5E3C', 1.8); } return shadow(50, 92, 36) + sp + E(54, 66, 34, 24, '#8B5E3C') + P('M20 70 Q20 52 36 54 Q48 58 46 74 Q40 86 26 84 Q8 82 20 70Z', '#F2D3B0') + Cf(12, 74, 3, O) + Cf(28, 64, 2.4, O) + Ef(34, 74, 3, 2, '#FF8FA3', 0.6) + G(W.apple(), 'translate(54 20) scale(.26)'); };
W.deer = function () { return faceBase('#C9915E', { cy: 58, r: 26, behind: S('M34 34 L26 10 M28 22 L18 18 M66 34 L74 10 M72 22 L82 18', '#8B5E3C', 4) + E(24, 42, 10, 5, '#C9915E') + E(76, 42, 10, 5, '#C9915E') }) + E(50, 74, 12, 9, '#F2D3B0') + eyes(40, 60, 54, 3.8) + Cf(50, 70, 3, O) + Cf(38, 66, 1.8, '#fff') + Cf(62, 66, 1.8, '#fff') + Cf(44, 40, 1.8, '#fff'); };
W.goat = function () { return faceBase('#F2F2F2', { cy: 54, r: 26, behind: S('M38 32 Q30 12 20 16 M62 32 Q70 12 80 16', '#B7A68A', 5) + E(20, 46, 10, 5, '#F2F2F2') + E(80, 46, 10, 5, '#F2F2F2') }) + E(50, 70, 12, 10, '#E6E6E6') + eyes(40, 60, 50, 3.4) + Cf(46, 68, 1.6, O) + Cf(54, 68, 1.6, O) + P('M44 80 Q50 98 56 80Z', '#E6E6E6'); };
W.donkey = function () { return faceBase('#9AA3B2', { cy: 58, r: 26, behind: E(34, 24, 7, 20, '#9AA3B2') + E(66, 24, 7, 20, '#9AA3B2') + Ef(34, 24, 3, 13, '#F2B5C4') + Ef(66, 24, 3, 13, '#F2B5C4') }) + E(50, 74, 16, 12, '#E6E9EF') + eyes(40, 60, 52, 3.6) + Cf(44, 74, 1.8, O) + Cf(56, 74, 1.8, O) + Pf('M42 34 L50 26 L58 34 L50 40Z', '#5C6B80'); };
W.camel = function () { return shadow(50, 96, 36) + L(28, 70, 26, 94, 5) + L(38, 70, 38, 94, 5) + L(62, 70, 62, 94, 5) + L(72, 70, 74, 94, 5) + P('M20 70 Q16 54 26 48 Q32 30 42 44 Q50 26 58 44 Q66 40 72 48 L78 40 L82 22 Q84 14 92 16 L94 22 L88 26 L86 46 Q84 70 74 72 L24 72Z', '#E0B070') + Cf(88, 20, 1.6, O) + R(30, 52, 40, 8, 2, '#EF5350').slice(0, 0) + shine(36, 40, 5, 2); };
W.polarbear = function () { return faceBase('#fff', { behind: roundEars('#fff', '#E6EEF7') + Ef(50, 90, 34, 6, '#B5E3F7') }) + E(50, 68, 13, 10, '#F2F6FA') + eyes(39, 61, 52, 3.6) + E(50, 62, 5.5, 4, O, 0) + P('M45 70 Q50 74 55 70', 'none', 2) + blush(32, 68, 62) + Cf(20, 14, 2, '#B5E3F7') + sparkle(84, 18, 1, '#B5E3F7'); };
W.panda = function () { return faceBase('#fff', { behind: roundEars('#3B2F2A', '#3B2F2A') }) + E(38, 52, 8, 10, O, 0).replace(/fill="[^"]*"/, 'fill="#3B2F2A"') + E(62, 52, 8, 10, O, 0).replace(/fill="[^"]*"/, 'fill="#3B2F2A"') + Cf(39, 52, 3, '#fff') + Cf(61, 52, 3, '#fff') + Cf(40, 51, 1.6, O) + Cf(62, 51, 1.6, O) + E(50, 66, 5, 3.6, O, 0) + P('M44 72 Q50 76 56 72', 'none', 2) + blush(30, 70, 66) + leaf(82, 78, 16, -120, '#7CC36E'); };
W.koala = function () { return faceBase('#A9A3B2', { behind: C(22, 38, 14, '#A9A3B2') + C(78, 38, 14, '#A9A3B2') + Cf(22, 38, 8, '#E6E3EE') + Cf(78, 38, 8, '#E6E3EE') }) + E(50, 64, 8, 11, '#3B2F2A', 0).replace(/fill="[^"]*"/, 'fill="#4A3F3A"') + eyes(38, 62, 50, 3.4) + P('M44 78 Q50 82 56 78', 'none', 2) + leaf(82, 80, 14, -140, '#8BD17C') + blush(30, 70, 66); };
W.eagle = function () { return shadow(50, 96, 34) + P('M50 50 Q26 30 4 36 Q16 46 12 56 Q26 50 34 62Z', '#8B5E3C') + P('M50 50 Q74 30 96 36 Q84 46 88 56 Q74 50 66 62Z', '#8B5E3C') + E(50, 62, 14, 20, '#8B5E3C') + C(50, 36, 12, '#fff') + P('M48 38 Q56 38 58 44 Q54 50 48 44Z', '#FFC93C') + Cf(46, 34, 2, O) + P('M42 82 L40 92 M58 82 L60 92', 'none', 3).replace('stroke="' + O + '"', 'stroke="#F3C64B"') + P('M44 80 L56 80 L50 90Z', '#fff', 2); };
W.bat = function () { return Rf(4, 4, 92, 92, 18, '#3E4A7A') + G(W.moon(), 'translate(58 6) scale(.28)') + P('M50 50 Q36 36 14 42 Q20 48 18 56 Q26 50 30 58 Q36 52 42 60Z', '#6A5A8C') + P('M50 50 Q64 36 86 42 Q80 48 82 56 Q74 50 70 58 Q64 52 58 60Z', '#6A5A8C') + E(50, 56, 9, 12, '#6A5A8C') + P('M43 46 L42 36 L48 44Z', '#6A5A8C') + P('M57 46 L58 36 L52 44Z', '#6A5A8C') + Cf(46, 52, 1.6, '#fff') + Cf(54, 52, 1.6, '#fff') + P('M47 58 L48 61 L49 58 M51 58 L52 61 L53 58', 'none', 1.2) + R(4, 4, 92, 92, 18, 'none'); };
W.puppy = function () { return G(faceBase('#F2D3B0', { r: 24, cy: 58, after: P('M28 44 Q16 50 22 70 Q30 72 32 60Z', '#C9915E') + P('M72 44 Q84 50 78 70 Q70 72 68 60Z', '#C9915E') }) + E(50, 68, 11, 8, '#fff') + eyes(41, 59, 54, 4.2) + E(50, 63, 4.5, 3.4, O, 0) + P('M47 70 Q50 80 53 70', '#F27E8C', 1.8) + blush(32, 68, 66), '') + R(40, 80, 20, 5, 2, '#EF5350', 1.6) + C(50, 88, 3.4, '#FFD45C', 1.6) + G(P('M0 0 Q-4 -4 0 -6 Q4 -4 8 -4 L20 -4 Q24 -6 28 -4 Q32 -2 28 2 Q32 6 28 6 Q24 8 20 4 L8 4 Q4 8 0 6 Q-4 4 0 0Z', '#fff', 1.8), 'translate(68 86) scale(.8)'); };
W.kitten = function () { return G(faceBase('#C3C9D3', { r: 22, cy: 60, behind: catEars('#C3C9D3', '#FFC9C9', 60) }), '') + eyes(42, 58, 58, 4.4) + Pf('M47 64 L53 64 L50 67Z', '#F48FB1') + catMouth(67) + S('M26 64 L36 66 M74 64 L64 66', O, 1.4) + C(80, 82, 10, '#EF5350') + S('M72 78 Q80 74 88 80 M72 86 Q80 82 88 88 M80 72 Q84 82 80 92', '#C0394B', 1.4) + S('M70 84 Q60 92 52 86', '#EF5350', 1.6); };
