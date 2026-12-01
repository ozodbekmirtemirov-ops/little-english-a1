/* LITTLE ENGLISH ADVENTURE — art.js (generated from art-src/, do not edit by hand)
   All pictures are hand-built SVG. window.LEA_ART: word(id), sticker(id), island(id), scene(id), ui(name). */
(function (root) {
"use strict";
// ===== 00-core.js
// ---- core helpers -------------------------------------------------------
var O = '#3B2F2A', SW = 2.6;
var W = {};          // word art: id -> function returning inner svg (viewBox 0 0 100 100)
var STK = {};        // sticker art
var UI = {};         // ui icons
function st(fill, w) { return 'fill="' + (fill || 'none') + '" stroke="' + O + '" stroke-width="' + (w == null ? SW : w) + '" stroke-linejoin="round" stroke-linecap="round"'; }
function nf(fill) { return 'fill="' + fill + '"'; }
function C(cx, cy, r, f, w) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" ' + (f === null ? '' : st(f, w)) + '/>'; }
function Cf(cx, cy, r, f, op) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }
function E(cx, cy, rx, ry, f, w) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" ' + st(f, w) + '/>'; }
function Ef(cx, cy, rx, ry, f, op) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }
function R(x, y, w, h, rx, f, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" ' + st(f, sw) + '/>'; }
function Rf(x, y, w, h, rx, f, op) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }
function P(d, f, w) { return '<path d="' + d + '" ' + st(f, w) + '/>'; }
function Pf(d, f, op) { return '<path d="' + d + '" fill="' + f + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }
function S(d, col, w) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
function L(x1, y1, x2, y2, w, col) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (col || O) + '" stroke-width="' + (w || SW) + '" stroke-linecap="round"/>'; }
function PL(pts, w, col) {
  if (pts.indexOf('M') >= 0) {
    var d = pts.split('M').map(function (seg) { var ps = seg.trim().split(/\s+/).filter(Boolean); return ps.length ? 'M' + ps.map(function (q) { return q.replace(',', ' '); }).join(' L') : ''; }).join(' ');
    return S(d, col || O, w || SW);
  }
  return '<polyline points="' + pts + '" fill="none" stroke="' + (col || O) + '" stroke-width="' + (w || SW) + '" stroke-linecap="round" stroke-linejoin="round"/>';
}
function T(txt, x, y, size, f, sw) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-family="Nunito, \'Trebuchet MS\', system-ui, sans-serif" font-weight="900" text-anchor="middle" fill="' + (f || '#fff') + '"' + (sw ? ' stroke="' + O + '" stroke-width="' + sw + '" paint-order="stroke" stroke-linejoin="round"' : '') + '>' + txt + '</text>'; }
function G(inner, tr) { return '<g transform="' + tr + '">' + inner + '</g>'; }
function shine(cx, cy, rx, ry, rot) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (ry || rx * 0.55) + '" fill="#fff" opacity=".55"' + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>'; }
function shadow(cx, cy, rx) { return Ef(cx, cy, rx, rx * 0.16, '#3B2F2A', 0.12); }
function eyes(x1, x2, y, r) { r = r || 3.6; return Cf(x1, y, r, O) + Cf(x2, y, r, O) + Cf(x1 + r * 0.35, y - r * 0.4, r * 0.38, '#fff') + Cf(x2 + r * 0.35, y - r * 0.4, r * 0.38, '#fff'); }
function smile(cx, cy, w, sw) { w = w || 6; return P('M' + (cx - w) + ' ' + cy + ' Q' + cx + ' ' + (cy + w * 0.9) + ' ' + (cx + w) + ' ' + cy, 'none', sw); }
function blush(x1, x2, y, r) { r = r || 3.5; return Ef(x1, y, r, r * 0.6, '#FF8FA3', 0.6) + Ef(x2, y, r, r * 0.6, '#FF8FA3', 0.6); }
function kawaii(cx, cy, s) { s = s || 1; return eyes(cx - 7 * s, cx + 7 * s, cy, 3 * s) + smile(cx, cy + 5 * s, 3.5 * s, 2.2) + blush(cx - 12 * s, cx + 12 * s, cy + 5 * s, 3 * s); }
function star5(cx, cy, R1, r1, rot) {
  var p = [], i, a; rot = rot || -90;
  for (i = 0; i < 10; i++) { a = (rot + i * 36) * Math.PI / 180; var rr = i % 2 ? r1 : R1; p.push((cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1)); }
  return 'M' + p.join(' L') + 'Z';
}
function heartPath(cx, cy, s) {
  return 'M' + cx + ' ' + (cy + 14 * s) + ' C' + (cx - 26 * s) + ' ' + (cy - 2 * s) + ' ' + (cx - 14 * s) + ' ' + (cy - 22 * s) + ' ' + cx + ' ' + (cy - 10 * s) +
    ' C' + (cx + 14 * s) + ' ' + (cy - 22 * s) + ' ' + (cx + 26 * s) + ' ' + (cy - 2 * s) + ' ' + cx + ' ' + (cy + 14 * s) + 'Z';
}
function poly(cx, cy, r, n, rot) { var p = [], i, a; rot = rot || -90; for (i = 0; i < n; i++) { a = (rot + i * 360 / n) * Math.PI / 180; p.push((cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1)); } return 'M' + p.join(' L') + 'Z'; }
function cloudPath(cx, cy, s) {
  s = s || 1;
  return 'M' + (cx - 26 * s) + ' ' + (cy + 10 * s) + ' a10 10 0 0 1 2 -19 a14 14 0 0 1 24 -8 a12 12 0 0 1 22 6 a10 10 0 0 1 4 21 Z';
}
function cloud(cx, cy, s, f) { s = s || 1; return G(P(cloudPath(0, 0, 1), f || '#fff', SW / s), 'translate(' + cx + ' ' + cy + ') scale(' + s + ') translate(-1.3 6.2)'); }
function leaf(cx, cy, len, ang, f) { return G(P('M0 0 Q' + len * 0.5 + ' ' + (-len * 0.35) + ' ' + len + ' 0 Q' + len * 0.5 + ' ' + (len * 0.35) + ' 0 0Z', f || '#7CC36E', 2), 'translate(' + cx + ' ' + cy + ') rotate(' + ang + ')'); }
function sparkle(cx, cy, s, f) { s = s || 1; return Pf('M' + cx + ' ' + (cy - 6 * s) + ' Q' + (cx + 1 * s) + ' ' + (cy - 1 * s) + ' ' + (cx + 6 * s) + ' ' + cy + ' Q' + (cx + 1 * s) + ' ' + (cy + 1 * s) + ' ' + cx + ' ' + (cy + 6 * s) + ' Q' + (cx - 1 * s) + ' ' + (cy + 1 * s) + ' ' + (cx - 6 * s) + ' ' + cy + ' Q' + (cx - 1 * s) + ' ' + (cy - 1 * s) + ' ' + cx + ' ' + (cy - 6 * s) + 'Z', f || '#FFD45C'); }
function wrap(inner, vb) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (vb || '0 0 100 100') + '">' + inner + '</svg>'; }
function sc(inner, s, cx, cy) { cx = cx == null ? 50 : cx; cy = cy == null ? 50 : cy; return G(inner, 'translate(' + cx + ' ' + cy + ') scale(' + s + ') translate(' + (-cx) + ' ' + (-cy) + ')'); }

// ===== 10-animals.js
// ---- animals --------------------------------------------------------------
function faceBase(fur, opts) {
  opts = opts || {};
  var cy = opts.cy || 55, r = opts.r || 30, s = '';
  s += shadow(50, 94, 26);
  if (opts.behind) s += opts.behind;
  s += C(50, cy, r, fur);
  if (opts.after) s += opts.after;
  return s;
}
function catEars(f, inn, cy) { cy = cy || 55; return P('M24 ' + (cy - 12) + ' L22 ' + (cy - 40) + ' L44 ' + (cy - 27) + 'Z', f) + P('M76 ' + (cy - 12) + ' L78 ' + (cy - 40) + ' L56 ' + (cy - 27) + 'Z', f) + Pf('M27 ' + (cy - 17) + ' L26 ' + (cy - 33) + ' L39 ' + (cy - 26) + 'Z', inn) + Pf('M73 ' + (cy - 17) + ' L74 ' + (cy - 33) + ' L61 ' + (cy - 26) + 'Z', inn); }
function roundEars(f, inn, r, dx, dy) { r = r || 10; dx = dx || 24; dy = dy || 26; return C(50 - dx, 55 - dy, r, f) + C(50 + dx, 55 - dy, r, f) + Cf(50 - dx, 55 - dy, r * 0.55, inn) + Cf(50 + dx, 55 - dy, r * 0.55, inn); }
function whiskers() { return L(20, 62, 33, 64, 1.6) + L(20, 69, 33, 68, 1.6) + L(80, 62, 67, 64, 1.6) + L(80, 69, 67, 68, 1.6); }
function catMouth(y) { return P('M44 ' + y + ' Q47 ' + (y + 5) + ' 50 ' + y + ' Q53 ' + (y + 5) + ' 56 ' + y, 'none', 2.2); }

W.cat = function () {
  return faceBase('#F6B26B', { behind: catEars('#F6B26B', '#FFC9C9') }) +
    P('M38 30 Q40 36 38 40 M50 26 L50 36 M62 30 Q60 36 62 40', 'none', 2.4) +
    E(50, 66, 12, 8, '#FFF3E3', 0) + eyes(39, 61, 54, 4) + Pf('M46 60 L54 60 L50 65Z', '#F48FB1') + catMouth(65) + whiskers() + blush(32, 68, 64) + shine(38, 36, 8, 4, -20);
};
W.dog = function () {
  return faceBase('#D9A066', {
    behind: '', after: P('M24 40 Q12 46 16 70 Q24 74 30 62 Q30 48 24 40Z', '#8B5E3C') + P('M76 40 Q88 46 84 70 Q76 74 70 62 Q70 48 76 40Z', '#8B5E3C')
  }) + E(50, 67, 14, 10, '#FFF0DC') + eyes(39, 61, 52, 4) + E(50, 61, 6, 4.5, O, 0) + shine(48.5, 59.5, 2, 1.2) +
    P('M44 70 Q50 75 56 70', 'none', 2.2) + P('M47 72 Q50 82 53 72', '#F27E8C', 2) + Ef(64, 46, 7, 6, '#8B5E3C', 0.6) + shine(38, 36, 8, 4, -20);
};
W.bird = function () {
  return shadow(50, 92, 22) + P('M70 50 L92 44 L84 60Z', '#5FB7E8') + E(50, 56, 28, 26, '#5FB7E8') + E(50, 66, 16, 14, '#DFF1FB', 0) +
    P('M44 52 Q30 62 42 72 Q54 66 44 52Z', '#3E95CC') + eyes(42, 58, 46, 3.6) + P('M46 54 L54 54 L50 60Z', '#FFB347') +
    L(44, 82, 42, 92, 2.4) + L(56, 82, 58, 92, 2.4) + P('M46 30 Q50 22 54 30', 'none', 2.4) + shine(38, 38, 7, 4, -25);
};
W.fish = function () {
  return shadow(50, 90, 30) + P('M72 52 L92 36 L90 68Z', '#FF9F43') + E(46, 52, 32, 22, '#FFB347') + P('M40 32 Q50 20 60 32', '#FF9F43') +
    P('M36 54 Q46 62 36 70', 'none', 2.2) + P('M48 40 Q56 52 48 64', 'none', 2) + P('M58 42 Q64 52 58 62', 'none', 2) +
    eyes(28, 28, 48, 4.4) + P('M18 58 Q22 61 26 58', 'none', 2) + shine(34, 40, 8, 4, -15) + C(84, 22, 3, '#DFF1FB', 1.6) + C(90, 12, 2, '#DFF1FB', 1.4);
};
W.rabbit = function () {
  return shadow(50, 94, 24) + E(37, 26, 8, 22, '#F2F2F2') + E(63, 26, 8, 22, '#F2F2F2') + Ef(37, 27, 4, 15, '#FFC9D6') + Ef(63, 27, 4, 15, '#FFC9D6') +
    C(50, 62, 28, '#F2F2F2') + eyes(40, 60, 58, 4) + Pf('M46 65 L54 65 L50 69Z', '#F48FB1') + P('M50 69 L50 73 M44 74 Q50 78 56 74', 'none', 2) +
    R(46, 75, 8, 7, 2, '#fff', 1.8) + blush(31, 69, 68) + shine(40, 44, 7, 4, -20);
};
W.mouse = function () {
  return shadow(50, 94, 24) + roundEars('#B7B7C9', '#FFC9D6', 16, 26, 22) + C(50, 60, 26, '#C8C8D8') + eyes(41, 59, 56, 3.8) +
    C(50, 68, 4, '#F48FB1') + L(30, 66, 42, 68, 1.6) + L(30, 72, 42, 71, 1.6) + L(70, 66, 58, 68, 1.6) + L(70, 72, 58, 71, 1.6) +
    smile(50, 74, 4) + shine(40, 46, 6, 3.5, -20);
};
W.cow = function () {
  return shadow(50, 94, 26) + P('M30 30 Q24 16 32 14', 'none', 4) + P('M70 30 Q76 16 68 14', 'none', 4) + P('M30 30 Q24 16 32 14', 'none', 0) +
    P('M28 30 Q26 18 33 15', '#FFF3D6') + P('M72 30 Q74 18 67 15', '#FFF3D6') +
    E(20, 42, 12, 6, '#fff') + E(80, 42, 12, 6, '#fff') + E(50, 50, 28, 26, '#fff') + Pf('M30 34 Q40 30 42 42 Q34 48 28 42Z', O, 0.9) + Pf('M62 30 Q72 32 72 42 Q64 44 60 36Z', O, 0.9) +
    eyes(40, 60, 48, 3.6) + E(50, 72, 22, 14, '#FFB6C1') + Cf(42, 72, 3, O) + Cf(58, 72, 3, O) + P('M44 80 Q50 84 56 80', 'none', 2);
};
W.pig = function () {
  return faceBase('#FFB6C8', { behind: P('M26 36 L24 18 L42 28Z', '#FF9DB5') + P('M74 36 L76 18 L58 28Z', '#FF9DB5') }) +
    eyes(39, 61, 50, 3.8) + E(50, 64, 12, 9, '#FF9DB5') + E(46, 64, 2.2, 3.4, O, 0) + E(54, 64, 2.2, 3.4, O, 0) + smile(50, 75, 5) + blush(30, 70, 62) + shine(38, 38, 8, 4, -20);
};
W.horse = function () {
  return shadow(50, 94, 22) + P('M36 22 L34 8 L44 16Z', '#B97A4A') + P('M60 20 L64 6 L68 18Z', '#B97A4A') +
    P('M32 26 Q50 10 68 24 Q74 50 66 70 Q60 88 50 88 Q38 88 34 70 Q26 50 32 26Z', '#C98B55') +
    P('M42 14 Q50 6 60 14 Q56 26 58 36 Q50 30 46 36 Q46 24 42 14Z', '#5B3A24') +
    E(50, 74, 16, 12, '#E8C49F') + E(44, 74, 2.4, 3.2, O, 0) + E(56, 74, 2.4, 3.2, O, 0) + eyes(40, 60, 46, 3.8) + P('M45 82 Q50 85 55 82', 'none', 2) + shine(40, 30, 6, 3, -30);
};
W.sheep = function () {
  var wool = '', i, a;
  for (i = 0; i < 10; i++) { a = i * 36 * Math.PI / 180; wool += C((50 + 26 * Math.cos(a)).toFixed(1), (54 + 24 * Math.sin(a)).toFixed(1), 12, '#fff'); }
  return shadow(50, 94, 28) + wool + Cf(50, 54, 26, '#fff') + E(24, 50, 9, 5, '#5C4A42') + E(76, 50, 9, 5, '#5C4A42') + E(50, 58, 16, 19, '#5C4A42') +
    Cf(44, 54, 3.6, '#fff') + Cf(56, 54, 3.6, '#fff') + Cf(44.6, 54.4, 2, O) + Cf(56.6, 54.4, 2, O) + P('M46 68 Q50 72 54 68', 'none', 2, '#fff') +
    PL('46,68 50,71 54,68', 2, '#fff') + C(40, 34, 8, '#fff') + C(52, 31, 9, '#fff') + C(62, 35, 7, '#fff');
};
W.duck = function () {
  return shadow(50, 92, 28) + P('M22 62 Q22 86 50 86 Q80 86 82 62 Q82 50 70 52 L36 54 Q22 52 22 62Z', '#FFD45C') + P('M58 64 Q66 56 76 64 Q68 72 58 64Z', '#F5BE33') +
    C(36, 38, 18, '#FFD45C') + P('M16 40 Q8 44 16 48 Q24 48 22 42Z', '#FF9F43') + eyes(32, 32, 34, 3.6) + shine(40, 30, 5, 3, -20) + Pf('M70 34 Q72 28 78 30', 'none') + P('M80 88 L86 92 M44 88 L40 93', 'none', 2.4);
};
W.chicken = function () {
  return shadow(50, 92, 22) + P('M44 18 Q46 8 52 14 Q56 6 60 16 Q64 12 62 22Z', '#EF5350') + E(52, 58, 26, 28, '#fff') + P('M70 50 Q88 40 82 60 Q78 68 72 64Z', '#fff') +
    P('M30 46 L20 50 L30 54Z', '#FF9F43') + Pf('M32 56 Q28 64 34 66 Q38 60 32 56Z', '#EF5350') + eyes(40, 40, 42, 3.6) + P('M48 58 Q60 70 70 58', 'none', 2.2) +
    L(46, 86, 44, 94, 2.4) + L(58, 86, 60, 94, 2.4) + PL('40,94 44,94 48,94', 2.4) + PL('56,94 60,94 64,94', 2.4);
};
W.bear = function () {
  return faceBase('#A66E44', { behind: roundEars('#A66E44', '#E3B98C', 11, 24, 26) }) +
    E(50, 66, 14, 11, '#E3B98C') + eyes(39, 61, 52, 4) + E(50, 61, 5.5, 4, O, 0) + P('M50 65 L50 69 M44 70 Q50 75 56 70', 'none', 2.2) + blush(30, 70, 62) + shine(38, 38, 8, 4, -20);
};
W.lion = function () {
  var mane = '', i, a;
  for (i = 0; i < 14; i++) { a = i * (360 / 14) * Math.PI / 180; mane += C((50 + 32 * Math.cos(a)).toFixed(1), (54 + 32 * Math.sin(a)).toFixed(1), 11, '#D9822B'); }
  return shadow(50, 96, 30) + mane + Cf(50, 54, 33, '#D9822B') + C(30, 32, 7, '#F6C26B') + C(70, 32, 7, '#F6C26B') + C(50, 56, 24, '#F6C26B') +
    E(50, 66, 11, 8, '#FFE7C2', 0) + eyes(41, 59, 51, 3.8) + Pf('M45 60 L55 60 L50 66Z', '#8B4A2B') + catMouth(66) + blush(34, 66, 64, 3) + shine(42, 40, 6, 3, -20);
};
W.tiger = function () {
  return faceBase('#F28A2E', { behind: roundEars('#F28A2E', '#FFF1DC', 10, 23, 25) }) +
    P('M28 42 L36 46 M26 52 L35 53 M72 42 L64 46 M74 52 L65 53 M44 26 L46 34 M50 25 L50 34 M56 26 L54 34', 'none', 3) +
    E(50, 67, 15, 10, '#FFF1DC', 0) + eyes(39, 61, 52, 4.2) + Pf('M45 61 L55 61 L50 66Z', '#F48FB1') + catMouth(66) + whiskers() + shine(38, 38, 7, 4, -20);
};
W.elephant = function () {
  return shadow(50, 94, 28) + E(20, 52, 16, 22, '#A9B8D0') + E(80, 52, 16, 22, '#A9B8D0') + Ef(22, 52, 9, 14, '#F7C6D0') + Ef(78, 52, 9, 14, '#F7C6D0') +
    C(50, 48, 26, '#B8C6DD') + P('M42 60 Q40 80 48 90 Q54 94 58 88 Q52 84 52 70 L56 60Z', '#B8C6DD') + eyes(40, 60, 44, 3.8) + blush(34, 66, 56, 3) + shine(42, 34, 8, 4, -20) +
    P('M38 66 Q34 72 38 76', 'none', 2.4) + P('M62 66 Q66 72 62 76', 'none', 2.4);
};
W.monkey = function () {
  return shadow(50, 94, 26) + C(20, 52, 10, '#8A5A3B') + C(80, 52, 10, '#8A5A3B') + Cf(20, 52, 5.5, '#F2C9A0') + Cf(80, 52, 5.5, '#F2C9A0') +
    C(50, 52, 28, '#8A5A3B') + P('M30 50 Q30 34 42 36 Q50 40 58 36 Q70 34 70 50 Q74 64 64 74 Q50 82 36 74 Q26 64 30 50Z', '#F2C9A0') +
    eyes(41, 59, 48, 3.8) + Cf(46, 60, 1.5, O) + Cf(54, 60, 1.5, O) + P('M40 66 Q50 74 60 66', 'none', 2.4) + shine(40, 32, 7, 3.5, -20);
};
W.frog = function () {
  return shadow(50, 92, 30) + C(32, 32, 12, '#7CC36E') + C(68, 32, 12, '#7CC36E') + E(50, 60, 34, 26, '#7CC36E') +
    Cf(32, 32, 7.5, '#fff') + Cf(68, 32, 7.5, '#fff') + Cf(33, 33, 4, O) + Cf(69, 33, 4, O) + Cf(34.5, 31.5, 1.4, '#fff') + Cf(70.5, 31.5, 1.4, '#fff') +
    P('M30 60 Q50 76 70 60', 'none', 2.6) + blush(26, 74, 60, 4) + E(50, 72, 16, 8, '#B5E3A5', 0) + shine(40, 46, 8, 3, -10) +
    P('M18 82 Q24 76 30 84', '#7CC36E', 2) + P('M82 82 Q76 76 70 84', '#7CC36E', 2);
};
W.snake = function () {
  var d = 'M86 84 Q88 70 72 72 Q52 74 52 62 Q52 50 66 50 Q78 50 76 38 Q74 30 60 32';
  return shadow(54, 90, 34) + S(d, O, 17) + S(d, '#8BD17C', 12) + S('M84 80 Q86 72 74 74', '#5FA052', 0) +
    Cf(74, 72, 2.4, '#5FA052') + Cf(56, 64, 2.4, '#5FA052') + Cf(64, 51, 2.4, '#5FA052') + Cf(76, 42, 2.4, '#5FA052') +
    E(46, 32, 17, 12, '#8BD17C') + eyes(41, 52, 28, 3.2) + S('M30 36 L22 40 M22 40 L18 37 M22 40 L19 44', '#EF5350', 2) + smile(42, 36, 4, 2) + shine(48, 24, 6, 2.5);
};
W.giraffe = function () {
  return shadow(50, 96, 22) + P('M42 96 L44 50 L58 50 L60 96Z', '#F6C452') + Cf(48, 64, 4, '#C98B2E') + Cf(54, 78, 4.5, '#C98B2E') + Cf(48, 88, 3.5, '#C98B2E') +
    L(40, 10, 42, 22, 3) + L(56, 8, 54, 22, 3) + Cf(40, 9, 3.6, '#C98B2E') + Cf(56, 7, 3.6, '#C98B2E') + E(30, 26, 8, 4, '#F6C452') +
    P('M34 22 Q48 12 62 24 Q72 36 66 48 Q58 58 44 54 Q30 48 34 22Z', '#F6C452') + E(60, 46, 10, 8, '#FFE2A6') + Cf(57, 45, 1.6, O) + Cf(63, 45, 1.6, O) +
    eyes(44, 52, 30, 3.4) + Cf(40, 40, 3, '#C98B2E') + P('M56 51 Q60 54 64 51', 'none', 2);
};

// ===== 20-fruit.js
// ---- fruit ----------------------------------------------------------------
function stalk(x, y, h) { return P('M' + x + ' ' + y + ' Q' + (x + 2) + ' ' + (y - h * 0.6) + ' ' + (x + 6) + ' ' + (y - h), 'none', 3); }
W.apple = function () {
  return shadow(50, 92, 28) + stalk(48, 30, 14) + leaf(54, 20, 20, -25, '#7CC36E') +
    P('M50 32 C40 22 16 26 18 54 C20 78 36 92 50 86 C64 92 80 78 82 54 C84 26 60 22 50 32Z', '#EF5350') + shine(34, 46, 8, 5, -40) + kawaii(50, 60, 0.9);
};
W.banana = function () {
  return shadow(50, 90, 30) + P('M20 30 Q14 70 50 82 Q80 88 88 66 Q60 74 44 58 Q30 44 30 26Z', '#FFD45C') + P('M30 26 L28 18 L22 20 L20 30Z', '#8B6A3E') +
    P('M86 66 L90 70 L86 72Z', '#6B4E2E') + P('M28 40 Q32 62 54 72', 'none', 2) + shine(26, 52, 4, 10, -20) + eyes(48, 60, 70, 2.6) + smile(54, 74, 3, 2);
};
W.orange = function () {
  return shadow(50, 92, 28) + C(50, 56, 31, '#FFA53C') + leaf(52, 25, 18, -30, '#7CC36E') + Cf(50, 26, 2.4, '#6B8E3E') +
    Cf(38, 40, 1.4, '#E88A20') + Cf(64, 44, 1.4, '#E88A20') + Cf(70, 62, 1.4, '#E88A20') + Cf(30, 64, 1.4, '#E88A20') + shine(36, 42, 9, 5, -35) + kawaii(50, 60, 0.9);
};
W.grapes = function () {
  var g = '', pts = [[38, 36], [52, 34], [66, 38], [32, 50], [46, 49], [60, 50], [72, 52], [40, 63], [54, 63], [66, 66], [47, 77], [60, 78], [53, 90]];
  pts.forEach(function (p) { g += C(p[0], p[1] - 2, 8, '#9B6FD0') + shine(p[0] - 2.5, p[1] - 5, 2.5, 1.5); });
  return shadow(52, 96, 22) + P('M52 26 Q52 14 58 8', 'none', 3) + leaf(56, 18, 20, -20, '#7CC36E') + g + eyes(48, 58, 62, 2.4) + smile(53, 66, 2.6, 1.8);
};
W.pear = function () {
  return shadow(50, 94, 26) + stalk(50, 22, 12) + leaf(54, 14, 16, -20) +
    P('M50 20 C40 20 38 34 38 42 C24 52 22 72 30 82 C38 92 62 92 70 82 C78 72 76 52 62 42 C62 34 60 20 50 20Z', '#C8DC5A') + shine(40, 52, 5, 9, -10) + kawaii(50, 68, 0.85);
};
W.strawberry = function () {
  var seeds = '', pts = [[36, 46], [50, 44], [64, 46], [42, 58], [58, 58], [50, 70], [36, 62], [64, 62], [44, 78], [56, 78]];
  pts.forEach(function (p) { seeds += Ef(p[0], p[1], 1.3, 2, '#FFE38A'); });
  return shadow(50, 94, 24) + P('M50 92 C30 84 18 62 22 44 C26 32 40 30 50 34 C60 30 74 32 78 44 C82 62 70 84 50 92Z', '#F24E5E') + seeds +
    P('M30 36 L38 28 L44 34 L50 22 L56 34 L62 28 L70 36 Q50 44 30 36Z', '#5FB35A') + shine(34, 50, 4, 8, -10) + eyes(43, 57, 56, 2.8) + smile(50, 62, 3, 2);
};
W.lemon = function () {
  return shadow(50, 92, 30) + P('M14 56 Q12 50 18 48 C24 28 76 28 82 48 Q88 50 86 56 Q88 62 82 64 C76 84 24 84 18 64 Q12 62 14 56Z', '#FFE45C') +
    leaf(56, 32, 16, -40) + shine(32, 46, 10, 4, -15) + kawaii(50, 56, 0.9);
};
W.cherry = function () {
  return shadow(50, 94, 30) + P('M32 64 Q38 30 60 14 M68 66 Q64 36 60 14', 'none', 3) + leaf(60, 14, 18, 10) +
    C(32, 70, 16, '#D7263D') + C(68, 72, 16, '#D7263D') + shine(26, 64, 4, 3, -30) + shine(62, 66, 4, 3, -30) + eyes(28, 37, 72, 2.2) + eyes(64, 73, 74, 2.2);
};
W.watermelon = function () {
  var s = '', i; for (i = 0; i < 7; i++) s += Ef(26 + i * 8, 56 + Math.abs(3 - i) * -2 + 6, 1.6, 2.6, O);
  return shadow(50, 88, 36) + P('M8 40 Q50 104 92 40Z', '#4CA64C') + P('M14 42 Q50 94 86 42Z', '#E8F5C8', 0) + P('M18 42 Q50 88 82 42Z', '#F2546A', 0) + L(8, 40, 92, 40, SW) + s +
    eyes(42, 58, 48, 2.6) + smile(50, 54, 3, 2);
};
W.pineapple = function () {
  var d = '', r, c;
  for (r = 0; r < 4; r++) for (c = 0; c < 3; c++) d += P('M' + (38 + c * 12) + ' ' + (52 + r * 10) + ' l4 4 l-4 4 l-4 -4Z', 'none', 1.6);
  return shadow(50, 96, 24) + P('M50 40 L36 10 L46 22 L50 4 L54 22 L64 10Z', '#5FB35A') + P('M50 40 L30 22 L44 30 M50 40 L70 22 L56 30', '#5FB35A') +
    E(50, 68, 22, 28, '#FFC23C') + d + shine(38, 56, 4, 9, -10);
};
W.peach = function () {
  return shadow(50, 92, 28) + stalk(50, 28, 10) + leaf(54, 20, 18, -10) + P('M50 30 C24 22 16 52 24 70 C32 88 68 88 76 70 C84 52 76 22 50 30Z', '#FFB38A') +
    P('M50 32 Q42 56 50 84', 'none', 2) + Ef(64, 60, 12, 14, '#FF8F7A', 0.35) + shine(34, 46, 6, 4, -40) + eyes(38, 62, 60, 2.6);
};
W.plum = function () {
  return shadow(50, 92, 26) + stalk(50, 26, 10) + leaf(54, 18, 16, -30) + E(50, 58, 28, 32, '#7B4FA8') + P('M50 28 Q58 56 50 88', 'none', 2) + shine(38, 44, 5, 8, -15) + eyes(40, 60, 58, 2.8) + smile(50, 64, 3, 2);
};
W.mango = function () {
  return shadow(50, 92, 30) + P('M60 22 C80 28 88 54 76 74 C64 92 30 90 22 70 C16 54 28 48 40 42 C48 38 46 20 60 22Z', '#FFB43C') +
    Pf('M62 24 C80 30 88 54 76 74 C70 82 60 86 50 86 C66 72 72 46 62 24Z', '#F57F3C', 0.6) + leaf(58, 22, 18, -60) + shine(36, 58, 6, 4, -30) + eyes(42, 58, 62, 2.8) + smile(50, 68, 3, 2);
};
W.kiwi = function () {
  var s = '', i, a;
  for (i = 0; i < 12; i++) { a = i * 30 * Math.PI / 180; s += Ef((50 + 14 * Math.cos(a)).toFixed(1), (54 + 14 * Math.sin(a)).toFixed(1), 1.4, 2.6, O); }
  return shadow(50, 92, 30) + C(50, 54, 34, '#8B6A3E') + Cf(50, 54, 29, '#8BD17C') + Cf(50, 54, 22, '#A8E08A') + s + Cf(50, 54, 8, '#F4F9E8');
};
W.coconut = function () {
  return shadow(50, 92, 40) + C(36, 54, 26, '#7A5232') + Cf(28, 44, 2.6, O) + Cf(36, 40, 2.6, O) + Cf(32, 50, 2.6, O) + shine(26, 62, 5, 3, 30) +
    P('M46 64 L96 64 A25 25 0 0 1 46 64Z', '#7A5232') + Pf('M51 64 L91 64 A20 20 0 0 1 51 64Z', '#FFFDF5') + L(46, 64, 96, 64) + eyes(64, 78, 72, 2.4) + smile(71, 77, 2.6, 1.8);
};
W.melon = function () {
  return shadow(50, 92, 32) + E(50, 56, 34, 28, '#F2D16B') + P('M24 44 Q30 56 24 70 M38 34 Q44 56 38 80 M62 34 Q56 56 62 80 M76 44 Q70 56 76 70', 'none', 1.8) +
    P('M50 28 Q52 20 58 18', 'none', 3) + shine(32, 44, 8, 4, -30) + eyes(42, 58, 58, 2.8) + smile(50, 64, 3, 2);
};
W.apricot = function () {
  return shadow(50, 92, 26) + stalk(50, 30, 10) + leaf(54, 22, 16, -20) + C(50, 58, 28, '#FFB05C') + Ef(62, 64, 10, 10, '#FF8F5C', 0.4) + P('M50 32 Q44 58 50 86', 'none', 2) + shine(38, 46, 6, 4, -40) + eyes(40, 60, 58, 2.6) + smile(50, 64, 3, 2);
};
W.lime = function () {
  var seg = '', i, a;
  for (i = 0; i < 8; i++) { a = (i * 45 + 22.5) * Math.PI / 180; seg += L(50, 52, (50 + 26 * Math.cos(a)).toFixed(1), (52 + 26 * Math.sin(a)).toFixed(1), 2, '#D9F2B0'); }
  return shadow(50, 92, 30) + C(50, 52, 34, '#5DB043') + Cf(50, 52, 28, '#B5E37A') + seg + Cf(50, 52, 3, '#E9F8D4') + shine(36, 38, 8, 3, -35);
};
W.raspberry = function () {
  var g = '', r, c;
  for (r = 0; r < 5; r++) for (c = 0; c <= 4 - Math.abs(r - 1.5) | 0; c++) { var w = 5 - Math.abs(r - 1.5) | 0; g += C((50 - (w - 1) * 5 + c * 10).toFixed(1), 40 + r * 10, 6.5, '#E2456B', 2); }
  return shadow(50, 94, 22) + g + P('M38 34 L44 26 L50 32 L56 26 L62 34 Q50 38 38 34Z', '#5FB35A') + eyes(44, 56, 56, 2.4) + smile(50, 61, 2.6, 1.8);
};
W.blueberry = function () {
  return shadow(50, 92, 34) + C(34, 62, 18, '#4B6CC1') + C(66, 64, 18, '#5A7BD0') + C(50, 42, 20, '#4B6CC1') +
    P('M44 26 L50 22 L56 26 L52 30 L48 30Z', '#2F4A8A') + shine(42, 36, 5, 3, -30) + shine(28, 56, 4, 2.5, -30) + shine(60, 58, 4, 2.5, -30) + eyes(43, 57, 44, 2.6) + smile(50, 50, 3, 2);
};

