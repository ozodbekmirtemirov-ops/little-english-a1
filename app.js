/* LITTLE ENGLISH A1 (Lulu) — app core: storage, audio, SRS, daily adventure, home, map, islands, games host,
   collection, progress, child settings, onboarding + tour. Parent dashboard lives in parent.js. */
(function () {
'use strict';
const D = window.LEA_DATA;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[rnd(a.length)];
const DAY = 86400000;
function dstr(t) { const d = t ? new Date(t) : new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function addDays(ds, n) { const [y, m, d] = ds.split('-').map(Number); return dstr(new Date(y, m - 1, d + n).getTime()); }
function daysBetween(a, b) { const p = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((p(b) - p(a)) / DAY); }
const today = () => dstr();

/* ================= ART helpers ================= */
const ART = {
  word(id) { const w = wordById(id); const key = (w && w.art) || id; try { return window.LEA_ART ? LEA_ART.word(key) : ph(w ? w.en : id); } catch (e) { return ph(w ? w.en : id); } },
  ui(n) { try { return window.LEA_ART && LEA_ART.ui ? LEA_ART.ui(n) : ph(n[0]); } catch (e) { return ph(n[0]); } },
  island(id) { try { return LEA_ART.island(id); } catch (e) { return ph(id); } },
  sticker(id) { try { return LEA_ART.sticker(id); } catch (e) { return ph(id[0]); } },
  scene(id) { try { return LEA_ART.scene(id); } catch (e) { return ''; } }
};
function ph(t) { return '<svg viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="22" fill="#FFE7C7" stroke="#3B2F2A" stroke-width="2.5"/><text x="50" y="62" font-size="34" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" fill="#3B2F2A">' + esc(String(t).slice(0, 3)) + '</text></svg>'; }

/* ================= STORAGE (IndexedDB + localStorage mirror) ================= */
const DEFAULT_SETTINGS = {
  wordRate: 0.9, slowRate: 0.7, useRecorded: true, britishOnly: true, voiceEn: '', voiceRu: '', sayName: true,
  help: true, difficulty: 'auto', newPerDay: 10, dailyGoal: 10, translate: true,
  rewardEnabled: true, rewardWho: 'старшему брату', rewardMinutes: 60, rewardOncePerDay: true,
  sounds: true, voiceOn: true, calm: false
};
function freshState() {
  return { v: 2, created: Date.now(), name: '', tourDone: false, settings: Object.assign({}, DEFAULT_SETTINGS),
    words: {}, disabled: {}, custom: [], forceReview: {}, edits: {}, islandMode: {}, islandsOpen: {},
    stickers: {}, seenStickers: {}, stars: 0, sessions: [], planDay: 1, daily: {}, games: { played: 0, won: 0, byId: {} },
    events: [], current: null, lastDay: null, streak: 0, rewards: [], grammar: {} };
}
let S = freshState();
let VIEW_MODE = false;
let db = null;
function idbOpen() {
  return new Promise(res => {
    try {
      const r = indexedDB.open('little-english-a1', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => { db = r.result; res(db); };
      r.onerror = () => res(null);
    } catch (e) { res(null); }
  });
}
function idbGet(k) { return new Promise(res => { if (!db) return res(null); try { const t = db.transaction('kv').objectStore('kv').get(k); t.onsuccess = () => res(t.result || null); t.onerror = () => res(null); } catch (e) { res(null); } }); }
function idbPut(k, v) { return new Promise(res => { if (!db) return res(false); try { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = () => res(true); tx.onerror = () => res(false); } catch (e) { res(false); } }); }
let saveTimer = null;
function save(now) {
  if (VIEW_MODE) return;
  clearTimeout(saveTimer);
  const go = () => {
    const json = JSON.stringify(S);
    idbPut('state', json);
    cloudPush();
    try { localStorage.setItem('lea1-state', json); } catch (e) {}
  };
  if (now) go(); else saveTimer = setTimeout(go, 250);
}
/* ================= CLOUD COPY (read-only progress view for the family) ================= */
const CLOUD_URL = 'https://snvanpqpevlygbhsevsa.supabase.co/rest/v1/rpc/', CLOUD_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNudmFucHFwZXZseWdiaHNldnNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUyNTAwODMsImV4cCI6MjExMDgyNjA4M30.fVwsoETnjzJpsZjHS26YBkIH5ZoLWVdnROsPIwzYBQ8', CLOUD_APP = 'a1';
let cloudTimer = null, cloudBusy = false, cloudLast = '';
function cloudHeaders() { return { 'Content-Type': 'application/json', apikey: CLOUD_KEY, Authorization: 'Bearer ' + CLOUD_KEY }; }
function cloudPush(delay) { if (VIEW_MODE || cloudTimer) return; cloudTimer = setTimeout(() => { cloudTimer = null; cloudSend(); }, delay == null ? 6000 : delay); }
async function cloudSend(final) {
  if (VIEW_MODE || cloudBusy || !S.cloudId || !S.name) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  const json = JSON.stringify(S); if (json === cloudLast) return;
  cloudBusy = true;
  try {
    const body = '{"p_app":"' + CLOUD_APP + '","p_device":' + JSON.stringify(S.cloudId) + ',"p_name":' + JSON.stringify(S.name || '') + ',"p_state":' + json + '}';
    const r = await fetch(CLOUD_URL + 'lea_push', { method: 'POST', headers: cloudHeaders(), body, keepalive: !!final && body.length < 60000 });
    if (r.ok) cloudLast = json;
  } catch (e) {}
  cloudBusy = false;
}
window.addEventListener('online', () => cloudPush(1500));
async function load() {
  await idbOpen();
  let raw = await idbGet('state');
  if (!raw) { try { raw = localStorage.getItem('lea1-state'); } catch (e) {} }
  if (raw) { try { const o = JSON.parse(raw); S = Object.assign(freshState(), o); S.settings = Object.assign({}, DEFAULT_SETTINGS, o.settings || {}); } catch (e) {} }
  // v2: island-by-island curriculum (10 different words per lesson). Old test progress is reset, name kept.
  if ((S.v || 1) < 2) {
    const keep = { name: S.name, tourDone: S.tourDone, settings: S.settings, created: S.created };
    S = Object.assign(freshState(), keep);
    S.settings.newPerDay = 10; S.settings.dailyGoal = 10; S.v = 2;
  }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  if (!S.cloudId) { try { S.cloudId = crypto.randomUUID(); } catch (e) { S.cloudId = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); } save(true); }
  cloudPush(4000);
}
window.addEventListener('pagehide', () => save(true));
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(true); clearTimeout(cloudTimer); cloudTimer = null; cloudSend(true); } });

/* ================= WORDS ================= */
function allWords() { return D.WORDS.concat(S.custom || []).map(w => S.edits[w.id] ? Object.assign({}, w, S.edits[w.id]) : w); }
let WCACHE = null;
function wordsCache() { if (!WCACHE) { WCACHE = {}; allWords().forEach(w => WCACHE[w.id] = w); } return WCACHE; }
function invalidateWords() { WCACHE = null; }
function wordById(id) { return wordsCache()[id]; }
function enabledWords() { return allWords().filter(w => !S.disabled[w.id]); }
function rec(id) { return S.words[id]; }
function known() { return enabledWords().filter(w => S.words[w.id]); }
function isMastered(id) { const r = rec(id); return r && r.status === 'mastered'; }
const INTERVALS = [0, 1, 2, 4, 7, 14, 30, 60];

function introduce(id) {
  if (S.words[id]) return;
  S.words[id] = { introduced: today(), stage: 0, due: addDays(today(), 1), correct: 0, wrong: 0, reps: 0, days: 0, lastDay: null, status: 'learning', hist: [] };
  logEvent('learn', id);
  checkIslands(id);
}
/* record one answered task for a word. tries = taps until correct (1 = first try) */
function recordAnswer(id, tries, source) {
  const r = S.words[id]; if (!r) return;
  const t = today();
  r.reps++; if (tries === 1) r.correct++; else r.wrong += tries - 1;
  r.hist.push({ d: t, t: tries, s: source || 'lesson' }); if (r.hist.length > 40) r.hist.splice(0, r.hist.length - 40);
  if (tries > 1) logEvent('mistake', id, tries - 1);
  const dueNow = r.due <= t || S.forceReview[id];
  if (r.lastDay !== t) {           // one scheduling decision per word per day
    if (tries === 1 && dueNow) {
      r.stage = Math.min(r.stage + 1, INTERVALS.length - 1); r.days++;
      r.due = addDays(t, INTERVALS[r.stage]);
      r.lastDay = t; delete S.forceReview[id];
    } else if (tries >= 3) {
      r.stage = Math.max(0, r.stage - 2); r.due = addDays(t, 1); r.lastDay = t;
    } else if (tries === 2) {
      r.stage = Math.max(0, r.stage - 1); r.due = addDays(t, 1); r.lastDay = t;
    }
  }
  // status
  if (r.stage >= 5 && r.days >= 4 && r.correct >= r.wrong) r.status = 'mastered';
  else if (r.stage >= 2) r.status = 'review';
  else r.status = 'learning';
  r.difficulty = Math.round(100 * r.wrong / Math.max(1, r.wrong + r.correct));
  save();
}
function dueWords() {
  const t = today();
  return known().filter(w => S.words[w.id].due <= t || S.forceReview[w.id])
    .sort((a, b) => (S.forceReview[b.id] ? 1 : 0) - (S.forceReview[a.id] ? 1 : 0) || S.words[a.id].due.localeCompare(S.words[b.id].due) || (S.words[b.id].difficulty || 0) - (S.words[a.id].difficulty || 0));
}
function weakWords() { return known().filter(w => { const r = S.words[w.id]; return r.wrong > r.correct || (r.difficulty || 0) >= 40; }); }
/* Which island gives today's new words.
   main lesson: the next island in ISLAND_ORDER that was never opened (one new island per day);
   extra lessons (same day, after a 100% check): the earliest opened island that still has new words. */
function islandHasNew(iid) { return islandWords(iid).some(w => !S.words[w.id]); }
function pickIsland(kind) {
  const order = D.ISLAND_ORDER.filter(id => S.islandMode[id] !== 'locked');
  if (kind === 'extra') {
    const opened = order.find(id => S.islandsOpen[id] && islandHasNew(id));
    if (opened) return opened;
  }
  const fresh = order.find(id => !S.islandsOpen[id] && islandHasNew(id));
  if (fresh) return fresh;
  return order.find(islandHasNew) || null;
}
function batchFor(iid, n) {
  if (!iid) return [];
  const ids = D.islandSorted(iid).filter(id => !S.disabled[id] && !S.words[id]);
  (S.custom || []).forEach(w => { if (w.island === iid && !S.words[w.id] && !S.disabled[w.id]) ids.push(w.id); });
  return ids.slice(0, n);
}

