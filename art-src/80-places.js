// ---- stickers -----------------------------------------------------------------
function stickerBase(bg, inner, ring) {
  return Cf(50, 53, 45, '#3B2F2A', 0.12) + C(50, 50, 45, '#fff', 2.4) + Cf(50, 50, 39, bg) + C(50, 50, 39, 'none', 0).slice(0, 0) + inner +
    S('M18 30 A36 36 0 0 1 40 13', '#fff', 3).replace('stroke="#fff"', 'stroke="#fff" opacity=".7"') + (ring ? C(50, 50, 39, 'none', 2) : '');
}
function inS(fn, s, dx, dy) { s = s || 0.66; return G(fn(), 'translate(' + (50 - 50 * s + (dx || 0)) + ' ' + (50 - 50 * s + (dy || 0)) + ') scale(' + s + ')'); }
function stickerFallback(id) { return stickerBase('#FFE7C7', T('★', 50, 64, 40, '#FFD45C', 3)); }
function trophy(s) { return G(P('M30 16 L70 16 L68 44 Q66 60 50 62 Q34 60 32 44Z', '#FFC93C') + P('M30 22 Q16 22 18 34 Q20 44 32 44', 'none', 4) + P('M70 22 Q84 22 82 34 Q80 44 68 44', 'none', 4) + R(44, 62, 12, 12, 2, '#FFC93C') + R(32, 74, 36, 12, 4, '#F5B026') + Pf(star5(50, 36, 9, 4), '#fff', 0.85) + shine(38, 26, 3, 8, 10), s); }
STK.happy_tiger = function () { return stickerBase('#FFE7C7', inS(W.tiger, 0.7, 0, 2)) + sparkle(80, 22, 1.2); };
STK.little_apple = function () { return stickerBase('#E3F5DA', inS(W.apple, 0.68)); };
STK.happy_banana = function () { return stickerBase('#FFF4D2', inS(W.banana, 0.7)); };
STK.super_cat = function () { return stickerBase('#DFF1FB', P('M30 64 Q20 86 36 90 L64 90 Q80 86 70 64Z', '#EF5350', 2) + inS(W.cat, 0.6, 0, -4) + Pf(star5(50, 80, 5, 2.2), '#FFD45C')); };
STK.butterfly = function () { return stickerBase('#EFE4FB', inS(W.butterfly, 0.7)); };
STK.sunny = function () { return stickerBase('#DFF1FB', inS(W.sun, 0.64)); };
STK.rainbow = function () { return stickerBase('#FDE4EA', inS(W.rainbow, 0.72, 0, 6)); };
STK.dinosaur = function () { return stickerBase('#E3F5DA', P('M20 74 Q18 56 34 52 L52 50 Q56 28 70 26 Q84 26 84 38 Q84 46 74 46 L70 46 L70 60 Q72 74 62 80 L60 88 L52 88 L52 80 L40 80 L40 88 L32 88 L32 80 Q24 80 20 74Z', '#8BD17C') + PL('36,52 40,44 44,52 48,44 52,50', 2) + Cf(76, 34, 2.4, O) + P('M74 40 Q78 42 82 40', 'none', 1.8) + Cf(44, 64, 3, '#5DB043') + Cf(56, 60, 2.4, '#5DB043')); };
STK.little_star = function () { return stickerBase('#ECE9FB', inS(W.star, 0.68)); };
STK.teddy_bear = function () { return stickerBase('#FDE6DE', inS(W.teddy, 0.68)); };
STK.explorer = function () { return stickerBase('#F8EBD7', inS(W.compass, 0.62)) + sparkle(80, 24, 1); };
STK.gold_medal = function () { return stickerBase('#FDE4EA', P('M36 14 L46 44 L54 44 L44 14Z', '#5FB7E8', 2) + P('M64 14 L54 44 L46 44 L56 14Z', '#EF5350', 2) + C(50, 60, 18, '#FFC93C') + C(50, 60, 12, '#FFDA6A', 1.8) + T('1', 50, 66, 16, '#E8A23A')); };
STK.rocket = function () { return stickerBase('#E6EAFB', inS(W.rocket, 0.66)); };
STK.treasure_chest = function () { return stickerBase('#DFF1FB', inS(W.treasure, 0.66)); };
STK.memory_owl = function () { return stickerBase('#E3F5DA', inS(W.owl, 0.66)); };
STK.super_week = function () { var s = '', i; for (i = 0; i < 7; i++) s += Pf(star5(28 + (i % 4) * 14.5, i < 4 ? 50 : 66, 5.5, 2.4), '#FFC93C') + P(star5(28 + (i % 4) * 14.5 + (i >= 4 ? 7 : 0), i < 4 ? 50 : 66, 5.5, 2.4), 'none', 1.2).slice(0, 0); var t = ''; for (i = 0; i < 7; i++) { var x = i < 4 ? 28 + i * 14.5 : 35 + (i - 4) * 14.5, y = i < 4 ? 52 : 68; t += Pf(star5(x, y, 5.5, 2.4), '#FFC93C') + P(star5(x, y, 5.5, 2.4), 'none', 1.2); } return stickerBase('#FFF4D2', R(18, 24, 64, 56, 8, '#fff') + Rf(18, 24, 64, 14, 6, '#EF5350') + R(18, 24, 64, 56, 8, 'none') + L(32, 18, 32, 30, 3) + L(68, 18, 68, 30, 3) + t); };
STK.ocean_friend = function () { return stickerBase('#DCEEFB', inS(W.whale, 0.68)); };
STK.big_moon = function () { return stickerBase('#3E4A7A', inS(W.moon, 0.7)); };
STK.super_brain = function () { return stickerBase('#FFF4D2', P('M50 18 Q26 18 26 42 Q26 54 36 62 L38 72 L62 72 L64 62 Q74 54 74 42 Q74 18 50 18Z', '#FFE070') + R(38, 72, 24, 12, 3, '#C3C9D3') + S('M44 60 L44 46 Q50 40 56 46 L56 60', '#F5B026', 2.4) + S('M20 26 L14 20 M80 26 L86 20 M50 10 L50 4 M16 46 L8 46 M84 46 L92 46', '#F5B026', 3)); };
STK.magic_crown = function () { return stickerBase('#EFE4FB', inS(W.crown, 0.68)) + sparkle(78, 26, 1.1); };
STK.island_master = function () { return stickerBase('#DCEEFB', inS(W.island, 0.66) + L(68, 26, 68, 46, 2) + Pf('M68 26 L80 30 L68 34Z', '#EF5350')); };
STK.golden_trophy = function () { return stickerBase('#FDE4EA', trophy('translate(10 8) scale(.8)')) + sparkle(78, 24, 1.2) + sparkle(22, 30, 0.9); };
STK.unicorn = function () { return stickerBase('#FDE4EA', P('M36 80 Q24 50 40 36 Q52 26 66 34 L74 44 Q80 52 72 56 L64 54 Q66 70 60 80Z', '#fff') + P('M58 30 L66 8 L64 32Z', '#FFD45C', 2) + P('M40 36 Q30 30 30 46 Q26 60 34 70 Q30 52 42 42Z', '#F28FA6', 2) + P('M44 34 Q40 26 46 24 Q50 30 48 36', '#B48CE0', 2) + Cf(60, 44, 2.6, O) + Cf(70, 52, 1.6, '#F28FA6') + P('M52 32 L50 24 L56 30Z', '#fff', 2)); };
STK.world_star = function () { return stickerBase('#DCEEFB', C(50, 52, 26, '#5FB7E8') + Pf('M34 40 Q42 34 48 40 Q46 50 38 52 Q30 50 34 40Z', '#7CC36E') + Pf('M56 56 Q66 50 72 58 Q68 70 58 70 Q52 64 56 56Z', '#7CC36E') + C(50, 52, 26, 'none') + Pf(star5(70, 26, 12, 5), '#FFC93C') + P(star5(70, 26, 12, 5), 'none', 2)); };

