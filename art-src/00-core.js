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