/* ================= ISLANDS ================= */
function islandWords(iid) { return enabledWords().filter(w => w.island === iid); }
function islandState(iid) {
  const mode = S.islandMode[iid];
  if (mode === 'locked') return 'locked';
  const ws = islandWords(iid), kn = ws.filter(w => S.words[w.id]);
  if (ws.length && kn.length === ws.length && kn.every(w => S.words[w.id].stage >= 2)) return 'done';
  if (mode === 'open' || S.islandsOpen[iid] || kn.length) return 'open';
  return 'locked';
}
function openIslands() { return D.ISLANDS.filter(i => islandState(i.id) !== 'locked'); }
let pendingIslands = [];
function checkIslands(newWordId) {
  const w = wordById(newWordId);
  if (w && !S.islandsOpen[w.island]) { S.islandsOpen[w.island] = today(); pendingIslands.push(w.island); logEvent('island', w.island); }
}
function islandProgress(iid) { const ws = islandWords(iid); if (!ws.length) return 0; return ws.filter(w => S.words[w.id]).length / ws.length; }

/* ================= EVENTS / STATS ================= */
function logEvent(type, id, n) { S.events.push({ t: Date.now(), d: today(), type, id, n: n || 1 }); if (S.events.length > 3000) S.events.splice(0, S.events.length - 3000); }
function dayStat(d) { d = d || today(); if (!S.daily[d]) S.daily[d] = { stars: 0, correct: 0, wrong: 0, games: 0, newWords: 0, minutes: 0 }; return S.daily[d]; }
function touchDay() {
  const t = today();
  if (S.lastDay === t) return;
  if (S.lastDay && daysBetween(S.lastDay, t) === 1) S.streak = (S.streak || 0) + 1; else S.streak = 1;
  S.lastDay = t; save();
}
function counts() {
  const kn = known();
  return { words: kn.length, mastered: kn.filter(w => S.words[w.id].status === 'mastered').length,
    sessions: S.sessions.filter(s => s.completed).length, stars: S.stars, games: S.games.played,
    islands: openIslands().length, streak: S.streak || 0, memory: (S.games.byId.memory || 0), adventure: (S.games.byId.adventure || 0),
    completeIsland: D.ISLANDS.filter(i => islandState(i.id) === 'done').length };
}
function playerLevel() { const n = known().length; return 1 + Math.floor(n / 15); }

/* ================= STICKERS ================= */
let pendingStickers = [];
function checkStickers() {
  const c = counts();
  D.STICKERS.forEach(st => {
    if (S.stickers[st.id]) return;
    let v = 0;
    if (st.type.indexOf('island:') === 0) v = islandState(st.type.slice(7)) !== 'locked' ? 1 : 0;
    else v = c[st.type] || 0;
    if (v >= st.n) { S.stickers[st.id] = today(); pendingStickers.push(st.id); S.rewards.push({ d: today(), type: 'sticker', id: st.id }); logEvent('sticker', st.id); }
  });
  save();
}

/* ================= SOUND: sfx via WebAudio ================= */
let AC = null;
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function tone(f, t0, dur, type, vol, f2) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(f, a.currentTime + t0);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, a.currentTime + t0 + dur);
  g.gain.setValueAtTime(0.0001, a.currentTime + t0); g.gain.exponentialRampToValueAtTime(vol || 0.18, a.currentTime + t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g); g.connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.05);
}
function sfx(name) {
  if (!S.settings.sounds) return;
  const N = { C5: 523, E5: 659, G5: 784, C6: 1047, E6: 1319, G6: 1568, A4: 440 };
  switch (name) {
    case 'tap': tone(660, 0, .08, 'triangle', .08); break;
    case 'correct': tone(N.E5, 0, .14, 'triangle', .16); tone(N.G5, .1, .14, 'triangle', .16); tone(N.C6, .2, .28, 'triangle', .16); break;
    case 'wrong': tone(330, 0, .18, 'sine', .08, 262); break;
    case 'star': [N.C6, N.E6, N.G6].forEach((f, i) => tone(f, i * .07, .22, 'sine', .1)); break;
    case 'pop': tone(900, 0, .07, 'square', .05, 300); break;
    case 'flip': tone(500, 0, .07, 'triangle', .07, 800); break;
    case 'whoosh': tone(200, 0, .3, 'sawtooth', .03, 900); break;
    case 'win': [N.C5, N.E5, N.G5, N.C6, N.G5, N.C6].forEach((f, i) => tone(f, i * .12, .25, 'triangle', .14)); break;
    case 'unlock': [N.G5, N.C6, N.E6, N.G6].forEach((f, i) => tone(f, i * .09, .3, 'sine', .12)); break;
    case 'sticker': [N.E5, N.G5, N.C6, N.E6, N.C6, N.E6, N.G6].forEach((f, i) => tone(f, i * .08, .2, 'triangle', .1)); break;
  }
}

/* ================= SPEECH: recorded audio first, then speechSynthesis ================= */
let voices = [];
function loadVoices() { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } }
if (window.speechSynthesis) { loadVoices(); try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {} }
function pickVoice(lang) {
  const pref = lang === 'en' ? S.settings.voiceEn : S.settings.voiceRu;
  if (pref) { const v = voices.find(v => v.name === pref); if (v) return v; }
  if (lang === 'en') {
    const gb = voices.filter(v => /en[-_]GB/i.test(v.lang));
    const fem = gb.find(v => /female|Serena|Kate|Libby|Sonia|Amy|Emma|Martha/i.test(v.name));
    return fem || gb[0] || (S.settings.britishOnly ? null : voices.find(v => /^en/i.test(v.lang))) || null;
  }
  return voices.find(v => /ru/i.test(v.lang)) || null;
}
function ttsSpeak(text, lang, rate) {
  return new Promise(res => {
    if (!window.speechSynthesis || !S.settings.voiceOn) return res();
    try {
      const u = new SpeechSynthesisUtterance(text);
      const v = pickVoice(lang);
      u.lang = lang === 'en' ? 'en-GB' : 'ru-RU'; if (v) u.voice = v;
      u.rate = rate || (lang === 'en' ? 0.8 : 0.95); u.pitch = 1.1;
      let done = false; const fin = () => { if (!done) { done = true; res(); } };
      u.onend = fin; u.onerror = fin;
      setTimeout(fin, 1200 + text.length * 120);
      speechSynthesis.speak(u);
    } catch (e) { res(); }
  });
}
let curAudio = null;
function playFile(src, rate) {
  return new Promise(res => {
    if (!S.settings.voiceOn) return res(true);
    try {
      const a = new Audio(src); curAudio = a;
      a.playbackRate = rate || 1; try { a.preservesPitch = true; a.mozPreservesPitch = true; a.webkitPreservesPitch = true; } catch (e) {}
      let done = false; const fin = ok => { if (!done) { done = true; res(ok); } };
      a.onended = () => fin(true); a.onerror = () => fin(false);
      a.onloadedmetadata = () => { if (isFinite(a.duration)) setTimeout(() => fin(true), a.duration * 1000 / (rate || 1) + 700); };
      const p = a.play(); if (p && p.catch) p.catch(() => fin(false));
      setTimeout(() => fin(true), 8000);
    } catch (e) { res(false); }
  });
}
let talking = 0;
function mouth(on) { talking += on ? 1 : -1; if (talking < 0) talking = 0; const t = LEA.tiggy; if (t && t.say) t.say(talking > 0); }
async function sayWord(id, opt) {
  opt = opt || {};
  const w = wordById(id); if (!w) return;
  const rate = opt.slow ? S.settings.slowRate : S.settings.wordRate;
  mouth(true);
  let ok = false;
  if (S.settings.useRecorded && !w.custom && window.LEA_AUDIO) ok = await playFile(LEA_AUDIO.en(w.id), rate);
  if (!ok) await ttsSpeak(w.en, 'en', opt.slow ? 0.55 : 0.8);
  mouth(false);
}
async function sayRu(text) {
  mouth(true);
  const src = window.LEA_AUDIO && LEA_AUDIO.ru[text];
  let ok = false;
  if (src && S.settings.useRecorded) ok = await playFile(src, 1);
  if (!ok) await ttsSpeak(text, 'ru', 1);
  mouth(false);
}
async function sayName() { if (S.name && S.settings.sayName) { mouth(true); await ttsSpeak(S.name, 'ru', 1); mouth(false); } }
let praiseIdx = rnd(10);
async function sayPraise() {
  praiseIdx = (praiseIdx + 1 + rnd(3)) % 10;
  mouth(true);
  let ok = false;
  if (S.settings.useRecorded && window.LEA_AUDIO) ok = await playFile(LEA_AUDIO.praise[praiseIdx], 1);
  if (!ok) await ttsSpeak(D.PRAISE[praiseIdx], 'en', 0.9);
  mouth(false);
  return D.PRAISE[praiseIdx];
}
let seqToken = 0;
async function seq(items) {
  const my = ++seqToken;
  for (const it of items) {
    if (my !== seqToken) return;
    if (it.w) await sayWord(it.w, it);
    else if (it.ru) await sayRu(it.ru);
    else if (it.praise) await sayPraise();
    else if (it.name) await sayName();
    else if (it.pause) await sleep(it.pause);
  }
}
function stopSpeech() { seqToken++; try { if (curAudio) curAudio.pause(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} talking = 0; if (LEA.tiggy && LEA.tiggy.say) LEA.tiggy.say(false); }

/* ================= UI helpers ================= */
function burst(x, y, n) {
  const b = document.createElement('div'); b.className = 'burst'; b.style.left = x + 'px'; b.style.top = y + 'px';
  for (let i = 0; i < (n || 10); i++) {
    const s = document.createElement('i'); const a = Math.PI * 2 * i / (n || 10) + Math.random() * .4, r = 90 + Math.random() * 90;
    s.style.setProperty('--dx', Math.cos(a) * r + 'px'); s.style.setProperty('--dy', Math.sin(a) * r + 'px'); s.style.setProperty('--r', rnd(360) + 'deg');
    s.innerHTML = ART.ui('star'); b.appendChild(s);
  }
  document.body.appendChild(b); setTimeout(() => b.remove(), 1000);
}
function confetti(n) {
  const c = document.createElement('div'); c.className = 'confetti';
  const cols = ['#F28A2E', '#5FB7E8', '#8BD17C', '#FFD45C', '#C9B8F0', '#F7A8BC'];
  for (let i = 0; i < (S.settings.calm ? 40 : n || 90); i++) {
    const p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = pick(cols);
    p.style.animationDuration = (2.2 + Math.random() * 2.5) + 's'; p.style.animationDelay = Math.random() * 1.2 + 's'; c.appendChild(p);
  }
  document.body.appendChild(c); setTimeout(() => c.remove(), 6000);
}
function toast(t) { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); } el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2200); }
function mountTiggy(slot, state) {
  if (!slot) return null;
  slot.innerHTML = '';
  if (!window.Tiggy) { slot.innerHTML = ph('T'); return { set() {}, say() {} }; }
  const c = Tiggy.mount(slot); c.set(state || 'idle'); return c;
}
function setTiggy(state, ms) { const t = LEA.tiggy; if (!t) return; t.set(state); if (ms) { clearTimeout(t._t); t._t = setTimeout(() => t.set('idle'), ms); } }
function starRow(n, total) { let h = ''; for (let i = 0; i < total; i++) h += i < n ? ART.ui('star') : ART.ui('starEmpty'); return h; }
function modal(html, opts) {
  opts = opts || {};
  const ov = $('#overlay'); ov.innerHTML = '<div class="modal">' + html + '</div>'; ov.classList.add('on');
  return new Promise(res => {
    ov.onclick = e => {
      const b = e.target.closest('[data-v]');
      if (b) { sfx('tap'); ov.classList.remove('on'); ov.onclick = null; res(b.dataset.v); }
      else if (opts.dismiss && e.target === ov) { ov.classList.remove('on'); ov.onclick = null; res(null); }
    };
  });
}
function closeModal() { $('#overlay').classList.remove('on'); }

