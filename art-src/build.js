// Concatenate art-src/*.js (sorted) into ../art.js wrapped in an IIFE exposing window.LEA_ART
const fs = require('fs'), path = require('path');
const dir = __dirname;
const parts = fs.readdirSync(dir).filter(f => /^\d\d-.*\.js$/.test(f)).sort();
let body = parts.map(f => '// ===== ' + f + '\n' + fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
const out = '/* LITTLE ENGLISH ADVENTURE — art.js (generated from art-src/, do not edit by hand)\n   All pictures are hand-built SVG. window.LEA_ART: word(id), sticker(id), island(id), scene(id), ui(name). */\n' +
  '(function (root) {\n"use strict";\n' + body + '\nroot.LEA_ART = api;\n})(typeof window !== "undefined" ? window : globalThis);\n';
fs.writeFileSync(path.join(dir, '..', 'art.js'), out);
console.log('art.js written', out.length, 'bytes from', parts.join(', '));
