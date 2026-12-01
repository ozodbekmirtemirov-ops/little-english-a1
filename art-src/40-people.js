// ---- people / child figure generator --------------------------------------
var SKIN = '#FFD9BE', SKIN2 = '#E8B48C';
function limb(x, y, segs, col, w, endCol, endR) {
  // segs: [[len, angleDeg], ...] angle 0 = down, 90 = right, -90 = left, 180 = up
  var pts = [[x, y]], cx = x, cy = y, i;
  for (i = 0; i < segs.length; i++) {
    var a = segs[i][1] * Math.PI / 180;
    cx += segs[i][0] * Math.sin(a); cy += segs[i][0] * Math.cos(a);
    pts.push([cx, cy]);
  }
  var d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L');
  return { s: S(d, O, w + 5) + S(d, col, w) + (endCol ? C(cx.toFixed(1), cy.toFixed(1), endR || w * 0.62, endCol, 2.2) : ''), x: cx, y: cy };
}
function hairBack(o, hx, hy, r) {
  var c = o.hair;
  if (o.hs === 'long') return P('M' + (hx - r - 2) + ' ' + (hy - 2) + ' Q' + (hx - r - 6) + ' ' + (hy + r + 14) + ' ' + (hx - r + 6) + ' ' + (hy + r + 12) + ' L' + (hx + r - 6) + ' ' + (hy + r + 12) + ' Q' + (hx + r + 6) + ' ' + (hy + r + 14) + ' ' + (hx + r + 2) + ' ' + (hy - 2) + 'Z', c);
  if (o.hs === 'bun') return C(hx, hy - r - 3, r * 0.45, c);
  if (o.hs === 'pony') return C(hx - r - 3, hy + 2, r * 0.42, c) + C(hx + r + 3, hy + 2, r * 0.42, c);
  if (o.hs === 'curly') { var s = '', i; for (i = 0; i < 9; i++) { var a = (200 + i * 17.5) * Math.PI / 180; s += C((hx + (r + 1) * Math.cos(a)).toFixed(1), (hy + (r + 1) * Math.sin(a)).toFixed(1), r * 0.34, c, 2); } return s; }
  return '';
}
function hairFront(o, hx, hy, r) {
  var c = o.hair;
  switch (o.hs) {
    case 'bald': return P('M' + (hx - r + 1) + ' ' + (hy + 2) + ' Q' + (hx - r - 2) + ' ' + (hy - 6) + ' ' + (hx - r + 6) + ' ' + (hy - 6) + 'Z', c, 2) + P('M' + (hx + r - 1) + ' ' + (hy + 2) + ' Q' + (hx + r + 2) + ' ' + (hy - 6) + ' ' + (hx + r - 6) + ' ' + (hy - 6) + 'Z', c, 2);
    case 'baby': return P('M' + (hx - 3) + ' ' + (hy - r + 1) + ' Q' + hx + ' ' + (hy - r - 7) + ' ' + (hx + 4) + ' ' + (hy - r - 2), 'none', 2.2);
    case 'spiky': return P('M' + (hx - r) + ' ' + (hy - 2) + ' L' + (hx - r + 2) + ' ' + (hy - r - 2) + ' L' + (hx - r / 2) + ' ' + (hy - r + 2) + ' L' + (hx - 2) + ' ' + (hy - r - 6) + ' L' + (hx + 3) + ' ' + (hy - r + 1) + ' L' + (hx + r / 2 + 2) + ' ' + (hy - r - 4) + ' L' + (hx + r - 1) + ' ' + (hy - r + 4) + ' L' + (hx + r) + ' ' + (hy - 2) + ' Q' + hx + ' ' + (hy - r * 0.55) + ' ' + (hx - r) + ' ' + (hy - 2) + 'Z', c);
    default: // short, long, bun, pony, curly share a fringe cap
      return P('M' + (hx - r - 1) + ' ' + (hy + 1) + ' Q' + (hx - r) + ' ' + (hy - r - 3) + ' ' + hx + ' ' + (hy - r - 2) + ' Q' + (hx + r) + ' ' + (hy - r - 3) + ' ' + (hx + r + 1) + ' ' + (hy + 1) + ' Q' + (hx + r * 0.4) + ' ' + (hy - r * 0.55) + ' ' + (hx - r * 0.1) + ' ' + (hy - r * 0.35) + ' Q' + (hx - r * 0.6) + ' ' + (hy - r * 0.5) + ' ' + (hx - r - 1) + ' ' + (hy + 1) + 'Z', c);
  }
}
function headFace(o, hx, hy, r) {
  var s = hairBack(o, hx, hy, r) + C(hx, hy, r, o.skin || SKIN);
  var ey = hy + r * 0.12, ex = r * 0.38, er = r * 0.17;
  if (o.face === 'sleep') s += P('M' + (hx - ex - er) + ' ' + ey + ' Q' + (hx - ex) + ' ' + (ey + er * 1.5) + ' ' + (hx - ex + er) + ' ' + ey + ' M' + (hx + ex - er) + ' ' + ey + ' Q' + (hx + ex) + ' ' + (ey + er * 1.5) + ' ' + (hx + ex + er) + ' ' + ey, 'none', 2);
  else if (o.face === 'laugh') s += P('M' + (hx - ex - er) + ' ' + (ey + 1) + ' Q' + (hx - ex) + ' ' + (ey - er * 1.6) + ' ' + (hx - ex + er) + ' ' + (ey + 1) + ' M' + (hx + ex - er) + ' ' + (ey + 1) + ' Q' + (hx + ex) + ' ' + (ey - er * 1.6) + ' ' + (hx + ex + er) + ' ' + (ey + 1), 'none', 2);
  else s += eyes(hx - ex, hx + ex, ey, er);
  var my = hy + r * 0.5;
  if (o.face === 'cry') s += P('M' + (hx - r * 0.22) + ' ' + (my + 3) + ' Q' + hx + ' ' + (my - 2) + ' ' + (hx + r * 0.22) + ' ' + (my + 3), 'none', 2) + Pf('M' + (hx - ex) + ' ' + (ey + er + 1) + ' q-2 5 0 7 q2 -2 0 -7Z', '#5FB7E8') + E(hx + ex, ey + er + 5, 1.8, 3, '#7FCBF5', 1.2);
  else if (o.face === 'laugh' || o.face === 'open' || o.face === 'sing') s += P('M' + (hx - r * 0.25) + ' ' + my + ' Q' + hx + ' ' + (my + r * 0.4) + ' ' + (hx + r * 0.25) + ' ' + my + 'Z', '#C0394B', 2);
  else if (o.face !== 'none') s += smile(hx, my, r * 0.2, 2);
  if (o.face !== 'cry') s += blush(hx - r * 0.62, hx + r * 0.62, my - 1, r * 0.16);
  s += hairFront(o, hx, hy, r);
  if (o.glasses) s += C(hx - ex, ey, er * 2, 'none', 1.8) + C(hx + ex, ey, er * 2, 'none', 1.8) + L(hx - ex + er * 2, ey, hx + ex - er * 2, ey, 1.6);
  if (o.beard) s += P('M' + (hx - r * 0.5) + ' ' + (my - 2) + ' Q' + hx + ' ' + (my - 6) + ' ' + (hx + r * 0.5) + ' ' + (my - 2) + ' Q' + hx + ' ' + (my + 2) + ' ' + (hx - r * 0.5) + ' ' + (my - 2) + 'Z', o.beard, 1.8);
  if (o.hat === 'crown') s += P('M' + (hx - r * 0.7) + ' ' + (hy - r + 4) + ' L' + (hx - r * 0.8) + ' ' + (hy - r - 10) + ' L' + (hx - r * 0.35) + ' ' + (hy - r - 3) + ' L' + hx + ' ' + (hy - r - 13) + ' L' + (hx + r * 0.35) + ' ' + (hy - r - 3) + ' L' + (hx + r * 0.8) + ' ' + (hy - r - 10) + ' L' + (hx + r * 0.7) + ' ' + (hy - r + 4) + 'Z', '#FFC93C', 2) + Cf(hx, hy - r - 4, 1.8, '#EF5350');
  if (o.hat === 'tiara') s += P('M' + (hx - r * 0.6) + ' ' + (hy - r + 3) + ' L' + (hx - r * 0.3) + ' ' + (hy - r - 4) + ' L' + hx + ' ' + (hy - r - 9) + ' L' + (hx + r * 0.3) + ' ' + (hy - r - 4) + ' L' + (hx + r * 0.6) + ' ' + (hy - r + 3) + 'Z', '#FFD45C', 2) + Cf(hx, hy - r - 3, 1.8, '#F28FA6');
  if (o.hat === 'chef') s += C(hx - r * 0.55, hy - r - 7, r * 0.5, '#fff', 2) + C(hx + r * 0.55, hy - r - 7, r * 0.5, '#fff', 2) + C(hx, hy - r - 11, r * 0.6, '#fff', 2) + R(hx - r * 0.85, hy - r - 6, r * 1.7, 9, 3, '#fff', 2);
  if (o.hat === 'straw') s += E(hx, hy - r + 3, r * 1.45, 4, '#F2C94C', 2) + P('M' + (hx - r * 0.7) + ' ' + (hy - r + 2) + ' Q' + hx + ' ' + (hy - r - 14) + ' ' + (hx + r * 0.7) + ' ' + (hy - r + 2) + 'Z', '#F2C94C', 2) + Rf(hx - r * 0.7, hy - r - 2, r * 1.4, 3, 0, '#EF5350');
  if (o.hat === 'woolly') s += P('M' + (hx - r - 1) + ' ' + (hy - 1) + ' Q' + hx + ' ' + (hy - r * 2.1) + ' ' + (hx + r + 1) + ' ' + (hy - 1) + 'Z', o.hatCol || '#EF5350', 2) + C(hx, hy - r - 5, 4, '#fff', 2) + R(hx - r - 2, hy - 4, 2 * r + 4, 6, 3, '#fff', 2);
  if (o.hat === 'cap') s += P('M' + (hx - r) + ' ' + (hy - 2) + ' Q' + hx + ' ' + (hy - r * 1.9) + ' ' + (hx + r) + ' ' + (hy - 2) + 'Z', o.hatCol || '#5FB7E8', 2) + P('M' + (hx + r - 2) + ' ' + (hy - 3) + ' L' + (hx + r + 10) + ' ' + (hy - 1) + ' L' + (hx + r - 2) + ' ' + (hy + 1) + 'Z', o.hatCol || '#5FB7E8', 2);
  return s;
}
// full figure: o = {skin,hair,hs,top,bottom,dress,face,glasses,beard,hat, arms:{l:[[len,ang],...],r:...}, legs:{l:..,r:..}, extra, extraBack, x,y,s}
function figure(o) {
  var hx = 50, hy = 26, hr = 15, s = '';
  var top = o.top || '#5FB7E8', bottom = o.bottom || '#3E6FB0';
  var armL = o.arms && o.arms.l || [[13, -20], [11, -10]], armR = o.arms && o.arms.r || [[13, 20], [11, 10]];
  var legL = o.legs && o.legs.l || [[22, -4]], legR = o.legs && o.legs.r || [[22, 4]];
  if (o.extraBack) s += o.extraBack;
  // legs
  var ll = limb(45, 70, legL, o.dress ? SKIN : bottom, 7.5), lr = limb(55, 70, legR, o.dress ? SKIN : bottom, 7.5);
  s += ll.s + lr.s + E(ll.x - 2, ll.y + 2, 6, 3.6, o.shoe || '#5C4A42', 2) + E(lr.x + 2, lr.y + 2, 6, 3.6, o.shoe || '#5C4A42', 2);
  // body
  if (o.dress) s += P('M40 44 Q50 40 60 44 L68 74 Q50 80 32 74Z', o.dress);
  else s += P('M38 46 Q50 40 62 46 L62 72 Q50 75 38 72Z', top);
  if (o.apron) s += P('M43 50 L57 50 L59 72 L41 72Z', '#fff', 2);
  if (o.coat) s += P('M38 46 Q50 40 62 46 L64 76 L36 76Z', o.coat) + L(50, 46, 50, 76, 1.8);
  // arms
  var al = limb(38, 48, armL, top, 6.5, o.skin || SKIN, 4.2);
  var ar = limb(62, 48, armR, top, 6.5, o.skin || SKIN, 4.2);
  s += al.s + ar.s;
  s += headFace(o, hx, hy, hr);
  if (o.extra) s += o.extra;
  return s;
}
// arms helper: angles relative to "down" (0). Left arm: positive = outward to the left. Right arm: positive = outward to the right.
function A(l, r) { return { l: l.map(function (s) { return [s[0], -s[1]]; }), r: r }; }