/* ================= ROUTER ================= */
let current = null; let screenCleanup = null;
const SCREENS = {};
function go(name, arg) {
  stopSpeech();
  const ov0 = document.getElementById('overlay'); if (ov0) { ov0.classList.remove('on'); ov0.onclick = null; }
  if (screenCleanup) { try { screenCleanup(); } catch (e) {} screenCleanup = null; }
  $$('.screen').forEach(s => s.classList.remove('on'));
  const el = $('#' + name); if (!el) return;
  el.classList.add('on'); current = name;
  const r = SCREENS[name](el, arg); if (typeof r === 'function') screenCleanup = r;
}
function topbar(title, opts) {
  opts = opts || {};
  return '<div class="topbar"><button class="iconbtn" data-go="' + (opts.back || 'home') + '" aria-label="Назад">' + ART.ui(opts.back && opts.back !== 'home' ? 'back' : 'home') + '</button>' +
    (title ? '<div class="title">' + esc(title) + '</div>' : '') + '<div class="spacer"></div>' + (opts.right || '') +
    '<div class="chip">' + ART.ui('star') + '<span>' + S.stars + '</span></div></div>';
}
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { sfx('tap'); go(g.dataset.go, g.dataset.arg); }
});

/* ================= HOME ================= */
function greetLine() {
  const h = new Date().getHours();
  return h < 12 ? 'Доброе утро' : h < 18 ? 'Привет' : 'Добрый вечер';
}
function todayDone() { return S.sessions.some(s => s.date === today() && s.completed && s.kind !== 'extra'); }
SCREENS.home = el => {
  touchDay();
  const st = dayStat(); const c = counts();
  const cur = S.current && S.current.v === 2 && S.current.date === today() && !S.current.finished ? S.current : null;
  const goal = batchSize();
  const starsNow = cur ? cur.stars : (todayDone() ? goal : 0);
  const nextIsl = cur ? cur.island : pickIsland(todayDone() ? 'extra' : 'main');
  const nextIslObj = D.ISLANDS.find(i => i.id === nextIsl);
  const lastIsl = Object.keys(S.islandsOpen).sort((a, b) => (S.islandsOpen[b] || '').localeCompare(S.islandsOpen[a] || ''))[0] || 'animals';
  const isl = D.ISLANDS.find(i => i.id === lastIsl) || D.ISLANDS[0];
  const nextSt = D.STICKERS.find(s => !S.stickers[s.id]);
  const bubble = todayDone() ? 'Ура, ' + (S.name || 'друг') + '! Сегодня ты уже молодец!' : greetLine() + ', ' + (S.name || 'друг') + '! Давай играть!';
  el.className = 'screen on bgsoft';
  el.innerHTML =
    '<div class="topbar"><div class="chip">' + ART.ui('star') + '<span>' + S.stars + '</span></div>' +
    '<div class="chip" style="color:#8A4B08">Уровень ' + playerLevel() + '</div>' +
    '<div class="chip" id="hWorld"><span style="width:3rem;height:3rem;display:inline-block">' + ART.word(isl.icon) + '</span>' + esc(isl.en) + '</div>' +
    '<div class="spacer"></div><div class="chip" style="font-size:2.2rem">' + esc(S.name || '') + '</div>' +
    '<button class="iconbtn parentlock" id="parentBtn" aria-label="Для родителей"><span class="ring"></span>' + ART.ui('parent') + '</button></div>' +
    '<div class="hero"><div class="bubble" id="hBubble">' + esc(bubble) + '</div><div class="tslot" id="homeTiggy"></div></div>' +
    '<div class="main">' +
      '<button class="startbtn" id="startBtn"><span class="shine"></span><span class="play">' + ART.ui('play') + '</span><span><div class="lbl">START<br>ADVENTURE</div>' +
      '<div class="starsrow">' + starRow(Math.min(starsNow, goal), goal) + '</div>' +
      '<div class="sub">' + (cur ? (cur.phase === 'check' ? 'Продолжим: проверка знакомых слов' : 'Продолжим! ' + starsNow + ' из ' + cur.learn.ids.length) : todayDone() ? (nextIslObj ? 'Ещё ' + goal + ' слов (' + esc(nextIslObj.en) + '): сначала проверка на 100%' : 'Все слова выучены!') : (nextIslObj ? 'Сегодня: ' + esc(nextIslObj.en) + ' · ' + goal + ' новых слов' : 'Повторение')) + '</div></span></button>' +
      '<div class="navgrid">' +
        navTile('map', 'MAP', 'map', '#DFF1FB') + navTile('games', 'GAMES', 'games', '#E3F5DA') + navTile('collection', 'COLLECTION', 'collection', '#EFE8FC') +
        navTile('grammar', 'GRAMMAR', 'grammar', '#ECE9FB') + navTile('progress', 'PROGRESS', 'progress', '#FFF4D2') + navTile('settings', 'SETTINGS', 'settings', '#FDE4EA') +
      '</div>' +
      '<div class="homeinfo">' +
        '<div class="infocard"><div class="art">' + (nextSt ? ART.sticker(nextSt.id) : ART.ui('trophy')) + '</div><div style="min-width:0"><div class="k">Следующая наклейка</div><div class="v">' + (nextSt ? esc(nextSt.why) : 'Все наклейки собраны!') + '</div></div></div>' +
        '<div class="infocard"><div class="art">' + ART.ui('trophy') + '</div><div><div class="k">Достижение дня</div><div class="v">' + dailyAchievement(st, c) + '</div></div></div>' +
      '</div>' +
    '</div>';
  LEA.tiggy = mountTiggy($('#homeTiggy', el), todayDone() ? 'happy' : 'idle');
  $('#startBtn', el).onclick = () => { sfx('tap'); startAdventure(); };
  $('#homeTiggy', el).onclick = () => { setTiggy(pick(['happy', 'dancing', 'curious']), 2500); seq([{ ru: 'Привет! Давай играть!' }, { name: 1 }]); };
  $('#hWorld', el).onclick = () => go('island', isl.id);
  parentHold($('#parentBtn', el));
  const t = setTimeout(() => {
    if (pendingStickers.length || pendingIslands.length) return showPending();
    seq(todayDone() ? [{ ru: 'Сегодня ты уже молодец! Можно поиграть в игры!' }] : [{ ru: 'Привет! Давай играть!' }, { name: 1 }, { pause: 300 }, { ru: 'Нажми на большую кнопку!' }]);
  }, 500);
  return () => clearTimeout(t);
};
function navTile(go, label, icon, bg) { return '<button class="navtile" data-go="' + go + '"><span class="ic" style="background:' + bg + '">' + ART.ui(icon) + '</span>' + label + '</button>'; }
function dailyAchievement(st, c) {
  if (todayDone()) return 'Занятие пройдено!';
  if (st.newWords) return 'Новых слов: ' + st.newWords;
  if (c.streak > 1) return 'Дней подряд: ' + c.streak;
  return 'Собери ' + batchSize() + ' звёзд';
}
function parentHold(btn) {
  let t0 = 0, raf = 0;
  const step = () => { const p = Math.min(100, (Date.now() - t0) / 30); btn.style.setProperty('--p', p); if (p >= 100) { end(); openParentGate(); } else raf = requestAnimationFrame(step); };
  const start = e => { e.preventDefault(); t0 = Date.now(); raf = requestAnimationFrame(step); };
  const end = () => { cancelAnimationFrame(raf); btn.style.setProperty('--p', 0); };
  btn.addEventListener('pointerdown', start); btn.addEventListener('pointerup', end); btn.addEventListener('pointerleave', end); btn.addEventListener('pointercancel', end);
  btn.addEventListener('click', () => { if (!t0 || Date.now() - t0 < 300) toast('Для родителей: удерживайте кнопку 3 секунды'); });
}
async function openParentGate() {
  const a = 6 + rnd(4), b = 5 + rnd(5), ans = a + b;
  let typed = '';
  const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(k => '<button data-k="' + k + '">' + k + '</button>').join('');
  const ov = $('#overlay');
  ov.innerHTML = '<div class="modal gate"><h2>Раздел для родителей</h2><p>Решите пример, чтобы войти</p><div class="q">' + a + ' + ' + b + ' = ?</div><div class="ans" id="gAns">&nbsp;</div><div class="keypad">' + keys + '</div><div class="row"><button class="btn ghost" data-x="c">Стереть</button><button class="btn ghost" data-x="close">Закрыть</button></div></div>';
  ov.classList.add('on');
  ov.onclick = e => {
    const k = e.target.closest('[data-k]'), x = e.target.closest('[data-x]');
    if (k) { typed += k.dataset.k; sfx('tap'); }
    if (x && x.dataset.x === 'c') typed = '';
    if (x && x.dataset.x === 'close') { ov.classList.remove('on'); ov.onclick = null; return; }
    $('#gAns').textContent = typed || ' ';
    if (typed.length >= String(ans).length) {
      if (+typed === ans) { ov.classList.remove('on'); ov.onclick = null; go('parent'); }
      else { typed = ''; $('#gAns').textContent = 'Неверно'; }
    }
  };
}

/* ================= DAILY ADVENTURE =================
   A lesson = (1) CHECK of old words, then (2) LEARN 10 different new words of one island.
   - main lesson (first of the day): the next new island (fruit → animals → colors …).
   - extra lesson (same day, optional): more new words, but only after the check is 100% (every old word
     found on the first try, no help). A missed check is repeated after a quick re-teach. */
function batchSize() { return Math.max(3, Math.min(10, S.settings.newPerDay | 0 || 10)); }
function checkIdsFor(kind) {
  const kn = known().map(w => w.id);
  if (!kn.length) return [];
  if (kn.length <= 20) return shuffle(kn);
  const t = today(), out = [];
  const add = id => { if (out.indexOf(id) < 0 && out.length < 20 && S.words[id] && !S.disabled[id]) out.push(id); };
  Object.keys(S.forceReview).forEach(add);
  kn.filter(id => S.words[id].introduced === t).forEach(add);           // everything learned today
  const last = S.sessions.filter(s => s.completed).slice(-1)[0];
  if (last && last.newWords) last.newWords.forEach(add);                 // the previous lesson
  weakWords().forEach(w => add(w.id));
  dueWords().forEach(w => add(w.id));
  return shuffle(out);
}
function buildSession(kind) {
  const island = pickIsland(kind);
  const learn = batchFor(island, batchSize());
  return { v: 2, date: today(), kind, island, phase: 'check',
    check: { ids: checkIdsFor(kind), idx: 0, res: {}, attempt: 1, passed: false },
    learn: { ids: learn, idx: 0, intro: true },
    stars: 0, firstTry: 0, mistakes: 0, start: Date.now(), times: [], calm: false, planDay: S.planDay };
}
function startAdventure() {
  touchDay();
  const c = S.current;
  if (c && c.v === 2 && c.date === today() && !c.finished) return go('session');
  const kind = todayDone() ? 'extra' : 'main';
  const s = buildSession(kind);
  if (!s.learn.ids.length && !s.check.ids.length) { toast('Все слова выучены! Можно играть в игры'); return; }
  S.current = s; save();
  go('session');
}
function distractorsFrom(id, n, poolIds) {
  const w = wordById(id);
  let pool = (poolIds || []).filter(x => x !== id && wordById(x) && wordById(x).en !== w.en && !S.disabled[x]);
  if (pool.length < n) {
    const more = islandWords(w.island).map(x => x.id).concat(known().map(x => x.id), enabledWords().filter(x => x.level === 1).map(x => x.id));
    more.forEach(x => { if (x !== id && pool.indexOf(x) < 0 && wordById(x).en !== w.en) pool.push(x); });
  }
  return shuffle(pool).slice(0, n);
}
function optionCount(phase) {
  const d = S.settings.difficulty, cur = S.current;
  if (cur && cur.calm) return 2;
  if (d === 'easy') return 3;
  if (d === 'hard') return 4;
  if (phase === 'learn' && known().length < 12) return 3;
  return 4;
}