// ===== 30-toys-colors.js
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

// ===== 40-people.js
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

// ===== 50-food-body-num.js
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

// ===== 60-weather-adv-home.js
// ---- weather --------------------------------------------------------------
function sunArt(cx, cy, r, face) {
  var rays = '', i, a;
  for (i = 0; i < 12; i++) { a = i * 30 * Math.PI / 180; rays += L((cx + (r + 5) * Math.cos(a)).toFixed(1), (cy + (r + 5) * Math.sin(a)).toFixed(1), (cx + (r + 14) * Math.cos(a)).toFixed(1), (cy + (r + 14) * Math.sin(a)).toFixed(1), 4, '#F5B026'); }
  return rays + C(cx, cy, r, '#FFD45C') + shine(cx - r * 0.35, cy - r * 0.4, r * 0.3, r * 0.16, -30) + (face === false ? '' : kawaii(cx, cy, r / 26));
}
function drops(xs, y0, col) { var s = ''; xs.forEach(function (x, i) { var y = y0 + (i % 2) * 10; s += P('M' + x + ' ' + y + ' q-5 8 0 11 q5 -3 0 -11Z', col || '#5FB7E8', 2); }); return s; }
W.sun = function () { return sunArt(50, 50, 26); };
W.rain = function () { return cloud(50, 40, 1.2, '#C9D6E8') + eyes(43, 57, 38, 2.6) + P('M45 46 Q50 43 55 46', 'none', 2) + drops([26, 40, 54, 68, 80], 62); };
W.snow = function () {
  function flake(x, y, r) { return G(L(0, -r, 0, r, 2.4) + L(-r * 0.87, -r / 2, r * 0.87, r / 2, 2.4) + L(-r * 0.87, r / 2, r * 0.87, -r / 2, 2.4) + C(0, 0, r * 0.25, '#fff', 1.6), 'translate(' + x + ' ' + y + ')'); }
  return cloud(50, 30, 1.1, '#E6EEF8') + flake(26, 66, 9) + flake(52, 76, 11) + flake(76, 62, 8) + flake(38, 90, 6) + flake(68, 90, 6);
};
W.cloud = function () { return shadow(50, 82, 30) + cloud(50, 54, 1.35, '#fff') + kawaii(50, 56, 1); };
W.rainbow = function () {
  var cols = ['#EF5350', '#FF9A2E', '#FFD93D', '#5DB043', '#3E8EDE', '#9B5FD0'], s = '', i;
  for (i = 0; i < 6; i++) s += S('M' + (10 + i * 5.5) + ' 78 A' + (40 - i * 5.5) + ' ' + (40 - i * 5.5) + ' 0 0 1 ' + (90 - i * 5.5) + ' 78', cols[i], 6);
  return S('M10 78 A40 40 0 0 1 90 78', O, 1.6) + s + S('M43 78 A7 7 0 0 1 57 78', O, 1.6) + cloud(16, 78, 0.6, '#fff') + cloud(84, 78, 0.6, '#fff');
};
W.umbrella = function () {
  return shadow(50, 96, 22) + P('M8 50 Q10 14 50 12 Q90 14 92 50 Q84 44 76 50 Q68 44 60 50 Q52 44 44 50 Q36 44 28 50 Q20 44 12 50Z', '#F28FA6') + Pf('M44 14 Q30 30 28 50 Q36 44 44 50 Q46 30 50 13Z', '#FFD45C') + Pf('M56 14 Q70 30 72 50 Q64 44 56 50 Q54 30 50 13Z', '#5FB7E8') +
    P('M8 50 Q10 14 50 12 Q90 14 92 50 Q84 44 76 50 Q68 44 60 50 Q52 44 44 50 Q36 44 28 50 Q20 44 12 50Z', 'none') + L(50, 12, 50, 8, 3) + P('M50 50 L50 84 Q50 92 42 92 Q36 92 36 86', 'none', 3.6) + drops([20, 82], 6, '#7FCBF5');
};
W.hat = function () { return shadow(50, 90, 34) + P('M22 74 Q18 30 50 26 Q82 30 78 74Z', '#EF5350') + P('M30 40 L70 40 M26 54 L74 54', 'none', 0) + PL('28,46 34,40 40,46 46,40 52,46 58,40 64,46 70,40 76,46', 2, '#fff') + R(16, 68, 68, 16, 8, '#fff') + C(50, 22, 9, '#fff'); };
W.wind = function () { return S('M10 36 L60 36 Q74 36 74 26 Q74 16 64 16 Q56 16 56 24', O, 5) + S('M10 36 L60 36 Q74 36 74 26 Q74 16 64 16 Q56 16 56 24', '#B7E3F5', 2.5) + S('M6 54 L76 54 Q90 54 90 66 Q90 78 78 78 Q70 78 70 70', O, 5) + S('M6 54 L76 54 Q90 54 90 66 Q90 78 78 78 Q70 78 70 70', '#B7E3F5', 2.5) + S('M18 72 L48 72', O, 5) + S('M18 72 L48 72', '#B7E3F5', 2.5) + leaf(30, 22, 14, 20, '#7CC36E') + leaf(46, 86, 12, -30, '#F6A04D'); };
W.storm = function () { return cloud(50, 34, 1.3, '#8A94A8') + P('M50 46 L38 70 L50 70 L42 94 L66 62 L54 62 L62 46Z', '#FFD45C') + drops([22, 80], 56, '#5FB7E8') + P('M38 32 L44 36 M62 32 L56 36', 'none', 2.4) + P('M44 42 Q50 38 56 42', 'none', 2); };
W.lightning = function () { return shadow(50, 96, 18) + P('M58 4 L22 54 L46 54 L34 96 L80 38 L54 38 L66 4Z', '#FFD45C') + shine(52, 20, 3, 8, 30) + sparkle(84, 20, 1.3) + sparkle(16, 80, 1.2); };
W.fog = function () { return sunArt(50, 36, 16, false) + Rf(4, 34, 92, 66, 0, '#fff', 0.55) + S('M10 52 L90 52 M18 66 L82 66 M8 80 L74 80 M26 94 L92 94', '#B7C4D8', 6) + S('M10 52 L90 52 M18 66 L82 66 M8 80 L74 80 M26 94 L92 94', '#E6EEF8', 3); };
W.hot = function () { return sunArt(36, 34, 17) + R(40, 70, 20, 24, 8, '#EF5350') + R(44, 52, 12, 30, 6, '#fff') + Rf(47, 60, 6, 22, 3, '#EF5350') + C(50, 84, 9, '#EF5350') + drops([20, 80], 70, '#7FCBF5'); };
W.cold = function () {
  return shadow(50, 96, 24) + C(50, 50, 30, '#BFE3F7') + P('M20 46 Q50 34 80 46 L80 36 Q50 20 20 36Z', '#5FB7E8') + C(50, 20, 6, '#fff') + eyes(40, 60, 52, 3.4) + PL('38,66 44,62 50,66 56,62 62,66', 2.2) + R(20, 76, 60, 12, 6, '#EF5350') + R(58, 84, 12, 14, 4, '#EF5350') +
    sparkle(86, 20, 1.2, '#7FCBF5') + sparkle(12, 30, 1, '#7FCBF5');
};
W.snowman = function () { return shadow(50, 96, 26) + C(50, 72, 24, '#fff') + C(50, 36, 17, '#fff') + R(36, 10, 28, 8, 2, '#3B2F2A', 0) + R(40, -2, 20, 14, 2, '#3B2F2A', 0) + eyes(44, 56, 33, 2.4) + P('M50 38 L64 42 L50 42Z', '#FF8A2E', 1.8) + Cf(50, 64, 2.4, O) + Cf(50, 74, 2.4, O) + Cf(50, 84, 2.4, O) + R(34, 48, 32, 7, 3.5, '#EF5350') + L(28, 64, 10, 52, 2.6) + L(72, 64, 90, 52, 2.6); };
W.coat = function () { return shadow(50, 96, 30) + P('M30 14 L44 10 Q50 18 56 10 L70 14 L90 40 L80 50 L76 44 L76 92 L24 92 L24 44 L20 50 L10 40Z', '#F6A04D') + L(50, 18, 50, 92, 2) + C(44, 40, 3, '#fff', 1.6) + C(44, 56, 3, '#fff', 1.6) + C(44, 72, 3, '#fff', 1.6) + R(56, 60, 14, 10, 3, '#F6A04D', 2) + P('M44 10 L50 26 L56 10', 'none', 2); };
W.scarf = function () { return shadow(50, 96, 26) + P('M16 30 Q50 46 84 30 L84 44 Q50 60 16 44Z', '#EF5350') + P('M60 46 L58 90 L74 90 L76 44Z', '#EF5350') + S('M60 56 L76 56 M60 70 L76 70', '#fff', 3) + PL('58,90 58,96 M62,90 62,96 M66,90 66,96 M70,90 70,96 M74,90 74,96', 2.2) + S('M30 36 L30 48 M50 40 L50 52 M70 36 L70 48', '#fff', 3); };
W.boots = function () { function b(x) { return G(P('M0 0 L20 0 L20 40 Q36 42 38 52 L38 58 L-2 58 L-2 50Z', '#5FB7E8') + R(-3, 54, 42, 6, 3, '#3E6FB0', 2) + R(-2, -2, 24, 8, 3, '#fff', 2), 'translate(' + x + ' 28)'); } return shadow(50, 94, 40) + b(10) + b(52); };
W.gloves = function () { function g(x, col, flip) { return G(P('M-14 40 L-14 6 Q-14 0 -9 0 Q-4 0 -4 6 L-4 -8 Q-4 -14 1 -14 Q6 -14 6 -8 L6 2 Q8 -4 12 -2 Q16 0 14 8 L12 40Z', col) + R(-16, 36, 30, 12, 4, '#fff', 2) + P('M-22 22 Q-26 12 -18 10 L-14 14', col, 2), 'translate(' + x + ' 40)' + (flip ? ' scale(-1 1)' : '')); } return shadow(50, 94, 38) + g(30, '#B48CE0') + g(70, '#B48CE0', true); };
W.sunglasses = function () { return shadow(50, 88, 36) + R(8, 38, 36, 26, 12, '#3B2F2A') + R(56, 38, 36, 26, 12, '#3B2F2A') + P('M44 46 Q50 40 56 46', 'none', 3) + L(8, 44, 2, 36, 3) + L(92, 44, 98, 36, 3) + shine(18, 46, 6, 3, -20) + shine(66, 46, 6, 3, -20) + sunArt(84, 14, 8, false); };
W.puddle = function () { return E(50, 76, 42, 14, '#7FCBF5') + E(50, 76, 30, 8, 'none', 1.6) + E(50, 76, 16, 4, 'none', 1.4) + G(P('M0 0 L18 0 L18 22 Q30 24 30 32 L-2 32Z', '#FFD45C'), 'translate(34 34)') + drops([20, 80], 20, '#5FB7E8') + Pf('M18 66 q-4 -6 -10 -4 M82 64 q4 -6 10 -4', 'none'); };

// ---- adventure --------------------------------------------------------------
W.book = function () { return shadow(50, 92, 36) + P('M50 26 Q32 16 10 22 L10 82 Q32 76 50 86Z', '#5FB7E8') + P('M50 26 Q68 16 90 22 L90 82 Q68 76 50 86Z', '#7CC36E') + P('M16 30 Q32 26 44 32 L44 76 Q32 70 16 74Z', '#fff', 1.6) + P('M84 30 Q68 26 56 32 L56 76 Q68 70 84 74Z', '#fff', 1.6) + S('M22 40 L38 42 M22 50 L38 52 M22 60 L34 61 M62 42 L78 40 M62 52 L78 50 M62 62 L74 61', '#B7C4D8', 2); };
W.bag = function () { return shadow(50, 96, 30) + P('M36 24 Q36 8 50 8 Q64 8 64 24', 'none', 4) + R(18, 22, 64, 70, 16, '#EF5350') + R(28, 50, 44, 30, 8, '#F28A7E') + R(18, 22, 64, 22, 14, '#D84A44') + C(50, 42, 4, '#FFD45C', 2) + shine(28, 32, 6, 2.5); };
W.key = function () { return shadow(50, 92, 30) + C(30, 40, 20, '#FFC93C') + Cf(30, 40, 8, '#fff') + C(30, 40, 8, 'none', 2) + P('M48 36 L90 36 L90 46 L84 46 L84 56 L76 56 L76 46 L70 46 L70 54 L62 54 L62 46 L48 46Z', '#FFC93C') + shine(22, 30, 5, 2.5, -40); };
W.door = function () { return shadow(50, 96, 30) + R(22, 8, 56, 88, 6, '#C8915E') + R(30, 16, 40, 30, 4, '#D9A577', 2) + R(30, 52, 40, 36, 4, '#D9A577', 2) + C(64, 54, 4, '#FFD45C', 2) + R(18, 90, 64, 6, 2, '#8B5E3C', 2); };
W.box = function () { return shadow(50, 94, 38) + P('M12 38 L50 26 L88 38 L88 80 L50 92 L12 80Z', '#D9A066') + P('M12 38 L50 50 L88 38 M50 50 L50 92', 'none') + P('M12 38 L2 24 L40 12 L50 26Z', '#E8B884') + P('M88 38 L98 24 L60 12 L50 26Z', '#E8B884') + R(26, 58, 14, 10, 1, '#fff', 1.6); };
W.clock = function () { var t = '', i, a; for (i = 0; i < 12; i++) { a = i * 30 * Math.PI / 180; t += Cf((50 + 25 * Math.cos(a)).toFixed(1), (54 + 25 * Math.sin(a)).toFixed(1), i % 3 ? 1.6 : 2.6, O); } return shadow(50, 96, 28) + C(28, 16, 9, '#FFD45C') + C(72, 16, 9, '#FFD45C') + C(50, 54, 33, '#EF5350') + C(50, 54, 28, '#fff', 2) + t + L(50, 54, 50, 36, 3.4) + L(50, 54, 64, 60, 3) + Cf(50, 54, 3, O) + L(36, 86, 30, 94, 3) + L(64, 86, 70, 94, 3); };
W.phone = function () { return shadow(50, 96, 22) + R(28, 6, 44, 86, 10, '#3B2F2A', 2) + R(32, 14, 36, 64, 4, '#7FCBF5', 0) + C(50, 84, 3.4, '#888', 1.4) + Rf(36, 20, 12, 12, 3, '#FFD45C') + Rf(52, 20, 12, 12, 3, '#F28FA6') + Rf(36, 36, 12, 12, 3, '#7CC36E') + Rf(52, 36, 12, 12, 3, '#fff') + Rf(36, 52, 12, 12, 3, '#B48CE0') + Rf(52, 52, 12, 12, 3, '#F6A04D') + shine(38, 66, 5, 2); };
W.pencil = function () { return shadow(50, 92, 34) + G(R(-34, -8, 58, 16, 3, '#FFD45C') + Rf(-34, -8, 58, 5, 0, '#FFE58A') + R(-44, -8, 12, 16, 3, '#F28FA6') + R(-34, -8, 6, 16, 0, '#C3C9D3', 2) + P('M24 -8 L42 0 L24 8Z', '#F2C99A') + P('M36 -3 L42 0 L36 3Z', O, 1), 'translate(50 50) rotate(-30)'); };
W.present = function () { return shadow(50, 96, 36) + R(16, 42, 68, 50, 6, '#F28FA6') + R(10, 30, 80, 16, 5, '#F7A8C8') + R(44, 30, 12, 62, 0, '#FFD45C', 2) + P('M50 30 Q30 6 28 22 Q28 32 50 30 Q70 32 72 22 Q70 6 50 30Z', '#FFD45C'); };
W.map = function () { return shadow(50, 94, 38) + P('M8 24 L36 16 L64 24 L92 16 L92 80 L64 88 L36 80 L8 88Z', '#FFF1C9') + P('M36 16 L36 80 M64 24 L64 88', 'none', 1.8) + S('M18 70 Q30 56 42 62 Q56 70 60 52 Q64 40 76 40', '#EF5350', 2.4) + P('M72 34 L82 44 M82 34 L72 44', 'none', 3.2).replace('stroke="' + O + '"', 'stroke="#EF5350"') + Pf('M20 36 q6 -8 12 0 q-6 6 -12 0Z', '#7CC36E') + Pf('M46 34 q4 -6 8 0Z', '#5FB7E8'); };
W.treasure = function () { return shadow(50, 94, 40) + R(10, 46, 80, 44, 6, '#B5793F') + P('M10 48 Q10 20 50 20 Q90 20 90 48Z', '#C98B55') + R(10, 44, 80, 8, 2, '#FFC93C', 2) + R(44, 40, 12, 18, 3, '#FFC93C', 2) + Cf(50, 50, 2.4, O) + R(24, 48, 6, 42, 0, '#FFC93C', 1.6) + R(70, 48, 6, 42, 0, '#FFC93C', 1.6) + sparkle(20, 14, 1.4) + sparkle(80, 10, 1.2) + C(30, 18, 5, '#FFC93C', 1.6) + C(66, 16, 4, '#FFC93C', 1.6); };
W.torch = function () { return Pf('M60 30 L100 4 L100 60Z', '#FFE58A', 0.7) + shadow(40, 94, 30) + G(R(-34, -11, 50, 22, 6, '#5FB7E8') + P('M16 -14 L30 -18 L30 18 L16 14Z', '#C3C9D3') + E(30, 0, 4, 18, '#FFF6C2', 2) + R(-14, -14, 10, 6, 2, '#EF5350', 1.6), 'translate(40 50) rotate(-30)'); };
W.crown = function () { return shadow(50, 90, 36) + P('M14 80 L10 30 L32 50 L50 20 L68 50 L90 30 L86 80Z', '#FFC93C') + R(12, 74, 76, 12, 4, '#F5B026') + C(50, 60, 6, '#EF5350', 2) + C(28, 64, 4, '#5FB7E8', 2) + C(72, 64, 4, '#7CC36E', 2) + C(10, 28, 4, '#FFC93C', 2) + C(50, 18, 4, '#FFC93C', 2) + C(90, 28, 4, '#FFC93C', 2) + shine(30, 56, 4, 7, 20); };
W.castle = function () { function tw(x, w, h) { return R(x, 96 - h, w, h, 0, '#D6CFF0') + P('M' + (x - 3) + ' ' + (96 - h) + ' L' + (x + w / 2) + ' ' + (96 - h - 18) + ' L' + (x + w + 3) + ' ' + (96 - h) + 'Z', '#9B6FD0'); } return tw(8, 22, 60) + tw(70, 22, 60) + R(26, 44, 48, 52, 0, '#E6E0F8') + PL('26,44 26,36 34,36 34,44 42,44 42,36 50,36 50,44 58,44 58,36 66,36 66,44 74,44 74,36', 2.4) + P('M40 96 L40 74 Q50 62 60 74 L60 96Z', '#8B5E3C') + R(14, 54, 10, 12, 5, '#5FB7E8', 2) + R(76, 54, 10, 12, 5, '#5FB7E8', 2) + L(19, 18, 19, 6, 2) + Pf('M19 6 L30 9 L19 12Z', '#EF5350'); };
W.tent = function () { return shadow(50, 94, 42) + P('M6 88 L50 14 L94 88Z', '#7CC36E') + P('M50 14 L30 88 L70 88Z', '#5DB043') + P('M50 50 L40 88 L60 88Z', '#3B5E36') + L(50, 14, 50, 6, 3) + Pf('M50 6 L62 9 L50 12Z', '#FFD45C') + L(4, 92, 96, 92, 2.4); };
W.camera = function () { return shadow(50, 92, 38) + R(10, 30, 80, 56, 12, '#5C6B80') + R(30, 20, 26, 14, 4, '#5C6B80') + C(50, 58, 20, '#3B2F2A') + C(50, 58, 13, '#5FB7E8', 2) + shine(45, 52, 5, 3, -30) + R(70, 38, 12, 8, 3, '#FFD45C', 2) + R(14, 36, 10, 8, 3, '#EF5350', 2); };
W.bell = function () { return shadow(50, 94, 30) + C(50, 12, 5, '#FFC93C') + P('M50 16 Q26 18 26 50 Q26 66 14 76 L86 76 Q74 66 74 50 Q74 18 50 16Z', '#FFC93C') + C(50, 82, 8, '#F5B026') + shine(38, 34, 4, 9, 15) + P('M10 30 Q6 40 10 50 M90 30 Q94 40 90 50', 'none', 2.4); };
W.rope = function () { var d = 'M14 80 Q14 50 40 50 Q66 50 66 30 Q66 14 50 14 Q36 14 38 28 Q40 40 60 40 Q86 40 86 66 Q86 86 66 86'; return shadow(50, 94, 38) + S(d, O, 13) + S(d, '#D9A066', 8.5) + S(d, '#B5793F', 2) + PL('14,80 10,90 M14,80 18,90', 2); };
W.compass = function () { return shadow(50, 94, 30) + C(50, 52, 36, '#FFC93C') + C(50, 52, 29, '#fff', 2) + P('M50 26 L58 52 L50 52Z', '#EF5350', 1.6) + P('M50 26 L42 52 L50 52Z', '#F28A7E', 1.6) + P('M50 78 L42 52 L58 52Z', '#C3C9D3', 1.6) + Cf(50, 52, 3, O) + T('N', 50, 22, 9, O) + C(50, 12, 4, '#FFC93C', 2); };
W.ladder = function () { var r = '', i; for (i = 0; i < 6; i++) r += L(32, 18 + i * 14, 68, 18 + i * 14, 5); return shadow(50, 96, 30) + L(30, 4, 30, 96, 6) + L(70, 4, 70, 96, 6) + r + S('M30 4 L30 96 M70 4 L70 96', '#D9A066', 2.5); };

// ---- home -------------------------------------------------------------------
W.house = function () { return shadow(50, 96, 40) + R(18, 46, 64, 48, 2, '#FFE3B3') + P('M8 50 L50 12 L92 50Z', '#EF5350') + R(62, 18, 10, 20, 1, '#B5793F') + P('M40 94 L40 66 Q50 58 60 66 L60 94Z', '#8B5E3C') + R(24, 56, 12, 12, 2, '#7FCBF5', 2) + R(66, 56, 12, 12, 2, '#7FCBF5', 2) + Cf(56, 80, 1.6, '#FFD45C'); };
W.bed = function () { return shadow(50, 94, 42) + R(6, 34, 10, 58, 3, '#C8915E') + R(84, 50, 10, 42, 3, '#C8915E') + R(14, 58, 72, 22, 4, '#fff') + R(30, 52, 56, 28, 6, '#5FB7E8') + Cf(46, 64, 2, '#fff') + Cf(62, 70, 2, '#fff') + Cf(76, 62, 2, '#fff') + R(16, 46, 22, 14, 6, '#fff') + Rf(14, 80, 72, 4, 0, '#C8915E'); };
W.chair = function () { return shadow(50, 96, 30) + R(28, 8, 40, 46, 6, '#F6A04D') + R(36, 16, 24, 30, 4, '#FFC48A', 2) + R(22, 52, 54, 10, 4, '#F28A2E') + L(28, 62, 26, 94, 5) + L(70, 62, 72, 94, 5) + L(40, 62, 40, 86, 4) + L(58, 62, 58, 86, 4); };
W.table = function () { return shadow(50, 96, 40) + R(6, 40, 88, 12, 4, '#C8915E') + L(16, 52, 16, 92, 6) + L(84, 52, 84, 92, 6) + C(30, 32, 7, '#EF5350', 2) + R(56, 24, 14, 16, 3, '#5FB7E8', 2) + P('M70 28 Q78 28 76 36 L70 36', 'none', 2); };
W.window = function () { return R(14, 10, 72, 80, 6, '#fff') + R(20, 16, 60, 68, 2, '#BFE3F7', 2) + cloud(40, 34, 0.5, '#fff') + sunArt(64, 30, 7, false) + L(50, 16, 50, 84, 3) + L(20, 50, 80, 50, 3) + P('M14 10 Q4 50 10 90 L20 90 Q16 50 22 10Z', '#F28FA6', 2) + P('M86 10 Q96 50 90 90 L80 90 Q84 50 78 10Z', '#F28FA6', 2); };
W.cup = function () { return shadow(50, 94, 32) + P('M18 30 L74 30 L68 84 Q46 92 24 84Z', '#5FB7E8') + P('M72 40 Q92 40 88 58 Q84 70 68 68', 'none', 5) + E(46, 30, 28, 5, '#fff') + P(heartPath(46, 58, 0.45), '#fff', 2) + P('M34 20 Q30 12 34 4 M52 20 Q48 12 52 4', 'none', 2); };
W.spoon = function () { return shadow(50, 92, 30) + G(E(0, -26, 12, 16, '#C3C9D3') + shine(-4, -32, 4, 6, 0) + R(-4, -12, 8, 50, 4, '#C3C9D3'), 'translate(50 52) rotate(35)'); };
W.fork = function () { return shadow(50, 92, 30) + G(P('M-12 -42 L-12 -24 Q-12 -12 -4 -10 L-4 40 Q-4 44 0 44 Q4 44 4 40 L4 -10 Q12 -12 12 -24 L12 -42 L7 -42 L7 -24 L2 -24 L2 -42 L-2 -42 L-2 -24 L-7 -24 L-7 -42Z', '#C3C9D3'), 'translate(50 50) rotate(35)'); };
W.sofa = function () { return shadow(50, 94, 44) + R(14, 26, 72, 36, 10, '#B48CE0') + R(4, 44, 20, 38, 8, '#9B6FD0') + R(76, 44, 20, 38, 8, '#9B6FD0') + R(20, 54, 60, 24, 6, '#C9B8F0') + L(50, 54, 50, 78, 2) + L(14, 82, 14, 92, 4) + L(86, 82, 86, 92, 4) + R(28, 32, 16, 16, 4, '#FFD45C', 2); };
W.lamp = function () { return Pf('M30 44 L70 44 L86 92 L14 92Z', '#FFF6C2', 0.6) + shadow(50, 94, 22) + P('M30 12 L70 12 L80 44 L20 44Z', '#FFD45C') + L(50, 44, 50, 86, 4) + R(32, 84, 36, 8, 4, '#F6A04D') + L(60, 44, 60, 56, 1.8) + Cf(60, 58, 2.6, '#F6A04D'); };
W.plate = function () { return shadow(50, 88, 40) + E(50, 54, 44, 30, '#fff') + E(50, 54, 30, 19, '#EAF6FD', 2) + C(40, 50, 7, '#EF5350', 2) + leaf(54, 54, 14, -20, '#7CC36E') + C(60, 60, 5, '#FFD45C', 2); };
W.bath = function () { return shadow(50, 94, 44) + C(34, 30, 8, '#DFF1FB', 2) + C(56, 26, 10, '#DFF1FB', 2) + C(72, 34, 7, '#DFF1FB', 2) + P('M6 44 L94 44 L88 78 Q86 86 76 86 L24 86 Q14 86 12 78Z', '#fff') + Rf(10, 44, 80, 8, 0, '#7FCBF5') + L(4, 44, 96, 44, 4) + P('M84 44 L84 18 Q84 10 76 10 L70 10 L70 16', 'none', 3.4) + L(24, 86, 22, 94, 4) + L(76, 86, 78, 94, 4) + G(E(0, 0, 8, 6, '#FFD45C', 2) + C(6, -6, 5, '#FFD45C', 2) + P('M10 -6 L15 -5 L10 -3Z', '#FF8A2E', 1.4), 'translate(40 38)'); };
W.towel = function () { return shadow(50, 96, 30) + L(10, 16, 90, 16, 4) + P('M22 16 L78 16 L78 88 L22 88Z', '#F28FA6') + S('M22 70 L78 70 M22 78 L78 78', '#fff', 3) + P('M22 16 L78 16 L78 88 L22 88Z', 'none') + PL('24,88 24,94 M32,88 32,94 M40,88 40,94 M48,88 48,94 M56,88 56,94 M64,88 64,94 M72,88 72,94', 2); };
W.soap = function () { return shadow(50, 90, 36) + R(16, 46, 68, 36, 14, '#B5E3A5') + T('SOAP', 50, 70, 13, '#4E9A4E') + C(30, 32, 9, '#DFF1FB', 2) + C(50, 24, 12, '#DFF1FB', 2) + C(70, 34, 7, '#DFF1FB', 2) + shine(46, 18, 3, 2, -30) + shine(26, 28, 2, 1.4, -30); };
W.toothbrush = function () { return shadow(50, 92, 36) + G(R(-40, -6, 60, 12, 6, '#5FB7E8') + R(18, -10, 24, 10, 3, '#fff') + S('M20 -10 L20 -20 M24 -10 L24 -20 M28 -10 L28 -20 M32 -10 L32 -20 M36 -10 L36 -20 M40 -10 L40 -20', O, 2.4) + P('M16 -26 Q26 -34 36 -28 Q46 -30 44 -22 L16 -20Z', '#fff', 2), 'translate(46 60) rotate(-20)'); };
W.tv = function () { return shadow(50, 96, 38) + L(36, 14, 46, 24, 2.4) + L(64, 12, 54, 24, 2.4) + R(8, 24, 84, 58, 10, '#5C6B80') + R(16, 32, 68, 42, 6, '#7FCBF5', 2) + kawaii(50, 52, 0.9) + L(30, 82, 26, 94, 4) + L(70, 82, 74, 94, 4); };
W.fridge = function () { return shadow(50, 96, 28) + R(24, 4, 52, 90, 8, '#EAF6FD') + L(24, 36, 76, 36, 2.6) + L(32, 14, 32, 28, 4) + L(32, 46, 32, 64, 4) + C(60, 18, 4, '#EF5350', 1.6) + R(50, 50, 16, 12, 2, '#FFD45C', 1.6) + shine(66, 60, 3, 14) + R(28, 92, 8, 4, 1, '#C3C9D3', 1.4) + R(64, 92, 8, 4, 1, '#C3C9D3', 1.4); };
W.pillow = function () { return shadow(50, 88, 40) + P('M12 30 Q50 22 88 30 Q94 52 88 74 Q50 82 12 74 Q6 52 12 30Z', '#F7C9D6') + P('M12 30 L4 24 M88 30 L96 24 M12 74 L4 80 M88 74 L96 80', 'none', 2.6) + P('M40 52 Q44 56 48 52 M56 52 Q60 56 64 52', 'none', 2) + P('M30 14 l4 -6 l4 6 M66 12 l3 -4 l3 4', 'none', 0) + T('z', 76, 20, 12, '#9B6FD0') + T('z', 86, 10, 9, '#9B6FD0'); };
W.mirror = function () { return shadow(50, 96, 24) + E(50, 44, 30, 38, '#F6C26B') + E(50, 44, 23, 31, '#DFF1FB', 2) + P('M36 30 L48 22 M36 40 L58 24', 'none', 0) + S('M36 32 L50 20 M38 44 L60 26', '#fff', 4) + R(44, 82, 12, 12, 2, '#F6C26B'); };
W.kettle = function () { return shadow(50, 94, 34) + P('M22 88 Q14 56 30 38 L70 38 Q86 56 78 88Z', '#EF5350') + P('M22 54 L8 40 Q4 36 8 34 L12 34 L26 48', '#EF5350', 2.4) + P('M32 38 Q32 20 50 20 Q68 20 68 38', 'none', 4.5) + R(42, 30, 16, 8, 3, '#FFD45C', 2) + P('M50 14 Q44 6 50 0 M60 14 Q54 6 60 0', 'none', 2) + shine(36, 52, 4, 9, 10); };

