// ---- toys -----------------------------------------------------------------
W.ball = function () {
  return shadow(50, 92, 28) + C(50, 54, 32, '#fff') + P('M50 22 A32 32 0 0 1 82 54 L50 54Z', '#EF5350', 0) + P('M18 54 A32 32 0 0 0 50 86 L50 54Z', '#5FB7E8', 0) +
    P('M50 22 A32 32 0 0 0 18 54 L50 54Z', '#FFD45C', 0) + P('M82 54 A32 32 0 0 1 50 86 L50 54Z', '#7CC36E', 0) + C(50, 54, 32, 'none') + C(50, 54, 8, '#fff') + shine(36, 38, 8, 4, -40);
};
W.doll = function () {
  return shadow(50, 96, 22) + P('M28 92 L36 58 L64 58 L72 92Z', '#F28FA6') + P('M36 70 L64 70', 'none', 2) + Cf(50, 78, 2, O) +
    P('M24 40 Q22 70 34 66 L34 34Z', '#E8A23A') + P('M76 40 Q78 70 66 66 L66 34Z', '#E8A23A') +
    C(50, 38, 20, '#FFD9BE') + P('M30 36 Q32 14 50 16 Q68 14 70 36 Q60 26 50 28 Q40 24 30 36Z', '#E8A23A') + kawaii(50, 40, 0.75) + C(66, 18, 5, '#F28FA6');
};
W.teddy = function () {
  return shadow(50, 96, 26) + C(30, 64, 9, '#C8915E') + C(70, 64, 9, '#C8915E') + E(50, 74, 20, 18, '#C8915E') + Ef(50, 76, 11, 10, '#EBC9A0') +
    C(36, 90, 8, '#C8915E') + C(64, 90, 8, '#C8915E') + roundEars('#C8915E', '#EBC9A0', 9, 18, 34).replace(/cy="21"/g, 'cy="20"') +
    C(50, 40, 21, '#C8915E') + E(50, 47, 9, 7, '#EBC9A0') + eyes(42, 58, 38, 3) + Cf(50, 44, 3, O) + smile(50, 49, 3, 2) + P('M40 58 L50 62 L60 58 L56 66 L50 62 L44 66Z', '#EF5350', 2);
};
W.kite = function () {
  return shadow(64, 96, 16) + P('M50 8 L78 36 L50 70 L22 36Z', '#5FB7E8') + Pf('M50 8 L78 36 L50 36Z', '#FFD45C') + Pf('M22 36 L50 70 L50 36Z', '#F28FA6') + L(50, 8, 50, 70, 2) + L(22, 36, 78, 36, 2) + P('M50 8 L78 36 L50 70 L22 36Z', 'none') +
    P('M50 70 Q42 80 54 84 Q66 88 58 96', 'none', 2) + P('M48 78 l-6 -3 l1 6Z M58 88 l6 -4 l0 7Z', '#EF5350', 1.6);
};
W.robot = function () {
  return shadow(50, 96, 24) + L(50, 14, 50, 6) + C(50, 5, 3.5, '#EF5350') + R(28, 14, 44, 32, 10, '#A9C7E8') + Rf(34, 20, 32, 20, 6, '#E8F4FF') +
    Cf(42, 30, 4, '#5FB7E8') + Cf(58, 30, 4, '#5FB7E8') + Cf(43, 29, 1.4, '#fff') + Cf(59, 29, 1.4, '#fff') + R(44, 36, 12, 3, 1.5, '#fff', 1.6) +
    R(30, 50, 40, 32, 8, '#8FB3DC') + C(50, 64, 6, '#FFD45C') + R(16, 54, 10, 22, 5, '#A9C7E8') + R(74, 54, 10, 22, 5, '#A9C7E8') + R(34, 82, 12, 12, 3, '#6F95C4') + R(54, 82, 12, 12, 3, '#6F95C4');
};
W.blocks = function () {
  return shadow(50, 94, 38) + R(14, 58, 34, 34, 4, '#EF5350') + T('A', 31, 85, 26, '#fff') + R(52, 58, 34, 34, 4, '#5FB7E8') + T('B', 69, 85, 26, '#fff') +
    R(33, 22, 34, 34, 4, '#FFD45C') + T('C', 50, 49, 26, '#fff', 0) + Pf('M34 23 h33 v4 h-33Z', '#fff', 0.35);
};
W.drum = function () {
  return shadow(50, 94, 34) + L(26, 8, 40, 26, 4) + L(74, 8, 60, 26, 4) + C(24, 7, 4, '#FFD45C') + C(76, 7, 4, '#FFD45C') +
    P('M18 40 L18 76 Q50 92 82 76 L82 40Z', '#EF5350') + PL('18,46 34,74 50,48 66,74 82,46', 2.4, '#FFD45C') + E(50, 40, 32, 10, '#FFF6E6') + shine(40, 38, 10, 2.5);
};
W.balloon = function () {
  return P('M50 70 Q46 80 54 88 Q58 94 52 98', 'none', 2) + P('M50 6 C26 6 20 30 26 46 C32 62 44 68 50 70 C56 68 68 62 74 46 C80 30 74 6 50 6Z', '#EF5350') +
    P('M46 70 L54 70 L50 76Z', '#EF5350', 2) + shine(38, 24, 5, 9, 20) + kawaii(50, 38, 0.9);
};
W.yoyo = function () {
  return P('M50 4 L50 30', 'none', 2) + Cf(50, 4, 3, O) + shadow(50, 94, 26) + C(50, 58, 30, '#9B6FD0') + C(50, 58, 20, '#B48CE0') + C(50, 58, 7, '#FFD45C') + shine(36, 44, 6, 3, -40) + L(50, 30, 50, 51, 2);
};
W.puzzle = function () {
  var p = 'M20 30 h18 a7 7 0 1 1 14 0 h18 v18 a7 7 0 1 0 0 14 v18 h-18 a7 7 0 1 0 -14 0 h-18 v-18 a7 7 0 1 1 0 -14Z';
  return shadow(50, 94, 30) + P(p, '#7CC36E') + shine(32, 40, 6, 3, -30) + kawaii(45, 56, 0.85);
};
W.top = function () {
  return shadow(50, 94, 20) + L(50, 6, 50, 22, 4) + P('M50 92 L20 46 Q50 14 80 46Z', '#5FB7E8') + Pf('M50 92 L28 52 Q50 40 72 52Z', '#FFD45C') + Pf('M50 92 L38 62 Q50 56 62 62Z', '#EF5350') +
    P('M50 92 L20 46 Q50 14 80 46Z', 'none') + E(50, 32, 22, 6, 'none', 2) + P('M10 50 Q6 60 12 70 M90 50 Q94 60 88 70', 'none', 2);
};
W.crayons = function () {
  function cr(x, col, rot) { return G(R(-7, -26, 14, 50, 3, col) + P('M-7 -26 L0 -40 L7 -26Z', col) + Rf(-7, -14, 14, 6, 0, '#fff', 0.6) + Rf(-7, 10, 14, 6, 0, '#fff', 0.6), 'translate(' + x + ' 58) rotate(' + rot + ')'); }
  return shadow(50, 92, 32) + cr(32, '#EF5350', -14) + cr(50, '#5FB7E8', 0) + cr(68, '#7CC36E', 14);
};
W.bubbles = function () {
  return C(62, 36, 22, '#DFF1FB', 2) + shine(54, 28, 6, 3, -40) + Pf('M70 42 a10 10 0 0 0 4 -8', 'none') + C(30, 30, 12, '#F3E6FF', 2) + shine(26, 26, 3.5, 2, -40) + C(34, 66, 15, '#E3F5DA', 2) + shine(29, 61, 4, 2.4, -40) +
    C(70, 74, 9, '#FFF4D2', 2) + C(84, 58, 5, '#FDE4EA', 1.8) + L(10, 96, 26, 80, 4) + C(30, 76, 7, 'none', 3);
};
W.slide = function () {
  return shadow(50, 94, 40) + L(18, 92, 18, 26, 4) + L(30, 92, 30, 26, 4) + L(18, 40, 30, 40, 3) + L(18, 54, 30, 54, 3) + L(18, 68, 30, 68, 3) + L(18, 82, 30, 82, 3) +
    P('M28 24 Q34 22 44 34 L86 86 L94 86 L94 92 L82 92 L40 40 L28 30Z', '#FFD45C') + R(14, 20, 20, 8, 4, '#EF5350');
};
W.swing = function () {
  return shadow(50, 94, 36) + L(14, 94, 26, 10, 5) + L(86, 94, 74, 10, 5) + R(18, 6, 64, 8, 4, '#C8915E') + L(38, 14, 36, 66, 2.4) + L(62, 14, 64, 66, 2.4) + R(30, 64, 40, 8, 3, '#EF5350') + shine(40, 66, 6, 1.5);
};
W.whistle = function () {
  return shadow(50, 92, 32) + P('M14 44 L56 44 L56 40 L72 40 Q90 40 90 60 Q90 80 70 80 Q50 80 50 62 L14 62Z', '#5FB7E8') + C(70, 60, 8, '#2F7DB5') + R(26, 38, 12, 6, 2, '#5FB7E8', 2) +
    P('M10 30 Q16 24 22 30 M6 20 Q16 10 26 20', 'none', 2) + shine(76, 48, 6, 3);
};
W.trumpet = function () {
  return shadow(50, 92, 36) + P('M10 50 L52 46 L52 58 L10 54Z', '#FFC23C') + P('M52 46 Q72 42 88 26 L88 78 Q72 62 52 58Z', '#FFC23C') + E(88, 52, 6, 26, '#FFDF7A') +
    R(26, 30, 6, 16, 2, '#FFC23C', 2) + R(36, 30, 6, 16, 2, '#FFC23C', 2) + R(8, 46, 6, 12, 2, '#E8A23A', 2) + P('M26 62 Q40 76 52 58', 'none', 3) + shine(70, 40, 6, 2, -30);
};
W.guitar = function () {
  return shadow(50, 96, 26) + G(R(-5, -48, 10, 50, 3, '#8B5E3C') + R(-8, -60, 16, 14, 4, '#6B4226') +
    P('M0 0 C-22 -6 -26 14 -16 22 C-28 30 -24 52 0 52 C24 52 28 30 16 22 C26 14 22 -6 0 0Z', '#F6A04D') + C(0, 22, 7, O) + R(-10, 38, 20, 5, 2, '#6B4226', 2) + L(-2, -50, -2, 40, 1) + L(2, -50, 2, 40, 1) + shine(-12, 6, 5, 3, -30), 'translate(50 44) rotate(25)');
};
W.rockinghorse = function () {
  return shadow(50, 96, 38) + P('M8 80 Q50 100 92 80', 'none', 6) + P('M8 80 Q50 100 92 80', 'none', 0) + S('M8 80 Q50 100 92 80', '#EF5350', 3) +
    L(30, 66, 26, 86, 4) + L(66, 66, 72, 86, 4) + R(24, 50, 50, 20, 10, '#F6C26B') + P('M64 52 L70 26 Q72 18 82 20 L92 30 L86 36 L78 34 L76 56Z', '#F6C26B') +
    P('M70 26 Q60 34 64 50 L68 30Z', '#8B5E3C') + Cf(80, 26, 2, O) + P('M24 54 Q12 56 14 70', 'none', 4) + R(36, 46, 18, 6, 3, '#5FB7E8', 2);
};
W.toybox = function () {
  return shadow(50, 94, 40) + P('M24 24 l12 18 M54 18 l-4 22 M74 26 l-10 16', 'none', 0) + C(36, 30, 10, '#EF5350') + C(60, 26, 8, '#5FB7E8') + R(62, 20, 14, 14, 2, '#FFD45C') +
    R(12, 40, 76, 50, 8, '#B48CE0') + R(8, 36, 84, 12, 6, '#9B6FD0') + T('TOYS', 50, 76, 18, '#fff', 0) + shine(26, 56, 8, 2);
};