SCREENS.session = el => {
  const cur = S.current; if (!cur || cur.v !== 2) { S.current = null; return go('home'); }
  el.innerHTML =
    '<button class="iconbtn" style="position:absolute;left:1.4rem;top:1.4rem" data-go="home" aria-label="Домой">' + ART.ui('home') + '</button>' +
    '<div class="sbar" id="sbar"></div>' +
    '<div class="stage" id="stage"></div>' +
    '<div class="side"><div class="tslot" id="sesTiggy"></div><button class="paw" id="pawBtn" aria-label="Помощь">' + ART.ui('paw') + '</button></div>';
  LEA.tiggy = mountTiggy($('#sesTiggy', el), 'idle');
  const bar = $('#sbar', el);
  const renderBar = popIdx => {
    if (cur.phase === 'check') {
      bar.innerHTML = '<span class="phase">' + ART.ui('check') + '</span>' + cur.check.ids.map((id, i) => {
        const r = cur.check.res[id];
        return '<span class="ck ' + (r === 1 ? 'ok' : r ? 'miss' : '') + (i === popIdx ? ' got' : '') + '">' + (r === 1 ? '✓' : r ? '•' : '') + '</span>';
      }).join('');
    } else {
      const n = cur.learn.ids.length;
      bar.innerHTML = Array.from({ length: n }, (_, i) => '<span class="st' + (i === popIdx ? ' got' : '') + '">' + (i < cur.stars ? ART.ui('star') : ART.ui('starEmpty')) + '</span>').join('');
    }
  };
  renderBar(-1);
  let alive = true, helpFn = null;
  const isAlive = () => alive;
  $('#pawBtn', el).onclick = () => { sfx('tap'); if (helpFn) helpFn(); };
  const stage = $('#stage', el);

  async function checkPhase() {
    const ch = cur.check;
    if (!ch.ids.length) { cur.phase = 'learn'; return true; }
    if (ch.idx === 0) { setTiggy('happy', 1500); await seq([{ ru: 'Сегодня повторяем знакомые слова!' }]); }
    while (alive && ch.idx < ch.ids.length) {
      const id = ch.ids[ch.idx];
      const res = await runFind({ id, read: ch.idx % 2 === 1 }, stage, isAlive, f => helpFn = f, known().map(w => w.id), 'check');
      if (!alive) return false;
      ch.res[id] = res.tries; if (res.tries > 1) cur.mistakes += res.tries - 1;
      const ds = dayStat(); if (res.tries === 1) ds.correct++; else ds.wrong += res.tries - 1;
      renderBar(ch.idx); ch.idx++; save();
    }
    const ok = ch.ids.filter(id => ch.res[id] === 1).length, total = ch.ids.length;
    if (ok === total) {
      ch.passed = true; sfx('win'); setTiggy('celebration', 2500); confetti(40);
      const p = seq([{ ru: 'Отлично!' }, { praise: true }]);
      const msg = cur.learn.ids.length ? 'Теперь новые слова!' : 'Все слова повторены!';
      await modal('<div class="tslot" id="mT"></div><h2>Проверка пройдена!</h2><p>' + ok + ' из ' + total + ' · ' + esc(msg) + '</p><div class="row"><button class="btn orange" data-v="go">' + ART.ui('play') + ' Дальше</button></div>');
      stopSpeech(); await p;
      cur.phase = 'learn'; save(); renderBar(-1);
      return true;
    }
    // not 100%: re-teach the missed words, then the whole check again
    setTiggy('helping');
    const p = seq([{ ru: 'Ничего страшного! Я помогу тебе!' }]);
    const v = await modal('<div class="tslot" id="mT"></div><h2>Почти! ' + ok + ' из ' + total + '</h2><p>Чтобы учить новые слова, нужно угадать все знакомые слова с первого раза. Давай повторим и попробуем ещё раз!</p>' +
      '<div class="row"><button class="btn ghost" data-v="home">' + ART.ui('home') + ' Потом</button><button class="btn orange" data-v="again">' + ART.ui('play') + ' Ещё раз</button></div>');
    stopSpeech(); await p;
    const missed = ch.ids.filter(id => ch.res[id] !== 1);
    ch.attempt++; ch.idx = 0; ch.res = {}; ch.ids = shuffle(ch.ids); save();
    if (v !== 'again') { go('home'); return false; }
    for (const id of missed) { if (!alive) return false; await reteach(id, stage); }
    renderBar(-1);
    return checkPhase();
  }

  async function learnPhase() {
    const L = cur.learn;
    if (!L.ids.length) return true;
    if (L.idx === 0 && L.intro && cur.island && !S.islandsOpen[cur.island]) {
      S.islandsOpen[cur.island] = today(); pendingIslands.push(cur.island); logEvent('island', cur.island); save();
      await showPending();
    }
    if (L.idx === 0 && L.intro) { setTiggy('happy', 1500); await seq([{ ru: 'Начинаем наше приключение!' }]); }
    while (alive && L.idx < L.ids.length) {
      const id = L.ids[L.idx];
      if (L.intro) { await runIntro({ id }, stage, isAlive); if (!alive) return false; L.intro = false; save(); }
      const res = await runFind({ id, isNew: true }, stage, isAlive, f => helpFn = f, D.islandSorted(cur.island || wordById(id).island), 'learn');
      if (!alive) return false;
      cur.stars++; if (res.tries === 1) cur.firstTry++; else cur.mistakes += res.tries - 1;
      cur.times.push(res.time);
      S.stars++; const ds = dayStat(); ds.stars++; if (res.tries === 1) ds.correct++; else ds.wrong += res.tries - 1;
      renderBar(cur.stars - 1); sfx('star');
      const sr = $$('.st', el)[cur.stars - 1]; if (sr) { const b = sr.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2, 8); }
      const n = L.ids.length;
      if (cur.stars === Math.ceil(n / 2) && n > 4) await seq([{ ru: 'Половина пути!' }]);
      else if (cur.stars === n - 1 && n > 3) await seq([{ ru: 'Ещё чуть-чуть!' }]);
      // tiredness: 3 of the last 4 words needed help, or the last 3 answers were very slow
      const recent = cur.times.slice(-3);
      const slow = recent.length === 3 && recent.every(t => t > 15000);
      L.hard = (L.hard || []).concat(res.tries > 1 ? 1 : 0).slice(-4);
      const hardRun = L.hard.filter(x => x).length >= 3;
      L.idx++; L.intro = true; save();
      if (!cur.calm && (slow || hardRun) && L.idx < n) { cur.calm = true; document.body.classList.add('calm'); await offerBreak(); if (!alive) return false; }
    }
    return true;
  }

  (async function run() {
    if (cur.phase === 'check') { const ok = await checkPhase(); if (!ok || !alive) return; }
    if (cur.check.ids.length && !cur.check.passed) return;
    const ok = await learnPhase(); if (!ok || !alive) return;
    finishSession();
  })();
  return () => { alive = false; document.body.classList.toggle('calm', !!S.settings.calm); };
};
async function reteach(id, stage) {
  const w = wordById(id); if (!w) return;
  stage.innerHTML = '<div class="intro"><div class="big"><div class="art">' + ART.word(id) + '</div></div><div class="row"><button class="speaker" id="rtS">' + ART.ui('speaker') + '</button><span class="word">' + esc(w.en) + '</span></div></div>';
  $('#rtS', stage).onclick = () => sayWord(id);
  setTiggy('pointing');
  await seq([{ ru: 'Послушай ещё раз!' }, { w: id }, { pause: 500 }, { w: id, slow: true }]);
  await sleep(500);
}
async function offerBreak() {
  setTiggy('helping');
  const p = seq([{ ru: 'Ты немного устал? Давай отдохнём и поиграем!' }]);
  const v = await modal('<div class="tslot" id="mT"></div><h2>Небольшой отдых?</h2><div class="row"><button class="btn green" data-v="game">' + ART.ui('games') + ' Игра</button><button class="btn orange" data-v="go">' + ART.ui('play') + ' Дальше</button></div>');
  stopSpeech(); await p;
  if (v === 'game') { S.current.resumeAfterGame = true; save(); openGame('memory', { calm: true, back: 'session' }); }
  else await seq([{ ru: 'Давай продолжим!' }]);
}
async function runIntro(task, stage, alive) {
  const w = wordById(task.id); if (!w) return;
  if (!S.words[w.id]) { introduce(w.id); dayStat().newWords++; save(); }
  stage.innerHTML = '<div class="intro"><span class="newtag">NEW WORD</span><div class="big"><div class="art">' + ART.word(w.id) + '</div></div>' +
    '<div class="row"><button class="speaker" id="iSpk">' + ART.ui('speaker') + '</button><span class="word">' + esc(w.en) + '</span><button class="speaker small" id="iSlow" style="background:#8BD17C;box-shadow:0 .5rem 0 #5FA352" aria-label="Медленно">' + ART.ui('sound') + '</button></div>' +
    '<button class="btn green" id="iNext" style="opacity:0;pointer-events:none">' + ART.ui('check') + ' Дальше</button></div>';
  setTiggy('pointing');
  const spk = $('#iSpk', stage);
  spk.onclick = async () => { sfx('tap'); spk.classList.add('playing'); setTiggy('listening'); await sayWord(w.id); spk.classList.remove('playing'); };
  $('#iSlow', stage).onclick = async () => { sfx('tap'); await sayWord(w.id, { slow: true }); };
  const items = [{ ru: 'Смотри! Новое слово!' }, { pause: 300 }];
  if (S.settings.translate && !w.phrase) items.push({ ru: 'Это' }, { tts: w.ru });
  items.push({ ru: 'По-английски' }, { pause: 200 }, { w: w.id }, { pause: 700 }, { w: w.id }, { pause: 700 }, { w: w.id, slow: true }, { pause: 400 }, { ru: 'Повтори вместе со мной!' }, { pause: 300 }, { w: w.id });
  for (const it of items) {
    if (!alive()) return;
    if (it.tts) { mouth(true); await ttsSpeak(it.tts, 'ru', 0.95); mouth(false); } else await seq([it]);
  }
  setTiggy('happy', 1500);
  const nx = $('#iNext', stage); nx.style.opacity = 1; nx.style.pointerEvents = 'auto';
  await new Promise(res => { nx.onclick = () => { sfx('tap'); res(); }; });
}
/* "Listen and Find" with gentle help. poolIds: where distractors come from. */
function runFind(task, stage, alive, setHelp, poolIds, phase) {
  return new Promise(async resolve => {
    const w = wordById(task.id);
    if (!w) return resolve({ tries: 1, time: 0 });
    const n = optionCount(phase);
    let opts = shuffle([w.id].concat(distractorsFrom(w.id, n - 1, poolIds)));
    const cls = opts.length <= 2 ? 'two' : opts.length === 3 ? 'three' : '';
    const showText = task.read || task.isNew;
    stage.innerHTML = '<div class="prompt"><button class="speaker" id="fSpk" aria-label="Послушать">' + ART.ui('speaker') + '</button>' + (showText ? '<span class="readword">' + esc(w.en) + '</span>' : '') + '</div>' +
      '<div class="choices">' + opts.map(id => '<button class="pcard ' + cls + '" data-id="' + id + '"><span class="art">' + ART.word(id) + '</span></button>').join('') + '</div>';
    let tries = 0, t0 = Date.now(), finished = false, helped = false;
    const spk = $('#fSpk', stage);
    spk.onclick = async () => { sfx('tap'); spk.classList.add('playing'); setTiggy('listening'); await sayWord(w.id, { slow: tries >= 2 }); spk.classList.remove('playing'); };
    let helpLevel = 0;
    const help = async () => {
      if (finished) return;
      helpLevel++; helped = true;
      setTiggy('helping');
      const wrongCards = $$('.pcard', stage).filter(c => c.dataset.id !== w.id && !c.classList.contains('gone') && !c.classList.contains('wrong'));
      if (helpLevel === 1 && wrongCards.length > 1) { wrongCards[0].classList.add('gone'); await seq([{ ru: 'Я помогу тебе!' }, { w: w.id, slow: true }]); }
      else { const r = $('.pcard[data-id="' + w.id + '"]', stage); if (r) r.classList.add('hint'); await seq([{ ru: 'Давай попробуем вместе!' }, { w: w.id, slow: true }]); }
    };
    setHelp(help);
    setTiggy('curious', 1200);
    if (task.read) seq([{ ru: 'Прочитай и выбери!' }]);
    else seq([{ ru: 'Найди' }, { w: w.id }, { pause: 350 }, { w: w.id }]);
    stage.querySelector('.choices').onclick = async e => {
      const c = e.target.closest('.pcard'); if (!c || finished || c.classList.contains('wrong') || c.classList.contains('gone')) return;
      tries++;
      if (c.dataset.id === w.id) {
        finished = true; stopSpeech(); sfx('correct'); c.classList.remove('hint'); c.classList.add('right'); setTiggy('happy', 1800);
        const b = c.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2, 12);
        const eff = helped ? Math.max(tries, 2) : tries;   // using help never counts as a first try
        recordAnswer(w.id, eff, phase === 'check' ? 'check' : 'lesson');
        const items = [{ w: w.id }, { pause: 150 }, { praise: true }];
        if (eff === 1 && Math.random() < .3) items.push({ name: 1 });
        await seq(items);
        await sleep(300);
        setHelp(null);
        resolve({ tries: eff, time: Date.now() - t0 });
      } else {
        sfx('wrong'); c.classList.add('wrong'); setTiggy('thinking', 1500);
        if (!S.settings.help) { await seq([{ ru: 'Попробуй ещё раз!' }, { w: w.id }]); return; }
        if (tries === 1) await seq([{ ru: 'Ничего страшного! Давай попробуем ещё раз!' }, { w: w.id }]);
        else if (tries === 2) { await seq([{ ru: 'Ничего страшного! Я помогу тебе!' }]); helpLevel = 0; await help(); }
        else { helpLevel = 1; await help(); }
        const pw = $('#pawBtn'); if (pw) { pw.classList.add('wiggle'); setTimeout(() => pw.classList.remove('wiggle'), 3000); }
      }
    };
  });
}
function finishSession() {
  const cur = S.current; if (!cur) return;
  cur.finished = true;
  const n = cur.learn.ids.length;
  const sess = { date: today(), kind: cur.kind, island: cur.island, completed: true, tasks: n, stars: cur.stars, firstTry: cur.firstTry, mistakes: cur.mistakes,
    newWords: cur.learn.ids.slice(), check: { count: cur.check.ids.length, attempts: cur.check.attempt, passed: cur.check.passed || !cur.check.ids.length },
    minutes: Math.round((Date.now() - cur.start) / 60000), planDay: cur.planDay, bonus: cur.kind === 'extra', reward: false };
  if (S.planDay <= D.PLAN.length && n) S.planDay++;
  sess.planAdvanced = S.planDay !== cur.planDay;
  const rewardToday = S.settings.rewardEnabled && (!S.settings.rewardOncePerDay || !S.sessions.some(s => s.date === today() && s.reward));
  sess.reward = rewardToday;
  if (rewardToday) S.rewards.push({ d: today(), type: 'youtube', minutes: S.settings.rewardMinutes });
  S.sessions.push(sess); dayStat().minutes += sess.minutes;
  S.current = null; checkStickers(); save(true);
  go('reward', sess);
}

