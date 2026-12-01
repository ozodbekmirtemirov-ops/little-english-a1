// node art-src/check.js [filter] — validates art and writes test/art-sheet.html (+ dump json for xml check)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = global;
eval(fs.readFileSync(path.join(root, 'data.js'), 'utf8').replace('var LEA_DATA', 'global.LEA_DATA'));
eval(fs.readFileSync(path.join(root, 'art.js'), 'utf8'));
const D = global.LEA_DATA, A = global.LEA_ART;
const missing = D.WORDS.filter(w => !A.has(w.id)).map(w => w.id);
const dump = {};
D.WORDS.forEach(w => dump['w:' + w.id] = A.word(w.id));
D.STICKERS.forEach(s => dump['s:' + s.id] = A.sticker(s.id));
D.ISLANDS.forEach(i => { dump['i:' + i.id] = A.island(i.id); dump['c:' + i.id] = A.scene(i.id); });
const uis = ['speaker','star','starEmpty','map','games','collection','progress','settings','home','lock','paw','play','back','check','trophy','gift','chest','door','parent','sound','soundOff','grammar','bridge','sentence','dialogue','book','abc'];
uis.forEach(u => dump['u:' + u] = A.ui(u));
dump['w:__unknown__'] = A.word('zzz-unknown');
fs.mkdirSync(path.join(root, 'test'), { recursive: true });
fs.writeFileSync('/tmp/art-dump.json', JSON.stringify(dump));
console.log('words:', D.WORDS.length, 'missing art:', missing.length, missing.join(' '));
const ownSt = D.STICKERS.filter(s => !A._STK || true);
// contact sheets
const filt = process.argv[2] || '';
function sheet(title, items, w) {
  return '<h2>' + title + '</h2><div class="g">' + items.map(([k, svg, lab]) => '<figure style="width:' + w + 'px"><div class="p">' + svg + '</div><figcaption>' + lab + '</figcaption></figure>').join('') + '</div>';
}
let html = '<!doctype html><meta charset="utf-8"><style>body{font-family:sans-serif;background:#FFF8EF;margin:10px}.g{display:flex;flex-wrap:wrap;gap:8px}figure{margin:0;background:#fff;border-radius:14px;padding:6px;text-align:center;box-shadow:0 2px 0 #0001}.p svg{width:100%;height:auto;display:block}figcaption{font-size:12px}h2{margin:14px 0 6px}</style>';
D.ISLANDS.forEach(isl => {
  if (filt && !filt.split(',').includes(isl.id) && !['sticker','island','scene','ui'].some(x => filt.includes(x))) return;
  if (filt && ['sticker','island','scene','ui'].some(x => filt === x)) return;
  html += sheet(isl.en, D.ISLAND_WORDS[isl.id].map(id => [id, A.word(id), id + (A.has(id) ? '' : ' ⚠')]), 120);
});
if (!filt || filt.includes('sticker')) html += sheet('Stickers', D.STICKERS.map(s => [s.id, A.sticker(s.id), s.en]), 120);
if (!filt || filt.includes('ui')) html += sheet('UI', uis.map(u => [u, A.ui(u), u]).concat([['?', A.word('zzz'), 'fallback']]), 80);
if (!filt || filt.includes('island')) html += sheet('Islands', D.ISLANDS.map(i => [i.id, A.island(i.id), i.en]), 220);
if (!filt || filt.includes('scene')) html += sheet('Scenes', D.ISLANDS.map(i => [i.id, A.scene(i.id), i.en]), 420);
fs.writeFileSync(path.join(root, 'test', 'art-sheet.html'), html);
console.log('sheet written');
