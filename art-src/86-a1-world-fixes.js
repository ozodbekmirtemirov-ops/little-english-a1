// ===== fixes for weak pictures ===================================================
W.sandals = function () {
  var one = P('M0 0 Q-2 -8 4 -10 L40 -10 Q50 -10 50 -2 Q50 6 40 6 L4 6 Q-2 6 0 0Z', '#F2D38A') + R(-2, 4, 54, 5, 2, '#C8915E') +
    P('M10 -10 Q14 -24 22 -24 Q30 -24 32 -10', 'none', 4.4) + P('M10 -10 Q14 -24 22 -24 Q30 -24 32 -10', 'none', 2.6).replace('stroke="' + O + '"', 'stroke="#EF5350"') +
    P('M36 -10 Q40 -18 46 -10', 'none', 4).replace('stroke="' + O + '"', 'stroke="' + O + '"') + P('M36 -10 Q40 -18 46 -10', 'none', 2.2).replace('stroke="' + O + '"', 'stroke="#EF5350"');
  return shadow(50, 92, 44) + G(one, 'translate(6 46)') + G(one, 'translate(44 76)');
};
W.meat = function () {
  return shadow(50, 92, 40) + E(50, 70, 42, 14, '#fff') + E(50, 68, 32, 9, '#EAF6FD', 1.6) +
    P('M20 52 Q18 30 40 26 Q64 22 76 36 Q86 50 72 62 Q58 70 40 68 Q22 66 20 52Z', '#C9534A') + P('M28 50 Q28 36 42 34 Q60 32 68 42 Q74 52 64 58 Q52 62 40 60 Q30 58 28 50Z', '#E57373', 0) +
    S('M34 44 Q46 50 60 44 M36 54 Q48 58 62 54', '#F7B2A8', 2.4) + G(R(-4, -16, 8, 22, 4, '#fff') + C(-4, -18, 4.6, '#fff') + C(4, -18, 4.6, '#fff'), 'translate(80 40) rotate(40)') + shine(34, 34, 6, 3, -30);
};
W.waiter = function () { return job({ hair: '#3B2F2A', hs: 'short', top: '#fff', bottom: '#3B2F2A', coat: '#3B2F2A' }, { arms: A([[13, 20], [11, 10]], [[12, 100], [10, 160]]) }, P('M44 44 L50 48 L44 52Z M56 44 L50 48 L56 54Z', '#3B2F2A', 1.4) + E(78, 26, 16, 3, '#C3C9D3') + R(70, 10, 8, 14, 2, '#B5E3F7', 1.6) + Rf(71, 15, 6, 8, 0, '#EF5350') + E(86, 20, 5, 4, '#fff', 1.6) + R(8, 56, 10, 14, 2, '#fff', 1.6)); };
W.museum = function () {
  return bldg({ roof: 'temple', wall: '#ECE9FB', roofCol: '#C9B8F0', door: false, extra: plate(28, 22, 44, 10, 'MUSEUM', 7, '#fff') + R(40, 70, 20, 24, 2, '#8B5E3C') +
    G(S('M0 18 Q-4 6 8 2 L20 0 Q26 -8 34 -4 L36 2 L28 4 L24 10 Q22 18 26 22 M6 16 L4 28 M14 18 L14 28 M20 16 L22 28 M8 6 L12 14 M14 4 L18 12', '#fff', 3) + S('M0 18 Q-4 6 8 2 L20 0 Q26 -8 34 -4 L36 2 L28 4 L24 10 Q22 18 26 22', O, 1), 'translate(28 48) scale(.9)').replace('translate(28 48)', 'translate(60 50)').replace('scale(.9)', 'scale(.7)') });
};
function horseSide() {
  return E(46, 56, 28, 14, '#C9915E') + P('M66 50 Q72 32 80 22 L90 26 Q94 32 88 36 L80 36 Q78 46 72 56Z', '#C9915E') + P('M70 30 Q66 34 66 46 L70 46 Q72 36 78 28Z', '#5B3A24', 1.6) +
    P('M80 22 L82 14 L86 22Z', '#C9915E') + Cf(84, 28, 1.8, O) + Cf(90, 32, 1, O) + S('M18 52 Q6 58 10 76', '#5B3A24', 5) +
    L(28, 66, 26, 92, 5) + L(38, 68, 38, 92, 5) + L(58, 68, 58, 92, 5) + L(66, 64, 70, 92, 5) + R(40, 40, 16, 8, 3, '#EF5350');
}
W.horseriding = function () { return shadow(50, 96, 44) + horseSide() + G(kid({ top: '#EF5350', bottom: '#3E6FB0', hat: 'cap', hatCol: '#3B2F2A', face: 'open', arms: A([[12, -40], [10, -80]], [[12, 60], [10, 90]]), legs: { l: [[12, 40], [11, 10]], r: [[12, 40], [11, 10]] } }), 'translate(20 3) scale(.56)'); };
W.cycling = function () { return shadow(50, 96, 40) + C(24, 74, 14, 'none', 3) + C(76, 74, 14, 'none', 3) + S('M24 74 L40 52 L64 52 L76 74 M40 52 L50 74 L64 52 M50 74 L24 74 M64 52 L62 44 L70 42', O, 2.6) + R(34, 46, 12, 4, 2, '#3B2F2A') + G(kid({ top: '#FFD45C', bottom: '#3E6FB0', arms: A([[12, -100], [10, -60]], [[12, 100], [10, 60]]), legs: { l: [[12, -20], [12, 10]], r: [[12, 20], [12, -10]] } }), 'translate(10 4) scale(.62)') + P('M36 10 Q42 0 54 6 L56 12 L34 14Z', '#5FB7E8') + motion(8, 50); };
W.ride = W.cycling;
W.winner = function () { return shadow(50, 96, 44) + R(34, 62, 32, 32, 2, '#FFC93C') + T('1', 50, 86, 20, '#fff', 2) + R(4, 74, 30, 20, 2, '#C3C9D3') + T('2', 19, 90, 12, '#fff', 2) + R(66, 80, 30, 14, 2, '#E9A55A') + T('3', 81, 92, 10, '#fff', 2) + G(kid({ face: 'open', top: '#EF5350', arms: A([[13, 140], [11, 170]], [[13, 140], [11, 170]]) }), 'translate(24 13) scale(.52)') + G(trophy(''), 'translate(41 -4) scale(.18)') + sparkle(14, 40, 1) + sparkle(86, 44, 1); };
W.date = function () { return calPage('MAY', '', '#F28FA6', C(50, 62, 18, 'none', 3).replace('stroke="' + O + '"', 'stroke="#EF5350"') + T('12', 50, 70, 22, O) + T('2026', 50, 90, 8, '#8A7A6E')); };
W.hour = function () { return shadow(50, 96, 34) + clockFace(36, 50, 26, 12, 0) + P('M36 50 L36 24 A26 26 0 1 1 10 50Z', '#FFD45C', 0).replace('fill="#FFD45C"', 'fill="#FFD45C" opacity=".35"') + G(P('M0 0 L20 0 L20 4 Q20 16 12 22 Q20 28 20 40 L20 44 L0 44 L0 40 Q0 28 8 22 Q0 16 0 4Z', '#EAF6FD') + Pf('M2 6 L18 6 Q18 14 10 20Z', '#F3C64B') + Pf('M4 42 L16 42 L10 34Z', '#F3C64B') + R(-2, -2, 24, 4, 2, '#C8915E') + R(-2, 42, 24, 4, 2, '#C8915E'), 'translate(68 30)'); };
W.excuseme = function () { return shadow(40, 96, 24) + G(kid({ face: 'smile', top: '#8A9BE8', arms: A([[13, 20], [11, 10]], [[13, 150], [10, 175]]) }), 'translate(-18 6) scale(.9)') + G(figure({ hair: '#3B2F2A', hs: 'short', top: '#7CC36E', bottom: '#5C4A42', glasses: true }), 'translate(46 20) scale(.7)') + bubble(30, 2, 44, 18, 'Excuse me!', 6.4); };
W.repeat = function () { return talk('', 9, { face: 'open', arms: A([[13, 20], [11, 10]], [[12, 110], [10, 150]]) }, G(S('M-10 0 A10 10 0 1 1 0 10', '#3E8EDE', 3.4) + P('M-14 -2 L-10 4 L-6 -2Z', '#3E8EDE', 1.4), 'translate(66 18)') + T('again', 82, 22, 0, O)); };