/* ================= REWARD ================= */
SCREENS.reward = (el, sess) => {
  sess = sess || S.sessions[S.sessions.length - 1] || {};
  const goal = sess.tasks || S.settings.dailyGoal;
  el.innerHTML = '<div class="wrap"><div class="left"><div class="tslot" id="rwT"></div></div><div class="right">' +
    '<div class="trophy">' + ART.ui('trophy') + '</div><h1>Wow! You did it!</h1>' +
    '<div class="tenstars">' + Array.from({ length: goal }, (_, i) => '<span style="animation-delay:' + (i * .12) + 's">' + ART.ui('star') + '</span>').join('') + '</div>' +
    (sess.reward ? '<div class="yt"><div class="ytic"></div><div><b>Особая награда!</b><span>Отдай планшет ' + esc(S.settings.rewardWho) + ': он включит YouTube на ' + esc(minutesText(S.settings.rewardMinutes)) + '.</span></div></div>'
      : '<div class="msg" style="margin:2rem 0">Супер! Ещё одно занятие пройдено!</div>') +
    '<div class="row" style="display:flex;gap:1.4rem;justify-content:center;margin-top:1rem"><button class="btn ghost" data-go="games">' + ART.ui('games') + ' Игры</button><button class="btn lav" data-go="grammar">' + ART.ui('grammar') + ' Grammar</button><button class="btn orange" id="rwHome">' + ART.ui('home') + ' Домой</button></div>' +
    '</div></div>';
  LEA.tiggy = mountTiggy($('#rwT', el), 'celebration');
  sfx('win'); confetti(110);
  $('#rwHome', el).onclick = () => go('home');
  const items = [{ ru: 'Ура! Ты справился!' }, { name: 1 }, { pause: 300 }];
  if (sess.reward) items.push({ ru: 'Ты заработал особую награду!' }, { pause: 200 }, { ru: 'Теперь отдай планшет старшему брату!' }, { ru: 'Он включит тебе Ютуб на один час!' });
  const custom = sess.reward && (S.settings.rewardWho !== DEFAULT_SETTINGS.rewardWho || +S.settings.rewardMinutes !== 60);
  (async () => {
    if (custom) { await seq(items.slice(0, 4)); mouth(true); await ttsSpeak('Отдай планшет ' + S.settings.rewardWho + '. Тебе включат Ютуб на ' + minutesText(S.settings.rewardMinutes), 'ru'); mouth(false); }
    else await seq(items);
    await sleep(600);
    if (current === 'reward') showPending();
  })();
};
function minutesText(m) { m = +m; if (m === 60) return 'один час'; if (m === 30) return 'полчаса'; if (m % 60 === 0) return (m / 60) + ' часа'; return m + ' минут'; }

/* pending celebrations: new islands, new stickers */
async function showPending() {
  while (pendingIslands.length) {
    const id = pendingIslands.shift(); const isl = D.ISLANDS.find(i => i.id === id); if (!isl) continue;
    sfx('unlock'); confetti(60);
    const p = seq([{ ru: 'Новый остров открыт!' }]);
    await modal('<div class="rays"></div><div style="width:30rem;height:21rem;margin:0 auto">' + ART.island(id) + '</div><h2>' + esc(isl.en) + '</h2><p>' + esc(isl.ru) + '</p><div class="row"><button class="btn orange" data-v="ok">' + ART.ui('check') + ' Ура!</button></div>');
    stopSpeech(); await p;
  }
  while (pendingStickers.length) {
    const id = pendingStickers.shift(); const st = D.STICKERS.find(s => s.id === id); if (!st) continue;
    sfx('sticker'); confetti(60);
    const p = seq([{ ru: 'Ты получил новую наклейку!' }]);
    await modal('<div class="rays"></div><div class="stickerbig">' + ART.sticker(id) + '</div><h2>' + esc(st.en) + '</h2><p>Наклейка ' + esc(st.why) + '</p><div class="row"><button class="btn orange" data-v="ok">' + ART.ui('check') + ' Ура!</button></div>');
    stopSpeech(); await p;
  }
  save();
}

/* ================= MAP ================= */
function islandPos(i) {
  const x = 12 + i * 12; const y = (i % 2 === 0) ? 22 : 44; return { x, y };
}
SCREENS.map = el => {
  const open = openIslands();
  const lastOpen = D.ISLANDS.reduce((a, isl, i) => islandState(isl.id) !== 'locked' ? i : a, 0);
  let path = '';
  D.ISLANDS.forEach((isl, i) => { const p = islandPos(i); path += (i ? ' S ' + (p.x - 6) + ' ' + (p.y + (i % 2 ? -14 : 14)) + ' ' : 'M ') + p.x + ' ' + p.y; });
  el.innerHTML = '<div class="scroller" id="mapScroll"><div class="world"><div class="waves"></div>' +
    '<div class="cloudfx" style="top:6rem;animation-delay:-10s"></div><div class="cloudfx" style="top:48rem;animation-delay:-35s;width:24rem"></div>' +
    '<svg class="path" viewBox="0 0 205 62.5" preserveAspectRatio="none"><path d="' + path + '" fill="none" stroke="#fff" stroke-width=".7" stroke-dasharray="1.6 1.6" stroke-linecap="round" opacity=".9"/></svg>' +
    D.ISLANDS.map((isl, i) => {
      const p = islandPos(i), st = islandState(isl.id), pr = Math.round(islandProgress(isl.id) * 100);
      const fresh = S.islandsOpen[isl.id] === today();
      return '<button class="isle ' + st + (fresh ? ' fresh' : '') + '" data-isl="' + isl.id + '" style="left:' + p.x + 'rem;top:' + p.y + 'rem">' +
        '<div class="art">' + ART.island(isl.id) + '</div>' +
        (st === 'locked' ? '<div class="cloud"></div><div class="lock">' + ART.ui('lock') + '</div>' : '') +
        (st === 'done' ? '<div class="crown">' + ART.word('crown') + '</div>' : '') +
        (st === 'open' ? '<svg class="prog" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="#fff"/><circle cx="18" cy="18" r="12" fill="none" stroke="#EEE3D6" stroke-width="5"/><circle cx="18" cy="18" r="12" fill="none" stroke="#5DBB63" stroke-width="5" stroke-dasharray="' + (pr * 0.754).toFixed(1) + ' 80" transform="rotate(-90 18 18)" stroke-linecap="round"/></svg>' : '') +
        '<div class="name">' + esc(isl.en) + '</div></button>';
    }).join('') +
    '<div class="mapTiggy" id="mapTiggy" style="left:' + islandPos(lastOpen).x + 'rem;top:' + (islandPos(lastOpen).y - 5) + 'rem"></div>' +
    '</div></div>' + topbar('', { right: '<button class="chip" data-go="grammar">' + ART.ui('grammar') + ' Grammar Land</button><div class="chip">' + open.length + ' / ' + D.ISLANDS.length + '</div>' });
  LEA.tiggy = mountTiggy($('#mapTiggy', el), 'pointing');
  const sc = $('#mapScroll', el);
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  sc.scrollLeft = Math.max(0, (islandPos(lastOpen).x - 40) * rem);
  sc.onclick = async e => {
    const b = e.target.closest('[data-isl]'); if (!b) return;
    sfx('tap');
    const id = b.dataset.isl;
    if (islandState(id) === 'locked') { b.animate && b.animate([{ transform: 'translate(-50%,-50%) rotate(-4deg)' }, { transform: 'translate(-50%,-50%) rotate(4deg)' }, { transform: 'translate(-50%,-50%)' }], { duration: 400 }); setTiggy('thinking', 2500); seq([{ ru: 'Этот остров пока закрыт. Учи новые слова, и он откроется!' }]); }
    else go('island', id);
  };
  setTimeout(() => seq([{ ru: 'Выбери остров!' }]), 400);
  if (pendingIslands.length) setTimeout(showPending, 900);
};

