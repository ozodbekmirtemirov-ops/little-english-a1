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