// ===== Lulu the bunny (sticker + paw) ===============================================
function bunnyFace(cx, cy, s) {
  return G(E(-13, -30, 8, 22, '#fff') + E(13, -30, 8, 22, '#fff') + Ef(-13, -29, 4, 15, '#FFC2D4') + Ef(13, -29, 4, 15, '#FFC2D4') +
    C(0, 2, 26, '#fff') + eyes(-9, 9, 0, 4.2) + Pf('M-3 7 L3 7 L0 10Z', '#F48FB1') + P('M0 10 Q-4 15 -7 12 M0 10 Q4 15 7 12', 'none', 1.8) + blush(-15, 15, 10, 4) +
    P('M8 -24 L20 -30 L20 -18Z M8 -24 L-2 -32 L-2 -18Z', '#F28FA6', 1.8) + C(9, -24, 3, '#F7A8C4', 1.6), 'translate(' + cx + ' ' + cy + ') scale(' + s + ')');
}
STK.happy_tiger = function () { return stickerBase('#FDE4EA', bunnyFace(50, 58, 0.95)) + sparkle(82, 22, 1.2) + sparkle(20, 74, 0.8); };
STK.happy_bunny = STK.happy_tiger;
UI.paw = function () { return E(50, 62, 22, 18, '#fff') + E(26, 36, 9, 12, '#fff') + E(42, 24, 9, 12, '#fff') + E(58, 24, 9, 12, '#fff') + E(74, 36, 9, 12, '#fff') + Ef(50, 64, 12, 9, '#F7A8C4') + Ef(26, 37, 4, 5, '#F7A8C4') + Ef(42, 25, 4, 5, '#F7A8C4') + Ef(58, 25, 4, 5, '#F7A8C4') + Ef(74, 37, 4, 5, '#F7A8C4'); };