/* ================= ISLAND ================= */
SCREENS.island = (el, iid) => {
  const isl = D.ISLANDS.find(i => i.id === iid) || D.ISLANDS[0];
  const ws = islandWords(isl.id); const kn = ws.filter(w => S.words[w.id]);
  el.style.background = 'linear-gradient(180deg,' + isl.bg + ' 0%, #FFF8EF 100%)';
  el.innerHTML = topbar('', { back: 'map' }) +
    '<div class="head" style="background:' + isl.bg + '"><div class="art">' + ART.island(isl.id) + '</div><div style="flex:1"><div class="nm">' + esc(isl.en) + '</div><div class="ru">' + esc(isl.ru) + ' · ' + kn.length + ' / ' + ws.length + '</div><div class="pbar"><i style="width:' + Math.round(100 * kn.length / Math.max(1, ws.length)) + '%"></i></div></div>' +
    '<button class="btn orange" id="islPlay"' + (kn.length < 2 ? ' disabled style="opacity:.5"' : '') + '>' + ART.ui('play') + ' Играть</button>' +
    '<button class="btn lav" id="islWorld"' + (kn.length < 2 ? ' disabled style="opacity:.5"' : '') + '>' + ART.ui('map') + ' Найди</button></div>' +
    '<div class="words">' + ws.map(w => { const r = S.words[w.id]; return '<button class="wcard ' + (r ? '' : 'unknown') + '" data-w="' + w.id + '"><span class="art">' + ART.word(w.id) + '</span><span class="en">' + esc(r ? w.en : '???') + '</span>' + (r && r.status === 'mastered' ? '<span class="badge">' + ART.ui('star').replace('<svg', '<svg style="width:2rem;height:2rem;display:inline"') + '</span>' : '') + '</button>'; }).join('') + '</div>';
  $('.words', el).onclick = e => {
    const c = e.target.closest('[data-w]'); if (!c) return;
    if (S.words[c.dataset.w]) { sfx('tap'); c.animate && c.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 400 }); sayWord(c.dataset.w); }
    else { sfx('wrong'); seq([{ ru: 'Сначала выучим несколько слов!' }]); }
  };
  if (kn.length >= 2) {
    $('#islPlay', el).onclick = () => openGame('listen', { island: isl.id, back: 'island', backArg: isl.id });
    $('#islWorld', el).onclick = () => openGame(isl.id === 'animals' ? 'animal' : 'world', { island: isl.id, back: 'island', backArg: isl.id });
  }
};

/* ================= GAMES ================= */
SCREENS.games = el => {
  el.className = 'screen on bgsoft';
  const rec = (D.PLAN[S.planDay - 1] || D.PLAN[D.PLAN.length - 1]).games;
  el.innerHTML = topbar('GAMES') + '<div class="grid">' + D.GAMES.map((g, i) =>
    '<button class="gtile" data-g="' + g.id + '" style="background:' + g.color + '"><span class="num">' + (i + 1) + '</span>' + (rec.indexOf(g.id) >= 0 ? '<span class="rec">★ сегодня</span>' : '') + '<span class="ic">' + ART.word(g.icon) + '</span><span class="n">' + esc(g.en) + '</span></button>').join('') + '</div>';
  $('.grid', el).onclick = e => { const b = e.target.closest('[data-g]'); if (b) { sfx('tap'); openGame(b.dataset.g, { back: 'games' }); } };
  setTimeout(() => seq([{ ru: 'Выбери игру!' }]), 300);
};
let gameArgs = null;
function openGame(id, args) { gameArgs = Object.assign({ id }, args || {}); go('gamehost'); }
function gamePool(island) {
  let pool = known().filter(w => !island || w.island === island);
  if (pool.length < 4) {
    const first = island || pickIsland('main') || 'school';
    const extra = enabledWords().filter(w => w.island === first).concat(enabledWords().filter(w => w.island === 'school'));
    extra.forEach(w => { if (pool.length < 8 && pool.indexOf(w) < 0) pool.push(w); });
  }
  return pool;
}
SCREENS.gamehost = el => {
  const a = gameArgs || { id: 'listen' };
  const meta = D.GAMES.find(g => g.id === a.id) || D.GAMES[0];
  el.style.background = 'linear-gradient(180deg,' + meta.color + '33 0%, #FFF8EF 70%)';
  el.innerHTML = topbar(meta.en, { back: a.back || 'games' }).replace('data-go="' + (a.back || 'games') + '"', 'data-go="' + (a.back || 'games') + '"' + (a.backArg ? ' data-arg="' + esc(a.backArg) + '"' : '')) +
    '<div class="game-stage" id="gstage"></div><div class="gtig tslot" id="gT"></div>';
  LEA.tiggy = mountTiggy($('#gT', el), 'happy');
  const cleanups = [];
  let finished = false;
  const lv = S.settings.difficulty === 'easy' ? 1 : S.settings.difficulty === 'hard' ? 3 : Math.min(3, 1 + Math.floor(known().length / 20));
  const ctx = {
    root: $('#gstage', el), pool: gamePool(a.island), all: enabledWords(), island: a.island || null,
    level: a.calm ? 1 : lv, calm: !!(a.calm || S.settings.calm),
    art: id => ART.word(id), say: (id, o) => sayWord(id, o), sayRu: t => sayRu(t), seq: items => seq(items), sfx: n => sfx(n), tiggy: (s) => setTiggy(s, 2000),
    correct: async (id, firstTry) => { if (S.words[id]) recordAnswer(id, firstTry ? 1 : 2, 'game:' + a.id); const ds = dayStat(); if (firstTry) ds.correct++; setTiggy('happy', 1500); },
    wrong: async (id) => { const ds = dayStat(); ds.wrong++; setTiggy('thinking', 1500); },
    done: res => { if (finished) return; finished = true; gameFinished(a, res || {}); },
    onExit: fn => cleanups.push(fn)
  };
  const G = window.LEA_GAMES && LEA_GAMES[a.id];
  if (!G) { ctx.root.innerHTML = '<div style="display:grid;place-items:center;height:100%;font-size:3rem">Игра загружается…</div>'; }
  else { try { G.start(ctx); } catch (e) { console.error(e); ctx.root.innerHTML = '<div style="padding:4rem;font-size:2.4rem">Ой! Игра не запустилась.</div>'; } }
  return () => { cleanups.forEach(f => { try { f(); } catch (e) {} }); stopSpeech(); };
};
async function gameFinished(a, res) {
  S.games.played++; if (res.won !== false) S.games.won++; S.games.byId[a.id] = (S.games.byId[a.id] || 0) + 1; dayStat().games++;
  logEvent('game', a.id); checkStickers(); save();
  setTiggy('celebration'); sfx('win'); confetti(70);
  const p = seq([{ ru: 'Игра пройдена!' }, { praise: true }]);
  const resume = a.back === 'session' && S.current && S.current.resumeAfterGame;
  const v = await modal('<div class="tslot" id="mT"></div><h2>Игра пройдена!</h2>' + (res.total ? '<p>' + starRow(Math.min(res.score || res.total, 10), Math.min(res.total, 10)).replace(/<svg/g, '<svg style="width:3.4rem;height:3.4rem;display:inline-block"') + '</p>' : '') +
    '<div class="row">' + (resume ? '<button class="btn orange" data-v="session">' + ART.ui('play') + ' Продолжим занятие</button>' :
      '<button class="btn green" data-v="again">' + ART.ui('play') + ' Ещё раз</button><button class="btn ghost" data-v="games">' + ART.ui('games') + ' Игры</button><button class="btn orange" data-v="home">' + ART.ui('home') + '</button>') + '</div>');
  const mt = $('#mT'); if (mt) mountTiggy(mt, 'celebration');
  stopSpeech(); await p;
  if (pendingStickers.length) await showPending();
  if (v === 'session') { S.current.resumeAfterGame = false; save(); go('session'); }
  else if (v === 'again') openGame(a.id, a);
  else if (v === 'games') go('games');
  else go('home');
}

/* ================= COLLECTION ================= */
SCREENS.collection = el => {
  const got = D.STICKERS.filter(s => S.stickers[s.id]).length;
  el.innerHTML = topbar('COLLECTION', { right: '<div class="chip">' + got + ' / ' + D.STICKERS.length + '</div>' }) + '<div class="album">' + D.STICKERS.map(s => {
    const has = !!S.stickers[s.id], isNew = has && !S.seenStickers[s.id];
    return '<button class="stk ' + (has ? '' : 'locked') + (isNew ? ' new' : '') + '" data-s="' + s.id + '"><span class="art">' + ART.sticker(s.id) + '</span><span class="n">' + (has ? esc(s.en) : '?') + '</span></button>';
  }).join('') + '</div>';
  D.STICKERS.forEach(s => { if (S.stickers[s.id]) S.seenStickers[s.id] = 1; }); save();
  $('.album', el).onclick = async e => {
    const b = e.target.closest('[data-s]'); if (!b) return; sfx('tap');
    const st = D.STICKERS.find(s => s.id === b.dataset.s); const has = !!S.stickers[st.id];
    if (has) { setTiggy('happy', 2000); mouth(true); ttsSpeak(st.en, 'en', 0.8).then(() => mouth(false)); }
    await modal('<div class="stickerbig"' + (has ? '' : ' style="filter:brightness(0) opacity(.15)"') + '>' + ART.sticker(st.id) + '</div><h2>' + (has ? esc(st.en) : 'Пока секрет') + '</h2><p>' + (has ? 'Получена ' : 'Получишь ') + esc(st.why) + (has ? ' · ' + esc(S.stickers[st.id]) : '') + '</p><div class="row"><button class="btn orange" data-v="ok">' + ART.ui('check') + '</button></div>', { dismiss: true });
  };
  setTimeout(() => seq([{ ru: 'Это твоя коллекция наклеек!' }]), 300);
};