// ---- colours & shapes ------------------------------------------------------
function blob(col, light) {
  return shadow(50, 92, 30) + P('M50 14 C62 12 66 24 76 24 C90 24 92 40 84 50 C78 58 92 66 84 78 C76 90 60 82 50 88 C40 94 26 90 20 78 C14 66 8 58 16 48 C24 38 10 26 24 20 C34 16 40 16 50 14Z', col) +
    Ef(38, 34, 10, 5, light || '#fff', 0.45) + C(84, 90, 6, col, 2) + C(14, 92, 4, col, 2);
}
W.red = function () { return blob('#EF5350') + kawaii(50, 54, 0.9); };
W.blue = function () { return blob('#3E8EDE') + kawaii(50, 54, 0.9); };
W.green = function () { return blob('#5DB043') + kawaii(50, 54, 0.9); };
W.yellow = function () { return blob('#FFD93D') + kawaii(50, 54, 0.9); };
W.c_orange = function () { return blob('#FF9A2E') + kawaii(50, 54, 0.9); };
W.pink = function () { return blob('#FF8FB8') + kawaii(50, 54, 0.9); };
W.purple = function () { return blob('#9B5FD0') + kawaii(50, 54, 0.9); };
W.brown = function () { return blob('#8B5A33') + kawaii(50, 54, 0.9); };
W.black = function () { return blob('#2E2A28', '#888') + eyes(43, 57, 54, 3).replace(/fill="#3B2F2A"/g, 'fill="#fff"').replace(/fill="#fff" r/g, 'r') + S('M46.5 59 Q50 62 53.5 59', '#fff', 2.2); };
W.white = function () { return blob('#FFFFFF', '#E8EEF5') + kawaii(50, 54, 0.9); };
W.grey = function () { return blob('#A0A4AB') + kawaii(50, 54, 0.9); };
W.gold = function () {
  return shadow(50, 92, 26) + C(50, 52, 32, '#F5C242') + C(50, 52, 24, '#FFDA6A', 2) + Pf(star5(50, 52, 14, 6), '#F5C242') + P(star5(50, 52, 14, 6), 'none', 2) + shine(36, 36, 8, 4, -40) + sparkle(84, 20, 1.4, '#FFD45C') + sparkle(16, 78, 1, '#FFD45C');
};
W.silver = function () {
  return shadow(50, 92, 26) + C(50, 52, 32, '#C3C9D3') + C(50, 52, 24, '#E4E8EE', 2) + Pf(star5(50, 52, 14, 6), '#C3C9D3') + P(star5(50, 52, 14, 6), 'none', 2) + shine(36, 36, 8, 4, -40) + sparkle(84, 20, 1.4, '#DDE3EA') + sparkle(16, 78, 1, '#DDE3EA');
};
W.heart = function () { return shadow(50, 92, 26) + P(heartPath(50, 54, 2.3), '#F2546A') + shine(30, 34, 8, 5, -40) + kawaii(50, 50, 0.95); };
W.circle = function () { return shadow(50, 92, 28) + C(50, 52, 33, '#5FB7E8') + shine(34, 36, 9, 4, -40) + kawaii(50, 54, 0.9); };
W.square = function () { return shadow(50, 92, 30) + R(18, 18, 64, 64, 6, '#7CC36E') + shine(32, 28, 9, 3.5, -20) + kawaii(50, 52, 0.9); };
W.triangle = function () { return shadow(50, 92, 34) + P('M50 12 L88 84 L12 84Z', '#FFD45C') + shine(42, 34, 3, 7, 30) + kawaii(50, 62, 0.85); };
W.rectangle = function () { return shadow(50, 90, 40) + R(8, 30, 84, 46, 6, '#B48CE0') + shine(22, 40, 9, 3, -10) + kawaii(50, 54, 0.9); };
W.oval = function () { return shadow(50, 92, 34) + E(50, 52, 40, 26, '#FF9A2E') + shine(30, 40, 9, 4, -25) + kawaii(50, 54, 0.9); };
W.diamond = function () { return shadow(50, 94, 26) + P('M50 8 L84 50 L50 92 L16 50Z', '#F28FA6') + shine(38, 34, 3, 8, 40) + kawaii(50, 52, 0.85); };