// ---- UI icons -------------------------------------------------------------------
UI.speaker = function () { return P('M14 38 L32 38 L54 18 L54 82 L32 62 L14 62Z', '#5FB7E8') + S('M66 34 Q76 50 66 66 M76 24 Q92 50 76 76', O, 5); };
UI.sound = UI.speaker;
UI.soundOff = function () { return P('M14 38 L32 38 L54 18 L54 82 L32 62 L14 62Z', '#C3C9D3') + S('M66 36 L90 64 M90 36 L66 64', O, 5); };
UI.star = function () { return P(star5(50, 54, 44, 20), '#FFD45C') + shine(38, 42, 6, 3, -30); };
UI.starEmpty = function () { return P(star5(50, 54, 44, 20), '#EDE6DC'); };
UI.map = function () { return W.map(); };
UI.games = function () { return P('M14 42 Q14 30 28 30 L72 30 Q86 30 86 42 L90 66 Q92 80 80 80 Q72 80 66 70 L34 70 Q28 80 20 80 Q8 80 10 66Z', '#B48CE0') + R(24, 46, 18, 6, 2, '#fff', 0) + R(30, 40, 6, 18, 2, '#fff', 0) + C(66, 44, 4.5, '#FFD45C', 2) + C(74, 54, 4.5, '#7CC36E', 2) + C(58, 54, 4.5, '#EF5350', 2) + C(66, 62, 4.5, '#5FB7E8', 2); };
UI.collection = function () { return R(14, 14, 72, 74, 8, '#F28FA6') + R(22, 22, 56, 58, 4, '#fff', 2) + C(38, 40, 9, '#FFD45C', 2) + C(62, 40, 9, '#7CC36E', 2) + C(38, 64, 9, '#5FB7E8', 2) + C(62, 64, 9, '#F6A04D', 2) + L(14, 14, 14, 88, 5); };
UI.progress = function () { return R(14, 58, 16, 28, 4, '#7CC36E') + R(42, 38, 16, 48, 4, '#FFD45C') + R(70, 18, 16, 68, 4, '#F6A04D') + L(8, 88, 92, 88, 4); };
UI.settings = function () { var t = '', i; for (i = 0; i < 8; i++) t += G(R(-7, -44, 14, 16, 3, '#A9B8D0'), 'translate(50 50) rotate(' + i * 45 + ')'); return t + C(50, 50, 30, '#A9B8D0') + C(50, 50, 12, '#fff'); };
UI.home = function () { return P('M10 50 L50 14 L90 50 L80 50 L80 88 L20 88 L20 50Z', '#F6A04D') + P('M40 88 L40 64 Q50 56 60 64 L60 88Z', '#fff'); };
UI.lock = function () { return P('M30 44 L30 32 Q30 12 50 12 Q70 12 70 32 L70 44', 'none', 7) + R(20, 42, 60, 46, 10, '#FFC93C') + C(50, 62, 6, O) + R(47, 62, 6, 14, 3, '#3B2F2A', 0); };
UI.paw = function () { return E(50, 64, 22, 18, '#F28A2E') + E(24, 40, 9, 11, '#F28A2E') + E(40, 24, 9, 11, '#F28A2E') + E(60, 24, 9, 11, '#F28A2E') + E(76, 40, 9, 11, '#F28A2E') + Ef(50, 66, 12, 9, '#FFD9BE'); };
UI.play = function () { return C(50, 50, 42, '#7CC36E') + P('M40 30 L72 50 L40 70Z', '#fff'); };
UI.back = function () { return C(50, 50, 42, '#fff') + S('M56 28 L34 50 L56 72 M36 50 L72 50', O, 9); };
UI.check = function () { return C(50, 50, 42, '#7CC36E') + S('M28 52 L44 66 L72 36', '#fff', 9); };
UI.trophy = function () { return trophy('translate(0 4)'); };
UI.gift = function () { return W.present(); };
UI.chest = function () { return W.treasure(); };
UI.door = function () { return W.door(); };
UI.parent = function () { return G(figure({ hair: '#5B3A24', hs: 'short', top: '#8A9BE8', bottom: '#5C4A42' }), 'translate(-14 2) scale(.9)') + G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#F28FA6' }), 'translate(48 40) scale(.55)'); };

// ---- islands (200 x 140) ---------------------------------------------------------
var ISL = {
  animals: { g: '#B5D96A', s: '#F2D38A', items: [['lion', 30, 34, 0.42], ['giraffe', 108, 6, 0.5], ['elephant', 62, 40, 0.42]] },
  fruit: { g: '#8BD17C', s: '#F2D38A', items: [['apple', 36, 34, 0.4], ['banana', 72, 42, 0.38], ['pineapple', 108, 14, 0.48]] },
  toys: { g: '#C9B8F0', s: '#F2D38A', items: [['teddy', 34, 26, 0.46], ['balloon', 76, 4, 0.44], ['blocks', 108, 34, 0.4]] },
  colors: { g: '#9ED3F5', s: '#F2D38A', items: [['rainbow', 46, 6, 0.6], ['red', 40, 50, 0.3], ['blue', 104, 48, 0.3]] },
  family: { g: '#F7B9C8', s: '#F2D38A', items: [['house', 30, 20, 0.5], ['family', 92, 22, 0.5]] },
  food: { g: '#FFE08A', s: '#F2D38A', items: [['cake', 32, 30, 0.44], ['icecream', 78, 10, 0.48], ['pizza', 112, 34, 0.4]] },
  body: { g: '#F9C4B0', s: '#F2D38A', items: [['hand', 40, 18, 0.48], ['eye', 92, 34, 0.4], ['foot', 120, 30, 0.38]] },
  numbers: { g: '#B9C3F2', s: '#F2D38A', items: [['mountain', 50, 0, 0.7], ['one', 36, 46, 0.3], ['two', 120, 46, 0.3]] },
  weather: { g: '#A8E0EA', s: '#F2D38A', items: [['sun', 30, 4, 0.42], ['cloud', 84, 6, 0.46], ['umbrella', 108, 32, 0.42]] },
  adventure: { g: '#E8C98F', s: '#F2D38A', items: [['castle', 34, 4, 0.56], ['treasure', 104, 38, 0.38], ['map', 74, 46, 0.3]] },
  home: { g: '#F2C2DA', s: '#F2D38A', items: [['house', 46, 2, 0.6], ['sofa', 106, 40, 0.36]] },
  transport: { g: '#F6B2A6', s: '#F2D38A', items: [['bus', 34, 30, 0.44], ['plane', 98, 0, 0.42], ['car', 104, 44, 0.34]] },
  ocean: { g: '#9ED3F5', s: '#F2D38A', items: [['whale', 32, 30, 0.46], ['shell', 92, 46, 0.3], ['starfish', 118, 36, 0.32]] },
  nature: { g: '#8BD17C', s: '#F2D38A', items: [['tree', 30, 4, 0.56], ['flower', 84, 26, 0.42], ['butterfly', 116, 10, 0.34]] },
  action: { g: '#FFC48A', s: '#F2D38A', items: [['jump', 40, 6, 0.54], ['ball', 98, 44, 0.3], ['run', 108, 12, 0.48]] },
  phrases: { g: '#C9B8F0', s: '#F2D38A', items: [['hello', 70, 2, 0.6]] }
};
function islandArt(id) {
  var c = ISL[id] || { g: '#8BD17C', s: '#F2D38A', items: [] }, s = '';
  s += Ef(100, 112, 92, 22, '#7FCBF5', 0.55) + S('M22 112 Q40 104 58 112 M142 114 Q160 106 178 114', '#fff', 2.4);
  s += P('M14 96 Q8 74 30 66 Q60 54 100 58 Q150 56 176 70 Q194 82 184 98 Q170 116 100 118 Q30 118 14 96Z', c.s);
  s += P('M22 86 Q20 68 42 64 Q70 54 104 58 Q146 56 168 68 Q182 78 174 90 Q150 100 100 100 Q42 102 22 86Z', c.g, 2.2);
  s += shine(64, 66, 22, 4, -4);
  c.items.forEach(function (it) { var fn = W[it[0]]; if (fn) s += G(fn(), 'translate(' + it[1] + ' ' + it[2] + ') scale(' + it[3] + ')'); });
  if (id === 'phrases') s += R(30, 30, 12, 48, 3, '#fff') + Rf(30, 42, 12, 8, 0, '#EF5350') + Rf(30, 60, 12, 8, 0, '#EF5350') + P('M28 30 L36 18 L44 30Z', '#EF5350') + Cf(36, 26, 3, '#FFD45C') + R(132, 86, 46, 8, 2, '#C8915E') + S('M140 94 L140 106 M170 94 L170 106', '#8B5E3C', 4);
  return s;
}

// ---- scenes (400 x 240) -----------------------------------------------------------
var SCN = {
  animals: ['#CDEBFA', '#C8E59A', '#A5D06A', 'savanna'], fruit: ['#D6F0FB', '#B5E3A5', '#8BD17C', 'orchard'], toys: ['#F3EAFD', '#E7D9FB', '#D8C4F5', 'room'],
  colors: ['#DFF1FB', '#B9E0A4', '#8BD17C', 'colorforest'], family: ['#E3F4FC', '#F7DCE4', '#B5E3A5', 'village'], food: ['#FFF7E3', '#FFE7B8', '#F6D7A0', 'kitchen'],
  body: ['#FDF0EA', '#FBE1D6', '#F6C9B4', 'room'], numbers: ['#E6EBFB', '#C8D0F2', '#AAB6EA', 'mountains'], weather: ['#CFEAF7', '#BEE3C9', '#9ED39A', 'hills'],
  adventure: ['#E2F2F7', '#D8C59A', '#C4A671', 'jungle'], home: ['#FBEFF5', '#F5DCE8', '#E9C8A6', 'room'], transport: ['#DDF0FA', '#C9CED8', '#9AA3B2', 'city'],
  ocean: ['#7FC6EE', '#5FB0E4', '#F2D38A', 'underwater'], nature: ['#D6F0FB', '#A8DB98', '#7CC36E', 'hills'], action: ['#E4F4FC', '#CDEBB8', '#A9D98E', 'playground'],
  phrases: ['#E8E4FB', '#7FC6EE', '#E9D2A0', 'harbour']
};
function sceneArt(id) {
  var c = SCN[id] || SCN.nature, sky = c[0], mid = c[1], gr = c[2], t = c[3], s = '', i;
  s += '<rect width="400" height="240" fill="' + sky + '"/>';
  if (t === 'room' || t === 'kitchen') {
    for (i = 0; i < 20; i++) s += Rf(i * 20, 0, 10, 160, 0, mid, 0.5);
    if (t === 'kitchen') { for (i = 0; i < 20; i++) s += Rf(i * 20 + 1, 120, 18, 18, 3, '#fff', 0.6); s += Rf(0, 140, 400, 14, 0, '#E9B97A'); }
    s += Rf(0, 160, 400, 80, 0, gr) + S('M0 160 L400 160', '#3B2F2A', 2).replace('stroke="#3B2F2A"', 'stroke="#3B2F2A" opacity=".25"');
    for (i = 0; i < 8; i++) s += L(i * 56 + 20, 160, i * 56 - 10, 240, 2, 'rgba(59,47,42,.12)');
    s += Ef(200, 206, 120, 22, '#fff', 0.35);
    return s;
  }
  if (t === 'underwater') {
    s += Rf(0, 0, 400, 240, 0, mid, 0.5) + Pf('M0 0 L400 0 L400 30 Q300 50 200 30 Q100 10 0 30Z', '#BFE6FA', 0.6);
    for (i = 0; i < 6; i++) s += Pf('M' + (40 + i * 70) + ' 0 L' + (60 + i * 70) + ' 0 L' + (30 + i * 70) + ' 200 L' + (10 + i * 70) + ' 200Z', '#fff', 0.08);
    s += Pf('M0 200 Q100 180 200 196 Q300 210 400 190 L400 240 L0 240Z', gr);
    for (i = 0; i < 12; i++) s += C(20 + i * 33 + (i % 3) * 5, 40 + (i * 47) % 140, 2 + (i % 3), 'none', 1.2).replace('stroke="' + O + '"', 'stroke="#fff"');
    for (i = 0; i < 14; i++) s += Cf(14 + i * 29, 214 + (i % 3) * 6, 2.2, '#D9B66A');
    return s;
  }
  // outdoor
  if (['weather', 'nature', 'days'].indexOf(id) < 0) s += Ef(330, 50, 28, 28, '#FFF4C2', 0.9) + Ef(330, 50, 40, 40, '#FFF4C2', 0.35);
  if (['weather', 'nature', 'days'].indexOf(id) < 0) s += G(Pf(cloudPath(0, 0, 1), '#fff', 0.9), 'translate(90 44) scale(1.2)') + G(Pf(cloudPath(0, 0, 1), '#fff', 0.8), 'translate(230 30) scale(.9)');
  if (t === 'mountains') s += Pf('M0 170 L70 60 L120 120 L190 40 L260 130 L320 70 L400 160 L400 240 L0 240Z', mid) + Pf('M190 40 L176 62 L190 58 L204 64Z', '#fff') + Pf('M70 60 L60 76 L72 72 L82 78Z', '#fff');
  else if (t === 'city') { s += Pf('M0 150 L0 100 L30 100 L30 80 L60 80 L60 120 L90 120 L90 70 L130 70 L130 110 L160 110 L160 90 L200 90 L200 130 L230 130 L230 76 L270 76 L270 116 L300 116 L300 96 L340 96 L340 124 L370 124 L370 88 L400 88 L400 150Z', mid); for (i = 0; i < 12; i++) s += Rf(8 + i * 33, 104 + (i % 3) * 10, 8, 8, 1, '#fff', 0.6); }
  else s += Pf('M0 140 Q60 96 130 128 Q200 92 270 124 Q340 96 400 120 L400 240 L0 240Z', mid);
  s += Pf('M0 170 Q100 150 200 166 Q300 182 400 160 L400 240 L0 240Z', gr);
  if (t === 'city') s += Rf(0, 186, 400, 34, 0, '#6F7A8A') + S('M0 203 L400 203', '#fff', 3).replace('stroke-linecap="round"', 'stroke-dasharray="18 14"');
  if (t === 'village' || t === 'savanna') { for (i = 0; i < 14; i++) s += Rf(i * 30 + 4, 150, 5, 28, 2, '#D9A066'); s += Rf(0, 156, 400, 4, 0, '#D9A066') + Rf(0, 168, 400, 4, 0, '#D9A066'); }
  if (t === 'playground' || t === 'village' || t === 'jungle') s += Pf('M170 240 Q190 200 220 180 Q250 166 300 170 L320 176 Q260 180 240 200 Q220 220 230 240Z', '#F2E0B0');
  if (t === 'orchard' || t === 'hills' || t === 'colorforest' || t === 'jungle') {
    var cols = t === 'colorforest' ? ['#EF5350', '#FFD93D', '#5FB7E8', '#B48CE0', '#FF9A2E', '#F28FA6'] : (t === 'jungle' ? ['#4CA64C', '#5DB043', '#3E8A33'] : ['#6BBF5E', '#5DB043', '#7CC36E']);
    for (i = 0; i < 7; i++) { var x = 20 + i * 62, y = 132 + (i % 2) * 10; s += Ef(x, y, 26, 18, cols[i % cols.length], 0.85) + Ef(x - 8, y - 6, 8, 4, '#fff', 0.3); }
  }
  if (t === 'harbour') { s += Rf(0, 120, 400, 70, 0, '#7FC6EE') + S('M0 140 Q20 134 40 140 T80 140 T120 140 T160 140 T200 140 T240 140 T280 140 T320 140 T360 140 T400 140', '#fff', 2.4) + Rf(250, 150, 150, 14, 0, '#C8915E') + S('M270 164 L270 196 M310 164 L310 196 M350 164 L350 196 M390 164 L390 196', '#8B5E3C', 6); }
  for (i = 0; i < 18; i++) s += Ef(12 + i * 22 + (i % 2) * 7, 212 + (i % 3) * 8, 3, 1.6, '#fff', 0.35);
  return s;
}