/* ================= PROGRESS (child) ================= */
SCREENS.progress = el => {
  const kn = known(); const c = counts();
  const t = today();
  // calendar: last 28 days
  const cal = []; for (let i = 27; i >= 0; i--) { const d = addDays(t, -i); const done = S.sessions.some(s => s.date === d && s.completed); cal.push('<div class="' + (done ? 'done' : '') + (i === 0 ? ' today' : '') + '">' + (done ? ART.ui('star') : +d.slice(8)) + '</div>'); }
  const recent = kn.slice().sort((a, b) => S.words[b.id].introduced.localeCompare(S.words[a.id].introduced)).slice(0, 24);
  el.innerHTML = topbar('PROGRESS') + '<div class="pwrap">' +
    '<div class="pcardx"><h3>' + ART.ui('star') + ' Звёзды</h3><div class="bignum">' + S.stars + '</div><div class="jar" style="margin-top:1rem">' + Array.from({ length: Math.min(S.stars, 60) }, () => ART.ui('star')).join('') + '</div></div>' +
    '<div class="pcardx"><h3>' + ART.ui('collection') + ' Слова</h3><div style="display:flex;align-items:baseline;gap:1.4rem"><div class="bignum">' + kn.length + '</div><div style="font-size:2rem;color:var(--mute)">' + ART.ui('star').replace('<svg', '<svg style="width:2.4rem;height:2.4rem;display:inline"') + ' ' + c.mastered + '</div></div><div class="wordcloud" style="margin-top:1rem">' + recent.map(w => '<button class="w" data-w="' + w.id + '">' + ART.word(w.id) + '</button>').join('') + '</div></div>' +
    '<div class="pcardx"><h3>' + ART.ui('trophy') + ' Уровень</h3><div class="lvl"><div class="medal">' + playerLevel() + '</div><div style="font-size:2rem">' + ART.ui('collection').replace('<svg', '<svg style="width:3rem;height:3rem;display:inline"') + ' ' + Object.keys(S.stickers).length + ' / ' + D.STICKERS.length + '<br>' + ART.ui('progress').replace('<svg', '<svg style="width:3rem;height:3rem;display:inline"') + ' ' + c.sessions + '</div></div></div>' +
    '<div class="pcardx" style="grid-column:span 2"><h3>' + ART.ui('map') + ' Острова</h3><div class="islerings">' + D.ISLANDS.map(i => { const p = islandProgress(i.id), st = islandState(i.id); return '<div class="ir"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="' + (st === 'locked' ? '#F1EAE2' : i.bg) + '"/><circle cx="20" cy="20" r="16" fill="none" stroke="#EEE3D6" stroke-width="4"/><circle cx="20" cy="20" r="16" fill="none" stroke="' + i.color + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + (p * 100.5).toFixed(1) + ' 101" transform="rotate(-90 20 20)"/></svg><div style="width:4.4rem;height:4.4rem;margin-top:-5.6rem;margin-bottom:1rem;' + (st === 'locked' ? 'filter:grayscale(1);opacity:.4' : '') + '">' + ART.word(i.icon) + '</div></div>'; }).join('') + '</div></div>' +
    '<div class="pcardx"><h3>' + ART.ui('progress') + ' Календарь</h3><div class="cal">' + cal.join('') + '</div></div>' +
    '</div>';
  $('.wordcloud', el).onclick = e => { const b = e.target.closest('[data-w]'); if (b) sayWord(b.dataset.w); };
  setTimeout(() => seq([{ ru: 'Смотри, как много ты уже знаешь!' }]), 300);
};

/* ================= SETTINGS (child) ================= */
SCREENS.settings = el => {
  const s = S.settings;
  const tile = (id, icon, label, on, bg) => '<button class="stile" id="' + id + '"><span class="ic" style="background:' + bg + '">' + ART.ui(icon) + '</span>' + label + (on == null ? '' : '<span class="toggle ' + (on ? 'on' : '') + '"></span>') + '</button>';
  el.innerHTML = topbar('SETTINGS') + '<div class="sgrid">' +
    tile('sSound', s.sounds ? 'sound' : 'soundOff', 'Звуки', s.sounds, '#DFF1FB') +
    tile('sVoice', 'speaker', 'Голос', s.voiceOn, '#E3F5DA') +
    tile('sSlow', 'ear', s.wordRate < 0.85 ? 'Медленно' : 'Обычно', s.wordRate < 0.85, '#FFF4D2') +
    tile('sCalm', 'paw', 'Спокойный режим', s.calm, '#EFE8FC') +
    tile('sTour', 'play', 'Экскурсия с Лулу', null, '#FDE4EA') +
    tile('sParent', 'parent', 'Для родителей', null, '#F1EAE2') + '</div>';
  const t = (id, fn) => $('#' + id, el).onclick = () => { sfx('tap'); fn(); save(); go('settings'); };
  t('sSound', () => s.sounds = !s.sounds);
  t('sVoice', () => s.voiceOn = !s.voiceOn);
  t('sSlow', () => s.wordRate = s.wordRate < 0.85 ? 0.9 : 0.75);
  t('sCalm', () => { s.calm = !s.calm; document.body.classList.toggle('calm', s.calm); });
  $('#sTour', el).onclick = () => { sfx('tap'); go('home'); setTimeout(runTour, 500); };
  parentHold($('#sParent', el));
};

/* ================= ONBOARDING + TOUR ================= */
SCREENS.onboard = el => {
  el.innerHTML = '<div class="ob"><div class="tslot" id="obT"></div><div class="form"><div class="logo">LITTLE ENGLISH A1</div>' +
    '<div class="bubble" id="obB">Привет! Я Лулу! Как тебя зовут?</div>' +
    '<input id="obName" maxlength="20" placeholder="Имя ребёнка" autocomplete="off">' +
    '<div class="hint">Имя вводит взрослый или старший брат</div>' +
    '<button class="btn orange" id="obGo" style="width:100%">' + ART.ui('check') + ' Готово</button></div></div>';
  LEA.tiggy = mountTiggy($('#obT', el), 'curious');
  let greeted = false;
  const greet = () => { if (greeted) return; greeted = true; setTiggy('happy', 1600); seq([{ ru: 'Привет! Я Лулу! Как тебя зовут?' }]); };
  el.addEventListener('pointerdown', greet, { once: true });
  $('#obGo', el).onclick = async () => {
    const v = $('#obName', el).value.trim();
    if (!v) { $('#obName', el).focus(); setTiggy('curious', 1500); return; }
    S.name = v.slice(0, 20); save(true); sfx('win');
    setTiggy('celebration'); await seq([{ name: 1 }, { pause: 200 }]);
    go('home'); setTimeout(runTour, 700);
  };
};
async function runTour() {
  const tour = $('#tour'); tour.classList.add('on');
  tour.innerHTML = '<div class="hole" id="tHole"></div><div class="demo" id="tDemo"></div><div class="panel" id="tPanel"><div class="tslot" id="tT"></div><div class="bubble" id="tB"></div></div>' +
    '<button class="btn ghost skip" id="tSkip">Пропустить</button><div class="ctrl"><button class="btn orange" id="tNext">' + ART.ui('play') + '</button></div>';
  const tc = mountTiggy($('#tT'), 'pointing'); const prevT = LEA.tiggy; LEA.tiggy = tc;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const hole = $('#tHole'), panel = $('#tPanel'), demo = $('#tDemo');
  const place = (sel, pad) => {
    const e = sel && $(sel);
    if (!e) { hole.style.cssText = 'left:50%;top:50%;width:0;height:0'; return null; }
    const r = e.getBoundingClientRect(); pad = pad || 12;
    hole.style.cssText = 'left:' + (r.left - pad) + 'px;top:' + (r.top - pad) + 'px;width:' + (r.width + pad * 2) + 'px;height:' + (r.height + pad * 2) + 'px';
    return r;
  };
  const demoCards = () => '<button class="speaker" id="dSpk">' + ART.ui('speaker') + '</button>' + ['apple', 'cat', 'ball'].map(id => '<span class="pcard" data-id="' + id + '"><span class="art">' + ART.word(id) + '</span></span>').join('');
  const steps = [
    { sel: null, lines: ['Добро пожаловать в наше английское приключение!', 'Здесь мы учим английский и играем!'], t: 'Добро пожаловать в наше английское приключение! Здесь мы учим английский и играем!', st: 'happy' },
    { sel: '[data-go="map"]', lines: ['Смотри! Мы можем путешествовать по разным островам!'], t: 'Смотри! Мы можем путешествовать по разным островам!', st: 'pointing' },
    { demo: true, sel: '#dSpk', lines: ['Нажми сюда, чтобы услышать слово!'], t: 'Нажми сюда, чтобы услышать слово!', st: 'listening', after: () => sayWord('apple') },
    { demo: true, sel: '#tDemo', lines: ['Послушай и найди картинку!'], t: 'Послушай и найди картинку!', st: 'curious', after: async () => { await seq([{ ru: 'Найди' }, { w: 'apple' }]); const c = $('#tDemo .pcard[data-id="apple"]'); if (c) c.classList.add('right'); sfx('correct'); } },
    { paw: true, lines: ['Если нужна помощь, нажми на мою лапку!'], t: 'Если нужна помощь, нажми на мою лапку!', st: 'helping' },
    { sel: '#startBtn .starsrow', lines: ['Давай соберём десять звёзд!'], t: 'Давай соберём десять звёзд!', st: 'happy' },
    { sel: '.homeinfo', lines: ['Когда закончишь, получишь особую награду!'], t: 'Когда закончишь, получишь особую награду!', st: 'celebration' },
    { sel: '#startBtn', lines: ['Начинаем наше приключение!'], t: 'Начинаем наше приключение!', st: 'dancing' }
  ];
  let i = 0, stop = false;
  const end = () => { stop = true; stopSpeech(); tour.classList.remove('on'); tour.innerHTML = ''; S.tourDone = true; save(); LEA.tiggy = prevT; if (current === 'home') go('home'); };
  $('#tSkip').onclick = end;
  const show = async () => {
    if (stop) return;
    const s = steps[i];
    stopSpeech();
    demo.classList.toggle('on', !!s.demo); if (s.demo) { demo.innerHTML = demoCards(); demo.style.cssText = 'left:50%;top:40%;transform:translate(-50%,-50%)'; }
    if (s.paw) { demo.classList.add('on'); demo.innerHTML = '<button class="paw" id="dPaw">' + ART.ui('paw') + '</button>'; demo.style.cssText = 'left:50%;top:40%;transform:translate(-50%,-50%)'; }
    await sleep(30);
    const r = place(s.paw ? '#dPaw' : s.sel);
    // put the panel where it does not cover the highlighted item
    const W = innerWidth, H = innerHeight;
    if (r && r.top > H * 0.45) panel.style.cssText = 'left:3rem;top:3rem;flex-direction:row-reverse;align-items:flex-start';
    else panel.style.cssText = 'left:3rem;bottom:2rem';
    $('#tB').textContent = s.t; tc.set(s.st);
    $('#tNext').innerHTML = i === steps.length - 1 ? ART.ui('check') : ART.ui('play');
    const items = []; s.lines.forEach(l => items.push({ ru: l }));
    await seq(items);
    if (!stop && s.after) await s.after();
  };
  $('#tNext').onclick = () => { sfx('tap'); i++; if (i >= steps.length) end(); else show(); };
  tour.addEventListener('click', e => { const sp = e.target.closest('#dSpk'); if (sp) sayWord('apple'); const pc = e.target.closest('#tDemo .pcard'); if (pc) sayWord(pc.dataset.id); });
  show();
}