// ===== new UI icons ===================================================================
function card(x, y, w, h, txt, col, fs) { return R(x, y, w, h, 5, col || '#fff') + T(txt, x + w / 2, y + h / 2 + (fs || 10) * 0.36, fs || 10, col && col !== '#fff' ? '#fff' : O); }
UI.book = function () { return W.book(); };
UI.abc = function () { return R(8, 46, 28, 28, 5, '#EF5350') + T('A', 22, 68, 20, '#fff') + R(38, 30, 28, 28, 5, '#5FB7E8') + T('B', 52, 52, 20, '#fff') + R(64, 50, 28, 28, 5, '#7CC36E') + T('C', 78, 72, 20, '#fff') + shadow(50, 90, 40); };
UI.grammar = function () { return shadow(50, 94, 38) + P('M50 26 Q32 16 10 22 L10 82 Q32 76 50 86Z', '#9C8FE0') + P('M50 26 Q68 16 90 22 L90 82 Q68 76 50 86Z', '#B48CE0') + P('M16 30 Q32 26 44 32 L44 76 Q32 70 16 74Z', '#fff', 1.6) + P('M84 30 Q68 26 56 32 L56 76 Q68 70 84 74Z', '#fff', 1.6) + T('am', 30, 46, 9, '#EF5350') + T('is', 30, 60, 9, '#3E8EDE') + T('are', 70, 52, 9, '#5DB043') + sparkle(84, 14, 1.1); };
UI.bridge = function () { return shadow(50, 94, 42) + card(4, 44, 30, 18, 'red', '#EF5350', 9) + card(66, 44, 30, 18, 'ball', '#5FB7E8', 9) + P('M30 54 Q50 30 70 54', 'none', 5) + P('M30 54 Q50 30 70 54', 'none', 2.6).replace('stroke="' + O + '"', 'stroke="#FFD45C"') + S('M38 46 L38 54 M50 40 L50 54 M62 46 L62 54', O, 2) + Pf('M4 70 Q50 60 96 70 L96 80 L4 80Z', '#7FCBF5') + sparkle(50, 22, 1); };
UI.sentence = function () { return shadow(50, 94, 44) + card(2, 30, 22, 20, 'I', '#F6A04D', 12) + card(27, 30, 32, 20, 'like', '#7CC36E', 11) + card(62, 30, 36, 20, 'cats', '#5FB7E8', 11) + arrowTo(10, 70, 88, 70, '#B48CE0') + T('.', 96, 50, 16, O); };
UI.dialogue = function () { return shadow(50, 94, 42) + P('M8 16 Q8 8 16 8 L56 8 Q64 8 64 16 L64 40 Q64 48 56 48 L30 48 L18 60 L20 48 L16 48 Q8 48 8 40Z', '#5FB7E8') + T('Hi!', 36, 34, 13, '#fff') + P('M36 50 Q36 42 44 42 L84 42 Q92 42 92 50 L92 74 Q92 82 84 82 L80 82 L82 94 L70 82 L44 82 Q36 82 36 74Z', '#F28FA6') + T('Hello!', 64, 67, 12, '#fff'); };