// ---- family ------------------------------------------------------------------
W.mum = function () { return shadow(50, 96, 22) + figure({ hair: '#8B4A2B', hs: 'long', dress: '#F28FA6', arms: A([[13, 25], [12, 15]], [[13, 25], [12, 15]]) }) + P(heartPath(84, 22, 0.45), '#EF5350', 1.8); };
W.dad = function () { return shadow(50, 96, 22) + figure({ hair: '#5B3A24', hs: 'short', top: '#5FB7E8', bottom: '#3E5E8C', beard: null, arms: A([[13, 25], [12, 15]], [[13, 25], [12, 15]]) }) + R(46, 44, 8, 3, 1, '#EF5350', 1.6); };
W.baby = function () {
  return shadow(50, 94, 28) + E(50, 74, 22, 18, '#FFF0A8') + C(32, 86, 7, SKIN) + C(68, 86, 7, SKIN) + C(30, 64, 6, SKIN) + C(70, 64, 6, SKIN) +
    headFace({ hs: 'baby', hair: '#E8A23A' }, 50, 40, 22) + C(50, 56, 4.5, '#5FB7E8', 2) + Cf(50, 56, 1.8, '#fff');
};
W.brother = function () { return G(figure({ hair: '#5B3A24', hs: 'spiky', top: '#7CC36E', bottom: '#3E6FB0', arms: A([[12, 35], [10, 70]], [[13, 15], [11, 5]]) }), 'translate(6 8) scale(.88)') + shadow(50, 96, 20) + C(84, 84, 9, '#EF5350') + P('M75 84 Q84 78 93 84', 'none', 2); };
W.sister = function () { return G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#B48CE0', arms: A([[13, 15], [11, 5]], [[12, 35], [10, 70]]) }), 'translate(6 8) scale(.88)') + shadow(50, 96, 20) + P('M62 12 l8 -5 l0 10Z M62 12 l-8 -5 l0 10Z', '#F28FA6', 1.8); };
W.grandma = function () { return shadow(50, 96, 22) + figure({ hair: '#D8D8E0', hs: 'bun', glasses: true, dress: '#9B6FD0', arms: A([[13, 20], [11, 5]], [[13, 20], [11, 5]]) }) + P('M38 48 Q50 56 62 48', 'none', 0) + L(80, 56, 80, 96, 3.5) + P('M80 56 Q80 50 74 50', 'none', 3.5); };
W.grandad = function () { return shadow(50, 96, 22) + figure({ hair: '#D8D8E0', hs: 'bald', glasses: true, beard: '#E8E8EE', top: '#8B6A3E', bottom: '#5C4A42', arms: A([[13, 20], [11, 5]], [[13, 30], [10, 10]]) }) + L(80, 58, 80, 96, 3.5) + P('M80 58 Q80 52 74 52', 'none', 3.5); };
W.family = function () {
  return shadow(50, 96, 40) + G(figure({ hair: '#5B3A24', hs: 'short', top: '#5FB7E8', bottom: '#3E5E8C' }), 'translate(-6 6) scale(.62)') +
    G(figure({ hair: '#8B4A2B', hs: 'long', dress: '#F28FA6' }), 'translate(42 6) scale(.62)') +
    G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#FFD45C' }), 'translate(26 40) scale(.45)') + P(heartPath(50, 14, 0.4), '#EF5350', 1.8);
};
W.boy = function () { return shadow(50, 96, 22) + figure({ hair: '#5B3A24', hs: 'short', top: '#F6A04D', bottom: '#3E6FB0', hat: 'cap', hatCol: '#5FB7E8' }); };
W.girl = function () { return shadow(50, 96, 22) + figure({ hair: '#8B4A2B', hs: 'pony', dress: '#F28FA6' }) + C(36, 20, 3.5, '#FFD45C', 1.8) + C(64, 20, 3.5, '#FFD45C', 1.8); };
W.man = function () { return shadow(50, 96, 22) + figure({ hair: '#3B2F2A', hs: 'short', top: '#7CC36E', bottom: '#5C4A42', beard: '#5B3A24', skin: '#E8B48C' }); };
W.woman = function () { return shadow(50, 96, 22) + figure({ hair: '#3B2F2A', hs: 'bun', dress: '#5FB7E8', skin: '#E8B48C' }) + C(42, 34, 1.6, '#FFD45C', 1) + C(58, 34, 1.6, '#FFD45C', 1); };
W.friend = function () {
  return shadow(50, 96, 40) + G(figure({ hair: '#5B3A24', hs: 'spiky', top: '#F6A04D', bottom: '#3E6FB0', arms: A([[13, 20], [11, 10]], [[12, 70], [10, 80]]) }), 'translate(-12 10) scale(.8)') +
    G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#7CC36E', skin: '#E8B48C', arms: A([[12, 70], [10, 80]], [[13, 20], [11, 10]]) }), 'translate(32 10) scale(.8)') + P(heartPath(50, 12, 0.35), '#EF5350', 1.6);
};
W.teacher = function () {
  return shadow(44, 96, 22) + G(figure({ hair: '#8B4A2B', hs: 'bun', glasses: true, dress: '#B48CE0', arms: A([[13, 20], [11, 10]], [[12, 110], [11, 150]]) }), 'translate(-10 0)') +
    R(64, 12, 32, 24, 3, '#4C7A5A') + T('ABC', 80, 29, 11, '#fff') ;
};
W.doctor = function () {
  return shadow(50, 96, 22) + figure({ hair: '#5B3A24', hs: 'short', top: '#fff', bottom: '#5FB7E8', coat: '#fff', glasses: false }) + P('M42 46 Q40 62 50 64 Q60 62 58 46', 'none', 2.2) + C(50, 66, 3.5, '#C3C9D3', 2) +
    R(55, 52, 8, 8, 1, '#fff', 1.6) + Rf(58, 53.5, 2, 5, 0, '#EF5350') + Rf(56.5, 55, 5, 2, 0, '#EF5350');
};
W.king = function () { return shadow(50, 96, 22) + figure({ hair: '#8B4A2B', hs: 'short', beard: '#8B4A2B', hat: 'crown', top: '#C0394B', bottom: '#5C4A42', extraBack: P('M34 46 Q26 80 30 92 L70 92 Q74 80 66 46Z', '#9B2B3B') }); };
W.queen = function () { return shadow(50, 96, 22) + figure({ hair: '#E8A23A', hs: 'long', hat: 'crown', dress: '#9B6FD0' }) + Cf(50, 50, 2, '#FFD45C'); };
W.princess = function () { return shadow(50, 96, 22) + figure({ hair: '#F2C94C', hs: 'long', hat: 'tiara', dress: '#FF9CC2' }) + sparkle(82, 30, 1.2, '#FFD45C') + sparkle(18, 50, 0.9, '#FFD45C'); };
W.farmer = function () { return shadow(50, 96, 22) + figure({ hair: '#8B4A2B', hs: 'short', hat: 'straw', top: '#EF5350', bottom: '#3E6FB0', arms: A([[13, 20], [11, 10]], [[13, 30], [11, 30]]) }) + L(82, 30, 76, 96, 3) + P('M74 26 L90 26 M78 20 L78 32 M86 20 L86 32', 'none', 2.4) + R(40, 54, 20, 18, 3, '#3E6FB0', 2); };
W.cook = function () { return shadow(50, 96, 22) + figure({ hair: '#5B3A24', hs: 'short', hat: 'chef', top: '#fff', bottom: '#5C4A42', apron: true, arms: A([[13, 20], [11, 10]], [[12, 60], [10, 100]]) }) + L(82, 44, 92, 24, 3) + E(93, 21, 4, 6, '#C3C9D3', 2); };