/* ================= GRAMMAR LAND ================= */
const GD = () => window.LEA_GRAMMAR_DATA || { sections: [], audio: [] };
const SECTION_NEED = { bridge: 1, sentences: 2, grammar: 3, dialogues: 5 };   // completed lessons needed
function lessonsDone() { return S.sessions.filter(s => s.completed).length; }
function sectionOpen(sid) { return S.settings.grammarAll || lessonsDone() >= (SECTION_NEED[sid] || 0); }
function unitRec(uid) { if (!S.grammar) S.grammar = {}; return S.grammar[uid]; }
function unitOpen(sec, i) { return sectionOpen(sec.id) && (i === 0 || S.settings.grammarAll || !!unitRec(sec.units[i - 1].id)); }
function unitStars(uid) { const r = unitRec(uid); if (!r) return 0; return r.best >= 0.95 ? 3 : r.best >= 0.7 ? 2 : 1; }
let gAudioText = null;
function grText(id) { if (!gAudioText) { gAudioText = {}; GD().audio.forEach(a => gAudioText[a.id] = a.text); } return gAudioText[id] || ''; }
async function sayLine(id, opt) {
  mouth(true);
  let ok = false;
  if (S.settings.useRecorded && window.LEA_AUDIO && LEA_AUDIO.gr) ok = await playFile(LEA_AUDIO.gr(id), (opt && opt.slow) ? S.settings.slowRate : 1);
  if (!ok) await ttsSpeak(grText(id), 'en', (opt && opt.slow) ? 0.6 : 0.85);
  mouth(false);
}
SCREENS.grammar = el => {
  const secs = GD().sections;
  el.innerHTML = topbar('GRAMMAR LAND') + '<div class="gland">' + secs.map(sec => {
    const open = sectionOpen(sec.id), need = SECTION_NEED[sec.id] || 0;
    const done = sec.units.filter(u => unitRec(u.id)).length;
    return '<div class="gsec ' + (open ? '' : 'closed') + '"><div class="gh" style="background:' + sec.color + '"><span class="ic">' + ART.ui(sec.icon) + '</span><div><b>' + esc(sec.en) + '</b><span>' + esc(sec.ru) + ' · ' + done + '/' + sec.units.length + '</span></div></div>' +
      (open ? '' : '<div class="lockmsg">Откроется после ' + need + ' ' + (need === 1 ? 'занятия' : 'занятий') + ' со словами</div>') +
      '<div class="units">' + sec.units.map((u, i) => {
        const op = unitOpen(sec, i), st = unitStars(u.id);
        return '<button class="gunit ' + (op ? '' : 'locked') + '" data-s="' + sec.id + '" data-u="' + u.id + '"><span class="n" style="background:' + sec.color + '">' + (op ? i + 1 : '🔒') + '</span><span class="t">' + esc(u.en || u.ru) + '<small>' + esc(u.ru) + '</small></span><span class="st">' + (st ? starRow(st, 3) : '') + '</span></button>';
      }).join('') + '</div></div>';
  }).join('') + '</div>';
  $('.gland', el).onclick = e => {
    const b = e.target.closest('[data-u]'); if (!b) return;
    sfx('tap');
    if (b.classList.contains('locked')) { setTiggy && null; seq([{ ru: 'Сначала выучим несколько слов!' }]); return; }
    openGrammar(b.dataset.s, b.dataset.u);
  };
  setTimeout(() => seq([{ ru: 'Добро пожаловать в страну грамматики!' }]), 300);
};
let grArgs = null;
function openGrammar(sid, uid) { grArgs = { sid, uid }; go('grammarhost'); }
SCREENS.grammarhost = el => {
  const a = grArgs; const sec = GD().sections.find(s => s.id === a.sid); if (!sec) return go('grammar');
  const unit = sec.units.find(u => u.id === a.uid);
  el.style.background = 'linear-gradient(180deg,' + sec.color + '33 0%, #FFF8EF 70%)';
  el.innerHTML = topbar(sec.en + ' · ' + (unit.en || unit.ru), { back: 'grammar' }) + '<div class="gr-stage-wrap"><div class="game-stage" id="grstage" style="position:absolute;inset:0"></div></div><div class="gtig tslot" id="grT"></div>';
  LEA.tiggy = mountTiggy($('#grT', el), 'happy');
  const cleanups = []; let finished = false, first = 0, total = 0;
  const ctx = {
    root: $('#grstage', el), pool: known(), all: enabledWords(), island: null, level: 2, calm: !!S.settings.calm,
    art: id => ART.word(id), say: (id, o) => sayWord(id, o), sayRu: t => sayRu(t), seq: items => seq(items), sfx: n => sfx(n), tiggy: s => setTiggy(s, 2000),
    line: (id, o) => sayLine(id, o), textOf: id => grText(id),
    correct: async (id, firstTry) => { total++; if (firstTry) first++; const ds = dayStat(); if (firstTry) ds.correct++; setTiggy('happy', 1500); },
    wrong: async () => { dayStat().wrong++; setTiggy('thinking', 1500); },
    done: res => { if (finished) return; finished = true; grammarFinished(sec, unit, res || {}, first, total); },
    onExit: fn => cleanups.push(fn)
  };
  try { if (!window.LEA_GRAMMAR) throw new Error('grammar.js not loaded'); LEA_GRAMMAR.start(sec.id, unit.id, ctx); }
  catch (e) { console.error(e); ctx.root.innerHTML = '<div style="padding:4rem;font-size:2.4rem">Ой! Раздел не запустился.</div>'; }
  return () => { cleanups.forEach(f => { try { f(); } catch (e) {} }); stopSpeech(); };
};
async function grammarFinished(sec, unit, res, first, total) {
  const score = res.total ? (res.score || 0) / res.total : (total ? first / total : 1);
  if (!S.grammar) S.grammar = {};
  const prev = S.grammar[unit.id];
  S.grammar[unit.id] = { best: Math.max(score, prev ? prev.best : 0), last: score, date: today(), times: (prev ? prev.times : 0) + 1 };
  const stars = Math.max(1, Math.round(score * 5)); S.stars += stars; dayStat().stars += stars;
  S.games.played++; S.games.byId['gr_' + sec.id] = (S.games.byId['gr_' + sec.id] || 0) + 1;
  logEvent('grammar', unit.id); checkStickers(); save();
  setTiggy('celebration'); sfx('win'); confetti(70);
  const p = seq([{ ru: 'Отлично!' }, { praise: true }]);
  const idx = sec.units.indexOf(unit), next = sec.units[idx + 1];
  const st = unitStars(unit.id);
  const v = await modal('<div class="tslot" id="mT"></div><h2>' + esc(unit.en || unit.ru) + '</h2><p>' + starRow(st, 3).replace(/<svg/g, '<svg style="width:4.4rem;height:4.4rem;display:inline-block"') + '<br>' + Math.round(score * 100) + '% · +' + stars + ' ★</p>' +
    '<div class="row"><button class="btn ghost" data-v="again">' + ART.ui('play') + ' Ещё раз</button>' + (next ? '<button class="btn orange" data-v="next">' + ART.ui('play') + ' Дальше</button>' : '') + '<button class="btn lav" data-v="list">' + ART.ui('grammar') + ' Темы</button></div>');
  const mt = $('#mT'); if (mt) mountTiggy(mt, 'celebration');
  stopSpeech(); await p;
  if (pendingStickers.length) await showPending();
  if (v === 'again') openGrammar(sec.id, unit.id);
  else if (v === 'next' && next) openGrammar(sec.id, next.id);
  else go('grammar');
}

/* ================= SCALE / ORIENTATION ================= */
function fit() {
  const w = innerWidth, h = innerHeight;
  const portrait = h > w * 1.05;
  document.body.classList.toggle('portrait', portrait);
  const fs = portrait ? Math.min(w / 62.5, h / 100) : Math.min(w / 100, h / 62.5);
  document.documentElement.style.fontSize = fs + 'px';
}
window.addEventListener('resize', fit); window.addEventListener('orientationchange', () => setTimeout(fit, 200));

/* ================= PUBLIC API ================= */
const LEA = window.LEA = {
  get state() { return S; }, set state(v) { S = v; }, D, ART, save, load, go, today, addDays, daysBetween, dstr,
  say: sayWord, sayRu, seq, sfx, stopSpeech, tts: ttsSpeak, tiggy: null, helpLevel: () => (S.current && S.current.calm ? 2 : 0),
  wordById, allWords, enabledWords, known, invalidateWords, islandState, islandProgress, islandWords, dueWords, weakWords, counts,
  checkStickers, introduce, recordAnswer, playerLevel, freshState, DEFAULT_SETTINGS, voices: () => voices, toast, modal, esc, INTERVALS, mountTiggy, openGame,
  screens: SCREENS, runTour: () => runTour(), sayWord, openGrammar, sayLine
};

/* ================= BOOT ================= */
async function viewBoot(code) {
  VIEW_MODE = true;
  const bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:9999;background:#3B2F2A;color:#fff;font:600 15px/1.3 Inter,system-ui,sans-serif;padding:8px 14px;text-align:center';
  bar.textContent = 'Загружаю прогресс…'; document.body.appendChild(bar);
  let rows = [];
  try {
    const r = await fetch(CLOUD_URL + 'lea_view', { method: 'POST', headers: cloudHeaders(), body: JSON.stringify({ p_code: code }) });
    if (!r.ok) throw new Error('code');
    rows = (await r.json()).filter(x => x.app === CLOUD_APP);
  } catch (e) { bar.textContent = 'Не получилось загрузить прогресс (нет интернета или неверная ссылка).'; return; }
  if (!rows.length) { bar.textContent = 'Пока нет данных: приложение ещё не открывали с интернетом после обновления.'; return; }
  const want = (location.hash.match(/dev=([\w-]+)/) || [])[1];
  const row = rows.find(x => x.device_id === want) || rows[0];
  const o = row.state || {};
  S = Object.assign(freshState(), o); S.settings = Object.assign({}, DEFAULT_SETTINGS, o.settings || {});
  invalidateWords();
  const t = new Date(row.updated_at);
  const p = n => String(n).padStart(2, '0');
  bar.textContent = 'Только просмотр · ' + (row.child_name || 'без имени') + ' · обновлено ' + p(t.getDate()) + '.' + p(t.getMonth() + 1) + ' ' + p(t.getHours()) + ':' + p(t.getMinutes());
  const realGo = go;
  go = function (name, arg) { return realGo('parent', arg); };
  realGo('parent');
}
async function boot() {
  fit();
  const ov = document.createElement('div'); ov.className = 'overlay'; ov.id = 'overlay'; document.body.appendChild(ov);
  const tr = document.createElement('div'); tr.className = 'tour'; tr.id = 'tour'; document.body.appendChild(tr);
  const viewCode = (location.hash.match(/view=([\w-]+)/) || [])[1];
  if (viewCode) { await viewBoot(viewCode); return; }
  await load();
  document.body.classList.toggle('calm', !!S.settings.calm);
  document.addEventListener('pointerdown', () => ac(), { once: true });
  if (!S.name) go('onboard');
  else { go('home'); if (!S.tourDone) setTimeout(runTour, 800); }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') { navigator.serviceWorker.register('sw.js').catch(() => {}); }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