// ===== 70-trans-ocean-nature.js
// ---- transport ---------------------------------------------------------------
function wheel(x, y, r) { return C(x, y, r, '#3B2F2A') + Cf(x, y, r * 0.45, '#C3C9D3'); }
function win(x, y, w, h) { return R(x, y, w, h, 3, '#BFE3F7', 2) + shine(x + w * 0.3, y + h * 0.3, w * 0.15, h * 0.15, -30); }
W.car = function () { return shadow(50, 90, 42) + P('M8 70 L8 56 Q8 48 18 46 L28 44 L38 28 Q42 24 50 24 L66 24 Q72 24 76 30 L84 44 Q94 46 94 56 L94 70Z', '#EF5350') + P('M42 30 L36 44 L56 44 L56 30Z', '#BFE3F7', 2) + P('M62 30 L62 44 L78 44 L70 30Z', '#BFE3F7', 2) + wheel(28, 72, 10) + wheel(74, 72, 10) + R(86, 52, 8, 6, 2, '#FFD45C', 1.6) + shine(22, 52, 6, 2); };
W.bus = function () { return shadow(50, 92, 44) + R(4, 22, 92, 56, 10, '#FFC93C') + win(12, 30, 16, 16) + win(32, 30, 16, 16) + win(52, 30, 16, 16) + R(74, 30, 14, 36, 3, '#BFE3F7', 2) + Rf(4, 56, 92, 4, 0, '#F6A04D') + wheel(24, 80, 9) + wheel(76, 80, 9) + R(88, 64, 8, 6, 2, '#fff', 1.6) + T('BUS', 32, 72, 10, '#fff', 0); };
W.train = function () { return shadow(50, 92, 44) + L(2, 92, 98, 92, 3) + R(40, 26, 50, 50, 6, '#5FB7E8') + win(50, 34, 30, 18) + R(8, 46, 36, 30, 4, '#EF5350') + R(14, 26, 12, 22, 2, '#3B2F2A', 0) + C(20, 20, 8, '#E6EEF8', 2) + C(30, 10, 6, '#E6EEF8', 2) + P('M8 76 L2 86 L12 86Z', '#FFD45C', 2) + wheel(22, 82, 8) + wheel(52, 82, 8) + wheel(76, 82, 8) + R(84, 50, 8, 6, 2, '#FFD45C', 1.6); };
W.plane = function () { return shadow(50, 92, 36) + P('M10 50 Q10 40 22 40 L80 40 Q96 42 96 50 Q96 58 80 60 L22 60 Q10 60 10 50Z', '#fff') + P('M40 50 L58 50 L46 82 L36 82Z', '#5FB7E8') + P('M44 42 L56 42 L46 18 L38 18Z', '#5FB7E8') + P('M14 44 L8 26 L20 26 L26 42Z', '#EF5350') + Cf(64, 48, 3, '#7FCBF5') + Cf(72, 48, 3, '#7FCBF5') + Cf(56, 48, 3, '#7FCBF5') + P('M84 44 Q92 46 94 50 L84 50Z', '#7FCBF5', 1.6); };
W.boat = function () { return S('M2 86 Q14 80 26 86 Q38 92 50 86 Q62 80 74 86 Q86 92 98 86', '#5FB7E8', 4) + P('M10 64 L90 64 L76 84 L24 84Z', '#EF5350') + L(50, 64, 50, 10, 3) + P('M52 12 L84 58 L52 58Z', '#fff') + P('M48 18 L22 58 L48 58Z', '#FFD45C') + Rf(16, 70, 68, 4, 0, '#fff') ; };
W.bike = function () { return shadow(50, 92, 44) + C(24, 66, 18, 'none', 4) + C(76, 66, 18, 'none', 4) + Cf(24, 66, 3, O) + Cf(76, 66, 3, O) + PL('24,66 42,42 68,42 76,66', 3.6, '#EF5350') + PL('42,42 52,66 68,42', 3.6, '#EF5350') + PL('24,66 52,66', 3.6, '#EF5350') + L(40, 36, 44, 42, 3) + R(32, 32, 14, 5, 2.5, '#3B2F2A', 0) + L(68, 42, 64, 28, 3) + L(58, 28, 70, 28, 3.4); };
W.lorry = function () { return shadow(50, 92, 46) + R(4, 26, 60, 50, 4, '#7CC36E') + P('M66 40 L84 40 L96 56 L96 76 L66 76Z', '#F6A04D') + P('M72 44 L84 44 L92 56 L72 56Z', '#BFE3F7', 2) + wheel(20, 80, 9) + wheel(46, 80, 9) + wheel(80, 80, 9) + S('M12 40 L56 40 M12 52 L56 52', '#5DB043', 2); };
W.taxi = function () { return W.car().replace(/#EF5350/g, '#FFC93C') + R(42, 14, 20, 10, 3, '#fff') + T('TAXI', 52, 22, 7, O) + PL('14,62 90,62', 0) + Rf(10, 58, 84, 5, 0, '#3B2F2A', 0.8); };
W.ship = function () { return S('M2 88 Q14 82 26 88 Q38 94 50 88 Q62 82 74 88 Q86 94 98 88', '#5FB7E8', 4) + P('M4 58 L96 58 L84 84 L14 84Z', '#3E6FB0') + R(22, 40, 56, 18, 3, '#fff') + Cf(32, 49, 3, '#7FCBF5') + Cf(44, 49, 3, '#7FCBF5') + Cf(56, 49, 3, '#7FCBF5') + Cf(68, 49, 3, '#7FCBF5') + R(34, 24, 12, 16, 2, '#EF5350') + R(54, 24, 12, 16, 2, '#EF5350') + Rf(34, 24, 12, 4, 0, '#3B2F2A') + Rf(54, 24, 12, 4, 0, '#3B2F2A') + C(46, 14, 6, '#E6EEF8', 2) + Rf(4, 66, 92, 4, 0, '#fff'); };
W.helicopter = function () { return shadow(50, 94, 34) + L(14, 14, 86, 14, 4) + L(50, 14, 50, 26, 4) + P('M20 54 Q20 28 46 28 Q74 28 74 54 Q74 72 48 72 Q20 72 20 54Z', '#F6A04D') + P('M72 46 L94 40 L94 50 L72 56Z', '#F6A04D') + C(93, 42, 6, 'none', 2) + P('M28 50 Q28 34 46 34 L46 52Z', '#BFE3F7', 2) + L(30, 72, 30, 84, 3) + L(62, 72, 62, 84, 3) + L(20, 84, 72, 84, 4); };
W.rocket = function () { return Pf('M40 82 Q50 104 60 82Z', '#FF8A2E') + Pf('M44 82 Q50 96 56 82Z', '#FFD45C') + P('M50 4 Q74 26 70 74 L30 74 Q26 26 50 4Z', '#fff') + P('M50 4 Q62 14 66 26 L34 26 Q38 14 50 4Z', '#EF5350') + C(50, 42, 9, '#5FB7E8') + shine(47, 39, 3, 2) + P('M30 56 L14 76 L30 74Z', '#EF5350') + P('M70 56 L86 76 L70 74Z', '#EF5350') + R(40, 74, 20, 8, 2, '#C3C9D3') + sparkle(14, 20, 1.2) + sparkle(86, 34, 1); };
W.tractor = function () { return shadow(50, 92, 44) + R(8, 46, 54, 24, 4, '#5DB043') + R(44, 18, 26, 36, 3, '#5DB043') + R(48, 24, 18, 18, 2, '#BFE3F7', 2) + L(18, 46, 18, 26, 4) + C(70, 70, 22, '#3B2F2A') + Cf(70, 70, 10, '#FFC93C') + C(20, 78, 12, '#3B2F2A') + Cf(20, 78, 5, '#FFC93C') + R(4, 54, 10, 8, 2, '#FFD45C', 1.6); };
W.scooter = function () { return shadow(50, 92, 40) + C(18, 80, 9, '#3B2F2A') + Cf(18, 80, 4, '#C3C9D3') + C(82, 80, 9, '#3B2F2A') + Cf(82, 80, 4, '#C3C9D3') + R(16, 70, 60, 7, 3, '#5FB7E8') + L(76, 74, 68, 14, 4.5) + L(58, 14, 78, 14, 5) + S('M68 14 L76 74', '#5FB7E8', 2); };
W.motorbike = function () { return shadow(50, 92, 44) + C(20, 72, 14, '#3B2F2A') + Cf(20, 72, 6, '#C3C9D3') + C(80, 72, 14, '#3B2F2A') + Cf(80, 72, 6, '#C3C9D3') + P('M20 72 L36 50 L66 50 L80 72', 'none', 4) + P('M32 52 Q36 38 52 40 L66 40 Q74 42 72 52Z', '#EF5350') + R(36, 34, 22, 7, 3.5, '#3B2F2A', 0) + L(70, 44, 78, 28, 4) + L(72, 28, 86, 28, 4) + C(84, 44, 4, '#FFD45C', 1.6); };
W.fireengine = function () { return shadow(50, 92, 46) + R(4, 34, 70, 42, 4, '#E53935') + P('M74 46 L90 46 Q96 48 96 56 L96 76 L74 76Z', '#E53935') + R(78, 50, 12, 12, 2, '#BFE3F7', 2) + L(8, 26, 62, 18, 4) + L(8, 32, 62, 24, 4) + L(16, 25, 16, 31, 2.4) + L(28, 23, 28, 29, 2.4) + L(40, 21, 40, 27, 2.4) + L(52, 19, 52, 25, 2.4) + R(70, 26, 10, 8, 3, '#5FB7E8', 2) + wheel(22, 80, 9) + wheel(54, 80, 9) + wheel(84, 80, 8) + Rf(4, 58, 70, 4, 0, '#fff'); };
W.ambulance = function () { return shadow(50, 92, 46) + R(4, 30, 64, 46, 5, '#fff') + P('M68 42 L86 42 Q96 46 96 58 L96 76 L68 76Z', '#fff') + R(72, 46, 12, 12, 2, '#BFE3F7', 2) + Rf(30, 42, 10, 26, 1, '#E53935') + Rf(22, 50, 26, 10, 1, '#E53935') + R(28, 22, 14, 8, 3, '#5FB7E8', 2) + Rf(4, 64, 92, 4, 0, '#E53935') + wheel(22, 80, 9) + wheel(80, 80, 9); };
W.policecar = function () { return W.car().replace(/#EF5350/g, '#3E6FB0') + Rf(10, 56, 82, 6, 0, '#fff') + R(44, 14, 8, 10, 2, '#EF5350') + R(52, 14, 8, 10, 2, '#5FB7E8') + T('POLICE', 50, 62, 6, '#3E6FB0'); };
W.van = function () { return shadow(50, 92, 44) + P('M4 74 L4 30 Q4 22 12 22 L66 22 Q72 22 76 28 L94 50 L96 74Z', '#B48CE0') + P('M70 30 L86 50 L70 50Z', '#BFE3F7', 2) + R(12, 30, 20, 16, 3, '#BFE3F7', 2) + L(62, 30, 62, 72, 2) + wheel(24, 78, 10) + wheel(78, 78, 10) + R(88, 58, 8, 6, 2, '#FFD45C', 1.6); };
W.submarine = function () { return Rf(0, 0, 100, 100, 0, '#DFF1FB', 0.5) + C(84, 20, 4, '#fff', 1.6) + C(90, 10, 3, '#fff', 1.4) + P('M10 60 Q10 40 34 40 L74 40 Q94 42 94 60 Q94 78 74 80 L34 80 Q10 80 10 60Z', '#FFC93C') + R(40, 24, 22, 18, 4, '#FFC93C') + L(54, 24, 54, 10, 3) + L(54, 10, 64, 10, 3) + C(36, 60, 7, '#7FCBF5') + C(56, 60, 7, '#7FCBF5') + C(76, 60, 7, '#7FCBF5') + P('M10 60 L2 48 L2 72Z', '#F6A04D'); };
W.airballoon = function () { return P('M50 6 C22 6 16 32 26 50 C34 62 42 66 44 72 L56 72 C58 66 66 62 74 50 C84 32 78 6 50 6Z', '#EF5350') + Pf('M50 6 C40 6 36 32 40 50 C42 62 46 66 47 72 L53 72 C54 66 58 62 60 50 C64 32 60 6 50 6Z', '#FFD45C') + P('M50 6 C22 6 16 32 26 50 C34 62 42 66 44 72 L56 72 C58 66 66 62 74 50 C84 32 78 6 50 6Z', 'none') + L(44, 72, 42, 82, 1.8) + L(56, 72, 58, 82, 1.8) + R(40, 82, 20, 12, 3, '#C8915E') + cloud(16, 82, 0.4, '#fff') + cloud(86, 30, 0.35, '#fff'); };

// ---- ocean -----------------------------------------------------------------
function waterBg() { return Rf(0, 0, 100, 100, 18, '#DCEEFB', 0.65); }
function bub(x, y, r) { return C(x, y, r, '#fff', 1.4); }
W.sea = function () { return Rf(4, 30, 92, 64, 14, '#4FA3E0') + S('M4 44 Q16 36 28 44 Q40 52 52 44 Q64 36 76 44 Q88 52 96 44', '#fff', 3) + S('M4 62 Q16 54 28 62 Q40 70 52 62 Q64 54 76 62 Q88 70 96 62', '#9ED3F5', 3) + R(4, 30, 92, 64, 14, 'none') + sunArt(76, 16, 8, false) + cloud(28, 18, 0.45, '#fff'); };
W.whale = function () { return S('M50 20 Q44 8 36 10 M50 20 Q56 8 64 10 M50 20 L50 6', '#5FB7E8', 3) + shadow(50, 92, 40) + P('M8 60 Q8 30 46 28 Q76 28 82 52 L94 40 Q98 52 92 64 Q98 74 94 82 L80 70 Q70 86 42 86 Q8 86 8 60Z', '#5B8DEF') + P('M12 68 Q30 80 56 76 Q72 72 78 66 Q70 84 42 84 Q16 84 12 68Z', '#DFEBFF', 0) + eyes(26, 26, 54, 3.4) + P('M14 64 Q22 70 32 66', 'none', 2.2) + blush(34, 34, 62, 3) + shine(36, 38, 8, 3, -15); };
W.dolphin = function () { return S('M4 88 Q16 82 28 88 Q40 94 52 88', '#5FB7E8', 3) + P('M14 70 Q20 30 60 26 Q80 26 90 36 L80 40 Q84 52 70 60 Q60 68 42 70 L36 84 L28 72 Q18 74 14 70Z', '#7FA8D8') + P('M54 26 L50 12 L66 26Z', '#7FA8D8') + P('M90 36 Q96 38 98 42 L86 42Z', '#7FA8D8', 2) + eyes(74, 74, 36, 2.8) + P('M80 44 Q84 46 88 44', 'none', 1.8) + P('M24 66 Q46 64 64 54', 'none', 0) + shine(46, 36, 8, 3, -20) + bub(20, 30, 3) + bub(28, 20, 2); };
W.shark = function () { return waterBg() + P('M6 58 Q20 36 54 36 Q82 38 94 54 Q80 70 50 70 Q22 70 6 58Z', '#8A9BB0') + P('M10 60 Q40 70 90 56 Q76 70 50 70 Q22 70 10 60Z', '#fff', 0) + P('M44 38 L54 14 L64 38Z', '#8A9BB0') + P('M6 58 L0 40 L16 52 M6 58 L0 76 L16 64', '#8A9BB0') + eyes(78, 78, 48, 2.8) + PL('64,60 68,56 72,60 76,56 80,60', 1.8) + P('M56 46 L56 54 M60 46 L60 54', 'none', 1.6); };
W.octopus = function () { var t = '', i; for (i = 0; i < 6; i++) { var x = 22 + i * 11.2; t += S('M' + x + ' 56 Q' + (x - 6) + ' 74 ' + (x + (i % 2 ? 6 : -6)) + ' 90', O, 11) + S('M' + x + ' 56 Q' + (x - 6) + ' 74 ' + (x + (i % 2 ? 6 : -6)) + ' 90', '#B48CE0', 7); } return shadow(50, 96, 34) + t + C(50, 40, 28, '#B48CE0') + Rf(24, 48, 52, 12, 0, '#B48CE0') + kawaii(50, 42, 1) + Cf(36, 24, 3, '#9B6FD0') + Cf(64, 26, 2.4, '#9B6FD0') + shine(40, 24, 7, 3, -25); };
W.crab = function () { return shadow(50, 94, 38) + L(20, 72, 8, 86, 3.4) + L(28, 76, 20, 92, 3.4) + L(80, 72, 92, 86, 3.4) + L(72, 76, 80, 92, 3.4) + L(28, 54, 16, 34, 4) + L(72, 54, 84, 34, 4) + P('M8 30 Q4 14 16 12 Q24 12 22 22 L14 22 Q14 28 22 28 Q20 36 8 30Z', '#EF5350') + P('M92 30 Q96 14 84 12 Q76 12 78 22 L86 22 Q86 28 78 28 Q80 36 92 30Z', '#EF5350') + E(50, 66, 30, 20, '#EF5350') + L(42, 46, 40, 36, 2.4) + L(58, 46, 60, 36, 2.4) + C(40, 34, 5, '#fff', 2) + C(60, 34, 5, '#fff', 2) + Cf(40, 34, 2.4, O) + Cf(60, 34, 2.4, O) + smile(50, 68, 5); };
W.turtle = function () { return shadow(50, 92, 40) + E(84, 58, 10, 8, '#8BD17C') + eyes(86, 86, 55, 2.2) + E(24, 82, 8, 5, '#8BD17C') + E(70, 82, 8, 5, '#8BD17C') + E(12, 66, 6, 4, '#8BD17C') + P('M14 72 Q14 30 50 30 Q86 30 86 72Z', '#5DB043') + P('M50 30 L50 72 M30 40 L38 54 L30 72 M70 40 L62 54 L70 72 M38 54 L62 54', 'none', 2) + R(10, 70, 80, 8, 4, '#C8E89A') + shine(36, 38, 8, 3, -20); };
W.penguin = function () { return shadow(50, 96, 26) + E(50, 56, 28, 36, '#3B3F52') + E(50, 62, 19, 28, '#fff', 0) + E(22, 58, 6, 18, '#3B3F52') + E(78, 58, 6, 18, '#3B3F52') + eyes(42, 58, 40, 3) + P('M45 46 L55 46 L50 54Z', '#FF9F43', 1.8) + E(40, 92, 8, 4, '#FF9F43') + E(60, 92, 8, 4, '#FF9F43') + blush(36, 64, 50, 3) + shine(38, 28, 6, 3, -20); };
W.shell = function () { var r = '', i; for (i = -3; i <= 3; i++) r += L(50, 84, 50 + i * 11, 24 + Math.abs(i) * 5, 2); return shadow(50, 94, 34) + P('M50 84 L18 44 Q20 16 50 14 Q80 16 82 44Z', '#F7C9D6') + r + P('M40 84 L60 84 L56 92 L44 92Z', '#F28FA6') + P('M50 84 L18 44 Q20 16 50 14 Q80 16 82 44Z', 'none'); };
W.starfish = function () { return shadow(50, 94, 32) + P(star5(50, 54, 42, 20), '#FF9A5C') + Cf(50, 28, 2, '#FFD08A') + Cf(28, 48, 2, '#FFD08A') + Cf(72, 48, 2, '#FFD08A') + Cf(36, 74, 2, '#FFD08A') + Cf(64, 74, 2, '#FFD08A') + kawaii(50, 54, 0.75); };
W.jellyfish = function () { var t = '', i; for (i = 0; i < 5; i++) { var x = 28 + i * 11; t += S('M' + x + ' 54 Q' + (x + 6) + ' 66 ' + x + ' 78 Q' + (x - 6) + ' 88 ' + x + ' 96', '#C9A8F0', 3.4); } return waterBg() + t + P('M14 56 Q14 14 50 14 Q86 14 86 56 Q78 50 70 56 Q62 50 54 56 Q46 50 38 56 Q30 50 22 56Z', '#E6B8F0') + kawaii(50, 38, 0.9) + shine(36, 26, 7, 3, -25); };
W.seahorse = function () { return waterBg() + P('M46 14 Q66 10 66 28 Q66 40 56 44 Q70 52 66 68 Q62 86 46 86 Q36 86 38 78 Q40 72 48 74 Q56 74 54 62 Q50 50 40 46 Q30 40 32 30 L18 30 Q14 26 18 22 L34 22 Q38 16 46 14Z', '#FFC93C') + PL('64,20 72,22 66,26 74,30 66,34 72,40', 2) + eyes(48, 48, 24, 3) + P('M48 54 L54 50 M50 62 L56 60 M48 70 L54 70', 'none', 1.6) + bub(80, 60, 4) + bub(84, 48, 2.6); };
W.seal = function () { return shadow(50, 92, 40) + P('M14 76 Q4 50 30 36 Q48 26 62 40 Q80 58 92 62 Q98 70 88 76 Q80 82 60 82 L24 82 Q14 82 14 76Z', '#A9B4C2') + P('M58 78 L70 92 L78 80Z', '#A9B4C2') + E(26, 70, 8, 4, '#A9B4C2') + eyes(30, 46, 46, 3) + Cf(38, 54, 2.6, O) + L(30, 56, 22, 54, 1.4) + L(46, 56, 54, 54, 1.4) + C(36, 14, 9, '#EF5350') + P('M28 12 Q36 18 44 12', 'none', 1.6).replace('stroke="' + O + '"', 'stroke="#fff"'); };
W.wave = function () { return P('M4 92 L4 60 Q10 30 40 24 Q70 20 82 40 Q88 52 78 58 Q68 62 64 52 Q62 42 52 44 Q40 48 44 62 Q48 78 66 78 L96 78 L96 92Z', '#4FA3E0') + S('M20 60 Q24 40 44 34', '#fff', 3) + Pf('M72 48 q4 -8 8 -2 q-2 6 -8 2Z', '#fff') + bub(86, 20, 3) + bub(92, 30, 2); };
W.beach = function () { return Rf(0, 0, 100, 56, 0, '#BFE3F7') + sunArt(80, 18, 8, false) + Pf('M0 56 Q50 48 100 56 L100 70 L0 70Z', '#4FA3E0') + Pf('M0 68 Q50 58 100 70 L100 100 L0 100Z', '#FFE3A0') + L(30, 92, 38, 46, 2.6) + P('M14 52 Q36 26 62 46Z', '#EF5350', 2) + Pf('M28 40 Q36 30 44 40Z', '#fff') + C(72, 84, 6, '#5FB7E8', 2) + R(52, 78, 10, 10, 2, '#FFD45C', 1.6); };
W.sand = function () { var g = '', i; for (i = 0; i < 18; i++) g += Cf(14 + (i * 41) % 74, 66 + (i * 17) % 22, 1.3, '#C9A25A'); return P('M4 92 L4 72 Q20 56 40 62 Q60 50 80 60 Q92 64 96 72 L96 92Z', '#F2D08A') + g + P('M30 58 L30 36 L46 36 L46 44', 'none', 0) + P('M26 62 L28 40 L44 40 L46 62Z', '#EF5350') + P('M44 44 Q56 40 56 52', 'none', 3) + L(64, 62, 78, 30, 3) + P('M74 28 L86 26 L84 38 L76 36Z', '#5FB7E8', 2) + G(P(star5(0, 0, 8, 4), '#FF9A5C', 1.8), 'translate(16 76)'); };
W.island = function () { return Rf(4, 4, 92, 92, 18, '#BFE3F7') + sunArt(78, 22, 8, false) + Pf('M4 70 L96 70 L96 96 L4 96Z', '#4FA3E0') + E(50, 72, 34, 10, '#FFE3A0') + S('M50 70 Q46 44 54 24', O, 6) + S('M50 70 Q46 44 54 24', '#B5793F', 3) + leaf(54, 24, 22, -150, '#5DB043') + leaf(54, 24, 22, -30, '#5DB043') + leaf(54, 24, 20, -100, '#7CC36E') + leaf(54, 24, 18, 20, '#7CC36E') + C(52, 30, 3.4, '#8B5E3C', 1.6) + C(58, 30, 3.4, '#8B5E3C', 1.6); };
W.lobster = function () { return shadow(50, 96, 26) + P('M42 30 L30 6 M58 30 L70 6', 'none', 2) + P('M38 36 Q22 30 18 18 Q14 6 24 8 L28 18 L34 12 Q38 20 40 30Z', '#E53935') + P('M62 36 Q78 30 82 18 Q86 6 76 8 L72 18 L66 12 Q62 20 60 30Z', '#E53935') + E(50, 44, 14, 16, '#E53935') + R(40, 56, 20, 9, 4, '#E53935') + R(41, 64, 18, 8, 4, '#E53935') + R(42, 71, 16, 8, 4, '#E53935') + P('M38 78 L50 94 L62 78Z', '#E53935') + eyes(44, 56, 40, 2.6) + L(36, 48, 26, 56, 2.6) + L(64, 48, 74, 56, 2.6); };
W.coral = function () { var d = 'M50 92 L50 50 M50 70 Q34 64 32 44 M32 54 Q20 50 20 34 M50 60 Q66 56 68 38 M68 48 Q80 44 82 28 M50 50 Q46 34 50 20'; return waterBg() + S(d, O, 11) + S(d, '#FF8A8A', 7) + Pf('M24 92 Q50 84 76 92Z', '#F2D08A') + bub(80, 70, 3) + bub(20, 70, 2.4) + G(P(star5(0, 0, 6, 3), '#FFD45C', 1.6), 'translate(32 86)'); };
W.seaweed = function () { function sw(x, h, col) { var d = 'M' + x + ' 94 Q' + (x - 10) + ' ' + (94 - h * 0.3) + ' ' + x + ' ' + (94 - h * 0.55) + ' Q' + (x + 10) + ' ' + (94 - h * 0.8) + ' ' + x + ' ' + (94 - h); return S(d, O, 10) + S(d, col, 6); } return waterBg() + sw(28, 64, '#5DB043') + sw(50, 82, '#7CC36E') + sw(72, 58, '#4CA64C') + Pf('M10 94 Q50 84 90 94Z', '#F2D08A') + bub(62, 22, 3) + bub(68, 12, 2); };

// ---- nature ----------------------------------------------------------------
function treeArt(x, y, s) { return G(R(-6, 0, 12, 34, 3, '#A66E44') + C(0, -12, 20, '#5DB043') + C(-16, -2, 14, '#5DB043') + C(16, -2, 14, '#5DB043') + Cf(0, -4, 18, '#5DB043') + shine(-8, -22, 6, 3, -25), 'translate(' + x + ' ' + y + ') scale(' + s + ')'); }
function flowerArt(x, y, s, col) { var p = '', i, a; for (i = 0; i < 6; i++) { a = i * 60 * Math.PI / 180; p += C((10 * Math.cos(a)).toFixed(1), (-30 + 10 * Math.sin(a)).toFixed(1), 8, col || '#F28FA6'); } return G(S('M0 -22 Q-2 0 0 30', O, 6) + S('M0 -22 Q-2 0 0 30', '#5DB043', 3) + leaf(0, 10, 16, -30, '#7CC36E') + leaf(0, 16, 14, -150, '#7CC36E') + p + C(0, -30, 7, '#FFD45C') + kawaii(0, -31, 0.4), 'translate(' + x + ' ' + y + ') scale(' + s + ')'); }
W.tree = function () { return shadow(50, 94, 30) + treeArt(50, 58, 1.35) + C(40, 36, 3, '#EF5350', 1.6) + C(62, 44, 3, '#EF5350', 1.6) + C(52, 26, 3, '#EF5350', 1.6); };
W.flower = function () { return shadow(50, 94, 22) + flowerArt(50, 62, 1.35); };
W.grass = function () { var g = '', i; for (i = 0; i < 9; i++) { var x = 12 + i * 9.5, h = 34 + (i % 3) * 12; g += P('M' + (x - 5) + ' 92 Q' + (x - 2) + ' ' + (92 - h * 0.6) + ' ' + (x + (i % 2 ? 4 : -4)) + ' ' + (92 - h) + ' Q' + (x + 2) + ' ' + (92 - h * 0.5) + ' ' + (x + 5) + ' 92Z', i % 2 ? '#7CC36E' : '#5DB043', 2); } return shadow(50, 94, 42) + g + flowerArt(78, 72, 0.45, '#FFD45C'); };
W.leaf = function () { return shadow(50, 92, 26) + G(P('M0 0 Q30 -34 70 -6 Q34 26 0 0Z', '#7CC36E') + S('M0 0 Q36 -6 62 -6 M24 -4 L34 -16 M38 -6 L48 -18 M24 -4 L36 6 M40 -6 L50 4', '#4E9A3E', 2), 'translate(18 66) rotate(-25)') + S('M18 66 L10 78', O, 3) + kawaii(52, 46, 0.6); };
W.moon = function () { return P('M62 10 Q24 14 22 52 Q24 88 62 92 Q36 80 36 52 Q36 24 62 10Z', '#FFE070') + P('M62 10 Q76 30 76 52 Q76 74 62 92 Q36 80 36 52 Q36 24 62 10Z', '#FFE070', 0).slice(0, 0) + Cf(32, 40, 3, '#F5C242') + Cf(30, 64, 4, '#F5C242') + P('M30 50 Q34 54 38 50', 'none', 2) + Cf(34, 46, 1.8, O) + sparkle(76, 30, 1.4, '#FFD45C') + sparkle(86, 62, 1.1, '#FFD45C') + sparkle(66, 82, 0.9, '#FFD45C'); };
W.star = function () { return shadow(50, 94, 28) + P(star5(50, 54, 42, 19), '#FFD45C') + shine(38, 40, 6, 3, -30) + kawaii(50, 56, 0.85) + sparkle(88, 14, 1.2) + sparkle(12, 20, 0.9); };
W.butterfly = function () { return P('M50 48 Q30 10 12 20 Q4 30 18 46 Q4 58 16 72 Q30 80 50 56Z', '#B48CE0') + P('M50 48 Q70 10 88 20 Q96 30 82 46 Q96 58 84 72 Q70 80 50 56Z', '#F28FA6') + Cf(26, 32, 5, '#FFD45C') + Cf(74, 32, 5, '#FFD45C') + Cf(26, 62, 4, '#fff') + Cf(74, 62, 4, '#fff') + E(50, 54, 5, 20, '#5C4A42') + P('M48 36 Q42 22 36 20 M52 36 Q58 22 64 20', 'none', 2) + eyes(48, 52, 42, 1.3); };
W.sky = function () { return Rf(4, 4, 92, 92, 18, '#9ED3F5') + R(4, 4, 92, 92, 18, 'none') + sunArt(74, 30, 10, false) + cloud(34, 36, 0.7, '#fff') + cloud(56, 70, 0.6, '#fff') + G(P('M0 0 Q4 -4 8 0 Q12 -4 16 0', 'none', 2), 'translate(20 62)') + G(P('M0 0 Q3 -3 6 0 Q9 -3 12 0', 'none', 2), 'translate(70 52)'); };
W.mountain = function () { return shadow(50, 94, 44) + P('M2 90 L36 30 L54 56 L66 40 L98 90Z', '#8A9BB0') + P('M36 30 L28 44 L34 42 L38 48 L44 40Z', '#fff', 2) + P('M66 40 L60 50 L66 48 L72 50Z', '#fff', 2) + Pf('M2 90 L36 30 L30 90Z', '#6F7F96', 0.4) + sunArt(84, 16, 7, false); };
W.river = function () { return Rf(4, 4, 92, 92, 18, '#B5E3A5') + R(4, 4, 92, 92, 18, 'none') + P('M40 4 Q30 30 50 50 Q70 70 56 96 L80 96 Q92 70 72 48 Q52 28 62 4Z', '#5FB7E8', 2) + S('M52 30 Q58 36 60 40 M64 66 Q70 72 70 78', '#fff', 2.4) + treeArt(20, 54, 0.6) + flowerArt(86, 40, 0.35, '#FFD45C'); };
W.rock = function () { return shadow(50, 90, 42) + P('M10 84 Q8 56 30 44 Q44 30 64 38 Q86 44 92 70 Q94 84 84 86Z', '#A0A4AB') + P('M30 50 Q40 46 46 52 M62 46 Q72 50 74 58', 'none', 2) + shine(34, 50, 8, 3, -15) + kawaii(56, 66, 0.8) + leaf(14, 86, 12, -60); };
W.bee = function () { return shadow(50, 94, 26) + E(38, 30, 14, 10, '#DFF1FB', 2) + E(62, 30, 14, 10, '#DFF1FB', 2) + E(50, 58, 30, 24, '#FFD45C') + Pf('M34 38 Q30 58 34 78 L44 81 Q40 58 44 35Z', O) + Pf('M56 35 Q60 58 56 81 L66 78 Q70 58 66 38Z', O) + E(50, 58, 30, 24, 'none') + P('M80 58 L92 58 L80 62Z', O, 1.6) + C(24, 52, 12, '#FFD45C').slice(0, 0) + eyes(24, 24, 54, 0).slice(0, 0) + Cf(30, 52, 3, O) + Cf(31, 51, 1, '#fff') + P('M24 60 Q28 63 32 60', 'none', 1.8) + P('M34 36 Q28 24 22 22 M40 34 Q38 22 32 16', 'none', 1.8); };
W.ant = function () { return shadow(50, 90, 40) + L(30, 64, 22, 84, 2.4) + L(46, 66, 46, 86, 2.4) + L(62, 64, 70, 84, 2.4) + L(30, 64, 16, 76, 2.4).slice(0, 0) + C(74, 58, 16, '#8B3A2A') + C(46, 60, 10, '#8B3A2A') + C(22, 52, 12, '#8B3A2A') + eyes(18, 26, 50, 2.6) + P('M18 42 Q12 28 6 26 M26 42 Q30 28 36 24', 'none', 2) + smile(22, 57, 3, 1.6); };
W.ladybird = function () { return shadow(50, 92, 36) + C(50, 30, 13, '#3B2F2A') + P('M44 20 Q38 10 32 10 M56 20 Q62 10 68 10', 'none', 2) + E(50, 58, 34, 30, '#EF5350') + L(50, 30, 50, 88, 2.4) + Cf(34, 50, 6, O) + Cf(66, 50, 6, O) + Cf(36, 72, 5, O) + Cf(64, 72, 5, O) + Cf(50, 58, 3, O).slice(0, 0) + Cf(45, 28, 3, '#fff') + Cf(55, 28, 3, '#fff') + Cf(45.5, 28.5, 1.5, O) + Cf(55.5, 28.5, 1.5, O) + shine(36, 40, 6, 3, -30); };
W.spider = function () { var l = '', i; for (i = 0; i < 4; i++) { l += P('M40 ' + (52 + i * 6) + ' Q22 ' + (40 + i * 10) + ' 10 ' + (60 + i * 10), 'none', 2.6) + P('M60 ' + (52 + i * 6) + ' Q78 ' + (40 + i * 10) + ' 90 ' + (60 + i * 10), 'none', 2.6); } return L(50, 0, 50, 40, 1.4) + l + C(50, 62, 18, '#5C4A6E') + C(50, 42, 12, '#5C4A6E') + kawaii(50, 43, 0.7) + shine(44, 56, 5, 3, -30); };
W.snail = function () { return shadow(50, 92, 40) + P('M8 84 Q8 70 22 70 L80 70 Q94 72 92 84Z', '#F2C99A') + P('M20 72 Q14 48 16 30 Q18 20 26 22', 'none', 0) + L(20, 72, 14, 44, 3).slice(0, 0) + P('M18 70 Q12 50 16 40', 'none', 6) + S('M18 70 Q12 50 16 40', '#F2C99A', 2.5) + L(14, 40, 10, 28, 2) + L(18, 40, 22, 28, 2) + Cf(10, 27, 2.4, O) + Cf(22, 27, 2.4, O) + C(58, 50, 24, '#F6A04D') + S('M58 50 m-4 0 a4 4 0 1 1 8 0 a9 9 0 1 1 -16 0 a14 14 0 1 1 26 0 a18 18 0 1 1 -34 2', O, 2.4) + smile(18, 58, 3, 1.6).slice(0, 0); };
W.mushroom = function () { return shadow(50, 94, 26) + P('M36 52 L34 88 Q50 94 66 88 L64 52Z', '#FFF3E3') + eyes(44, 56, 72, 2.6) + smile(50, 78, 3, 1.8) + P('M8 56 Q8 14 50 12 Q92 14 92 56 Q50 64 8 56Z', '#EF5350') + Cf(30, 34, 6, '#fff') + Cf(58, 26, 7, '#fff') + Cf(74, 44, 5, '#fff') + Cf(44, 48, 4, '#fff'); };
W.owl = function () { return shadow(50, 96, 26) + P('M22 26 L18 8 L34 18Z', '#A66E44') + P('M78 26 L82 8 L66 18Z', '#A66E44') + E(50, 56, 32, 38, '#A66E44') + E(50, 66, 20, 24, '#E8C49F', 0) + PL('40,62 44,66 48,62', 1.6) + PL('52,62 56,66 60,62', 1.6) + PL('44,72 48,76 52,72 56,76', 1.6) + C(36, 38, 12, '#fff') + C(64, 38, 12, '#fff') + Cf(37, 38, 6, O) + Cf(63, 38, 6, O) + Cf(39, 36, 2, '#fff') + Cf(65, 36, 2, '#fff') + P('M46 48 L54 48 L50 56Z', '#FFB347', 1.8) + E(20, 58, 6, 16, '#8B5A33') + E(80, 58, 6, 16, '#8B5A33') + PL('40,94 42,88 44,94', 2) + PL('56,94 58,88 60,94', 2); };
W.nest = function () { return shadow(50, 92, 42) + C(36, 52, 10, '#DFF1FB') + C(52, 48, 11, '#DFF1FB') + C(66, 54, 9, '#DFF1FB') + P('M8 56 Q12 88 50 88 Q88 88 92 56 Q50 66 8 56Z', '#C8915E') + S('M14 64 Q50 76 86 64 M18 74 Q50 84 82 74 M24 60 L36 82 M76 60 L64 82 M50 66 L50 86', '#8B5E3C', 2) + Cf(48, 44, 1.6, '#7FA8D8') + Cf(56, 50, 1.6, '#7FA8D8'); };
W.worm = function () { var d = 'M14 76 Q24 56 36 72 Q48 88 60 70 Q70 54 80 60'; return shadow(48, 90, 40) + S(d, O, 15) + S(d, '#F7A8B8', 10.5) + C(82, 54, 11, '#F7A8B8') + eyes(78, 87, 52, 2.4) + smile(83, 58, 3, 1.6) + S('M30 64 L32 70 M46 76 L48 82 M62 66 L64 72', '#E57A92', 2) + Pf('M0 92 Q50 84 100 92 L100 100 L0 100Z', '#B5793F', 0.5); };

// ===== 75-actions-phrases.js
// ---- actions (child figure in poses) --------------------------------------------
var KID = { hair: '#5B3A24', hs: 'spiky', top: '#F6A04D', bottom: '#3E6FB0' };
function kid(o) { var k = {}, p; for (p in KID) k[p] = KID[p]; for (p in o) k[p] = o[p]; return figure(k); }
function motion(x, y, flip) { var s = flip ? -1 : 1; return S('M' + x + ' ' + y + ' l' + (-10 * s) + ' 0 M' + x + ' ' + (y + 8) + ' l' + (-14 * s) + ' 0 M' + x + ' ' + (y + 16) + ' l' + (-8 * s) + ' 0', '#B7C4D8', 3); }
function note(x, y, s) { return G(Cf(0, 0, 4, O) + L(3.6, 0, 3.6, -14, 2.2) + P('M3.6 -14 Q10 -12 10 -6', 'none', 2.2), 'translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')'); }
function bubble(x, y, w, h, txt, fs) { return P('M' + x + ' ' + y + ' h' + w + ' a6 6 0 0 1 6 6 v' + (h - 12) + ' a6 6 0 0 1 -6 6 h-' + (w - 14) + ' l-8 8 l1 -8 h-' + 7 + ' a6 6 0 0 1 -6 -6 v-' + (h - 12) + ' a6 6 0 0 1 6 -6Z', '#fff', 2.2) + T(txt, x + w / 2 + 3, y + h / 2 + fs * 0.36, fs, O); }
W.run = function () { return shadow(54, 96, 22) + motion(24, 40) + G(kid({ arms: { l: [[12, -60], [10, -10]], r: [[12, 70], [10, 150]] }, legs: { l: [[12, -45], [11, -100]], r: [[12, 45], [11, 0]] } }), 'translate(6 0)'); };
W.jump = function () { return shadow(50, 96, 14) + G(kid({ face: 'open', arms: { l: [[13, -150], [11, -170]], r: [[13, 150], [11, 170]] }, legs: { l: [[11, -40], [10, 20]], r: [[11, 40], [10, -20]] } }), 'translate(0 -4) scale(.94) translate(3 0)') + S('M30 92 Q34 86 38 92 M62 92 Q66 86 70 92', '#B7C4D8', 2.4); };
W.walk = function () { return shadow(50, 96, 22) + kid({ arms: { l: [[13, -30], [11, -15]], r: [[13, 30], [11, 50]] }, legs: { l: [[22, -20]], r: [[22, 20]] } }) + S('M8 96 l10 0 M82 96 l10 0', '#B7C4D8', 2.4); };
W.swim = function () { return Rf(0, 52, 100, 48, 14, '#7FCBF5') + G(kid({ arms: { l: [[13, -140], [11, -160]], r: [[13, 70], [10, 80]] }, hs: 'short', hair: '#5B3A24' }), 'translate(0 8)') + Pf('M0 60 Q12 54 24 60 Q36 66 48 60 Q60 54 72 60 Q84 66 100 60 L100 100 L0 100Z', '#5FB7E8', 0.85) + S('M0 60 Q12 54 24 60 Q36 66 48 60 Q60 54 72 60 Q84 66 100 60', '#fff', 3) + bub(86, 40, 3) + bub(92, 32, 2); };
W.eat = function () { return shadow(50, 96, 22) + kid({ face: 'open', arms: { l: [[13, -20], [11, -10]], r: [[13, 20], [22.5, 200.8]] } }) + G(W.apple(), 'translate(50 22) scale(.2)'); };
W.drink = function () { return shadow(50, 96, 22) + kid({ face: 'none', arms: { l: [[13, -20], [11, -10]], r: [[13, 20], [22.5, 200.8]] } }) + G(P('M0 0 L14 0 L12 18 L2 18Z', '#EAF6FD', 2) + Rf(2, 6, 10, 11, 0, '#7FCBF5'), 'translate(54 24) rotate(-25)'); };
W.sleep = function () { return shadow(50, 94, 42) + R(6, 40, 10, 52, 3, '#C8915E') + R(84, 52, 10, 40, 3, '#C8915E') + R(14, 60, 72, 20, 4, '#fff') + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'sleep' }, 30, 52, 12) + R(36, 54, 50, 26, 6, '#5FB7E8') + Cf(50, 66, 2, '#fff') + Cf(66, 72, 2, '#fff') + T('Z', 58, 32, 14, '#9B6FD0', 2) + T('z', 72, 20, 11, '#9B6FD0', 2) + T('z', 82, 10, 8, '#9B6FD0', 2); };
W.dance = function () { return shadow(50, 96, 22) + kid({ face: 'open', top: '#B48CE0', arms: { l: [[13, -130], [11, -100]], r: [[13, 60], [11, 20]] }, legs: { l: [[22, -10]], r: [[12, 60], [11, -10]] } }) + note(16, 30) + note(84, 22, 0.8) + note(86, 64, 0.7); };
W.clap = function () { return shadow(50, 96, 22) + kid({ face: 'open', arms: { l: [[10, -12], [19.8, 135]], r: [[10, 12], [19.8, -135]] } }) + S('M38 36 l-6 -6 M62 36 l6 -6 M50 30 l0 -6', '#F6A04D', 0) + sparkle(36, 38, 0.9) + sparkle(64, 38, 0.9) + S('M40 40 l-8 -4 M60 40 l8 -4', '#FFB347', 2.4); };
W.sing = function () { return shadow(50, 96, 22) + kid({ face: 'sing', top: '#F28FA6', arms: { l: [[13, -20], [11, -10]], r: [[13, 30], [16, 190]] } }) + C(58, 40, 4, '#5C6B80', 1.8) + note(16, 26) + note(84, 18, 0.8) + note(88, 52, 0.7); };
W.read = function () { return shadow(50, 96, 22) + kid({ top: '#7CC36E', arms: { l: [[12, -10], [12, 60]], r: [[12, 10], [12, -60]] } }) + P('M50 52 Q40 46 30 50 L30 70 Q40 66 50 72Z', '#fff') + P('M50 52 Q60 46 70 50 L70 70 Q60 66 50 72Z', '#fff') + S('M34 56 L46 58 M34 62 L46 64 M54 58 L66 56 M54 64 L66 62', '#B7C4D8', 1.6) + R(29, 49, 42, 24, 2, 'none', 0); };
W.write = function () { return shadow(50, 96, 36) + G(kid({ arms: { l: [[13, -20], [11, 30]], r: [[13, 30], [14, 70]] } }), 'translate(-14 0)') + R(52, 58, 40, 30, 3, '#fff') + S('M58 66 L86 66 M58 74 L80 74', '#B7C4D8', 2) + S('M58 82 Q62 78 66 82 T74 82', '#3E8EDE', 2) + G(R(-2, -14, 4, 18, 1, '#FFD45C', 1.6) + P('M-2 4 L0 8 L2 4Z', O, 1), 'translate(70 70) rotate(30)'); };
W.draw = function () { return shadow(50, 96, 40) + L(62, 34, 56, 94, 3) + L(88, 34, 94, 94, 3) + R(56, 18, 38, 44, 3, '#fff') + sunArt(70, 32, 5, false) + Pf('M58 58 Q74 44 92 58Z', '#7CC36E') + G(kid({ arms: { l: [[13, -20], [11, -10]], r: [[13, 60], [12, 130]] } }), 'translate(-14 0)') + G(L(0, 0, 0, -12, 2.4) + Cf(0, -13, 2.6, '#EF5350'), 'translate(54 32) rotate(30)'); };
W.sit = function () { return shadow(50, 96, 34) + R(30, 16, 8, 50, 3, '#C8915E') + R(30, 60, 46, 8, 3, '#F6A04D') + L(34, 68, 34, 94, 4) + L(72, 68, 72, 94, 4) + G(kid({ arms: { l: [[13, -10], [11, 10]], r: [[13, 30], [11, 30]] }, legs: { l: [[12, 80], [14, 0]], r: [[12, 85], [14, 5]] } }), 'translate(4 -8)') + S('M86 30 L86 52 M80 46 L86 54 L92 46', '#5FB7E8', 4); };
W.stand = function () { return shadow(50, 96, 34) + R(70, 54, 24, 8, 3, '#F6A04D') + L(74, 62, 74, 94, 4) + L(90, 62, 90, 94, 4) + R(88, 22, 6, 34, 3, '#C8915E') + G(kid({}), 'translate(-12 0)') + S('M62 54 L62 20 M56 26 L62 18 L68 26', '#7CC36E', 4); };
W.wave_hi = function () { return shadow(50, 96, 22) + kid({ face: 'open', arms: { l: [[13, -20], [11, -10]], r: [[13, 120], [12, 170]] } }) + S('M78 10 Q86 16 84 26 M84 6 Q94 14 92 28', '#F6A04D', 2.6); };
W.cry = function () { return shadow(50, 96, 26) + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'cry' }, 50, 58, 28) + Pf('M24 62 q-6 12 -2 20 q6 -6 2 -20Z', '#7FCBF5') + Pf('M76 62 q6 12 2 20 q-6 -6 -2 -20Z', '#7FCBF5'); };
W.laugh = function () { return shadow(50, 96, 26) + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'laugh' }, 50, 58, 28) + T('ha', 16, 22, 14, '#F6A04D', 2.4) + T('ha!', 82, 16, 14, '#F6A04D', 2.4); };
W.play = function () { return shadow(50, 96, 34) + G(kid({ face: 'open', top: '#5FB7E8', arms: { l: [[13, -50], [11, -30]], r: [[13, 40], [11, 60]] }, legs: { l: [[22, -6]], r: [[12, 70], [11, 40]] } }), 'translate(-12 0)') + G(W.ball(), 'translate(66 66) scale(.28)') + motion(64, 70); };
W.climb = function () { var r = '', i; for (i = 0; i < 7; i++) r += L(62, 8 + i * 13, 92, 8 + i * 13, 4); return L(62, 2, 62, 98, 5) + L(92, 2, 92, 98, 5) + r + G(kid({ arms: { l: [[12, -120], [10, -160]], r: [[12, 140], [12, 130]] }, legs: { l: [[12, -20], [12, 10]], r: [[12, 50], [10, -20]] } }), 'translate(16 4) scale(.9)'); };