// ===== islands (200 x 140) for the A1 world =========================================
function isl(g, items) { return { g: g, s: '#F2D38A', items: items.map(function (it) { var s = it[2]; return [it[0], it[1], 92 - 96 * s, s]; }) }; }
ISL.school = isl('#9ED3F5', [['board', 22, 0.52], ['schoolbag', 96, 0.42], ['pencil_a1', 132, 0.34]]);
ISL.home = isl('#F2C2DA', [['flat', 30, 0.6], ['armchair', 104, 0.4], ['shelf', 136, 0.3]]);
ISL.clothes = isl('#C9B8F0', [['tshirt', 26, 0.42], ['dress', 74, 0.46], ['trainers', 118, 0.36]]);
ISL.food = isl('#FFE08A', [['pizza_a1', 26, 0.42], ['pancakes', 72, 0.44], ['lemonade', 120, 0.4]]);
ISL.animals = isl('#B5D96A', [['zebra', 20, 0.46], ['kangaroo', 70, 0.52], ['parrot', 122, 0.4]]);
ISL.people = isl('#F7B9C8', [['parents', 26, 0.56], ['children', 100, 0.5]]);
ISL.jobs = isl('#A8DB98', [['firefighter', 22, 0.52], ['chef', 72, 0.52], ['pilot', 118, 0.46]]);
ISL.town = isl('#B9C3F2', [['library', 20, 0.52], ['hospital', 74, 0.52], ['cafe', 124, 0.42]]);
ISL.sports = isl('#F6B2A6', [['basketball', 24, 0.48], ['tennis', 76, 0.42], ['chess', 118, 0.38]]);
ISL.days = isl('#A8E0EA', [['monday', 26, 0.44], ['hour', 76, 0.42], ['saturday', 122, 0.38]]);
ISL.months = isl('#8BD17C', [['calendar', 26, 0.46], ['december', 78, 0.42], ['season', 122, 0.38]]);
ISL.adjectives = isl('#E8C98F', [['tall', 22, 0.56], ['strong', 76, 0.46], ['happy_a1', 124, 0.34]]);
ISL.verbs = isl('#FFC48A', [['cook_a1', 20, 0.52], ['speak', 74, 0.46], ['listen', 124, 0.36]]);
ISL.numbers = isl('#C9C2F2', [['hundred', 26, 0.42], ['first', 80, 0.46], ['thirty', 126, 0.34]]);
ISL.nature = isl('#8BD17C', [['tree', 22, 0.5], ['country', 74, 0.46], ['mountain', 116, 0.48]]);
ISL.phrases = { g: '#D9B8E6', s: '#F2D38A', items: [['nicetomeetyou', 60, 92 - 96 * 0.56, 0.56]] };

SCN.school = ['#EAF6FD', '#D6ECFA', '#E6C49A', 'room'];
SCN.home = ['#FBEFF5', '#F5DCE8', '#E9C8A6', 'room'];
SCN.clothes = ['#F3EAFD', '#E7D9FB', '#D8C4F5', 'room'];
SCN.food = ['#FFF7E3', '#FFE7B8', '#F6D7A0', 'kitchen'];
SCN.animals = ['#CDEBFA', '#C8E59A', '#A5D06A', 'savanna'];
SCN.people = ['#E3F4FC', '#F7DCE4', '#B5E3A5', 'village'];
SCN.jobs = ['#DDF0FA', '#C9CED8', '#9AA3B2', 'city'];
SCN.town = ['#DDF0FA', '#C9CED8', '#9AA3B2', 'city'];
SCN.sports = ['#E4F4FC', '#CDEBB8', '#A9D98E', 'playground'];
SCN.days = ['#CFEAF7', '#BEE3C9', '#9ED39A', 'hills'];
SCN.months = ['#D6F0FB', '#B5E3A5', '#8BD17C', 'orchard'];
SCN.adjectives = ['#F8EBD7', '#E8D9B0', '#D9C08A', 'hills'];
SCN.verbs = ['#FDF0EA', '#FBE1D6', '#F6C9B4', 'room'];
SCN.numbers = ['#E6EBFB', '#C8D0F2', '#AAB6EA', 'mountains'];
SCN.nature = ['#D6F0FB', '#A8DB98', '#7CC36E', 'hills'];
SCN.phrases = ['#E8E4FB', '#7FC6EE', '#E9D2A0', 'harbour'];