// ---- phrases (small scenes) ---------------------------------------------------
W.hello = function () { return shadow(50, 96, 22) + kid({ face: 'open', top: '#5FB7E8', arms: { l: [[13, -20], [11, -10]], r: [[13, 120], [12, 170]] } }) + S('M78 10 Q86 16 84 26 M84 6 Q94 14 92 28', '#F6A04D', 2.6) + bubble(4, 4, 30, 18, 'Hi!', 11); };
W.goodbye = function () { return shadow(40, 96, 22) + R(72, 20, 26, 76, 3, '#C8915E') + C(78, 60, 2.4, '#FFD45C', 1.4) + G(kid({ face: 'smile', top: '#7CC36E', arms: { l: [[13, -120], [12, -170]], r: [[13, 20], [11, 10]] }, extraBack: R(56, 46, 14, 22, 4, '#EF5350') }), 'translate(-8 0)') + S('M12 8 Q4 14 6 24 M6 4 Q-2 12 0 26', '#F6A04D', 2.6); };
W.thankyou = function () { return shadow(50, 96, 30) + G(kid({ face: 'open', top: '#F28FA6', arms: { l: [[13, 20], [10, 80]], r: [[13, -20], [10, -80]] } }), 'translate(-14 0)') + G(W.present(), 'translate(36 42) scale(.36)') + P(heartPath(80, 20, 0.5), '#EF5350', 2) + sparkle(90, 40, 1); };
W.please = function () { return shadow(50, 96, 22) + kid({ face: 'smile', top: '#B48CE0', arms: { l: [[10, -12], [19.8, 135]], r: [[10, 12], [19.8, -135]] } }) + P(heartPath(80, 20, 0.45), '#F28FA6', 2) + P(heartPath(20, 26, 0.35), '#F28FA6', 2); };
W.yes = function () { return shadow(50, 94, 30) + C(50, 50, 38, '#8BD17C') + S('M30 52 L44 66 L72 36', O, 11) + S('M30 52 L44 66 L72 36', '#fff', 6) + shine(30, 26, 8, 3, -30); };
W.no = function () { return shadow(50, 94, 30) + C(50, 50, 38, '#FF8A80') + S('M34 34 L66 66 M66 34 L34 66', O, 11) + S('M34 34 L66 66 M66 34 L34 66', '#fff', 6) + shine(30, 26, 8, 3, -30); };
W.goodmorning = function () { return Rf(4, 4, 92, 92, 18, '#FFE9B8') + sunArt(50, 62, 18) + Pf('M4 70 Q30 56 52 70 Q74 82 96 66 L96 96 L4 96Z', '#8BD17C') + P('M4 70 Q30 56 52 70 Q74 82 96 66', 'none', 2.4) + R(4, 4, 92, 92, 18, 'none') + cloud(22, 20, 0.4, '#fff') + G(P('M0 0 Q4 -4 8 0 Q12 -4 16 0', 'none', 2), 'translate(70 18)'); };
W.goodnight = function () { return Rf(4, 4, 92, 92, 18, '#3E4A7A') + G(W.moon(), 'translate(44 6) scale(.5)') + sparkle(20, 20, 1.2) + sparkle(36, 40, 0.8) + sparkle(84, 72, 0.9) + R(14, 64, 72, 26, 8, '#fff') + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'sleep' }, 32, 62, 11) + R(42, 60, 44, 30, 8, '#F28FA6') + T('z', 56, 46, 12, '#FFD45C') + T('z', 66, 36, 9, '#FFD45C'); };
W.howareyou = function () { return shadow(50, 96, 40) + G(kid({ top: '#5FB7E8', face: 'open' }), 'translate(-14 14) scale(.82)') + G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#7CC36E' }), 'translate(34 14) scale(.82)') + bubble(6, 2, 34, 20, '?', 16) + T('🙂', 0, 0, 1).slice(0, 0); };
W.imfine = function () { return shadow(50, 96, 22) + kid({ face: 'open', top: '#7CC36E', arms: { l: [[13, -20], [11, -10]], r: [[13, 100], [8, 175]] } }) + G(P('M0 10 L0 -2 Q0 -6 4 -6 L6 -6 L6 -16 Q6 -20 10 -20 Q13 -20 13 -16 L12 -6 L18 -6 Q22 -6 22 -2 L20 10Z', SKIN, 2), 'translate(70 30) scale(.8)') + sparkle(90, 12, 1.2); };
W.whatsyourname = function () { return shadow(50, 96, 22) + kid({ face: 'open', top: '#F6A04D' }) + R(40, 50, 20, 12, 3, '#fff', 2) + T('?', 50, 60, 10, O) + bubble(62, 4, 30, 20, '?', 16); };
W.letsplay = function () { return shadow(50, 96, 40) + G(kid({ face: 'open', arms: { l: [[13, -130], [11, -160]], r: [[13, 40], [11, 20]] } }), 'translate(-18 10) scale(.8)') + G(figure({ hair: '#E8A23A', hs: 'pony', dress: '#F28FA6', face: 'open', arms: { l: [[13, -40], [11, -20]], r: [[13, 130], [11, 160]] } }), 'translate(38 10) scale(.8)') + G(W.ball(), 'translate(38 64) scale(.26)'); };
W.comehere = function () { return shadow(40, 96, 22) + G(kid({ face: 'open', arms: { l: [[13, -20], [11, -10]], r: [[13, 80], [10, 160]] } }), 'translate(-14 0)') + S('M92 56 L62 56 M70 48 L62 56 L70 64', '#7CC36E', 5); };
W.sitdown = function () { return W.sit(); };
W.imhappy = function () { return shadow(50, 96, 26) + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'laugh' }, 50, 58, 28) + sparkle(14, 18, 1.4) + sparkle(86, 16, 1.2) + P(heartPath(86, 82, 0.35), '#F28FA6', 1.8) + P(heartPath(14, 82, 0.3), '#F28FA6', 1.8); };
W.imhungry = function () { return shadow(50, 96, 34) + G(kid({ face: 'open', top: '#F6A04D', arms: { l: [[12, -10], [12, 60]], r: [[12, 10], [12, -60]] } }), 'translate(-14 0)') + E(76, 76, 20, 8, '#fff') + E(76, 76, 12, 4, '#EAF6FD', 1.6) + L(54, 70, 58, 86, 2.4) + L(96, 70, 94, 86, 2.4) + S('M34 58 q4 -3 8 0 q4 3 8 0', '#EF5350', 0) + bubble(58, 4, 34, 20, '...', 14); };
W.iseeacat = function () { return G(W.eye(), 'translate(0 18) scale(.5)') + S('M50 44 L58 44 M54 40 L58 44 L54 48', '#B7C4D8', 3) + G(W.cat(), 'translate(48 14) scale(.55)'); };
W.ilikeapples = function () { return P(heartPath(26, 46, 0.9), '#F28FA6') + G(W.apple(), 'translate(44 12) scale(.6)') + G(W.apple(), 'translate(60 52) scale(.4)'); };
W.itsred = function () { return G(W.red(), 'translate(-4 4) scale(.62)') + G(W.ball().replace(/#5FB7E8|#FFD45C|#7CC36E|#fff/g, '#EF5350'), 'translate(48 34) scale(.52)') + S('M40 30 L56 42', '#B7C4D8', 0); };
W.iloveyou = function () { return shadow(50, 96, 40) + G(figure({ hair: '#8B4A2B', hs: 'long', dress: '#F28FA6', arms: { l: [[13, -20], [11, -10]], r: [[13, 40], [12, 80]] } }), 'translate(-6 0) scale(.95)') + G(kid({ face: 'open', arms: { l: [[12, -70], [10, -90]], r: [[13, 20], [11, 10]] } }), 'translate(44 30) scale(.62)') + P(heartPath(50, 10, 0.4), '#EF5350', 1.8) + P(heartPath(84, 22, 0.3), '#EF5350', 1.8); };

// ===== 80-places.js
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

// ===== 81-a1-school-home.js
// ===== A1 helpers ==============================================================
function plate(x, y, w, h, txt, fs, bg, col) { return R(x, y, w, h, Math.min(6, h / 2), bg || '#fff', 2) + T(txt, x + w / 2, y + h / 2 + fs * 0.36, fs, col || O); }
function hl(x, y, r) { return C(x, y, r, 'none', 3.2).replace('stroke="' + O + '"', 'stroke="#EF5350" stroke-dasharray="5 4"'); }
function arrowTo(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return S('M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + ' M' + (x2 - h * Math.cos(a - 0.5)).toFixed(1) + ' ' + (y2 - h * Math.sin(a - 0.5)).toFixed(1) + ' L' + x2 + ' ' + y2 + ' L' + (x2 - h * Math.cos(a + 0.5)).toFixed(1) + ' ' + (y2 - h * Math.sin(a + 0.5)).toFixed(1), col || '#EF5350', 3.4); }
function bookAt(x, y, w, h, col) { return R(x, y, w, h, 2, col, 2) + Rf(x + 2, y + 3, 2, h - 6, 0, '#fff', 0.5); }
function deskA(x, y, s) { return G(R(0, 0, 60, 8, 3, '#C8915E') + L(6, 8, 6, 34, 4) + L(54, 8, 54, 34, 4) + R(10, 10, 40, 8, 2, '#A66E44', 1.8), 'translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')'); }
function chalkboard(x, y, w, h, inner) { return R(x - 3, y - 3, w + 6, h + 6, 3, '#B5793F') + R(x, y, w, h, 2, '#3F7A5A', 2) + (inner || '') + R(x + w * 0.3, y + h + 1, w * 0.4, 3, 1, '#B5793F', 1.4); }
function tile(x, y, w, h, col) { var s = '', i, j; for (i = 0; i < w; i += 10) for (j = 0; j < h; j += 10) s += Rf(x + i + 0.6, y + j + 0.6, 8.8, 8.8, 1.4, col, 0.5); return s; }
function kidA(o) { return kid(o); }

// ===== School Island ===========================================================
W.pen = function () {
  return shadow(50, 92, 32) + S('M14 86 Q24 72 34 84 T54 82', '#3E8EDE', 3) +
    G(R(-6, -40, 12, 62, 5, '#3E8EDE') + Rf(-3, -36, 3, 54, 0, '#fff', 0.45) + R(-7, -46, 14, 9, 3, '#2E6FB5') + R(5, -44, 4, 26, 2, '#C3C9D3', 1.8) +
      P('M-6 22 L6 22 L3 34 L-3 34Z', '#E8EEF4') + P('M-2 34 L2 34 L0 40Z', O, 1.2), 'translate(60 46) rotate(30)');
};
W.pencil_a1 = function () {
  return shadow(50, 92, 36) + G(R(-5, -30, 10, 34, 2, '#EF5350') + P('M-5 -30 L0 -40 L5 -30Z', '#F2C99A', 1.8) + Cf(0, -38, 1.6, O), 'translate(34 46) rotate(-12)') +
    G(R(-5, -30, 10, 34, 2, '#5FB7E8') + P('M-5 -30 L0 -40 L5 -30Z', '#F2C99A', 1.8) + Cf(0, -38, 1.6, O), 'translate(48 42)') +
    G(R(-5, -30, 10, 34, 2, '#7CC36E') + P('M-5 -30 L0 -40 L5 -30Z', '#F2C99A', 1.8) + Cf(0, -38, 1.6, O), 'translate(62 46) rotate(12)') +
    P('M10 52 Q10 44 18 44 L82 44 Q90 44 90 52 L88 82 Q88 90 80 90 L20 90 Q12 90 12 82Z', '#B48CE0') + S('M14 54 L86 54', O, 2.2) + S('M16 54 L84 54', '#FFD45C', 1.4) +
    R(80, 50, 6, 12, 2, '#C3C9D3', 1.8) + shine(28, 66, 10, 4) + P(star5(50, 72, 7, 3), '#FFD45C', 1.8);
};
W.ruler = function () {
  var t = '', i; for (i = 0; i <= 10; i++) t += L(10 + i * 8, 40, 10 + i * 8, i % 5 ? 47 : 52, 1.8) + (i % 2 ? '' : T(String(i), 10 + i * 8, 62, 7, O));
  return shadow(50, 84, 44) + G(R(4, 38, 92, 30, 4, '#FFD45C') + Rf(4, 38, 92, 6, 0, '#FFE88F') + t + C(88, 60, 3, '#fff', 1.6), 'rotate(-8 50 52)');
};
W.rubber = function () {
  return shadow(50, 84, 34) + G(P('M14 40 L58 28 L86 46 L42 60Z', '#F48FB1') + P('M14 40 L42 60 L42 76 L14 56Z', '#E57399') + P('M42 60 L86 46 L86 62 L42 76Z', '#F7A8C4') +
    P('M28 36 L50 30 L78 48 L56 54Z', '#5FB7E8') + P('M56 54 L78 48 L78 62 L56 68Z', '#4A9AD0') + shine(36, 42, 6, 2, -18), 'translate(0 2)') +
    Cf(20, 82, 2, '#F48FB1') + Cf(28, 86, 1.6, '#F48FB1') + Cf(14, 88, 1.4, '#F48FB1');
};
W.notebook = function () {
  var rings = '', lines = '', i; for (i = 0; i < 7; i++) rings += C(24, 20 + i * 10, 3.4, '#fff', 2) + L(18, 20 + i * 10, 28, 20 + i * 10, 2.2);
  for (i = 0; i < 6; i++) lines += L(34, 30 + i * 10, 80, 30 + i * 10, 1.4, '#9FC8EA');
  return shadow(52, 94, 34) + R(22, 10, 64, 80, 5, '#fff') + Rf(22, 10, 8, 80, 0, '#5FB7E8', 0.5) + lines + L(36, 14, 36, 86, 1.4, '#F28FA6') + rings +
    S('M42 40 Q48 34 54 40 T66 40', '#3E8EDE', 1.8) + shine(70, 20, 6, 2);
};
W.desk = function () {
  return shadow(50, 96, 42) + R(8, 44, 84, 10, 3, '#C8915E') + R(12, 54, 76, 12, 2, '#A66E44', 2) + L(16, 66, 14, 94, 5) + L(84, 66, 86, 94, 5) +
    bookAt(20, 32, 22, 12, '#EF5350') + bookAt(24, 22, 18, 10, '#5FB7E8') + G(W.pencil(), 'translate(54 20) scale(.3)') + R(64, 30, 18, 14, 3, '#7CC36E', 2);
};
W.board = function () {
  return shadow(50, 96, 40) + chalkboard(10, 14, 80, 54, T('A B C', 38, 34, 12, '#fff') + T('1+1=2', 40, 54, 11, '#FFE88F') + S('M66 30 L82 30 M66 40 L78 40 M66 50 L80 50', '#fff', 2)) +
    L(30, 74, 24, 96, 4) + L(70, 74, 76, 96, 4) + R(60, 70, 10, 4, 1, '#fff', 1.4);
};
W.schoolbag = function () {
  return shadow(50, 96, 32) + P('M34 22 Q34 8 50 8 Q66 8 66 22', 'none', 5) + P('M20 34 Q20 18 36 18 L64 18 Q80 18 80 34 L82 86 Q82 94 74 94 L26 94 Q18 94 18 86Z', '#5FB7E8') +
    P('M20 34 Q20 18 36 18 L64 18 Q80 18 80 34 L80 46 Q50 54 20 46Z', '#3E8EDE') + R(30, 58, 40, 28, 8, '#7FCBF5') + L(30, 66, 70, 66, 2) + R(46, 62, 8, 8, 2, '#FFD45C', 1.6) +
    C(50, 44, 4, '#FFD45C', 2) + P(star5(40, 78, 5, 2.2), '#FFD45C', 1.4) + shine(30, 30, 6, 3);
};
W.classroom = function () {
  return Rf(4, 4, 92, 92, 14, '#FFF3E0') + Rf(4, 74, 92, 22, 0, '#E6C49A') + chalkboard(22, 10, 56, 26, T('ABC', 50, 28, 11, '#fff')) +
    deskA(8, 52, 0.55) + deskA(60, 52, 0.55) + deskA(34, 70, 0.55) +
    headFace({ hair: '#5B3A24', hs: 'spiky' }, 24, 46, 7) + headFace({ hair: '#E8A23A', hs: 'pony' }, 76, 46, 7) + headFace({ hair: '#8B4A2B', hs: 'short' }, 50, 64, 7) +
    R(4, 4, 92, 92, 14, 'none');
};
W.student = function () {
  return shadow(50, 96, 24) + kid({ top: '#7CC36E', extraBack: R(56, 44, 16, 24, 5, '#EF5350') + L(58, 46, 60, 62, 2), arms: A([[12, -10], [12, 60]], [[13, 20], [11, 10]]) }) + bookAt(30, 54, 18, 14, '#5FB7E8') + T('ABC', 39, 64, 6, '#fff');
};
W.lesson = function () {
  return shadow(44, 96, 22) + chalkboard(46, 8, 50, 38, T('Lesson', 71, 24, 10, '#fff') + T('1', 71, 40, 14, '#FFE88F')) +
    G(figure({ hair: '#8B4A2B', hs: 'bun', glasses: true, dress: '#B48CE0', arms: A([[13, 20], [11, 10]], [[12, 110], [11, 140]]) }), 'translate(-14 6) scale(.92)');
};
W.homework = function () {
  return shadow(50, 94, 40) + R(16, 22, 58, 70, 4, '#fff') + Rf(16, 22, 58, 12, 0, '#F6A04D', 0.85) + T('2+3=5', 44, 54, 12, '#3E8EDE') + T('4+1=5', 44, 70, 12, '#3E8EDE') + L(24, 78, 62, 78, 1.4, '#9FC8EA') +
    G(W.house(), 'translate(62 6) scale(.36)') + G(W.pencil(), 'translate(50 52) scale(.4)');
};
W.scissors = function () {
  return shadow(50, 94, 30) + G(P('M0 0 L44 -10 L46 -6 Z', '#D6DCE4') + P('M0 0 L44 10 L46 6Z', '#C3C9D3') + C(-14, -12, 11, '#EF5350') + Cf(-14, -12, 5.5, '#fff') + C(-14, 12, 11, '#EF5350') + Cf(-14, 12, 5.5, '#fff') + C(2, 0, 3, '#FFD45C', 1.8), 'translate(40 52) rotate(-25)') +
    S('M74 74 l8 -2 M70 82 l10 2', '#B7C4D8', 2.4);
};
W.glue = function () {
  return shadow(50, 96, 26) + R(32, 30, 36, 62, 8, '#fff') + R(32, 54, 36, 22, 0, '#5FB7E8', 2) + T('GLUE', 50, 69, 10, '#fff') + P('M40 30 L44 14 L56 14 L60 30Z', '#F6A04D') + R(46, 6, 8, 10, 2, '#EF5350') +
    Pf('M58 18 Q66 22 64 30 Q70 34 66 40', '#fff') + S('M58 18 Q66 22 64 30 Q70 34 66 40', '#B7C4D8', 1.6) + shine(38, 40, 3, 8);
};
W.dictionary = function () {
  return shadow(50, 94, 34) + P('M22 22 L74 14 L80 82 L28 90Z', '#9B6FD0') + P('M28 90 L80 82 L82 88 L30 96Z', '#fff') + P('M22 22 L28 90 L30 96 L24 28Z', '#7B4FB0') +
    T('A–Z', 52, 50, 16, '#FFD45C', 2) + T('DICTIONARY', 52, 66, 6.5, '#fff') + Rf(70, 20, 5, 22, 0, '#EF5350') + shine(36, 30, 8, 3, -8);
};
W.test = function () {
  return shadow(50, 96, 32) + R(18, 10, 64, 84, 4, '#fff') + T('TEST', 40, 26, 10, O) + C(70, 24, 10, 'none', 2.6).replace('stroke="' + O + '"', 'stroke="#EF5350"') + T('A+', 70, 28, 10, '#EF5350') +
    S('M26 42 l4 4 l8 -8 M26 58 l4 4 l8 -8 M26 74 l4 4 l8 -8', '#7CC36E', 3) + L(44, 42, 72, 42, 1.6, '#B7C4D8') + L(44, 58, 70, 58, 1.6, '#B7C4D8') + L(44, 74, 68, 74, 1.6, '#B7C4D8');
};
W.question = function () {
  return shadow(50, 96, 26) + P('M14 22 Q14 10 26 10 L74 10 Q86 10 86 22 L86 62 Q86 74 74 74 L46 74 L30 90 L32 74 L26 74 Q14 74 14 62Z', '#5FB7E8') + T('?', 50, 62, 54, '#fff', 3) + shine(26, 20, 8, 3);
};
W.answer = function () {
  return shadow(50, 96, 26) + P('M14 22 Q14 10 26 10 L74 10 Q86 10 86 22 L86 62 Q86 74 74 74 L70 74 L68 90 L54 74 L26 74 Q14 74 14 62Z', '#7CC36E') + T('!', 34, 60, 46, '#fff', 3) + S('M48 44 L58 54 L76 30', '#fff', 7) + shine(26, 20, 8, 3);
};
W.timetable = function () {
  var g = '', i, j, cols = ['#F28FA6', '#5FB7E8', '#FFD45C', '#7CC36E', '#B48CE0'];
  for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) g += R(14 + i * 15, 34 + j * 13, 13, 11, 2, cols[(i + j * 2) % 5], 1.4);
  return shadow(50, 96, 40) + R(8, 10, 84, 86, 6, '#fff') + Rf(8, 10, 84, 20, 0, '#3E8EDE') + T('M T W T F', 50, 25, 9.5, '#fff') + g + R(8, 10, 84, 86, 6, 'none');
};
W.breaktime = function () {
  return shadow(50, 96, 40) + G(W.bell(), 'translate(4 4) scale(.5)') + S('M8 20 L2 16 M10 34 L2 36 M56 18 L62 14', '#F6A04D', 2.6) +
    G(kid({ face: 'open', top: '#F28FA6', arms: A([[13, 130], [11, 160]], [[13, 140], [11, 170]]), legs: { l: [[11, -40], [10, 20]], r: [[11, 40], [10, -20]] } }), 'translate(40 20) scale(.62)') +
    G(W.ball(), 'translate(16 66) scale(.26)');
};

// ===== Home Sweet Home =========================================================
W.kitchen = function () {
  return Rf(4, 4, 92, 92, 14, '#FFF7E3') + tile(8, 8, 84, 34, '#fff') + R(10, 12, 34, 22, 3, '#B5E3F7', 2) + L(27, 12, 27, 34, 2) +
    R(54, 10, 34, 20, 3, '#F6A04D') + L(71, 10, 71, 30, 2) + Cf(66, 22, 1.6, O) + Cf(76, 22, 1.6, O) +
    R(6, 50, 88, 42, 3, '#E9B97A') + R(10, 56, 36, 30, 3, '#fff') + C(20, 62, 4, '#3B2F2A', 0) + C(36, 62, 4, '#3B2F2A', 0) + R(14, 70, 28, 14, 2, '#3B2F2A', 0).replace(/fill="[^"]*"/, 'fill="#5C4A42"') +
    R(56, 56, 32, 30, 3, '#F6A04D') + E(26, 46, 12, 6, '#C3C9D3') + R(16, 38, 20, 8, 3, '#C3C9D3') + S('M22 34 q2 -6 0 -10 M30 34 q2 -6 0 -10', '#B7C4D8', 1.8) + R(4, 4, 92, 92, 14, 'none');
};
W.bedroom = function () {
  return Rf(4, 4, 92, 92, 14, '#EFE8FC') + Rf(4, 70, 92, 26, 0, '#E0CFA9') + R(56, 12, 28, 26, 3, '#B5E3F7', 2) + G(W.moon(), 'translate(60 12) scale(.2)') +
    R(10, 46, 10, 42, 3, '#C8915E') + R(18, 56, 70, 22, 5, '#fff') + R(36, 56, 54, 30, 6, '#5FB7E8') + R(20, 52, 18, 10, 4, '#fff') + L(88, 60, 88, 90, 4) +
    Cf(52, 70, 2.4, '#fff') + Cf(70, 76, 2.4, '#fff') + R(28, 18, 6, 18, 2, '#FFD45C') + P('M22 18 L40 18 L36 8 L26 8Z', '#F28FA6') + R(4, 4, 92, 92, 14, 'none');
};
W.bathroom = function () {
  return Rf(4, 4, 92, 92, 14, '#DFF4F8') + tile(8, 8, 84, 50, '#fff') + Rf(4, 74, 92, 22, 0, '#B9E3EA') +
    P('M10 58 L90 58 L84 82 Q80 88 70 88 L30 88 Q20 88 16 82Z', '#fff') + R(8, 54, 84, 8, 4, '#fff') + L(24, 88, 22, 94, 3) + L(76, 88, 78, 94, 3) +
    C(30, 50, 5, '#fff', 1.8) + C(38, 46, 4, '#fff', 1.8) + C(46, 50, 3.5, '#fff', 1.8) + S('M80 54 L80 22 Q80 14 72 14 L66 14', O, 4) + R(60, 12, 10, 6, 2, '#C3C9D3') + R(4, 4, 92, 92, 14, 'none');
};
W.livingroom = function () {
  return Rf(4, 4, 92, 92, 14, '#FFF0E0') + Rf(4, 72, 92, 24, 0, '#E8C9A0') + E(50, 84, 38, 8, '#F28FA6') +
    R(56, 14, 34, 24, 3, '#3B4A60') + R(59, 17, 28, 18, 2, '#7FCBF5', 1.4) + L(73, 38, 73, 44, 3) + L(66, 44, 80, 44, 3) +
    R(8, 50, 54, 26, 8, '#7CC36E') + R(8, 40, 54, 16, 8, '#8BD17C') + R(4, 50, 10, 24, 5, '#5DB043') + R(56, 50, 10, 24, 5, '#5DB043') + R(18, 44, 12, 10, 3, '#FFD45C', 1.8) +
    G(W.lamp(), 'translate(72 44) scale(.28)') + R(4, 4, 92, 92, 14, 'none');
};
W.garden = function () {
  var f = '', i; for (i = 0; i < 8; i++) f += R(6 + i * 11.5, 46, 8, 34, 2, '#fff', 1.8) + P('M' + (6 + i * 11.5) + ' 46 L' + (10 + i * 11.5) + ' 40 L' + (14 + i * 11.5) + ' 46Z', '#fff', 1.8);
  return Rf(4, 4, 92, 92, 14, '#D6F0FB') + sunArt(80, 18, 7, false) + f + L(4, 56, 96, 56, 2) + L(4, 72, 96, 72, 2) + Pf('M4 78 L96 78 L96 96 L4 96Z', '#8BD17C') +
    G(W.tree(), 'translate(-2 22) scale(.5)') + flowerArt(56, 76, 0.42, '#F28FA6') + flowerArt(70, 78, 0.38, '#FFD45C') + flowerArt(84, 76, 0.42, '#B48CE0') + R(4, 4, 92, 92, 14, 'none');
};
W.stairs = function () {
  var s = '', i; for (i = 0; i < 6; i++) s += R(14 + i * 12, 82 - i * 12, 86 - i * 12, 12, 1, i % 2 ? '#E9B97A' : '#D9A066');
  return shadow(56, 96, 40) + s + L(18, 60, 80, 6, 3) + L(18, 60, 18, 90, 3) + L(80, 6, 80, 30, 3) + G(kid({ arms: A([[12, -60], [10, -40]], [[13, 20], [11, 10]]), legs: { l: [[12, 40], [11, 0]], r: [[22, 4]] } }), 'translate(28 -4) scale(.5)');
};
W.wall = function () {
  var b = '', i, j; for (j = 0; j < 7; j++) for (i = -1; i < 6; i++) b += R(8 + i * 18 + (j % 2) * 9, 12 + j * 11, 17, 10, 1.5, j % 3 === 1 && i % 2 ? '#E57373' : '#EF8A6B', 1.6);
  return shadow(50, 96, 44) + '<g clip-path="none">' + G(b, '') + '</g>' + Rf(0, 0, 8, 100, 0, '#fff') + Rf(92, 0, 8, 100, 0, '#fff') + G(W.clock(), 'translate(36 26) scale(.28)');
};
W.floor = function () {
  var p = '', i; for (i = 0; i < 9; i++) p += P('M' + (50 - 10 + i * 0) + ' 40 L' + (-20 + i * 18) + ' 96 L' + (-2 + i * 18) + ' 96 Z', i % 2 ? '#D9A066' : '#E9B97A', 0);
  var lines = ''; for (i = 0; i < 10; i++) lines += L(50 + (i - 4.5) * 8, 40, 50 + (i - 4.5) * 22, 96, 1.6, '#A66E44');
  return Rf(4, 4, 92, 36, 0, '#FFF3E0') + Pf('M4 40 L96 40 L100 96 L0 96Z', '#E9B97A') + lines + L(4, 40, 96, 40, 2.6) + L(10, 60, 90, 60, 1.2, '#A66E44') + L(6, 78, 94, 78, 1.2, '#A66E44') +
    arrowTo(50, 14, 50, 70) + shine(30, 84, 12, 3);
};
W.roof = function () { return W.house() + P('M8 50 L50 12 L92 50Z', 'none', 0).slice(0, 0) + hl(50, 32, 30) + sparkle(88, 18, 1); };
W.cupboard = function () {
  return shadow(50, 96, 36) + R(12, 10, 76, 84, 5, '#F6A04D') + R(16, 14, 32, 76, 3, '#FFB86B', 2) + P('M52 14 L84 14 L84 90 L52 90Z', '#FFE3B3') +
    L(52, 40, 84, 40, 2.4) + L(52, 66, 84, 66, 2.4) + R(56, 28, 10, 12, 2, '#5FB7E8', 1.6) + R(70, 30, 10, 10, 2, '#F28FA6', 1.6) + E(62, 62, 8, 3, '#fff', 1.6) + R(58, 50, 8, 12, 2, '#7CC36E', 1.6) + R(70, 52, 10, 14, 2, '#FFD45C', 1.6) +
    R(40, 46, 4, 12, 2, '#fff', 1.6) + R(58, 76, 22, 10, 2, '#C3C9D3', 1.6);
};
W.shelf = function () {
  return R(8, 30, 84, 7, 2, '#C8915E') + R(8, 66, 84, 7, 2, '#C8915E') + P('M18 37 L18 46 L26 37', '#A66E44', 1.8) + P('M82 37 L82 46 L74 37', '#A66E44', 1.8) + P('M18 73 L18 82 L26 73', '#A66E44', 1.8) + P('M82 73 L82 82 L74 73', '#A66E44', 1.8) +
    bookAt(14, 8, 8, 22, '#EF5350') + bookAt(22, 10, 8, 20, '#5FB7E8') + bookAt(30, 6, 8, 24, '#7CC36E') + G(W.clock(), 'translate(54 4) scale(.26)') + R(76, 14, 10, 16, 3, '#FFD45C') +
    R(20, 52, 14, 14, 3, '#F6A04D') + leaf(27, 52, 12, -100, '#7CC36E') + leaf(27, 52, 12, -60, '#7CC36E') + G(W.teddy(), 'translate(52 40) scale(.28)') + R(72, 52, 14, 14, 3, '#B48CE0');
};
W.sink = function () {
  return shadow(50, 96, 40) + R(8, 52, 84, 40, 4, '#E9B97A') + R(14, 58, 32, 30, 3, '#F6C58A', 2) + R(54, 58, 32, 30, 3, '#F6C58A', 2) + P('M10 44 L90 44 L86 58 L14 58Z', '#fff') + Ef(50, 50, 28, 4, '#B5E3F7') +
    S('M50 44 L50 20 Q50 12 60 12 L66 12 L66 18', O, 7) + S('M50 44 L50 20 Q50 12 60 12 L66 12 L66 18', '#C3C9D3', 4) + R(44, 22, 12, 5, 2, '#C3C9D3', 1.8) +
    Pf('M64 20 Q66 34 62 46 L68 46 Q66 34 68 20Z', '#7FCBF5', 0.85) + C(28, 50, 3, '#fff', 1.4);
};
W.shower = function () {
  return Rf(4, 4, 92, 92, 14, '#DFF4F8') + tile(8, 8, 60, 88, '#fff') + S('M84 96 L84 20 Q84 10 72 10 L52 10 L52 18', O, 4) + P('M38 18 L66 18 L62 26 L42 26Z', '#C3C9D3') +
    drops([42, 48, 54, 60], 32, '#7FCBF5') + drops([45, 51, 57], 52, '#7FCBF5') + drops([42, 48, 54, 60], 70, '#7FCBF5') + P('M70 14 Q74 50 70 92 L92 92 L92 14Z', '#F28FA6', 2).replace('Z', '') + S('M74 20 Q76 54 74 90 M80 20 Q82 54 80 90', '#E57399', 1.6) + R(4, 4, 92, 92, 14, 'none');
};
W.carpet = function () {
  var f = '', i; for (i = 0; i < 9; i++) f += L(10 + i * 10, 84, 10 + i * 10, 92, 2) + L(10 + i * 10, 8, 10 + i * 10, 16, 2);
  return shadow(50, 96, 44) + f + R(6, 16, 88, 68, 4, '#EF5350') + R(14, 24, 72, 52, 3, '#FFD45C', 2) + P('M50 30 L74 50 L50 70 L26 50Z', '#5FB7E8') + P('M50 40 L62 50 L50 60 L38 50Z', '#fff', 2) +
    C(22, 32, 3, '#5FB7E8', 1.4) + C(78, 32, 3, '#5FB7E8', 1.4) + C(22, 68, 3, '#5FB7E8', 1.4) + C(78, 68, 3, '#5FB7E8', 1.4);
};
W.curtains = function () {
  return R(26, 18, 48, 62, 3, '#B5E3F7') + cloud(48, 36, 0.4) + L(4, 12, 96, 12, 5) + C(4, 12, 4, '#FFD45C', 2) + C(96, 12, 4, '#FFD45C', 2) +
    P('M8 12 L44 12 Q38 50 30 60 Q24 80 28 92 L8 92Z', '#B48CE0') + P('M92 12 L56 12 Q62 50 70 60 Q76 80 72 92 L92 92Z', '#B48CE0') +
    S('M16 16 Q18 54 14 90 M26 16 Q26 40 22 70 M84 16 Q82 54 86 90 M74 16 Q74 40 78 70', '#9B6FD0', 1.8) + R(20, 56, 18, 5, 2, '#FFD45C', 1.6) + R(62, 56, 18, 5, 2, '#FFD45C', 1.6);
};
W.wardrobe = function () {
  return shadow(50, 96, 40) + R(14, 6, 72, 86, 4, '#C8915E') + R(18, 10, 31, 78, 2, '#D9A066', 2) + R(51, 10, 31, 78, 2, '#D9A066', 2).replace('x="51"', 'x="51"') +
    P('M51 10 L66 16 L66 82 L51 88Z', '#A66E44', 0) + R(51, 10, 31, 78, 2, 'none', 2) + R(44, 40, 3, 14, 1.5, '#FFD45C', 1.4) + R(53, 40, 3, 14, 1.5, '#FFD45C', 1.4) +
    R(24, 16, 20, 14, 3, '#fff', 1.6) + T('▢', 34, 26, 0, O) + L(16, 92, 16, 98, 4) + L(84, 92, 84, 98, 4) +
    G(P('M0 0 L-12 8 L12 8Z', 'none', 2) + R(-11, 8, 22, 24, 3, '#F28FA6'), 'translate(66 22) scale(.7)');
};
W.garage = function () {
  var d = '', i; for (i = 0; i < 5; i++) d += L(22, 50 + i * 8, 78, 50 + i * 8, 1.6, '#9AA3B2');
  return shadow(50, 96, 44) + R(10, 36, 80, 58, 2, '#E6E9EF') + P('M4 40 L50 10 L96 40Z', '#8A9BE8') + R(20, 46, 60, 48, 2, '#C9CED8') + d +
    P('M20 46 L80 46 L80 62 L20 62Z', '#3B4A60', 0) + G(W.car(), 'translate(28 34) scale(.44)') + plate(36, 20, 28, 10, 'GARAGE', 6.5, '#FFD45C');
};
W.balcony = function () {
  var r = '', i; for (i = 0; i < 9; i++) r += L(16 + i * 8.5, 64, 16 + i * 8.5, 86, 2.2);
  return Rf(4, 4, 92, 92, 14, '#FBE7F1') + R(10, 8, 80, 88, 2, '#F6C58A') + R(30, 16, 40, 44, 3, '#B5E3F7', 2) + L(50, 16, 50, 60, 2) + R(10, 60, 80, 6, 2, '#fff') + r + R(10, 86, 80, 6, 2, '#fff') +
    flowerArt(22, 58, 0.36, '#EF5350') + flowerArt(78, 58, 0.36, '#FFD45C') + R(16, 52, 12, 10, 2, '#C8915E', 1.6) + R(72, 52, 12, 10, 2, '#C8915E', 1.6);
};
W.flat = function () {
  var w = '', i, j; for (i = 0; i < 4; i++) for (j = 0; j < 5; j++) w += R(24 + i * 14, 14 + j * 14, 9, 9, 1.5, (i === 2 && j === 2) ? '#FFD45C' : '#B5E3F7', 1.6);
  return shadow(50, 96, 40) + R(18, 6, 64, 88, 2, '#E7A6C8') + w + R(42, 82, 16, 12, 2, '#8B5E3C', 1.8) + hl(56.5, 46.5, 10) + arrowTo(90, 30, 66, 42);
};
W.armchair = function () {
  return shadow(50, 96, 36) + R(20, 14, 60, 50, 14, '#F28FA6') + R(28, 22, 44, 34, 10, '#F7A8C4', 2) + R(10, 40, 20, 40, 9, '#E57399') + R(70, 40, 20, 40, 9, '#E57399') +
    R(26, 54, 48, 24, 7, '#F7A8C4') + L(18, 80, 16, 92, 4) + L(82, 80, 84, 92, 4) + R(44, 30, 12, 12, 3, '#FFD45C', 1.6) + shine(32, 22, 8, 3);
};

// ===== 82-a1-clothes-food-animals.js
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

// ===== 83-a1-people-jobs-town.js
// ===== Family & Friends =========================================================
function mini(o, x, y, s) { return G(figure(o), 'translate(' + x + ' ' + y + ') scale(' + s + ')'); }
var DADO = { hair: '#5B3A24', hs: 'short', top: '#5FB7E8', bottom: '#3E5E8C' }, MUMO = { hair: '#8B4A2B', hs: 'long', dress: '#F28FA6' };
function cp(o, ex) { var r = {}, k; for (k in o) r[k] = o[k]; for (k in ex) r[k] = ex[k]; return r; }
W.parents = function () { return shadow(50, 96, 40) + mini(cp(DADO, { arms: A([[13, 20], [11, 10]], [[12, 50], [10, 70]]) }), -8, 4, 0.9) + mini(cp(MUMO, { arms: A([[12, 50], [10, 70]], [[13, 20], [11, 10]]) }), 38, 4, 0.9) + P(heartPath(50, 12, 0.36), '#EF5350', 1.8); };
W.grandparents = function () { return shadow(50, 96, 40) + mini({ hair: '#D8D8E0', hs: 'bald', glasses: true, beard: '#E8E8EE', top: '#8B6A3E', bottom: '#5C4A42' }, -8, 4, 0.9) + mini({ hair: '#D8D8E0', hs: 'bun', glasses: true, dress: '#9B6FD0' }, 38, 4, 0.9) + L(8, 60, 8, 96, 3) + P(heartPath(50, 12, 0.32), '#EF5350', 1.6); };
W.son = function () { return shadow(50, 96, 40) + mini(cp(DADO, { arms: A([[13, 20], [11, 10]], [[12, 40], [10, 60]]) }), -14, 0, 0.92) + mini({ hair: '#5B3A24', hs: 'spiky', top: '#F6A04D', bottom: '#3E6FB0' }, 44, 34, 0.62) + hl(75, 52, 22); };
W.daughter = function () { return shadow(50, 96, 40) + mini(cp(MUMO, { arms: A([[13, 20], [11, 10]], [[12, 40], [10, 60]]) }), -14, 0, 0.92) + mini({ hair: '#E8A23A', hs: 'pony', dress: '#B48CE0' }, 44, 34, 0.62) + hl(75, 52, 22); };
W.uncle = function () { return shadow(40, 96, 40) + mini({ hair: '#3B2F2A', hs: 'short', beard: '#3B2F2A', top: '#7CC36E', bottom: '#5C4A42', glasses: true, arms: A([[13, 20], [11, 10]], [[12, 60], [10, 80]]) }, -10, 0, 0.94) + G(W.present(), 'translate(62 50) scale(.34)'); };
W.aunt = function () { return shadow(40, 96, 40) + mini({ hair: '#C0394B', hs: 'curly', dress: '#FFD45C', arms: A([[13, 20], [11, 10]], [[12, 60], [10, 80]]) }, -10, 0, 0.94) + G(W.cake(), 'translate(62 50) scale(.34)'); };
W.cousin = function () { return shadow(50, 96, 40) + S('M30 14 L30 8 L70 8 L70 14', '#B7C4D8', 3) + C(50, 6, 3, '#B7C4D8', 0) + mini({ hair: '#5B3A24', hs: 'spiky', top: '#F6A04D', bottom: '#3E6FB0' }, -4, 14, 0.7) + mini({ hair: '#E8A23A', hs: 'curly', top: '#7CC36E', bottom: '#3E6FB0', skin: '#E8B48C' }, 34, 14, 0.7) + P(heartPath(50, 50, 0.22), '#F28FA6', 1.4); };
W.twins = function () { var o = { hair: '#E8A23A', hs: 'pony', dress: '#7CC36E' }; return shadow(50, 96, 40) + mini(cp(o, { arms: A([[13, 20], [11, 10]], [[12, 60], [10, 80]]) }), -10, 4, 0.86) + mini(cp(o, { arms: A([[12, 60], [10, 80]], [[13, 20], [11, 10]]) }), 34, 4, 0.86) + T('=', 50, 46, 16, '#F6A04D', 2.4); };
W.husband = function () { return shadow(50, 96, 26) + figure({ hair: '#3B2F2A', hs: 'short', top: '#3B4A60', bottom: '#3B4A60', coat: '#3B4A60' }) + P('M44 46 L50 50 L44 54Z M56 46 L50 50 L56 54Z', '#EF5350', 1.4) + R(36, 2, 28, 8, 2, '#3B2F2A').slice(0, 0) + C(82, 24, 8, 'none', 3).replace('stroke="' + O + '"', 'stroke="#FFC93C"') + sparkle(90, 14, 0.8); };
W.wife = function () { return shadow(50, 96, 30) + P('M34 14 Q50 4 66 14 L80 90 L20 90Z', '#fff', 1.6).replace('fill="#fff"', 'fill="#fff" opacity=".8"') + figure({ hair: '#8B4A2B', hs: 'long', dress: '#fff', hat: 'tiara' }) + C(30, 58, 5, '#F28FA6', 1.6) + C(26, 62, 4, '#FFD45C', 1.4) + C(82, 24, 8, 'none', 3).replace('stroke="' + O + '"', 'stroke="#FFC93C"') + sparkle(90, 14, 0.8); };
W.children = function () { return shadow(50, 96, 44) + mini({ hair: '#5B3A24', hs: 'spiky', top: '#F6A04D', bottom: '#3E6FB0' }, -10, 22, 0.66) + mini({ hair: '#E8A23A', hs: 'pony', dress: '#F28FA6' }, 17, 18, 0.66) + mini({ hair: '#3B2F2A', hs: 'curly', top: '#7CC36E', bottom: '#3E6FB0', skin: '#E8B48C' }, 44, 22, 0.66) + G(W.ball(), 'translate(74 70) scale(.22)'); };
W.bestfriend = function () { return shadow(50, 96, 40) + mini({ hair: '#5B3A24', hs: 'spiky', top: '#F6A04D', bottom: '#3E6FB0', face: 'open', arms: A([[13, 20], [11, 10]], [[12, 100], [12, 70]]) }, -10, 8, 0.82) + mini({ hair: '#3B2F2A', hs: 'short', top: '#5FB7E8', bottom: '#3E6FB0', skin: '#E8B48C', face: 'open', arms: A([[12, 100], [12, 70]], [[13, 20], [11, 10]]) }, 28, 8, 0.82) + P(heartPath(50, 10, 0.4), '#EF5350', 1.8) + T('BFF', 50, 13, 6, '#fff'); };
W.neighbour = function () { return Rf(4, 4, 92, 92, 18, '#E3F4FC') + G(W.house(), 'translate(-2 14) scale(.5)') + G(W.house().replace(/#EF5350/g, '#5FB7E8'), 'translate(52 14) scale(.5)') + Rf(4, 78, 92, 18, 0, '#8BD17C') + mini({ hair: '#5B3A24', hs: 'short', top: '#F6A04D', bottom: '#3E6FB0', arms: A([[13, 20], [11, 10]], [[13, 130], [12, 170]]) }, 4, 46, 0.5) + mini({ hair: '#E8A23A', hs: 'pony', dress: '#B48CE0', arms: A([[13, 130], [12, 170]], [[13, 20], [11, 10]]) }, 46, 46, 0.5) + S('M38 70 L62 70 M42 64 L42 78 M50 64 L50 78 M58 64 L58 78', '#C8915E', 3) + R(4, 4, 92, 92, 18, 'none'); };
W.pet = function () { return shadow(50, 96, 42) + E(50, 80, 40, 12, '#B48CE0') + E(50, 76, 34, 8, '#EFE4FB', 2) + G(W.puppy(), 'translate(16 2) scale(.7)') + P(heartPath(84, 20, 0.4), '#EF5350', 1.8) + P(heartPath(14, 28, 0.3), '#F28FA6', 1.6); };
W.name = function () { return shadow(50, 92, 40) + R(8, 20, 84, 62, 10, '#fff') + Rf(8, 20, 84, 22, 0, '#EF5350') + R(8, 20, 84, 62, 10, 'none') + T('HELLO', 50, 32, 9, '#fff') + T('my name is', 50, 40, 6.5, '#fff') + T('Alex', 50, 68, 18, '#3E8EDE') + L(20, 74, 80, 74, 1.4, '#B7C4D8'); };
W.surname = function () { return shadow(50, 92, 40) + R(6, 20, 88, 60, 8, '#DFF1FB') + R(12, 28, 26, 32, 4, '#fff', 2) + headFace({ hair: '#5B3A24', hs: 'spiky' }, 25, 42, 8) + T('Name: Alex', 66, 40, 7, O) + T('SURNAME:', 66, 54, 7, '#EF5350') + T('Smith', 66, 64, 9, '#3E8EDE') + L(46, 70, 88, 70, 1.4, '#B7C4D8'); };
W.age = function () { return W.cake() + Rf(28, 2, 44, 0, 0, '#fff') + T('10', 50, 24, 22, '#EF5350', 3) + C(50, 15, 16, 'none', 0).slice(0, 0); };
W.address = function () { return shadow(50, 92, 40) + R(8, 22, 84, 58, 6, '#fff') + P('M8 22 L50 54 L92 22', 'none', 2) + R(64, 28, 20, 16, 2, '#EF5350', 1.6) + G(W.house(), 'translate(66 28) scale(.18)') + T('12 Park St.', 44, 64, 8, '#3E8EDE') + T('London', 40, 74, 8, '#3E8EDE'); };
W.phonenumber = function () { var k = '', i; for (i = 0; i < 9; i++) k += R(30 + (i % 3) * 14, 40 + Math.floor(i / 3) * 14, 11, 10, 3, '#fff', 1.6) + T(String(i + 1), 35.5 + (i % 3) * 14, 47.6 + Math.floor(i / 3) * 14, 7, O); return shadow(50, 96, 26) + R(24, 6, 52, 90, 10, '#3B4A60') + R(28, 14, 44, 22, 4, '#B5E3F7', 1.6) + T('0712', 50, 29, 10, '#3E8EDE') + k + R(44, 84, 12, 6, 3, '#fff', 1.4); };
W.email = function () { return shadow(50, 92, 40) + R(10, 30, 80, 54, 6, '#5FB7E8') + P('M10 30 L50 62 L90 30', '#7FCBF5', 2) + C(50, 30, 18, '#fff') + T('@', 50, 39, 26, '#EF5350'); };

// ===== Job Town ==================================================================
function job(o, ex, extra) { return shadow(50, 96, 24) + figure(cp(o, ex || {})) + (extra || ''); }
function helmet(col, extra) { return P('M34 14 Q34 -2 50 -2 Q66 -2 66 14 L70 16 L30 16Z', col) + (extra || ''); }
W.nurse = function () { return job({ hair: '#8B4A2B', hs: 'bun', dress: '#fff', top: '#fff' }, {}, P('M38 10 L62 10 L60 2 L40 2Z', '#fff') + Rf(48, 3, 4, 7, 0, '#EF5350') + Rf(46.5, 4.5, 7, 4, 0, '#EF5350') + R(40, 54, 20, 4, 1, '#5FB7E8', 0) + G(R(-3, 0, 6, 16, 2, '#B5E3F7') + L(0, -6, 0, 0, 1.6), 'translate(80 50) rotate(20)')); };
W.dentist = function () { return shadow(36, 96, 22) + G(figure({ hair: '#3B2F2A', hs: 'short', top: '#B5E3F7', bottom: '#5FB7E8', coat: '#fff', arms: A([[13, 20], [11, 10]], [[12, 70], [11, 110]]) }), 'translate(-12 0)') + G(P('M0 0 Q-10 -2 -10 12 Q-10 26 -4 34 Q0 36 2 28 Q4 22 8 28 Q10 36 14 34 Q20 26 20 12 Q20 -2 10 0 Q6 2 0 0Z', '#fff', 2.4) + kawaii(5, 14, 0.5), 'translate(68 50)') + sparkle(90, 46, 0.9); };
W.pilot = function () { return job({ hair: '#5B3A24', hs: 'short', top: '#fff', bottom: '#2E4E8A', coat: '#2E4E8A' }, {}, P('M34 14 Q34 4 50 4 Q66 4 66 14Z', '#2E4E8A') + R(32, 12, 36, 5, 2, '#1E3A6E') + Pf('M44 8 L50 10 L56 8 L50 12Z', '#FFC93C') + R(40, 50, 8, 4, 1, '#FFC93C', 1.2) + G(W.plane(), 'translate(66 4) scale(.32)')); };
W.driver = function () { return Rf(4, 4, 92, 92, 18, '#DFF1FB') + headFace({ hair: '#5B3A24', hs: 'short', hat: 'cap', hatCol: '#3B4A60' }, 50, 36, 14) + P('M30 62 Q30 52 50 50 Q70 52 70 62 L70 96 L30 96Z', '#5FB7E8') + C(50, 76, 20, 'none', 5) + C(50, 76, 4, O) + L(30, 76, 46, 76, 3) + L(54, 76, 70, 76, 3) + L(50, 80, 50, 96, 3) + C(36, 70, 4, SKIN, 1.8) + C(64, 70, 4, SKIN, 1.8) + R(4, 4, 92, 92, 18, 'none'); };
W.firefighter = function () { return job({ hair: '#5B3A24', hs: 'short', top: '#F3C64B', bottom: '#3B2F2A', coat: '#EF5350' }, {}, helmet('#EF5350', Pf('M46 4 L50 0 L54 4 L54 12 L46 12Z', '#FFC93C')) + Rf(38, 60, 24, 3, 0, '#F3C64B') + S('M62 56 Q84 50 84 34 Q84 24 92 22', '#3B2F2A', 5) + drops([90, 96], 26, '#5FB7E8')); };
W.policeofficer = function () { return job({ hair: '#3B2F2A', hs: 'short', top: '#2E4E8A', bottom: '#2E4E8A' }, {}, P('M34 14 Q34 4 50 4 Q66 4 66 14Z', '#2E4E8A') + R(32, 12, 36, 6, 2, '#1E3A6E') + Rf(32, 14, 36, 2, 0, '#fff', 0.9) + Pf(star5(50, 9, 3.4, 1.4), '#FFC93C') + Pf(star5(44, 52, 4.6, 2), '#FFC93C') + P(star5(44, 52, 4.6, 2), 'none', 1.2)); };
W.singer = function () { return job({ hair: '#E8A23A', hs: 'long', dress: '#B48CE0', face: 'sing' }, { arms: A([[13, 20], [11, 10]], [[13, 30], [16, 190]]) }, C(58, 40, 4, '#5C6B80', 1.8) + L(58, 44, 56, 54, 2.4) + note(14, 26) + note(86, 18, 0.8) + note(84, 50, 0.7) + sparkle(20, 60, 0.9)); };
W.artist = function () { return shadow(40, 96, 40) + G(figure({ hair: '#8B4A2B', hs: 'short', top: '#7CC36E', bottom: '#3E6FB0', apron: true, arms: A([[13, 30], [10, 70]], [[12, 60], [11, 120]]) }), 'translate(-16 0)') + Pf('M20 2 Q34 -2 40 6 L18 8Z', '#EF5350') + E(30, 6, 12, 4, '#EF5350') + L(66, 30, 60, 94, 3) + L(88, 30, 94, 94, 3) + R(60, 20, 34, 38, 3, '#fff') + Pf('M64 50 Q76 30 90 50Z', '#7CC36E') + sunArt(80, 30, 4, false) + G(E(0, 0, 10, 7, '#F2D3B0', 1.8) + Cf(-4, -2, 2, '#EF5350') + Cf(2, -3, 2, '#5FB7E8') + Cf(5, 2, 2, '#FFD45C'), 'translate(14 66)'); };
W.vet = function () { return shadow(40, 96, 40) + G(figure({ hair: '#E8A23A', hs: 'pony', top: '#7CC36E', bottom: '#3E6FB0', coat: '#fff', arms: A([[13, 20], [11, 10]], [[12, 60], [10, 80]]) }), 'translate(-16 0)') + P('M28 46 Q26 60 34 62 Q42 60 40 46', 'none', 2) + C(34, 64, 3, '#C3C9D3', 1.6) + G(W.kitten(), 'translate(48 42) scale(.5)') + R(54, 32, 12, 12, 2, '#fff', 1.6).slice(0, 0) + Rf(78, 40, 3, 10, 0, '#EF5350') + Rf(74.5, 43.5, 10, 3, 0, '#EF5350'); };
W.waiter = function () { return job({ hair: '#3B2F2A', hs: 'short', top: '#fff', bottom: '#3B2F2A', coat: '#3B2F2A' }, { arms: A([[13, 20], [11, 10]], [[12, 100], [10, 160]]) }, P('M44 44 L50 48 L44 52Z M56 44 L50 48 L56 52Z', '#3B2F2A', 1.4) + E(78, 26, 16, 3, '#C3C9D3') + glass('#EF5350', 40).slice(0, 0) + R(72, 12, 8, 12, 2, '#B5E3F7', 1.6) + E(86, 20, 5, 4, '#fff', 1.6) + L(10, 60, 18, 88, 0)); };
W.builder = function () { return job({ hair: '#5B3A24', hs: 'short', top: '#F6A04D', bottom: '#3E6FB0' }, { arms: A([[13, 20], [11, 10]], [[12, 50], [10, 40]]) }, helmet('#FFC93C') + Rf(40, 50, 20, 3, 0, '#fff') + Rf(40, 60, 20, 3, 0, '#fff') + G(R(0, 0, 22, 10, 1, '#EF8A6B') + R(4, -10, 22, 10, 1, '#EF8A6B'), 'translate(72 82)') + G(L(0, 0, 14, -14, 3) + R(10, -20, 10, 8, 2, '#C3C9D3', 1.6), 'translate(74 70)')); };
W.chef = function () { return job({ hair: '#5B3A24', hs: 'short', hat: 'chef', top: '#fff', bottom: '#5C4A42', apron: true }, { arms: A([[13, 20], [11, 10]], [[12, 70], [10, 100]]) }, Cf(46, 52, 1.6, O) + Cf(54, 52, 1.6, O) + R(76, 46, 22, 8, 3, '#3B4A60') + E(87, 44, 11, 3, '#5C6B80') + S('M82 38 q2 -6 0 -10 M90 38 q2 -6 0 -10', '#B7C4D8', 1.8)); };
W.scientist = function () { return job({ hair: '#fff', hs: 'curly', top: '#B5E3F7', bottom: '#5C4A42', coat: '#fff', glasses: true }, { arms: A([[13, 20], [11, 10]], [[12, 60], [11, 120]]) }, P('M76 18 L84 18 L84 30 L92 46 Q94 52 88 52 L72 52 Q66 52 68 46 L76 30Z', '#EAF6FD') + Pf('M72 40 L88 40 L92 46 Q94 52 88 52 L72 52 Q66 52 68 46Z', '#7CC36E') + C(80, 10, 3, '#fff', 1.4) + C(86, 4, 2, '#fff', 1.2)); };
W.footballer = function () { return job({ hair: '#3B2F2A', hs: 'short', top: '#EF5350', bottom: '#fff', skin: '#E8B48C' }, { arms: A([[13, 40], [11, 30]], [[13, 40], [11, 30]]), legs: { l: [[22, -4]], r: [[12, 60], [11, 80]] } }, T('10', 50, 64, 10, '#fff') + G(W.ball().replace(/#5FB7E8|#FFD45C|#7CC36E|#EF5350/g, '#fff'), 'translate(74 70) scale(.24)') + Cf(86, 82, 0, '#000')); };
W.photographer = function () { return job({ hair: '#E8A23A', hs: 'short', top: '#B48CE0', bottom: '#3E6FB0' }, { arms: A([[12, -10], [12, 120]], [[12, 10], [12, -120]]) }, G(W.camera(), 'translate(28 10) scale(.44)') + S('M80 18 L92 10 M82 28 L96 28 M80 38 L92 46', '#FFD45C', 3)); };
W.writer = function () { return shadow(50, 96, 40) + G(figure({ hair: '#8B4A2B', hs: 'bun', glasses: true, top: '#5FB7E8', bottom: '#3E6FB0', arms: A([[13, 20], [11, 30]], [[13, 30], [14, 70]]) }), 'translate(-14 0)') + R(52, 58, 42, 32, 3, '#fff') + S('M58 66 L88 66 M58 74 L84 74 M58 82 L80 82', '#B7C4D8', 2) + G(P('M0 0 Q10 -24 26 -30 Q16 -10 4 2Z', '#fff', 1.8) + L(0, 0, -2, 6, 1.6), 'translate(66 58)') + bookAt(72, 24, 18, 24, '#EF5350'); };
W.actor = function () { return Rf(4, 4, 92, 92, 18, '#3B2F2A') + P('M4 4 L30 4 Q24 40 30 96 L4 96Z', '#C0394B') + P('M96 4 L70 4 Q76 40 70 96 L96 96Z', '#C0394B') + Pf('M30 10 L70 10 L90 96 L10 96Z', '#FFF4C2', 0.25) + G(figure({ hair: '#5B3A24', hs: 'short', top: '#FFD45C', bottom: '#3B4A60', face: 'open', arms: A([[13, 120], [11, 160]], [[13, 20], [11, 10]]) }), 'translate(10 10) scale(.8)') + G(E(0, 0, 9, 11, '#fff', 2) + Cf(-3, -2, 1.6, O) + Cf(3, -2, 1.6, O) + P('M-4 4 Q0 8 4 4', 'none', 1.4), 'translate(74 70)') + R(4, 4, 92, 92, 18, 'none'); };
W.shopassistant = function () { return Rf(4, 4, 92, 92, 18, '#FFF4D2') + R(10, 10, 80, 30, 3, '#fff') + R(14, 14, 16, 22, 2, '#EF5350', 1.6) + R(34, 18, 16, 18, 2, '#7CC36E', 1.6) + R(54, 14, 16, 22, 2, '#5FB7E8', 1.6) + R(72, 20, 14, 16, 2, '#FFD45C', 1.6) + mini({ hair: '#E8A23A', hs: 'pony', top: '#F28FA6', bottom: '#3E6FB0', face: 'open' }, 12, 30, 0.6) + R(6, 66, 88, 26, 3, '#C8915E') + R(56, 54, 30, 16, 3, '#5C6B80') + R(60, 57, 22, 6, 1, '#B5E3F7', 1.2) + R(4, 4, 92, 92, 18, 'none'); };
W.engineer = function () { return shadow(40, 96, 40) + G(figure({ hair: '#3B2F2A', hs: 'short', top: '#5FB7E8', bottom: '#3B4A60', skin: '#E8B48C', arms: A([[13, 20], [11, 10]], [[12, 60], [11, 100]]) }), 'translate(-14 0)') + G(helmet('#fff'), 'translate(-14 0)') + R(56, 40, 40, 30, 2, '#3E8EDE') + S('M60 64 L60 46 L76 46 L76 56 L90 56 L90 64', '#fff', 1.6) + C(70, 54, 3, 'none', 1.4).replace('stroke="' + O + '"', 'stroke="#fff"') + G(poly(0, 0, 9, 8) ? P(poly(0, 0, 9, 8), '#C3C9D3', 2) + C(0, 0, 3.5, '#fff', 1.6) : '', 'translate(84 84)'); };
W.mechanic = function () { return shadow(50, 96, 40) + G(W.car(), 'translate(30 30) scale(.66)') + G(figure({ hair: '#5B3A24', hs: 'short', top: '#2E4E8A', bottom: '#2E4E8A', hat: 'cap', hatCol: '#EF5350', arms: A([[13, 20], [11, 10]], [[12, 60], [10, 100]]) }), 'translate(-24 6) scale(.86)') + G(P('M0 0 L18 -18 M14 -22 Q20 -28 26 -22 L22 -18 L18 -22 M-4 4 Q-8 8 -4 10 L0 6', 'none', 3.4), 'translate(32 44)') + Ef(20, 60, 4, 2, '#3B2F2A', 0.5); };

// ===== City Streets ==============================================================
function bldg(o) {
  var s = shadow(50, 96, 44), w = o.wall || '#FFE3B3';
  if (o.roof === 'tri') s += R(14, 40, 72, 54, 2, w) + P('M6 44 L50 12 L94 44Z', o.roofCol || '#EF5350');
  else if (o.roof === 'temple') s += R(14, 42, 72, 52, 2, w) + P('M8 42 L50 14 L92 42Z', o.roofCol || '#E6E9EF') + R(8, 40, 84, 6, 1, o.roofCol || '#E6E9EF') + [22, 36, 50, 64, 78].map(function (x) { return R(x - 3, 48, 6, 40, 1, '#fff', 1.8); }).join('');
  else s += R(14, o.top || 24, 72, 94 - (o.top || 24), 3, w) + R(10, (o.top || 24) - 4, 80, 8, 2, o.roofCol || '#5C6B80');
  if (o.sign) s += plate(o.signX || 22, o.signY || 28, o.signW || 56, 12, o.sign, o.signFs || 8, o.signBg || '#fff', o.signCol);
  if (o.door !== false) s += R(42, 74, 16, 20, 2, o.doorCol || '#8B5E3C');
  if (o.wins) o.wins.forEach(function (p) { s += R(p[0], p[1], p[2] || 12, p[3] || 10, 2, '#B5E3F7', 1.8); });
  return s + (o.extra || '');
}
W.school_a1 = function () { return bldg({ roof: 'tri', wall: '#FFE3B3', roofCol: '#5FB7E8', sign: 'SCHOOL', signY: 46, wins: [[20, 62], [68, 62]], extra: G(W.bell(), 'translate(42 6) scale(.16)') + Rf(42, 82, 16, 0, 0, '#fff') + L(88, 60, 88, 96, 2.4) + Pf('M88 60 L98 64 L88 68Z', '#EF5350') }); };
W.hospital = function () { return bldg({ wall: '#fff', roofCol: '#5FB7E8', top: 22, wins: [[20, 46], [68, 46], [20, 62], [68, 62]], doorCol: '#5FB7E8', extra: C(50, 40, 12, '#EF5350') + Rf(47, 31, 6, 18, 1, '#fff') + Rf(41, 37, 18, 6, 1, '#fff') + T('H', 50, 20, 0, O) }); };
W.park = function () { return Rf(4, 4, 92, 92, 18, '#D6F0FB') + Pf('M4 60 Q50 46 96 60 L96 96 L4 96Z', '#8BD17C') + Pf('M40 96 Q48 72 60 60 L66 60 Q56 74 54 96Z', '#F2E0B0') + G(W.tree(), 'translate(-4 10) scale(.5)') + G(W.tree(), 'translate(56 8) scale(.45)') + R(64, 72, 26, 5, 2, '#C8915E') + R(64, 66, 26, 4, 2, '#C8915E') + L(68, 77, 68, 86, 2.4) + L(86, 77, 86, 86, 2.4) + flowerArt(30, 84, 0.3, '#F28FA6') + R(4, 4, 92, 92, 18, 'none'); };
W.shop = function () { var aw = '', i; for (i = 0; i < 6; i++) aw += P('M' + (12 + i * 12.7) + ' 30 L' + (24.7 + i * 12.7) + ' 30 L' + (24.7 + i * 12.7) + ' 44 Q' + (18.3 + i * 12.7) + ' 50 ' + (12 + i * 12.7) + ' 44Z', i % 2 ? '#fff' : '#EF5350', 1.8); return bldg({ wall: '#FFF4D2', top: 20, roofCol: '#C8915E', sign: 'SHOP', signY: 10, signX: 30, signW: 40, door: false, extra: aw + R(18, 54, 34, 30, 2, '#B5E3F7') + C(26, 74, 4, '#EF5350', 1.4) + C(36, 76, 4, '#FFD45C', 1.4) + R(58, 54, 22, 40, 2, '#8B5E3C') }); };
W.supermarket = function () { return bldg({ wall: '#E3F5DA', top: 22, roofCol: '#5DB043', sign: 'SUPERMARKET', signFs: 7, signY: 26, signX: 16, signW: 68, door: false, extra: R(18, 44, 64, 24, 2, '#B5E3F7') + L(50, 44, 50, 68, 2) + R(38, 70, 24, 24, 2, '#B5E3F7') + L(50, 70, 50, 94, 2) + G(R(0, 0, 22, 12, 2, 'none', 2.4) + L(-4, -4, 0, 0, 2.4) + C(4, 16, 2.6, '#fff', 1.6) + C(18, 16, 2.6, '#fff', 1.6) + S('M2 4 L20 4 M2 8 L20 8', O, 1.2), 'translate(70 74)') }); };
W.library = function () { return bldg({ roof: 'temple', wall: '#F8EBD7', roofCol: '#E6E9EF', door: false, extra: plate(28, 22, 44, 10, 'LIBRARY', 7, '#fff') + R(40, 70, 20, 24, 2, '#8B5E3C') + G(W.book(), 'translate(34 46) scale(.32)') }); };
W.cinema = function () { var b = '', i; for (i = 0; i < 9; i++) b += Cf(16 + i * 8.5, 22, 2, '#FFD45C'); return bldg({ wall: '#3B2F2A', top: 24, roofCol: '#C0394B', door: false, extra: R(12, 18, 76, 22, 3, '#C0394B') + b + T('CINEMA', 50, 36, 9, '#fff') + G(C(0, 0, 13, '#3B4A60') + Cf(0, 0, 3, '#fff') + Cf(0, -7, 3, '#fff') + Cf(7, 0, 3, '#fff') + Cf(0, 7, 3, '#fff') + Cf(-7, 0, 3, '#fff'), 'translate(30 62)') + G(P('M-10 -12 L10 -12 L7 14 L-7 14Z', '#EF5350') + Rf(-8, -10, 3, 22, 0, '#fff') + Rf(-1, -10, 3, 22, 0, '#fff') + C(-6, -14, 4, '#FFF4C2', 1.4) + C(1, -16, 4, '#FFF4C2', 1.4) + C(7, -14, 4, '#FFF4C2', 1.4), 'translate(68 74)') }); };
W.museum = function () { return bldg({ roof: 'temple', wall: '#ECE9FB', roofCol: '#C9B8F0', door: false, extra: plate(28, 22, 44, 10, 'MUSEUM', 7, '#fff') + R(40, 70, 20, 24, 2, '#8B5E3C') + G(P('M0 20 Q-2 6 10 4 L18 0 Q24 -6 30 0 L28 6 L22 6 L18 14 L22 22 M6 20 L6 28 M14 20 L14 28', 'none', 2.4).replace('stroke="' + O + '"', 'stroke="#fff" stroke-opacity=".0"'), 'translate(30 50)') }); };
W.zoo = function () { var bars = '', i; for (i = 0; i < 6; i++) bars += L(22 + i * 11, 40, 22 + i * 11, 92, 2.4); return shadow(50, 96, 44) + G(W.giraffe(), 'translate(30 14) scale(.62)') + bars + R(14, 22, 72, 16, 8, '#7CC36E') + T('ZOO', 50, 35, 13, '#fff', 2) + R(10, 22, 6, 72, 2, '#8B5E3C') + R(84, 22, 6, 72, 2, '#8B5E3C'); };
W.restaurant = function () { return bldg({ wall: '#FDE2DD', top: 22, roofCol: '#C0394B', sign: 'RESTAURANT', signFs: 7, signY: 26, signX: 16, signW: 68, wins: [[18, 46, 18, 16], [64, 46, 18, 16]], extra: G(E(0, 0, 11, 11, '#fff') + L(-14, -8, -14, 10, 2) + L(14, -8, 14, 10, 2) + P('M-16 -8 L-16 -2 M-14 -8 L-14 -2 M-12 -8 L-12 -2', 'none', 1.4), 'translate(50 58) scale(.8)').replace('translate(50 58)', 'translate(28 82)') }); };
W.cafe = function () { return shadow(50, 96, 44) + bldg({ wall: '#F8EBD7', top: 24, roofCol: '#8B5E3C', sign: 'CAFÉ', signY: 28, signX: 32, signW: 36, wins: [[18, 46, 18, 16], [64, 46, 18, 16]] }) + G(W.coffee(), 'translate(64 58) scale(.36)') + L(22, 70, 22, 94, 2.4) + P('M8 70 Q22 58 36 70Z', '#EF5350') + R(14, 84, 16, 3, 1, '#C8915E', 1.4); };
W.bank = function () { return bldg({ roof: 'temple', wall: '#E3F5DA', roofCol: '#C3C9D3', door: false, extra: plate(32, 22, 36, 10, 'BANK', 7, '#fff') + R(40, 70, 20, 24, 2, '#5C6B80') + C(78, 82, 9, '#FFC93C') + T('$', 78, 86, 11, '#C9771E') + C(20, 84, 7, '#FFC93C') + T('$', 20, 87, 9, '#C9771E') }); };
W.postoffice = function () { return shadow(50, 96, 40) + bldg({ wall: '#FFF4D2', top: 26, roofCol: '#EF5350', sign: 'POST OFFICE', signFs: 6.6, signY: 30, signX: 18, signW: 64, wins: [[20, 48, 16, 14]] }) + R(64, 54, 18, 40, 6, '#EF5350') + R(66, 64, 14, 3, 1, '#3B2F2A', 0) + R(18, 70, 22, 16, 2, '#fff') + P('M18 70 L29 80 L40 70', 'none', 1.6); };
W.station = function () { return Rf(4, 4, 92, 92, 18, '#E6EAFB') + R(8, 20, 84, 8, 2, '#8A9BE8') + L(16, 28, 16, 60, 3) + L(84, 28, 84, 60, 3) + G(W.clock(), 'translate(38 0) scale(.24)') + G(W.train(), 'translate(6 34) scale(.6)') + Rf(4, 78, 92, 6, 0, '#9AA3B2') + R(4, 4, 92, 92, 18, 'none'); };
W.airport = function () { return Rf(4, 4, 92, 92, 18, '#DFF1FB') + Rf(4, 76, 92, 20, 0, '#9AA3B2') + S('M8 86 L92 86', '#fff', 2).replace('stroke-linecap="round"', 'stroke-dasharray="8 6"') + R(12, 36, 10, 40, 2, '#E6E9EF') + R(6, 24, 22, 14, 4, '#5FB7E8') + R(30, 52, 60, 24, 2, '#fff') + R(34, 56, 52, 8, 1, '#B5E3F7', 1.4) + G(W.plane(), 'translate(44 2) scale(.5)') + R(4, 4, 92, 92, 18, 'none'); };
W.street = function () { return Rf(4, 4, 92, 92, 18, '#E3F4FC') + R(8, 22, 22, 40, 2, '#F6C58A') + R(34, 12, 24, 50, 2, '#E7A6C8') + R(62, 28, 26, 34, 2, '#8BD17C') + R(12, 28, 6, 6, 1, '#B5E3F7', 1.4) + R(38, 20, 6, 6, 1, '#B5E3F7', 1.4) + R(48, 20, 6, 6, 1, '#B5E3F7', 1.4) + R(68, 36, 6, 6, 1, '#B5E3F7', 1.4) + Rf(4, 62, 92, 6, 0, '#C3C9D3') + Rf(4, 68, 92, 28, 0, '#6F7A8A') + S('M8 82 L92 82', '#fff', 3).replace('stroke-linecap="round"', 'stroke-dasharray="10 8"') + L(86, 40, 86, 64, 2.4) + C(86, 38, 3, '#FFD45C', 1.4) + R(4, 4, 92, 92, 18, 'none'); };
W.bridge = function () { return Rf(4, 4, 92, 92, 18, '#D6F0FB') + Pf('M4 70 L96 70 L96 96 L4 96Z', '#5FB7E8') + S('M8 80 Q14 76 20 80 M60 86 Q66 82 72 86', '#fff', 2) + P('M4 46 L96 46 L96 54 L4 54Z', '#C8915E') + P('M14 54 Q50 26 86 54 L86 70 L80 70 Q50 44 20 70 L14 70Z', '#D9A066') + S('M8 46 L8 32 L92 32 L92 46 M20 32 L20 46 M34 32 L34 46 M48 32 L48 46 M62 32 L62 46 M76 32 L76 46', O, 2.2) + G(W.car(), 'translate(40 20) scale(.26)') + R(4, 4, 92, 92, 18, 'none'); };
W.playground = function () { return Rf(4, 4, 92, 92, 18, '#E3F5DA') + Rf(4, 78, 92, 18, 0, '#F2E0B0') + G(W.slide(), 'translate(-4 14) scale(.6)') + G(W.swing(), 'translate(44 12) scale(.56)') + R(4, 4, 92, 92, 18, 'none'); };
W.swimmingpool = function () { var lanes = '', i; for (i = 1; i < 4; i++) lanes += S('M14 ' + (40 + i * 12) + ' L86 ' + (40 + i * 12), '#EF5350', 2).replace('stroke-linecap="round"', 'stroke-dasharray="4 3"'); return shadow(50, 96, 44) + R(6, 30, 88, 64, 6, '#E6E9EF') + R(12, 36, 76, 52, 3, '#5FB7E8') + Pf('M12 50 Q24 46 36 50 T60 50 T84 50 L88 50 L88 88 L12 88Z', '#7FCBF5', 0.5) + lanes + S('M78 22 L78 46 M88 22 L88 46 M78 30 L88 30 M78 38 L88 38', O, 2.4) + G(W.swim().slice(0, 0), '') + E(30, 52, 5, 4, SKIN, 1.6) + S('M22 54 Q30 50 38 54', '#fff', 2); };
W.hotel = function () { var w = '', i, j; for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) w += R(26 + i * 17, 34 + j * 12, 10, 8, 1.5, '#B5E3F7', 1.4); return shadow(50, 96, 40) + R(18, 14, 64, 82, 3, '#9C8FE0') + R(22, 6, 56, 14, 3, '#fff') + T('HOTEL', 50, 17, 9, '#9C8FE0') + w + R(40, 82, 20, 14, 2, '#FFD45C') + Pf(star5(30, 26, 3.4, 1.4), '#FFC93C') + Pf(star5(50, 26, 3.4, 1.4), '#FFC93C') + Pf(star5(70, 26, 3.4, 1.4), '#FFC93C'); };

// ===== 84-a1-sports-time.js
// ===== Sports Stadium ============================================================
function soccer(x, y, r) { return G(C(0, 0, 12, '#fff') + P(poly(0, 0, 4.6, 5), '#3B2F2A', 1.2) + L(0, -4.6, 0, -11, 1.4) + L(4.4, -1.4, 10.5, -3.5, 1.4) + L(-4.4, -1.4, -10.5, -3.5, 1.4) + L(2.7, 3.7, 6.5, 9.6, 1.4) + L(-2.7, 3.7, -6.5, 9.6, 1.4), 'translate(' + x + ' ' + y + ') scale(' + (r / 12) + ')'); }
function bball(x, y, r) { return G(C(0, 0, 12, '#F28A2E') + S('M-12 0 L12 0 M0 -12 L0 12 M-8 -9 Q-2 0 -8 9 M8 -9 Q2 0 8 9', O, 1.4), 'translate(' + x + ' ' + y + ') scale(' + (r / 12) + ')'); }
W.football = function () { var net = '', i; for (i = 0; i < 7; i++) net += L(14 + i * 12, 20, 14 + i * 12, 60, 1.2, '#B7C4D8'); for (i = 0; i < 4; i++) net += L(10, 24 + i * 12, 90, 24 + i * 12, 1.2, '#B7C4D8'); return Rf(4, 4, 92, 92, 18, '#E3F5DA') + net + S('M10 62 L10 18 L90 18 L90 62', '#fff', 5) + S('M10 62 L10 18 L90 18 L90 62', O, 0) + Rf(4, 62, 92, 34, 0, '#8BD17C') + soccer(50, 76, 14) + R(4, 4, 92, 92, 18, 'none'); };
W.basketball = function () { return shadow(50, 96, 30) + R(30, 6, 40, 28, 3, '#fff') + R(42, 16, 16, 12, 1, 'none', 1.8).replace('stroke="' + O + '"', 'stroke="#EF5350"') + E(50, 36, 14, 3, 'none', 3).replace('stroke="' + O + '"', 'stroke="#EF5350"') + S('M38 37 L42 52 L50 37 L58 52 L62 37 M42 52 L58 52', '#fff', 1.6) + S('M38 37 L42 52 L50 37 L58 52 L62 37', O, 0) + bball(50, 74, 16) + S('M70 66 l8 -4 M72 74 l10 0', '#B7C4D8', 2.4); };
W.tennis = function () { return shadow(50, 96, 34) + G(E(0, -22, 16, 22, '#fff', 3) + S('M-10 -36 L-10 -8 M-4 -42 L-4 -2 M2 -42 L2 -2 M8 -38 L8 -6 M-14 -30 L14 -30 M-15 -22 L15 -22 M-14 -14 L14 -14', '#B7C4D8', 1.2) + E(0, -22, 16, 22, 'none', 3).replace('stroke="' + O + '"', 'stroke="#EF5350"') + R(-3, 0, 6, 30, 2, '#3B4A60'), 'translate(40 54) rotate(-30)') + C(74, 66, 10, '#D7F04A') + S('M66 60 Q74 66 66 74 M82 58 Q74 66 82 74', '#fff', 1.8); };
W.volleyball = function () { var net = '', i; for (i = 0; i < 8; i++) net += L(8 + i * 12, 50, 8 + i * 12, 70, 1.2, '#B7C4D8'); return Rf(4, 4, 92, 92, 18, '#FFF4D2') + Pf('M4 70 L96 70 L96 96 L4 96Z', '#F2D38A') + L(6, 50, 94, 50, 3) + L(6, 60, 94, 60, 1.2, '#B7C4D8') + net + L(8, 46, 8, 90, 3) + L(92, 46, 92, 90, 3) + G(C(0, 0, 12, '#fff') + S('M-11 -4 Q0 -2 6 -11 M-6 10 Q-2 0 12 2 M4 11 Q2 2 -9 -8', '#5FB7E8', 2), 'translate(56 26)') + S('M38 34 l-6 4 M40 26 l-8 0', '#B7C4D8', 2) + R(4, 4, 92, 92, 18, 'none'); };
W.swimming = function () { return Rf(4, 4, 92, 92, 18, '#7FCBF5') + S('M4 30 L96 30 M4 70 L96 70', '#EF5350', 2.4).replace('stroke-linecap="round"', 'stroke-dasharray="5 4"') + C(40, 50, 9, SKIN) + P('M31 48 Q40 36 49 48Z', '#EF5350') + R(34, 47, 12, 5, 2, '#5FB7E8', 1.4) + S('M50 48 Q64 36 76 44 M30 54 Q18 62 10 56', SKIN, 5) + S('M50 48 Q64 36 76 44 M30 54 Q18 62 10 56', O, 0) + Pf('M4 54 Q20 48 36 54 T68 54 T96 54 L96 66 L4 66Z', '#5FB7E8', 0.8) + S('M4 54 Q20 48 36 54 T68 54 T96 54', '#fff', 2.4) + bub(84, 30, 3) + R(4, 4, 92, 92, 18, 'none'); };
W.skating = function () { return shadow(50, 92, 40) + P('M20 20 L46 20 L48 48 Q48 56 58 58 L76 62 Q84 64 84 72 L22 72 Q18 72 18 66Z', '#fff') + R(18, 16, 30, 10, 3, '#F28FA6') + S('M30 30 L42 34 M30 40 L42 44', O, 1.8) + R(16, 72, 70, 4, 2, '#C3C9D3') + L(28, 72, 28, 82, 2.4) + L(72, 72, 72, 82, 2.4) + P('M10 82 L88 82 Q94 82 94 78', 'none', 3).replace('stroke="' + O + '"', 'stroke="#C3C9D3"') + S('M8 92 Q30 86 50 92 T92 92', '#B5E3F7', 3); };
W.skiing = function () { return Rf(4, 4, 92, 92, 18, '#DFF1FB') + Pf('M4 50 L96 90 L96 96 L4 96Z', '#fff') + P('M4 50 L96 90', 'none', 2) + G(kid({ top: '#EF5350', bottom: '#3E6FB0', hat: 'woolly', hatCol: '#FFD45C', arms: A([[13, 40], [12, 60]], [[13, 30], [12, 40]]), legs: { l: [[12, 20], [11, -10]], r: [[12, 30], [11, -10]] } }), 'translate(14 10) scale(.7) rotate(20 50 50)') + S('M20 70 L82 96 M28 64 L90 90', '#5FB7E8', 3.4) + L(30, 56, 16, 80, 1.8) + L(66, 54, 56, 84, 1.8) + R(4, 4, 92, 92, 18, 'none'); };
W.cycling = function () { return shadow(50, 96, 40) + G(W.bike(), 'translate(0 22) scale(.98)').slice(0, 0) + C(24, 74, 14, 'none', 3) + C(76, 74, 14, 'none', 3) + S('M24 74 L40 52 L64 52 L76 74 M40 52 L50 74 L64 52 M50 74 L24 74 M64 52 L62 44 L70 42', O, 2.6) + G(kid({ top: '#FFD45C', bottom: '#3E6FB0', arms: A([[12, -100], [10, -60]], [[12, 100], [10, 60]]), legs: { l: [[12, -20], [12, 10]], r: [[12, 20], [12, -10]] } }), 'translate(18 -6) scale(.66)') + P('M44 10 Q50 0 62 6 L64 12 L42 14Z', '#5FB7E8') + motion(10, 46); };
W.chess = function () { var b = '', i, j; for (i = 0; i < 6; i++) for (j = 0; j < 3; j++) if ((i + j) % 2) b += Rf(8 + i * 14, 66 + j * 9, 14, 9, 0, '#3B2F2A', 0.85); return shadow(50, 96, 44) + R(8, 66, 84, 27, 2, '#FFF3E0') + b + R(8, 66, 84, 27, 2, 'none') + G(P('M-8 18 L8 18 L6 10 L4 -6 Q12 -10 6 -18 L0 -22 L-6 -18 Q-12 -10 -4 -6 L-6 10Z', '#fff') + C(0, -26, 4, '#fff'), 'translate(34 46)') + G(P('M-8 18 L8 18 L6 10 L6 -2 Q14 -6 10 -14 L4 -24 L-2 -20 L-8 -10 L-4 -6 L-6 10Z', '#3B2F2A') + Cf(4, -14, 1.6, '#fff'), 'translate(64 46)'); };
W.karate = function () { return shadow(50, 96, 28) + kid({ top: '#fff', bottom: '#fff', face: 'open', arms: A([[13, 90], [11, 90]], [[12, -40], [10, -100]]), legs: { l: [[22, -6]], r: [[12, 80], [12, 90]] } }) + R(38, 60, 24, 4, 1, '#3B2F2A') + P('M44 64 L40 74 M56 64 L60 74', 'none', 3) + Rf(36, 20, 28, 4, 0, '#EF5350') + motion(92, 60, true); };
W.gymnastics = function () { return shadow(50, 96, 40) + R(10, 78, 80, 6, 2, '#C8915E') + L(20, 84, 20, 96, 3) + L(80, 84, 80, 96, 3) + G(figure({ hair: '#E8A23A', hs: 'bun', dress: '#B48CE0', face: 'open', arms: A([[13, 140], [11, 160]], [[13, 140], [11, 160]]), legs: { l: [[12, -60], [10, -90]], r: [[22, 10]] } }), 'translate(4 -10) scale(.88)') + S('M78 10 Q96 20 84 34 Q70 46 88 58', '#F28FA6', 3) + sparkle(14, 20, 1); };
W.music = function () { return Rf(4, 4, 92, 92, 18, '#ECE9FB') + note(26, 68, 1.6) + G(Cf(0, 0, 5, O) + Cf(22, -6, 5, O) + L(4.6, 0, 4.6, -26, 2.4) + L(26.6, -6, 26.6, -32, 2.4) + P('M4.6 -26 L26.6 -32 L26.6 -24 L4.6 -18Z', O, 1), 'translate(54 72)') + S('M8 30 L92 30 M8 38 L92 38 M8 46 L92 46 M8 54 L92 54 M8 62 L92 62', '#B7C4D8', 1.2) + R(4, 4, 92, 92, 18, 'none'); };
W.painting = function () { return shadow(50, 96, 40) + L(28, 30, 18, 94, 3) + L(72, 30, 82, 94, 3) + L(50, 24, 50, 94, 3) + R(18, 10, 64, 52, 3, '#fff') + Rf(22, 14, 56, 44, 2, '#DFF1FB') + Pf('M22 58 Q36 36 50 50 Q62 36 78 58Z', '#7CC36E') + sunArt(64, 28, 6, false) + C(34, 32, 0, '#fff') + G(E(0, 0, 14, 10, '#F2D3B0') + Cf(-6, -3, 2.6, '#EF5350') + Cf(0, -5, 2.6, '#5FB7E8') + Cf(6, -2, 2.6, '#FFD45C') + Cf(4, 4, 2.6, '#7CC36E') + Cf(-6, 4, 2.6, '#fff'), 'translate(20 78)') + G(L(0, 0, 0, -22, 2.6) + P('M-2 -22 L2 -22 L0 -30Z', '#EF5350', 1.4), 'translate(80 80) rotate(20)'); };
W.computergames = function () { return shadow(50, 96, 40) + R(16, 8, 68, 46, 4, '#3B4A60') + R(20, 12, 60, 38, 2, '#5FB7E8', 1.6) + G(W.rocket(), 'translate(34 12) scale(.3)') + Pf(star5(30, 22, 3, 1.3), '#FFD45C') + Pf(star5(72, 40, 3, 1.3), '#FFD45C') + L(50, 54, 50, 62, 3) + G(UI.games(), 'translate(20 52) scale(.6)'); };
W.fishing = function () { return Rf(4, 4, 92, 92, 18, '#D6F0FB') + Pf('M4 60 L96 60 L96 96 L4 96Z', '#5FB7E8') + S('M4 60 Q20 56 36 60 T68 60 T96 60', '#fff', 2) + L(10, 50, 70, 14, 3).replace('stroke="' + O + '"', 'stroke="#8B5E3C"') + S('M70 14 Q74 40 70 78', '#3B2F2A', 1.2) + G(W.fish(), 'translate(54 66) scale(.34)') + R(4, 4, 92, 92, 18, 'none'); };
W.camping = function () { return Rf(4, 4, 92, 92, 18, '#3E4A7A') + G(W.moon(), 'translate(64 6) scale(.2)') + sparkle(24, 16, 0.8) + sparkle(46, 24, 0.6) + Pf('M4 76 L96 76 L96 96 L4 96Z', '#5DB043') + P('M10 76 L36 30 L62 76Z', '#F6A04D') + P('M36 30 L30 76 L42 76Z', '#3B2F2A', 1.6) + G(P('M-10 4 L10 -4 M-10 -4 L10 4', 'none', 4).replace('stroke="' + O + '"', 'stroke="#8B5E3C"') + Pf('M-8 0 Q-6 -18 0 -22 Q4 -14 8 -16 Q8 -4 4 0Z', '#FF9A2E') + Pf('M-4 0 Q-2 -10 0 -12 Q4 -6 4 0Z', '#FFD45C'), 'translate(78 80)') + R(4, 4, 92, 92, 18, 'none'); };
W.horseriding = function () { return shadow(50, 96, 40) + G(W.horse(), 'translate(4 18) scale(.86)') + G(kid({ top: '#EF5350', bottom: '#3E6FB0', hat: 'cap', hatCol: '#3B2F2A', arms: A([[12, -40], [10, -80]], [[12, 40], [10, 80]]), legs: { l: [[12, -60], [10, 0]], r: [[12, 60], [10, 0]] } }), 'translate(20 -14) scale(.62)'); };
W.team = function () { var t = '', i; for (i = 0; i < 4; i++) t += mini({ hair: ['#5B3A24', '#E8A23A', '#3B2F2A', '#8B4A2B'][i], hs: ['spiky', 'pony', 'short', 'curly'][i], top: '#5FB7E8', bottom: '#fff', skin: i % 2 ? '#E8B48C' : SKIN, arms: A([[13, 120], [11, 150]], [[13, 120], [11, 150]]) }, -14 + i * 22, 16, 0.6); return shadow(50, 96, 46) + t + Pf(star5(50, 10, 8, 3.4), '#FFC93C') + P(star5(50, 10, 8, 3.4), 'none', 1.6); };
W.match = function () { return Rf(4, 4, 92, 92, 18, '#E3F5DA') + R(14, 10, 72, 40, 6, '#3B4A60') + R(20, 18, 24, 26, 3, '#EF5350', 1.6) + R(56, 18, 24, 26, 3, '#5FB7E8', 1.6) + T('2', 32, 38, 18, '#fff') + T('1', 68, 38, 18, '#fff') + T(':', 50, 36, 14, '#fff') + Rf(4, 62, 92, 34, 0, '#8BD17C') + L(50, 62, 50, 96, 2, '#fff') + C(50, 80, 9, 'none', 2).replace('stroke="' + O + '"', 'stroke="#fff"') + soccer(70, 80, 7) + R(4, 4, 92, 92, 18, 'none'); };
W.winner = function () { return shadow(50, 96, 44) + R(34, 62, 32, 32, 2, '#FFC93C') + T('1', 50, 86, 20, '#fff', 2) + R(4, 74, 30, 20, 2, '#C3C9D3') + T('2', 19, 90, 12, '#fff', 2) + R(66, 80, 30, 14, 2, '#E9A55A') + T('3', 81, 92, 10, '#fff', 2) + G(kid({ face: 'open', top: '#EF5350', arms: A([[13, 140], [11, 170]], [[13, 140], [11, 170]]) }), 'translate(24 -14) scale(.52)') + G(trophy(''), 'translate(40 -2) scale(.2)') + sparkle(16, 40, 1) + sparkle(84, 44, 1); };

// ===== Days & Time ===============================================================
function calPage(head, big, col, icon, bigCol) {
  return shadow(50, 96, 36) + R(14, 14, 72, 80, 8, '#fff') + P('M14 22 Q14 14 22 14 L78 14 Q86 14 86 22 L86 36 L14 36Z', col) + T(head, 50, 31, 12, '#fff') +
    C(32, 12, 3.4, '#fff', 2) + C(68, 12, 3.4, '#fff', 2) + L(32, 6, 32, 14, 2.4) + L(68, 6, 68, 14, 2.4) + (big ? T(big, 50, icon ? 62 : 74, icon ? 18 : 30, bigCol || col) : '') + (icon || '');
}
var DAYS = [['monday', 'MON', '#5FB7E8'], ['tuesday', 'TUE', '#7CC36E'], ['wednesday', 'WED', '#F6A04D'], ['thursday', 'THU', '#B48CE0'], ['friday', 'FRI', '#F28FA6'], ['saturday', 'SAT', '#EF5350'], ['sunday', 'SUN', '#F3C64B']];
DAYS.forEach(function (d, i) {
  W[d[0]] = function () {
    var dots = '', k; for (k = 0; k < 7; k++) dots += C(24 + k * 8.6, 84, 3, k === i ? d[2] : '#EDE6DC', k === i ? 1.8 : 0);
    return calPage(d[1], d[1], d[2], dots + (i >= 5 ? sparkle(80, 50, 0.9) : ''));
  };
});
function clockFace(x, y, r, hh, mm, face) { var t = '', i, a; for (i = 0; i < 12; i++) { a = i * 30 * Math.PI / 180; t += Cf((x + r * 0.8 * Math.cos(a)).toFixed(1), (y + r * 0.8 * Math.sin(a)).toFixed(1), i % 3 ? r * 0.04 : r * 0.07, O); } var ha = ((hh % 12) + mm / 60) * 30 * Math.PI / 180, ma = mm * 6 * Math.PI / 180; return C(x, y, r, face || '#fff') + t + L(x, y, (x + r * 0.5 * Math.sin(ha)).toFixed(1), (y - r * 0.5 * Math.cos(ha)).toFixed(1), r * 0.12) + L(x, y, (x + r * 0.75 * Math.sin(ma)).toFixed(1), (y - r * 0.75 * Math.cos(ma)).toFixed(1), r * 0.08) + Cf(x, y, r * 0.08, O); }
W.morning = function () { return Rf(4, 4, 92, 92, 18, '#FFE9B8') + sunArt(50, 70, 16, true) + Pf('M4 70 Q50 58 96 70 L96 96 L4 96Z', '#8BD17C') + P('M4 70 Q50 58 96 70', 'none', 2.4) + clockFace(80, 24, 12, 7, 0) + cloud(24, 26, 0.36) + R(4, 4, 92, 92, 18, 'none'); };
W.afternoon = function () { return Rf(4, 4, 92, 92, 18, '#BFE6FA') + sunArt(50, 30, 14, true) + Pf('M4 70 Q50 60 96 70 L96 96 L4 96Z', '#8BD17C') + clockFace(80, 76, 12, 3, 0) + R(4, 4, 92, 92, 18, 'none'); };
W.evening = function () { return Rf(4, 4, 92, 92, 18, '#F6A889') + Rf(4, 4, 92, 40, 0, '#B48CE0', 0.5) + sunArt(50, 66, 14, false) + Pf('M4 66 Q50 58 96 66 L96 96 L4 96Z', '#5C6B80') + G(W.house(), 'translate(8 46) scale(.4)') + R(16, 70, 5, 5, 1, '#FFD45C', 1).slice(0, 0) + clockFace(78, 22, 12, 7, 0) + R(4, 4, 92, 92, 18, 'none'); };
W.night = function () { return Rf(4, 4, 92, 92, 18, '#2E3A66') + G(W.moon(), 'translate(18 8) scale(.5)') + sparkle(70, 20, 1.2) + sparkle(84, 44, 0.8) + sparkle(60, 52, 0.6) + G(W.owl(), 'translate(54 52) scale(.4)') + R(4, 4, 92, 92, 18, 'none'); };
function threeDays(hiIdx, label) { var s = '', i; for (i = 0; i < 3; i++) s += R(6 + i * 30, 30, 28, 34, 4, i === hiIdx ? '#FFD45C' : '#fff') + Rf(6 + i * 30, 30, 28, 9, 0, i === 1 ? '#EF5350' : '#5FB7E8') + R(6 + i * 30, 30, 28, 34, 4, 'none') + T(String(11 + i), 20 + i * 30, 58, 13, O); return shadow(50, 80, 44) + s + (label || ''); }
W.today = function () { return threeDays(1, C(50, 50, 16, 'none', 3).replace('stroke="' + O + '"', 'stroke="#EF5350"') + G(kid({ face: 'open' }), 'translate(38 64) scale(.3)')); };
W.tomorrow = function () { return threeDays(2, arrowTo(44, 74, 78, 74, '#7CC36E') + sparkle(80, 22, 1)); };
W.yesterday = function () { return threeDays(0, arrowTo(56, 74, 22, 74, '#B48CE0')); };
W.week = function () { var s = '', i; for (i = 0; i < 7; i++) s += R(5 + i * 13, 36, 12, 30, 3, DAYS[i][2]) + T(DAYS[i][1].charAt(0), 11 + i * 13, 56, 9, '#fff'); return shadow(50, 80, 44) + s + S('M6 26 Q50 12 94 26', O, 2) + T('7', 50, 22, 12, '#EF5350', 2.4); };
W.month = function () { var s = '', i; for (i = 0; i < 30; i++) s += Rf(18 + (i % 7) * 9.4, 42 + Math.floor(i / 7) * 9.4, 7.6, 7.6, 1.6, i === 14 ? '#EF5350' : '#DFF1FB'); return calPage('JUNE', '', '#7CC36E', s); };
W.year = function () { var s = '', i, cols = ['#5FB7E8', '#F28FA6', '#7CC36E', '#F6A04D']; for (i = 0; i < 12; i++) s += R(10 + (i % 4) * 21, 30 + Math.floor(i / 4) * 21, 18, 18, 3, cols[Math.floor(i / 3)], 1.6) + T(String(i + 1), 19 + (i % 4) * 21, 43 + Math.floor(i / 4) * 21, 9, '#fff'); return shadow(50, 96, 44) + T('2026', 50, 22, 18, '#EF5350', 2.4) + s; };
W.weekend = function () { return shadow(50, 96, 44) + R(8, 24, 38, 50, 6, '#EF5350') + T('SAT', 27, 54, 12, '#fff') + R(54, 24, 38, 50, 6, '#F3C64B') + T('SUN', 73, 54, 12, '#fff') + G(kid({ face: 'laugh', arms: A([[13, 140], [11, 170]], [[13, 140], [11, 170]]) }), 'translate(36 50) scale(.34)') + sparkle(14, 16, 1) + sparkle(86, 16, 1) + P(heartPath(50, 14, 0.25), '#F28FA6', 1.4); };
W.birthday = function () { return W.cake() + G(W.balloon(), 'translate(-6 -4) scale(.42)') + G(W.balloon().replace(/#EF5350/g, '#5FB7E8'), 'translate(62 -6) scale(.4)') + sparkle(50, 10, 1); };
W.hour = function () { return shadow(50, 96, 34) + clockFace(36, 50, 26, 12, 0) + S('M36 50 m0 -26 a26 26 0 0 1 0 52', 'none', 0) + G(P('M0 0 L20 0 L20 4 Q20 16 12 22 Q20 28 20 40 L20 44 L0 44 L0 40 Q0 28 8 22 Q0 16 0 4Z', '#EAF6FD') + Pf('M2 6 L18 6 Q18 14 10 20Z', '#F3C64B') + Pf('M4 42 L16 42 L10 34Z', '#F3C64B') + R(-2, -2, 24, 4, 2, '#C8915E') + R(-2, 42, 24, 4, 2, '#C8915E'), 'translate(68 30)') + T('60 min', 36, 92, 0, O); };

// ===== Seasons Valley ============================================================
W.spring = function () { return Rf(4, 4, 92, 92, 18, '#E3F5DA') + sunArt(80, 20, 7, false) + Pf('M4 70 Q50 60 96 70 L96 96 L4 96Z', '#8BD17C') + R(26, 40, 8, 34, 2, '#A66E44') + C(30, 32, 16, '#F7C3D3') + C(18, 40, 9, '#F7C3D3') + C(42, 40, 9, '#F7C3D3') + Cf(24, 30, 2, '#fff') + Cf(34, 38, 2, '#fff') + Cf(28, 24, 2, '#fff') + flowerArt(60, 82, 0.34, '#FFD45C') + flowerArt(76, 84, 0.32, '#B48CE0') + G(W.butterfly(), 'translate(60 30) scale(.3)') + R(4, 4, 92, 92, 18, 'none'); };
W.summer = function () { return Rf(4, 4, 92, 92, 18, '#BFE6FA') + sunArt(70, 24, 12, true) + Pf('M4 66 L96 66 L96 96 L4 96Z', '#F2D38A') + Pf('M4 58 Q30 54 50 58 T96 58 L96 66 L4 66Z', '#5FB7E8') + L(22, 84, 30, 40, 3) + P('M12 44 Q30 28 48 44Z', '#EF5350') + G(W.icecream(), 'translate(56 54) scale(.4)') + R(4, 4, 92, 92, 18, 'none'); };
W.autumn = function () { return Rf(4, 4, 92, 92, 18, '#FFF0DC') + Pf('M4 76 L96 76 L96 96 L4 96Z', '#E9B97A') + R(30, 40, 8, 38, 2, '#8B5E3C') + C(34, 30, 18, '#F28A2E') + C(20, 38, 10, '#EF5350') + C(48, 38, 10, '#F3C64B') + leaf(64, 40, 12, 30, '#F28A2E') + leaf(78, 58, 12, -20, '#EF5350') + leaf(60, 70, 12, 60, '#F3C64B') + leaf(84, 30, 10, 120, '#C9771E') + leaf(18, 84, 10, 10, '#EF5350') + leaf(52, 86, 10, -40, '#F28A2E') + R(4, 4, 92, 92, 18, 'none'); };
W.winter = function () { var f = '', i; for (i = 0; i < 10; i++) f += sparkle(10 + (i * 37) % 80, 10 + (i * 23) % 50, 0.6, '#fff'); return Rf(4, 4, 92, 92, 18, '#C9DDF2') + f + Pf('M4 66 Q50 56 96 66 L96 96 L4 96Z', '#fff') + P('M4 66 Q50 56 96 66', 'none', 2) + G(W.snowman(), 'translate(36 26) scale(.56)') + P('M10 70 L20 46 L30 70Z', '#5DB043') + P('M13 58 L20 40 L27 58Z', '#5DB043') + Pf('M16 48 L20 40 L24 48Z', '#fff') + R(4, 4, 92, 92, 18, 'none'); };
function snowflake(x, y, s) { return G(S('M0 -10 L0 10 M-8.7 -5 L8.7 5 M-8.7 5 L8.7 -5 M-3 -7 L0 -4 L3 -7 M-3 7 L0 4 L3 7', '#5FB7E8', 2), 'translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')'); }
var MONTHS = [
  ['january', 'JAN', '#5FB7E8', function () { return snowflake(50, 66, 1.4); }],
  ['february', 'FEB', '#8A9BE8', function () { return P(heartPath(50, 64, 0.5), '#F28FA6', 2); }],
  ['march', 'MAR', '#7CC36E', function () { return flowerArt(50, 80, 0.5, '#F7C3D3'); }],
  ['april', 'APR', '#6CC5D6', function () { return G(W.umbrella(), 'translate(32 44) scale(.36)'); }],
  ['may', 'MAY', '#F28FA6', function () { return flowerArt(40, 82, 0.4, '#FFD45C') + flowerArt(60, 82, 0.4, '#B48CE0'); }],
  ['june', 'JUN', '#F3C64B', function () { return sunArt(50, 66, 10, true); }],
  ['july', 'JUL', '#EF5350', function () { return G(W.icecream(), 'translate(32 44) scale(.36)'); }],
  ['august', 'AUG', '#F6A04D', function () { return G(W.shell(), 'translate(32 46) scale(.36)'); }],
  ['september', 'SEP', '#B48CE0', function () { return G(W.schoolbag(), 'translate(32 44) scale(.36)'); }],
  ['october', 'OCT', '#F28A2E', function () { return C(50, 68, 12, '#F28A2E') + S('M44 58 Q50 54 56 58 M42 68 Q50 76 58 68', '#C9771E', 1.6) + R(48, 50, 4, 7, 1.5, '#5DB043', 1.6) + Pf('M44 64 L46 60 L48 64Z M52 64 L54 60 L56 64Z', O); }],
  ['november', 'NOV', '#C9771E', function () { return leaf(40, 70, 16, -30, '#F28A2E') + leaf(58, 66, 16, 20, '#EF5350'); }],
  ['december', 'DEC', '#5DB043', function () { return P('M50 46 L64 74 L36 74Z', '#5DB043') + P('M50 52 L60 66 L40 66Z', '#7CC36E', 1.6) + R(47, 74, 6, 8, 1, '#8B5E3C', 1.6) + Pf(star5(50, 46, 5, 2.2), '#FFC93C') + Cf(46, 64, 1.8, '#EF5350') + Cf(56, 70, 1.8, '#FFD45C'); }]
];
MONTHS.forEach(function (m, i) { W[m[0]] = function () { return calPage(m[1], '', m[2], T(String(i + 1), 76, 50, 9, m[2]) + m[3]()); }; });
W.season = function () { return shadow(50, 96, 40) + P('M50 50 L50 10 A40 40 0 0 1 90 50Z', '#E3F5DA') + P('M50 50 L90 50 A40 40 0 0 1 50 90Z', '#FFF4D2') + P('M50 50 L50 90 A40 40 0 0 1 10 50Z', '#FFE3C2') + P('M50 50 L10 50 A40 40 0 0 1 50 10Z', '#DFF1FB') + flowerArt(70, 40, 0.24, '#F28FA6') + sunArt(68, 68, 5, false) + leaf(26, 66, 12, -30, '#F28A2E') + snowflake(32, 32, 0.9); };
W.holiday = function () { return Rf(4, 4, 92, 92, 18, '#BFE6FA') + sunArt(78, 20, 8, false) + Pf('M4 70 L96 70 L96 96 L4 96Z', '#F2D38A') + S('M20 84 Q18 54 30 36', '#A66E44', 4) + leaf(30, 36, 18, -160, '#5DB043') + leaf(30, 36, 18, -20, '#5DB043') + leaf(30, 36, 16, -90, '#7CC36E') + R(52, 54, 30, 28, 5, '#EF5350') + P('M60 54 L60 46 L74 46 L74 54', 'none', 3) + L(52, 66, 82, 66, 2) + C(58, 84, 3, '#3B2F2A', 0) + R(4, 4, 92, 92, 18, 'none'); };
W.calendar = function () { var s = '', i; for (i = 0; i < 28; i++) s += R(16 + (i % 7) * 10, 42 + Math.floor(i / 7) * 11, 8, 8, 1.6, [3, 12, 20].indexOf(i) >= 0 ? '#FFD45C' : '#fff', 1.2); return shadow(50, 96, 40) + L(50, 2, 50, 10, 2.4) + C(50, 4, 3, '#C3C9D3', 1.8) + R(10, 10, 80, 84, 6, '#fff') + Rf(10, 10, 80, 26, 0, '#EF5350') + R(10, 10, 80, 84, 6, 'none') + T('2026', 50, 29, 13, '#fff') + s; };
W.date = function () { return calPage('MAY', '12', '#F28FA6', C(50, 62, 16, 'none', 3).replace('stroke="' + O + '"', 'stroke="#EF5350"') + T('12', 50, 70, 22, O) + T('2026', 50, 88, 8, '#8A7A6E')); };

// ===== 85-a1-adj-verbs-num-nature-phrases.js
// ===== Opposite Hills (adjectives) ================================================
W.big = function () { return shadow(50, 96, 44) + G(W.elephant(), 'translate(0 0) scale(.92)') + G(W.mouse(), 'translate(78 76) scale(.18)') + S('M6 10 L94 10', '#EF5350', 0); };
W.small = function () { return shadow(50, 96, 44) + G(W.elephant(), 'translate(-4 4) scale(.62)').replace(/opacity="[^"]*"/g, '') + G(W.mouse(), 'translate(62 56) scale(.36)') + hl(80, 74, 16); };
W.tall = function () { return shadow(50, 96, 40) + G(W.giraffe(), 'translate(-8 0) scale(.96)') + L(84, 4, 84, 94, 2.4).replace('stroke="' + O + '"', 'stroke="#EF5350"') + S('M78 10 L90 10 M78 90 L90 90', '#EF5350', 2.4) + S('M80 12 L84 4 L88 12 M80 86 L84 94 L88 86', '#EF5350', 2.4); };
W.short = function () { return shadow(50, 96, 40) + R(10, 6, 20, 88, 3, '#FFE3B3') + [16, 28, 40, 52, 64, 76, 88].map(function (y) { return L(10, y, 18, y, 1.8); }).join('') + G(kid({ top: '#7CC36E' }), 'translate(34 46) scale(.5)') + S('M28 46 L62 46', '#EF5350', 2.6) + G(W.pencil(), 'translate(58 66) scale(.3)'); };
W.long = function () { return shadow(50, 92, 46) + S('M8 70 Q20 40 36 60 T64 60 T92 40', '#7CC36E', 14) + S('M8 70 Q20 40 36 60 T64 60 T92 40', O, 0) + S('M8 70 Q20 40 36 60 T64 60 T92 40', '#5DB043', 3) + C(92, 40, 9, '#7CC36E') + Cf(94, 37, 1.8, O) + S('M6 88 L94 88 M10 84 L6 88 L10 92 M90 84 L94 88 L90 92', '#EF5350', 2.6); };
W.fast = function () { return shadow(54, 92, 40) + motion(18, 46) + motion(14, 62) + G(W.car(), 'translate(18 10) scale(.84)') + S('M4 40 L16 40 M2 54 L16 54 M6 70 L18 70', '#B7C4D8', 3) + sparkle(88, 24, 1); };
W.slow = function () { return Rf(4, 4, 92, 92, 18, '#E3F5DA') + Pf('M4 76 L96 76 L96 96 L4 96Z', '#8BD17C') + G(W.turtle(), 'translate(16 20) scale(.66)') + T('z', 82, 30, 10, '#9B6FD0', 2) + T('z', 90, 20, 8, '#9B6FD0', 2) + R(4, 4, 92, 92, 18, 'none'); };
W.young = function () { return shadow(50, 96, 30) + G(W.baby(), 'translate(0 2)') + sparkle(16, 18, 1) + sparkle(84, 22, 0.8); };
W.old = function () { return shadow(50, 96, 24) + figure({ hair: '#E8E8EE', hs: 'bald', glasses: true, beard: '#E8E8EE', top: '#8B6A3E', bottom: '#5C4A42', skin: '#F2CBB0', arms: A([[13, 20], [11, 10]], [[13, 30], [10, 10]]) }) + L(80, 58, 80, 96, 3.5) + P('M80 58 Q80 52 74 52', 'none', 3.5) + S('M42 20 l6 0 M52 20 l6 0', '#C98B6A', 1.2); };
W.new = function () { return shadow(50, 94, 34) + G(W.trainers(), 'translate(0 0)') + sparkle(16, 16, 1.4) + sparkle(84, 20, 1.2) + sparkle(50, 8, 1) + R(64, 28, 30, 14, 3, '#7CC36E') + T('NEW', 79, 39, 9, '#fff'); };
W.happy_a1 = function () { return shadow(50, 96, 30) + C(50, 50, 40, '#FFD45C') + eyes(36, 64, 42, 4.6) + P('M30 58 Q50 82 70 58Z', '#C0394B') + blush(28, 72, 58, 5) + shine(32, 24, 10, 4, -30); };
W.sad = function () { return shadow(50, 96, 30) + C(50, 50, 40, '#9FC8EA') + eyes(36, 64, 46, 4.2) + P('M34 72 Q50 58 66 72', 'none', 3) + Pf('M64 52 q-4 8 0 11 q4 -3 0 -11Z', '#5FB7E8') + S('M28 32 L40 36 M72 32 L60 36', O, 2.4); };
W.tired = function () { return shadow(50, 96, 30) + C(50, 52, 38, '#F2D3B0') + S('M30 46 Q38 52 46 46 M54 46 Q62 52 70 46', O, 2.6) + E(50, 70, 7, 9, '#C0394B') + S('M30 52 Q38 56 46 52 M54 52 Q62 56 70 52', '#B48CE0', 1.6) + T('Z', 80, 24, 14, '#9B6FD0', 2) + T('z', 90, 12, 10, '#9B6FD0', 2); };
W.angry = function () { return shadow(50, 96, 30) + C(50, 52, 38, '#FF8A80') + S('M28 34 L44 42 M72 34 L56 42', O, 3.4) + eyes(38, 62, 48, 4) + P('M34 72 Q50 62 66 72', 'none', 3) + S('M14 18 q4 -6 0 -12 M86 18 q-4 -6 0 -12', '#B7C4D8', 3); };
W.clean = function () { return shadow(50, 94, 40) + E(50, 56, 38, 18, '#fff') + E(50, 56, 26, 11, '#EAF6FD', 1.8) + sparkle(30, 30, 1.6, '#5FB7E8') + sparkle(70, 26, 1.2, '#5FB7E8') + sparkle(80, 50, 0.8, '#5FB7E8') + C(24, 80, 5, '#fff', 1.6) + C(34, 86, 3.4, '#fff', 1.6) + shine(36, 50, 10, 3); };
W.dirty = function () { return shadow(50, 94, 40) + G(W.tshirt(), '') + Pf('M30 50 Q36 42 44 48 Q50 56 40 60 Q30 62 30 50Z', '#8B5E3C', 0.85) + Pf('M56 66 Q64 60 70 68 Q70 76 60 76 Q52 74 56 66Z', '#8B5E3C', 0.85) + Cf(52, 40, 3, '#8B5E3C') + Cf(64, 50, 2, '#8B5E3C') + S('M80 20 q4 -4 0 -8 M88 24 q4 -4 0 -8', '#9ABF6A', 2); };
W.easy = function () { return shadow(50, 96, 40) + R(10, 14, 80, 54, 6, '#fff') + T('1+1=2', 50, 50, 20, '#3E8EDE') + G(P('M0 10 L0 -2 Q0 -6 4 -6 L6 -6 L6 -16 Q6 -20 10 -20 Q13 -20 13 -16 L12 -6 L18 -6 Q22 -6 22 -2 L20 10Z', SKIN, 2), 'translate(40 90) scale(1.1)') + sparkle(84, 76, 1.2); };
W.difficult = function () { return shadow(50, 96, 40) + R(8, 10, 84, 50, 6, '#fff') + T('√(17×23)', 50, 32, 12, '#C0394B') + T('= ?', 50, 50, 14, '#C0394B') + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'none' }, 50, 78, 14) + S('M44 84 Q50 80 56 84', O, 2) + Pf('M66 66 q-4 7 0 10 q4 -3 0 -10Z', '#7FCBF5') + T('?', 82, 72, 12, '#EF5350', 2) + T('?', 18, 70, 10, '#EF5350', 2); };
W.strong = function () { return shadow(50, 96, 36) + kid({ face: 'open', top: '#EF5350', arms: A([[13, 90], [12, 180]], [[13, 90], [12, 180]]) }) + R(8, 6, 84, 4, 2, '#5C6B80') + R(4, 0, 10, 16, 3, '#3B2F2A') + R(86, 0, 10, 16, 3, '#3B2F2A') + sparkle(30, 30, 0.8) + sparkle(70, 30, 0.8); };
W.beautiful = function () { return shadow(50, 96, 30) + G(W.princess(), '') + sparkle(14, 16, 1.4) + sparkle(86, 14, 1.2) + sparkle(84, 58, 0.9) + P(heartPath(16, 60, 0.3), '#F28FA6', 1.6); };

// ===== Daily Routine (verbs) =======================================================
W.getup = function () { return shadow(50, 94, 44) + R(6, 50, 10, 40, 3, '#C8915E') + R(12, 64, 80, 18, 4, '#fff') + R(40, 62, 52, 22, 6, '#5FB7E8') + G(kid({ face: 'open', arms: A([[13, 140], [11, 160]], [[13, 140], [11, 160]]) }), 'translate(4 0) scale(.66)') + G(W.clock(), 'translate(70 12) scale(.3)') + S('M64 18 l-6 -4 M66 30 l-8 0', '#F6A04D', 2.4) + sunArt(90, 6, 0, false).slice(0, 0); };
W.wash = function () { return shadow(50, 96, 40) + G(W.sink(), 'translate(20 34) scale(.66)') + G(kid({ face: 'sleep', arms: A([[12, 40], [12, 150]], [[12, 40], [12, 150]]) }), 'translate(-6 -6) scale(.8)') + C(30, 14, 4, '#fff', 1.6) + C(40, 8, 3, '#fff', 1.6) + C(24, 24, 3, '#fff', 1.6) + drops([30, 40], 26, '#7FCBF5'); };
W.brushteeth = function () { return shadow(50, 96, 30) + headFace({ hair: '#5B3A24', hs: 'spiky', face: 'open' }, 50, 50, 30) + G(R(-34, -3, 40, 6, 3, '#5FB7E8') + R(4, -6, 12, 6, 2, '#fff', 1.6) + S('M5 -6 L5 -10 M9 -6 L9 -10 M13 -6 L13 -10', '#fff', 1.6), 'translate(56 66) rotate(-8)') + C(66, 60, 3, '#fff', 1.4) + C(72, 56, 2.4, '#fff', 1.4) + C(70, 68, 2, '#fff', 1.4) + sparkle(84, 34, 1); };
W.getdressed = function () { return shadow(50, 96, 26) + kid({ face: 'open', top: '#F2F2F2', arms: A([[13, 150], [12, 170]], [[13, 150], [12, 170]]) }) + G(tee('#EF5350'), 'translate(26 -6) scale(.48)') + arrowTo(84, 12, 84, 36, '#7CC36E'); };
W.havebreakfast = function () { return shadow(50, 96, 44) + G(kid({ face: 'open', arms: A([[13, 20], [11, 10]], [[13, 20], [22, 200]]) }), 'translate(-14 -4) scale(.86)') + R(4, 66, 92, 8, 3, '#C8915E') + G(W.cereal(), 'translate(44 26) scale(.46)') + sunArt(86, 14, 6, false) + L(52, 24, 54, 34, 2.4); };
W.gotoschool = function () { return Rf(4, 4, 92, 92, 18, '#E3F4FC') + Rf(4, 76, 92, 20, 0, '#C3C9D3') + G(W.school_a1(), 'translate(44 10) scale(.56)') + G(kid({ extraBack: R(56, 44, 16, 24, 5, '#EF5350'), arms: A([[13, -30], [11, -15]], [[13, 30], [11, 50]]), legs: { l: [[22, -20]], r: [[22, 20]] } }), 'translate(-4 12) scale(.7)') + arrowTo(30, 88, 58, 88, '#7CC36E') + R(4, 4, 92, 92, 18, 'none'); };
W.study = function () { return shadow(50, 96, 40) + G(kid({ face: 'none', glasses: true, arms: A([[12, 20], [12, 80]], [[12, 20], [12, 80]]) }), 'translate(-6 -4) scale(.86)') + R(4, 64, 92, 8, 3, '#C8915E') + P('M50 60 Q36 54 22 58 L22 66 L50 66Z', '#fff') + P('M50 60 Q64 54 78 58 L78 66 L50 66Z', '#fff') + G(W.lamp(), 'translate(70 4) scale(.34)') + bookAt(10, 50, 10, 14, '#EF5350'); };
W.listen = function () { return shadow(50, 96, 30) + headFace({ hair: '#E8A23A', hs: 'pony', face: 'smile' }, 50, 54, 28) + S('M22 50 Q22 18 50 18 Q78 18 78 50', '#3B4A60', 5) + R(14, 44, 12, 20, 5, '#5FB7E8') + R(74, 44, 12, 20, 5, '#5FB7E8') + note(10, 26, 0.8) + note(88, 20, 0.7); };
W.speak = function () { return shadow(40, 96, 24) + G(kid({ face: 'open', top: '#F6A04D' }), 'translate(-18 0)') + bubble(46, 8, 46, 26, 'Hello!', 10) + S('M44 40 l-4 4 M46 48 l-6 2', '#F6A04D', 2.4); };
W.watchtv = function () { return Rf(4, 4, 92, 92, 18, '#FFF0E0') + R(30, 10, 40, 28, 3, '#3B4A60') + R(33, 13, 34, 22, 2, '#7FCBF5', 1.4) + G(W.rocket(), 'translate(40 12) scale(.2)') + L(50, 38, 50, 44, 3) + R(8, 62, 84, 22, 8, '#7CC36E') + R(8, 54, 84, 14, 7, '#8BD17C') + headFace({ hair: '#5B3A24', hs: 'spiky' }, 36, 52, 9) + headFace({ hair: '#E8A23A', hs: 'pony' }, 62, 52, 9) + R(4, 4, 92, 92, 18, 'none'); };
W.cook_a1 = function () { return shadow(50, 96, 40) + G(kid({ hat: 'chef', apron: true, top: '#fff', arms: A([[13, 20], [11, 10]], [[12, 50], [12, 90]]) }), 'translate(-16 0)') + R(52, 58, 40, 24, 4, '#5C6B80') + E(72, 58, 20, 4, '#C3C9D3') + L(66, 62, 82, 34, 2.4).replace('stroke="' + O + '"', 'stroke="#C8915E"') + S('M62 50 q2 -6 0 -10 M72 50 q2 -6 0 -10 M82 50 q2 -6 0 -10', '#B7C4D8', 2) + R(48, 82, 48, 10, 2, '#E9B97A'); };
W.cleanroom = function () { return shadow(50, 96, 40) + G(kid({ face: 'open', top: '#B48CE0', arms: A([[12, -60], [11, -40]], [[12, 60], [11, 40]]) }), 'translate(-14 0)') + L(70, 30, 82, 86, 3).replace('stroke="' + O + '"', 'stroke="#C8915E"') + P('M72 84 L94 84 L96 96 L70 96Z', '#F3C64B') + S('M74 96 L74 92 M80 96 L80 92 M86 96 L86 92 M92 96 L92 92', '#C9771E', 1.6) + sparkle(14, 80, 1) + sparkle(50, 90, 0.8); };
W.open = function () { return shadow(50, 96, 40) + R(16, 8, 50, 86, 2, '#E9D2A0') + P('M16 8 L44 18 L44 98 L16 94Z', '#8B5E3C') + Cf(38, 56, 2.4, '#FFD45C') + Pf('M44 18 L66 8 L66 94 L44 98Z', '#FFF4C2', 0.9) + sparkle(56, 40, 1) + arrowTo(84, 56, 56, 56, '#7CC36E'); };
W.close = function () { return shadow(50, 96, 40) + R(16, 8, 52, 86, 3, '#8B5E3C') + R(22, 14, 40, 30, 2, '#A66E44', 2) + R(22, 50, 40, 38, 2, '#A66E44', 2) + Cf(60, 52, 2.6, '#FFD45C') + arrowTo(92, 56, 74, 56, '#EF5350') + G(UI.lock(), 'translate(72 14) scale(.22)'); };
W.help = function () { return shadow(50, 96, 44) + mini({ hair: '#5B3A24', hs: 'spiky', top: '#F6A04D', bottom: '#3E6FB0', arms: A([[13, 20], [11, 10]], [[12, 80], [10, 90]]) }, -14, 14, 0.78) + mini({ hair: '#D8D8E0', hs: 'bun', glasses: true, dress: '#9B6FD0', arms: A([[12, 80], [10, 90]], [[13, 20], [11, 10]]) }, 34, 6, 0.86) + R(40, 52, 18, 16, 3, '#C8915E', 1.8) + P(heartPath(50, 10, 0.3), '#EF5350', 1.6); };
W.buy = function () { return Rf(4, 4, 92, 92, 18, '#FFF4D2') + R(6, 62, 88, 30, 3, '#C8915E') + mini({ hair: '#5B3A24', hs: 'spiky', top: '#5FB7E8', bottom: '#3E6FB0', arms: A([[13, 20], [11, 10]], [[12, 80], [10, 90]]) }, -16, 6, 0.74) + C(48, 54, 6, '#FFC93C') + T('$', 48, 57, 8, '#C9771E') + P('M60 40 L86 40 L82 66 L64 66Z', '#fff') + P('M66 40 Q66 30 73 30 Q80 30 80 40', 'none', 2.4) + G(W.apple(), 'translate(64 34) scale(.18)') + R(4, 4, 92, 92, 18, 'none'); };
W.ride = function () { return W.cycling(); };
W.gotobed = function () { return Rf(4, 4, 92, 92, 18, '#3E4A7A') + G(W.moon(), 'translate(66 8) scale(.22)') + sparkle(50, 16, 0.8) + R(44, 58, 46, 22, 5, '#fff') + R(60, 56, 30, 26, 6, '#F28FA6') + R(40, 48, 8, 40, 3, '#C8915E') + mini({ hair: '#5B3A24', hs: 'spiky', top: '#8A9BE8', bottom: '#8A9BE8', face: 'sleep', arms: A([[13, 20], [11, 10]], [[12, 40], [10, 10]]) }, -10, 20, 0.7) + G(W.teddy(), 'translate(26 52) scale(.2)') + R(4, 4, 92, 92, 18, 'none'); };
W.dohomework = function () { return shadow(50, 96, 40) + G(kid({ arms: A([[13, 20], [11, 30]], [[13, 30], [14, 70]]) }), 'translate(-16 -4) scale(.9)') + R(46, 54, 48, 36, 3, '#fff') + T('2+2=4', 70, 68, 10, '#3E8EDE') + T('5-1=4', 70, 82, 10, '#3E8EDE') + G(W.house(), 'translate(70 6) scale(.28)'); };
W.playfootball = function () { return Rf(4, 4, 92, 92, 18, '#E3F5DA') + Rf(4, 74, 92, 22, 0, '#8BD17C') + G(kid({ face: 'open', top: '#EF5350', arms: A([[13, -50], [11, -30]], [[13, 40], [11, 60]]), legs: { l: [[22, -6]], r: [[12, 70], [11, 50]] } }), 'translate(-8 2) scale(.9)') + soccer(80, 76, 9) + motion(74, 64) + R(4, 4, 92, 92, 18, 'none'); };

// ===== Number Tower ================================================================
function bigNum(txt, col, sub) { return R(8, 10, 84, 64, 18, col) + shine(24, 18, 12, 3, -10) + T(txt, 50, 58, txt.length > 3 ? 26 : 40, '#fff', 4) + (sub || ''); }
function tens(n) { var s = '', i, k = Math.min(n, 10); for (i = 0; i < k; i++) s += R(12 + i * 7.8, 80, 6, 14, 2, '#FFD45C', 1.4); return s; }
[['twentyone', '21', 2], ['thirty', '30', 3], ['forty', '40', 4], ['fifty', '50', 5], ['sixty', '60', 6], ['seventy', '70', 7], ['eighty', '80', 8], ['ninety', '90', 9], ['hundred', '100', 10], ['thousand', '1000', 10]].forEach(function (n, i) {
  W[n[0]] = function () { return bigNum(n[1], NUMCOL[i % 10], tens(n[2]) + (n[0] === 'twentyone' ? C(30, 87, 4, '#EF5350', 1.4) : '') + (n[0] === 'thousand' ? T('×10', 92, 94, 8, O) : '')); };
});
function rosette(txt, col, place) {
  var p = '', i; for (i = 0; i < 12; i++) { var a = i * 30 * Math.PI / 180; p += C((50 + 24 * Math.cos(a)).toFixed(1), (40 + 24 * Math.sin(a)).toFixed(1), 9, col, 1.8); }
  return shadow(50, 96, 26) + P('M36 56 L26 92 L36 86 L42 96 L48 62Z', col) + P('M64 56 L74 92 L64 86 L58 96 L52 62Z', col) + p + C(50, 40, 22, '#fff') + T(txt, 50, 48, txt.length > 3 ? 15 : 19, O);
}
W.first = function () { return rosette('1st', '#FFC93C') + sparkle(86, 14, 1.2); };
W.second = function () { return rosette('2nd', '#C3C9D3'); };
W.third = function () { return rosette('3rd', '#E9A55A'); };
[['fourth', '4th'], ['fifth', '5th'], ['sixth', '6th'], ['seventh', '7th'], ['eighth', '8th'], ['ninth', '9th'], ['tenth', '10th']].forEach(function (n, i) { W[n[0]] = function () { return rosette(n[1], ['#5FB7E8', '#7CC36E', '#B48CE0', '#F28FA6', '#6CC5D6', '#EE7F6B', '#8A9BE8'][i]); }; });

// ===== Planet Earth (nature & weather) ===============================================
function land(sky, gr, inner) { return Rf(4, 4, 92, 92, 18, sky) + (inner || '') + R(4, 4, 92, 92, 18, 'none'); }
W.country = function () { return shadow(50, 96, 40) + P('M20 30 Q30 14 50 20 Q72 12 82 30 Q92 50 78 66 Q70 84 50 80 Q28 86 20 68 Q8 50 20 30Z', '#8BD17C') + S('M30 40 Q44 46 56 38 M40 60 Q54 54 66 62', '#5DB043', 1.6) + L(50, 34, 50, 70, 2.4) + R(50, 34, 24, 16, 1, '#5FB7E8', 2) + Rf(50, 39, 24, 6, 0, '#fff') + Rf(50, 44, 24, 6, 0, '#7CC36E') + R(50, 34, 24, 16, 1, 'none', 2); };
W.city = function () { return land('#DFF1FB', '', R(10, 40, 18, 56, 1, '#8A9BE8') + R(30, 20, 20, 76, 1, '#5FB7E8') + R(52, 34, 16, 62, 1, '#B48CE0') + R(70, 48, 20, 48, 1, '#F28FA6') + [[14, 48], [20, 48], [14, 60], [20, 60], [34, 28], [42, 28], [34, 40], [42, 40], [34, 52], [42, 52], [56, 42], [62, 42], [56, 56], [62, 56], [74, 56], [82, 56]].map(function (p) { return Rf(p[0], p[1], 4, 6, 1, '#FFF4C2'); }).join('')); };
W.village = function () { return land('#E3F4FC', '', Pf('M4 64 Q50 54 96 64 L96 96 L4 96Z', '#8BD17C') + G(W.house(), 'translate(4 36) scale(.4)') + G(W.house().replace(/#EF5350/g, '#F6A04D'), 'translate(36 30) scale(.34)') + G(W.house().replace(/#EF5350/g, '#8A9BE8'), 'translate(60 42) scale(.36)') + G(W.tree(), 'translate(64 8) scale(.3)') + Pf('M40 96 Q46 80 54 72 L58 72 Q52 82 50 96Z', '#F2E0B0')); };
W.forest = function () { var t = '', i; for (i = 0; i < 6; i++) t += G(P('M0 -40 L18 0 L-18 0Z', ['#5DB043', '#4CA64C', '#7CC36E'][i % 3]) + P('M0 -52 L14 -22 L-14 -22Z', ['#5DB043', '#4CA64C', '#7CC36E'][(i + 1) % 3]) + R(-3, 0, 6, 10, 1, '#8B5E3C', 1.6), 'translate(' + (16 + i * 14) + ' ' + (70 + (i % 2) * 14) + ')'); return land('#E3F5DA', '', Pf('M4 80 L96 80 L96 96 L4 96Z', '#8BD17C') + t + G(W.mushroom(), 'translate(70 76) scale(.16)')); };
W.lake = function () { return land('#D6F0FB', '', Pf('M4 54 Q50 40 96 54 L96 96 L4 96Z', '#8BD17C') + E(50, 72, 40, 16, '#5FB7E8') + S('M24 70 Q30 66 36 70 M56 78 Q62 74 68 78', '#fff', 2) + G(W.duck(), 'translate(40 52) scale(.24)') + S('M14 76 L12 60 M18 78 L18 58 M84 76 L86 58 M88 78 L90 62', '#5DB043', 2.4) + G(W.mountain(), 'translate(30 10) scale(.4)')); };
W.hill = function () { return land('#D6F0FB', '', Pf('M4 96 L4 70 Q30 26 60 60 Q74 42 96 64 L96 96Z', '#8BD17C') + P('M4 70 Q30 26 60 60 Q74 42 96 64', 'none', 2.4) + G(W.tree(), 'translate(18 26) scale(.24)') + sunArt(80, 20, 7, false) + flowerArt(70, 84, 0.24, '#F28FA6')); };
W.desert = function () { return land('#FFE9B8', '', sunArt(76, 20, 9, false) + Pf('M4 70 Q30 52 56 66 Q76 56 96 64 L96 96 L4 96Z', '#F2D38A') + Pf('M4 84 Q40 72 96 86 L96 96 L4 96Z', '#E9C07A') + R(24, 44, 8, 34, 4, '#5DB043') + S('M24 58 L16 58 L16 48 M32 54 L40 54 L40 44', '#5DB043', 6) + S('M24 58 L16 58 L16 48 M32 54 L40 54 L40 44', O, 0) + G(W.camel(), 'translate(50 44) scale(.4)')); };
W.field = function () { var w = '', i; for (i = 0; i < 11; i++) w += L(8 + i * 8.4, 96, 8 + i * 8.4, 62, 2, '#C9A040') + E(8 + i * 8.4, 60, 2.6, 6, '#F3C64B', 1.4); return land('#D6F0FB', '', sunArt(80, 20, 7, false) + Pf('M4 56 L96 56 L96 96 L4 96Z', '#F6D36A') + w + cloud(28, 24, 0.4)); };
W.farm = function () { return land('#D6F0FB', '', Pf('M4 70 L96 70 L96 96 L4 96Z', '#8BD17C') + R(10, 40, 40, 40, 2, '#EF5350') + P('M6 42 L30 22 L54 42Z', '#C0394B') + R(22, 56, 16, 24, 1, '#fff', 2) + S('M22 56 L38 80 M38 56 L22 80', O, 1.6) + R(62, 30, 12, 50, 3, '#C3C9D3') + P('M58 32 Q68 18 78 32Z', '#8A9BE8') + G(W.cow(), 'translate(62 62) scale(.3)')); };
W.jungle = function () { return land('#C8EBC0', '', Pf('M4 78 L96 78 L96 96 L4 96Z', '#5DB043') + S('M18 90 Q16 50 26 20', '#8B5E3C', 5) + leaf(26, 20, 24, -170, '#4CA64C') + leaf(26, 20, 24, -10, '#4CA64C') + leaf(26, 20, 20, -100, '#5DB043') + leaf(26, 20, 20, -60, '#3E8A33') + S('M50 4 Q46 30 52 50 M70 4 Q74 26 68 44', '#5DB043', 2.4) + leaf(52, 30, 8, 40, '#7CC36E') + leaf(70, 30, 8, 150, '#7CC36E') + G(W.parrot(), 'translate(52 38) scale(.42)') + leaf(84, 76, 14, -120, '#3E8A33')); };
W.cave = function () { return land('#D6F0FB', '', Pf('M4 96 L4 50 Q20 14 50 18 Q84 14 96 50 L96 96Z', '#9AA3B2') + P('M4 50 Q20 14 50 18 Q84 14 96 50', 'none', 2.4) + P('M26 96 Q26 50 50 46 Q74 50 74 96Z', '#3B2F2A') + Ef(44, 70, 3, 2, '#FFD45C') + Ef(56, 70, 3, 2, '#FFD45C') + Pf('M30 96 L70 96 L70 92 L30 92Z', '#5C4A42') + E(20, 30, 4, 3, '#C3C9D3', 1.6) + E(78, 34, 5, 3, '#C3C9D3', 1.6)); };
W.waterfall = function () { return land('#D6F0FB', '', Pf('M4 96 L4 24 L36 24 L36 96Z', '#9AA3B2') + Pf('M64 96 L64 20 L96 20 L96 96Z', '#9AA3B2') + Pf('M36 24 L64 24 L64 86 L36 86Z', '#7FCBF5') + S('M42 28 L42 80 M50 26 L50 82 M58 28 L58 80', '#fff', 2.4) + E(50, 86, 30, 8, '#5FB7E8') + C(36, 82, 5, '#fff', 1.6) + C(64, 82, 5, '#fff', 1.6) + C(50, 78, 4, '#fff', 1.6) + G(W.tree(), 'translate(-2 -4) scale(.3)') + G(W.tree(), 'translate(68 -6) scale(.3)')); };
W.planet = function () { return Rf(4, 4, 92, 92, 18, '#2E3A66') + sparkle(16, 16, 1) + sparkle(84, 80, 0.8) + sparkle(80, 18, 0.6) + C(50, 50, 24, '#F6A04D') + S('M30 44 Q50 50 70 44 M28 56 Q50 62 72 56', '#E08A35', 3) + E(50, 52, 42, 10, 'none', 4).replace('stroke="' + O + '"', 'stroke="#FFD45C"') + P('M26 50 A24 24 0 0 1 74 50', 'none', 0) + shine(40, 36, 6, 3, -30) + R(4, 4, 92, 92, 18, 'none'); };
W.earth = function () { return Rf(4, 4, 92, 92, 18, '#2E3A66') + sparkle(14, 18, 1) + sparkle(84, 84, 0.8) + C(50, 50, 34, '#5FB7E8') + Pf('M30 26 Q44 20 50 30 Q46 42 36 44 Q26 52 22 44 Q20 32 30 26Z', '#7CC36E') + Pf('M56 46 Q70 40 76 52 Q74 66 62 70 Q54 74 52 62 Q50 52 56 46Z', '#7CC36E') + Pf('M36 66 Q42 62 46 70 Q42 76 36 72Z', '#7CC36E') + C(50, 50, 34, 'none') + shine(38, 30, 8, 4, -30) + R(4, 4, 92, 92, 18, 'none'); };
W.sunny = function () { return land('#BFE6FA', '', sunArt(50, 40, 18, true) + Pf('M4 76 Q50 64 96 76 L96 96 L4 96Z', '#8BD17C') + G(W.sunglasses(), 'translate(64 64) scale(.3)')); };
W.rainy = function () { return land('#C9D3DE', '', cloud(50, 30, 1.1, '#9AA3B2') + drops([24, 36, 48, 60, 72], 52, '#5FB7E8') + drops([30, 54, 66], 74, '#5FB7E8') + Pf('M4 86 L96 86 L96 96 L4 96Z', '#8BD17C') + E(70, 88, 14, 3, '#7FCBF5', 1.6)); };
W.windy = function () { return land('#D6F0FB', '', Pf('M4 80 L96 80 L96 96 L4 96Z', '#8BD17C') + S('M20 80 Q22 56 34 40', '#8B5E3C', 4) + G(C(0, 0, 14, '#5DB043') + C(12, 6, 10, '#5DB043'), 'translate(40 36) rotate(20)') + S('M50 24 Q66 18 80 24 Q88 28 84 34 M46 42 Q66 36 88 42 M52 58 Q68 54 80 58 Q88 62 82 66', '#9FC8EA', 3) + leaf(70, 70, 8, 30, '#7CC36E') + leaf(84, 48, 8, -20, '#F28A2E')); };
W.cloudy = function () { return land('#DDE6EE', '', cloud(34, 30, 0.8, '#fff') + cloud(66, 42, 1, '#C3C9D3') + cloud(36, 64, 0.7, '#E6E9EF') + Pf('M4 86 L96 86 L96 96 L4 96Z', '#8BD17C')); };
W.snowy = function () { var f = '', i; for (i = 0; i < 12; i++) f += Cf(10 + (i * 37) % 80, 12 + (i * 29) % 60, 2.4, '#fff'); return land('#AFC6E0', '', f + Pf('M4 72 Q50 60 96 72 L96 96 L4 96Z', '#fff') + P('M4 72 Q50 60 96 72', 'none', 2) + G(W.house(), 'translate(30 40) scale(.4)') + Pf('M36 52 L50 40 L64 52 L64 54 L36 54Z', '#fff') + snowflake(80, 24, 1)); };
W.foggy = function () { return land('#DDE3EA', '', Pf('M4 70 Q50 54 96 70 L96 96 L4 96Z', '#A8C4A0') + G(W.tree(), 'translate(10 30) scale(.36)').replace(/<g /, '<g opacity=".55" ') + G(W.tree(), 'translate(56 34) scale(.32)').replace(/<g /, '<g opacity=".45" ') + Rf(4, 30, 92, 8, 4, '#fff', 0.8) + Rf(14, 48, 80, 8, 4, '#fff', 0.8) + Rf(4, 66, 70, 8, 4, '#fff', 0.8)); };

// ===== Talk Harbour (phrases) ==========================================================
function talk(txt, fs, o, extra, bx) { return shadow(40, 96, 24) + G(kid(o || {}), 'translate(-18 6) scale(.9)') + bubble(bx == null ? 38 : bx, 4, 96 - (bx == null ? 38 : bx) - 6, 28, txt, fs || 9) + (extra || ''); }
W.dontunderstand = function () { return talk('???', 14, { face: 'none', arms: A([[13, 20], [11, 10]], [[12, 120], [10, 190]]) }, S('M36 34 Q40 30 44 34', O, 2) + T('?', 72, 70, 18, '#EF5350', 2.4) + T('?', 86, 56, 12, '#EF5350', 2)); };
W.canyouhelp = function () { return talk('Help?', 11, { face: 'open', arms: A([[13, 20], [11, 10]], [[13, 160], [11, 175]]) }, P(heartPath(80, 70, 0.3), '#F28FA6', 1.6)); };
W.repeat = function () { return talk('', 9, { face: 'open', arms: A([[13, 20], [11, 10]], [[12, 110], [10, 150]]) }, G(S('M-10 0 A10 10 0 1 1 0 10', '#3E8EDE', 3.4) + P('M-14 -2 L-10 4 L-6 -2Z', '#3E8EDE', 1.4), 'translate(68 18)') + T('×2', 80, 26, 0, O)); };
W.howoldareyou = function () { return shadow(50, 96, 40) + G(W.cake(), 'translate(36 40) scale(.56)') + T('?', 64, 50, 20, '#EF5350', 2.4) + G(kid({ face: 'open' }), 'translate(-20 6) scale(.86)'); };
W.imten = function () { return shadow(50, 96, 30) + kid({ face: 'open', top: '#F6A04D', arms: A([[13, 20], [11, 10]], [[13, 140], [11, 170]]) }) + R(70, 2, 26, 22, 10, '#EF5350') + T('10', 83, 19, 14, '#fff') + L(82, 24, 76, 40, 1.6); };
W.wheredoyoulive = function () { return shadow(50, 96, 40) + G(W.house(), 'translate(44 30) scale(.56)') + T('?', 72, 26, 20, '#EF5350', 2.4) + G(kid({ face: 'open' }), 'translate(-20 6) scale(.86)'); };
W.ilivein = function () { return land('#E3F4FC', '', R(10, 50, 14, 46, 1, '#8A9BE8') + R(26, 40, 16, 56, 1, '#5FB7E8') + R(44, 54, 14, 42, 1, '#B48CE0') + P('M64 96 L64 56 Q74 40 84 56 L84 96Z', '#6CC5D6') + C(74, 38, 4, '#6CC5D6', 1.6) + G(P('M0 0 Q-12 -12 -12 -22 Q-12 -34 0 -34 Q12 -34 12 -22 Q12 -12 0 0Z', '#EF5350') + Cf(0, -22, 4.4, '#fff'), 'translate(34 40)') + plate(20, 8, 60, 12, 'Tashkent', 8, '#fff')); };
W.whattime = function () { return shadow(50, 96, 40) + G(W.clock(), 'translate(30 20) scale(.66)') + T('?', 20, 40, 22, '#EF5350', 2.4) + T('?', 84, 30, 16, '#EF5350', 2); };
W.itsthreeoclock = function () { return shadow(50, 96, 34) + clockFace(50, 50, 38, 3, 0) + R(36, 76, 28, 12, 4, '#7CC36E') + T('3:00', 50, 85, 9, '#fff'); };
W.howmuch = function () { return shadow(50, 96, 40) + G(P('M10 20 L50 20 L78 48 L48 78 L10 40Z', '#FFD45C') + C(24, 34, 4, '#fff', 1.8) + T('?', 46, 56, 22, '#EF5350', 2), 'translate(0 0)') + C(80, 80, 10, '#FFC93C') + T('$', 80, 84, 11, '#C9771E'); };
W.whatsweather = function () { return shadow(50, 96, 40) + G(W.window(), 'translate(4 10) scale(.72)') + T('?', 82, 36, 22, '#EF5350', 2.4) + G(W.cloud(), 'translate(68 60) scale(.28)'); };
W.itssunny = function () { return land('#BFE6FA', '', sunArt(72, 26, 12, true) + Pf('M4 80 Q50 70 96 80 L96 96 L4 96Z', '#8BD17C') + G(kid({ face: 'open', top: '#FFD45C', arms: A([[13, 20], [11, 10]], [[13, 140], [11, 170]]) }), 'translate(-6 26) scale(.66)') + G(W.sunglasses(), 'translate(17 23) scale(.16)')); };
W.whatdoyoulike = function () { return shadow(40, 96, 24) + G(kid({ face: 'smile', arms: A([[13, 20], [11, 10]], [[12, 120], [10, 190]]) }), 'translate(-18 6) scale(.9)') + C(76, 26, 20, '#fff') + P(heartPath(76, 28, 0.42), '#F28FA6', 1.8) + T('?', 76, 32, 10, '#fff') + C(56, 52, 4, '#fff', 1.8) + C(50, 60, 2.6, '#fff', 1.6); };
W.ilikefootball = function () { return shadow(50, 96, 40) + P(heartPath(30, 46, 0.9), '#F28FA6') + soccer(70, 56, 20) + T('+', 50, 54, 0, O); };
W.seeyoutomorrow = function () { return shadow(40, 96, 24) + G(kid({ face: 'open', arms: A([[13, 20], [11, 10]], [[13, 120], [12, 170]]) }), 'translate(-18 6) scale(.9)') + S('M60 10 Q68 16 66 26', '#F6A04D', 2.6) + R(64, 40, 30, 34, 4, '#fff') + Rf(64, 40, 30, 10, 0, '#EF5350') + R(64, 40, 30, 34, 4, 'none') + T('+1', 79, 66, 12, '#7CC36E'); };
W.haveaniceday = function () { return land('#FFF4D2', '', sunArt(50, 40, 16, true) + flowerArt(20, 84, 0.34, '#F28FA6') + flowerArt(80, 84, 0.34, '#B48CE0') + P(heartPath(84, 18, 0.3), '#EF5350', 1.6) + sparkle(16, 18, 1)); };
W.excuseme = function () { return shadow(40, 96, 24) + G(kid({ face: 'smile', top: '#8A9BE8', arms: A([[13, 20], [11, 10]], [[13, 150], [10, 175]]) }), 'translate(-18 6) scale(.9)') + G(figure({ hair: '#3B2F2A', hs: 'short', top: '#7CC36E', bottom: '#5C4A42' }).replace('<', '<'), 'translate(46 20) scale(.7)') + T('!', 60, 18, 0, O); };
W.sorry = function () { return shadow(40, 96, 30) + G(kid({ face: 'cry', top: '#5FB7E8', arms: A([[12, 30], [12, 80]], [[12, 30], [12, 80]]) }), 'translate(-18 6) scale(.9)') + G(P('M0 0 L10 -20 L18 0Z', '#B48CE0') + P('M22 0 L30 -14 L40 0Z', '#B48CE0') + Pf('M4 -24 L8 -30 L14 -24Z', '#F28FA6'), 'translate(56 92)') + P(heartPath(80, 34, 0.3), '#F28FA6', 1.6); };
W.nicetomeetyou = function () { return shadow(50, 96, 44) + mini({ hair: '#5B3A24', hs: 'spiky', top: '#F6A04D', bottom: '#3E6FB0', face: 'open', arms: A([[13, 20], [11, 10]], [[12, 80], [10, 90]]) }, -12, 10, 0.8) + mini({ hair: '#3B2F2A', hs: 'curly', top: '#7CC36E', bottom: '#3E6FB0', skin: '#E8B48C', face: 'open', arms: A([[12, 80], [10, 90]], [[13, 20], [11, 10]]) }, 32, 10, 0.8) + C(50, 54, 5, SKIN, 1.8) + sparkle(50, 40, 1) + P(heartPath(50, 14, 0.3), '#EF5350', 1.6); };
W.welldone = function () { return shadow(50, 96, 34) + Pf(star5(50, 48, 42, 18), '#FFD45C') + P(star5(50, 48, 42, 18), 'none', 2.4) + G(P('M0 10 L0 -2 Q0 -6 4 -6 L6 -6 L6 -16 Q6 -20 10 -20 Q13 -20 13 -16 L12 -6 L18 -6 Q22 -6 22 -2 L20 10Z', SKIN, 2), 'translate(38 58) scale(1.2)') + sparkle(14, 18, 1.2) + sparkle(86, 82, 1); };

// ===== 86-a1-world-fixes.js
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

// ===== 99-api.js
// ---- public API ------------------------------------------------------------
var PALETTE = ['#F6A04D', '#7CC36E', '#B48CE0', '#5FB7E8', '#F28FA6', '#F3C64B', '#6CC5D6', '#EE7F6B'];
function fallback(id) {
  var s = String(id || '?'), ch = s.charAt(0).toUpperCase(), h = 0, i;
  for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  var col = PALETTE[h % PALETTE.length];
  return R(14, 14, 72, 72, 20, col) + shine(32, 26, 12, 5, -15) + T(ch.replace(/[<&>]/g, ''), 50, 66, 44, '#fff', 3) + sparkle(78, 20, 1.2);
}
var cache = {};
var api = {
  word: function (id) {
    if (cache['w' + id]) return cache['w' + id];
    var f = W[id], inner;
    try { inner = f ? f() : fallback(id); } catch (e) { inner = fallback(id); }
    return (cache['w' + id] = wrap(inner));
  },
  has: function (id) { return !!W[id]; },
  sticker: function (id) {
    var f = STK[id], inner;
    try { inner = f ? f() : stickerFallback(id); } catch (e) { inner = stickerFallback(id); }
    return wrap(inner);
  },
  island: function (id) { return wrap(islandArt(id), '0 0 200 140'); },
  scene: function (id) { return wrap(sceneArt(id), '0 0 400 240'); },
  ui: function (name) { var f = UI[name]; return wrap(f ? f() : fallback(name)); },
  ids: function () { return Object.keys(W); },
  _W: W
};

root.LEA_ART = api;
})(typeof window !== "undefined" ? window : globalThis);
