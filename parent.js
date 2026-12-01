/* LITTLE ENGLISH A1 — Parent Dashboard (statistics, learning management, settings, history, data). */
(function () {
'use strict';
const L = window.LEA, D = L.D, esc = L.esc;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
let tab = 'stats';
const TABS = [['stats', 'Статистика'], ['words', 'Слова'], ['plan', 'План 30 дней'], ['settings', 'Настройки'], ['history', 'История'], ['data', 'Данные и сброс']];
const STATUS_RU = { learning: 'учится', review: 'повторение', mastered: 'освоено', new: 'новое' };

L.screens.parent = el => {
  el.innerHTML = '<div class="pside"><div class="ptitle">Для родителей</div>' + TABS.map(t => '<button class="tab" data-tab="' + t[0] + '">' + t[1] + '</button>').join('') +
    '<div style="flex:1"></div><button class="sbtn pri" data-go="home">Выйти к ребёнку</button></div><div class="pmain" id="pmain"></div>';
  $('.pside', el).onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { tab = b.dataset.tab; render(); } };
  render();
};
function render() {
  $$('#parent .tab').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  const m = $('#pmain'); m.scrollTop = 0;
  ({ stats, words, plan, settings, history, data })[tab](m);
}
const S = () => L.state;

/* ---------- stats ---------- */
function sumDays(from, to) {
  const s = S(); let r = { stars: 0, correct: 0, wrong: 0, games: 0, newWords: 0, minutes: 0 };
  for (let d = from; d <= to; d = L.addDays(d, 1)) { const x = s.daily[d]; if (x) for (const k in r) r[k] += x[k] || 0; }
  return r;
}
function stats(m) {
  const s = S(), c = L.counts(), t = L.today();
  const kn = L.known(); const due = L.dueWords().length;
  const totalCorrect = kn.reduce((a, w) => a + s.words[w.id].correct, 0), totalWrong = kn.reduce((a, w) => a + s.words[w.id].wrong, 0), reps = kn.reduce((a, w) => a + s.words[w.id].reps, 0);
  const learning = kn.filter(w => s.words[w.id].status === 'learning').length;
  let h = '<h2>Статистика</h2><div class="kpis">' +
    kpi(kn.length, 'изучено слов') + kpi(c.mastered, 'освоено') + kpi(due, 'ждут повторения сегодня') + kpi(learning, 'новых (в изучении)') +
    kpi(c.sessions, 'занятий выполнено') + kpi(s.stars, 'звёзд собрано') + kpi(Object.keys(s.stickers).length + ' / ' + D.STICKERS.length, 'наклеек') + kpi(c.islands + ' / ' + D.ISLANDS.length, 'островов открыто') +
    kpi(reps, 'повторений всего') + kpi(totalWrong, 'ошибок всего') + kpi(totalCorrect ? Math.round(100 * totalCorrect / (totalCorrect + totalWrong)) + '%' : '—', 'ответов с первой попытки') + kpi('День ' + Math.min(s.planDay, 30) + (s.planDay > 30 ? ' ✓' : ''), 'плана 30 дней') +
    '</div>';
  // daily (14 days)
  const days = []; for (let i = 13; i >= 0; i--) days.push(L.addDays(t, -i));
  h += '<h3>По дням (14 дней)</h3><div class="pbox">' + bars(days.map(d => { const x = s.daily[d] || {}; return { label: d.slice(8) + '.' + d.slice(5, 7), a: x.correct || 0, b: x.wrong || 0, top: x.stars || 0 }; })) +
    '<div class="legend"><span><i style="background:#F28A2E"></i>верно с первой попытки</span><span><i style="background:#E8C9B0"></i>ошибки</span><span>число сверху: звёзды</span></div></div>';
  // weekly (8 weeks)
  const weeks = []; for (let i = 7; i >= 0; i--) { const end = L.addDays(t, -i * 7), from = L.addDays(end, -6); const r = sumDays(from, end); weeks.push({ label: from.slice(8) + '.' + from.slice(5, 7), a: r.correct, b: r.wrong, top: r.newWords }); }
  h += '<h3>По неделям</h3><div class="pbox">' + bars(weeks) + '<div class="legend"><span>число сверху: новых слов за неделю</span></div></div>';
  // monthly (6 months)
  const months = []; const now = new Date();
  for (let i = 5; i >= 0; i--) { const d0 = new Date(now.getFullYear(), now.getMonth() - i, 1), d1 = new Date(now.getFullYear(), now.getMonth() - i + 1, 0); const r = sumDays(L.dstr(d0.getTime()), L.dstr(d1.getTime())); months.push({ label: d0.toLocaleDateString('ru-RU', { month: 'short' }), a: r.correct, b: r.wrong, top: r.stars }); }
  h += '<h3>По месяцам</h3><div class="pbox">' + bars(months) + '</div>';
  // islands
  h += '<h3>Прогресс по островам</h3><div class="pbox">' + D.ISLANDS.map(i => {
    const ws = L.islandWords(i.id), k = ws.filter(w => s.words[w.id]), ms = k.filter(w => s.words[w.id].status === 'mastered');
    return '<div class="hbar"><span>' + esc(i.ru) + ' ' + (L.islandState(i.id) === 'locked' ? '🔒' : '') + '</span><div class="t"><i class="a" style="width:' + pct(k.length, ws.length) + '%"></i><i class="b" style="width:' + pct(ms.length, ws.length) + '%"></i></div><span class="v">' + k.length + ' / ' + ws.length + '</span></div>';
  }).join('') + '<div class="legend"><span><i style="background:#FFD9A8"></i>изучено</span><span><i style="background:#5DBB63"></i>освоено</span></div></div>';
  // levels
  h += '<h3>Прогресс по уровням</h3><div class="pbox">' + [1, 2, 3, 4, 5].map(lv => {
    const ws = L.enabledWords().filter(w => w.level === lv), k = ws.filter(w => s.words[w.id]), ms = k.filter(w => s.words[w.id].status === 'mastered');
    return '<div class="hbar"><span>Уровень ' + lv + '</span><div class="t"><i class="a" style="width:' + pct(k.length, ws.length) + '%"></i><i class="b" style="width:' + pct(ms.length, ws.length) + '%"></i></div><span class="v">' + k.length + ' / ' + ws.length + '</span></div>';
  }).join('') + '</div>';
  // grammar progress
  const G = window.LEA_GRAMMAR_DATA;
  if (G) h += '<h3>Грамматика</h3><div class="pbox">' + G.sections.map(sec => {
    const d = sec.units.filter(u => s.grammar && s.grammar[u.id]);
    const avg = d.length ? Math.round(100 * d.reduce((a, u) => a + s.grammar[u.id].best, 0) / d.length) : 0;
    return '<div class="hbar"><span>' + esc(sec.ru) + '</span><div class="t"><i class="b" style="width:' + pct(d.length, sec.units.length) + '%"></i></div><span class="v">' + d.length + ' / ' + sec.units.length + (d.length ? ' · ' + avg + '%' : '') + '</span></div>';
  }).join('') + '</div>';
  // difficult words
  const hard = kn.filter(w => s.words[w.id].wrong > 0).sort((a, b) => (s.words[b.id].difficulty || 0) - (s.words[a.id].difficulty || 0) || s.words[b.id].wrong - s.words[a.id].wrong).slice(0, 15);
  h += '<h3>Сложные слова</h3>' + (hard.length ? wordTable(hard, false) : '<div class="pbox">Пока ошибок нет.</div>');
  m.innerHTML = h; bindTable(m);
}
function kpi(v, l) { return '<div class="kpi"><b>' + esc(v) + '</b><span>' + esc(l) + '</span></div>'; }
function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
function bars(rows) {
  const max = Math.max(1, ...rows.map(r => r.a + r.b));
  return '<div class="bars">' + rows.map(r => '<div class="b"><em>' + (r.top || '') + '</em><i class="err" style="height:' + (100 * r.b / max) + '%"></i><i style="height:' + (100 * r.a / max) + '%;border-radius:' + (r.b ? '0' : '.6rem .6rem 0 0') + '"></i><span>' + esc(r.label) + '</span></div>').join('') + '</div>';
}

/* ---------- words ---------- */
let wf = { q: '', island: '', status: '' };
function words(m) {
  const s = S();
  m.innerHTML = '<h2>Слова (' + L.allWords().length + ')</h2>' +
    '<div class="ptools"><input id="wq" placeholder="Поиск: english / русский" value="' + esc(wf.q) + '">' +
    '<select id="wi"><option value="">Все острова</option>' + D.ISLANDS.map(i => '<option value="' + i.id + '"' + (wf.island === i.id ? ' selected' : '') + '>' + esc(i.ru) + '</option>').join('') + '</select>' +
    '<select id="ws"><option value="">Любой статус</option><option value="none">Не изучено</option><option value="learning">Учится</option><option value="review">Повторение</option><option value="mastered">Освоено</option><option value="off">Отключено</option></select>' +
    '<button class="sbtn pri" id="wAdd">+ Добавить слово</button></div><div id="wlist"></div>' +
    '<h3>Ежедневные настройки</h3><div class="pbox">' +
    frow('Новых слов за занятие (= звёзд)', '<input type="number" min="3" max="10" id="npd" value="' + s.settings.newPerDay + '">') + '</div>';
  $('#ws', m).value = wf.status;
  const draw = () => {
    let list = L.allWords();
    const q = wf.q.toLowerCase();
    if (q) list = list.filter(w => w.en.toLowerCase().indexOf(q) >= 0 || w.ru.toLowerCase().indexOf(q) >= 0);
    if (wf.island) list = list.filter(w => w.island === wf.island);
    if (wf.status === 'none') list = list.filter(w => !s.words[w.id]);
    else if (wf.status === 'off') list = list.filter(w => s.disabled[w.id]);
    else if (wf.status) list = list.filter(w => s.words[w.id] && s.words[w.id].status === wf.status);
    $('#wlist', m).innerHTML = wordTable(list.slice(0, 400), true);
  };
  draw();
  $('#wq', m).oninput = e => { wf.q = e.target.value; draw(); };
  $('#wi', m).onchange = e => { wf.island = e.target.value; draw(); };
  $('#ws', m).onchange = e => { wf.status = e.target.value; draw(); };
  $('#npd', m).onchange = e => { s.settings.newPerDay = clamp(+e.target.value, 3, 10); L.save(); L.toast('Сохранено'); };
  $('#wAdd', m).onclick = () => editWord(null);
  bindTable(m, draw);
}
function clamp(v, a, b) { return Math.max(a, Math.min(b, isNaN(v) ? a : v)); }
function wordTable(list, manage) {
  const s = S();
  return '<table class="pt"><thead><tr><th></th><th>English</th><th>Русский</th><th>Остров</th><th>Ур.</th><th>Статус</th><th>След. повтор</th><th class="num">✓</th><th class="num">✗</th>' + (manage ? '<th>Действия</th>' : '') + '</tr></thead><tbody>' +
    list.map(w => {
      const r = s.words[w.id], off = s.disabled[w.id], isl = D.ISLANDS.find(i => i.id === w.island);
      return '<tr data-id="' + esc(w.id) + '"><td><button data-act="play" class="thumb" style="display:block">' + L.ART.word(w.id) + '</button></td><td><b>' + esc(w.en) + '</b>' + (w.custom ? ' <span class="pill">своё</span>' : '') + '</td><td>' + esc(w.ru) + '</td><td>' + esc(isl ? isl.ru : '') + '</td><td>' + w.level + '</td>' +
        '<td>' + (off ? '<span class="pill off">отключено</span>' : r ? '<span class="pill ' + r.status + '">' + STATUS_RU[r.status] + '</span>' : '<span class="pill">не изучено</span>') + (s.forceReview[w.id] ? ' <span class="pill learning">повторить</span>' : '') + '</td>' +
        '<td>' + (r ? esc(r.due) : '—') + '</td><td class="num">' + (r ? r.correct : 0) + '</td><td class="num">' + (r ? r.wrong : 0) + '</td>' +
        (manage ? '<td style="white-space:nowrap"><button class="sbtn small" data-act="rev">Повторить</button> <button class="sbtn small" data-act="edit">Изменить</button> <button class="sbtn small" data-act="toggle">' + (off ? 'Включить' : 'Отключить') + '</button></td>' : '') + '</tr>';
    }).join('') + '</tbody></table>';
}
function bindTable(m, redraw) {
  m.onclick = e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const tr = b.closest('tr'); const id = tr && tr.dataset.id; const s = S();
    if (b.dataset.act === 'play') L.say(id);
    if (b.dataset.act === 'rev') { if (!s.words[id]) L.introduce(id); s.forceReview[id] = 1; L.save(); L.toast('Слово будет в следующем занятии'); redraw && redraw(); }
    if (b.dataset.act === 'toggle') { if (s.disabled[id]) delete s.disabled[id]; else s.disabled[id] = 1; L.invalidateWords(); L.save(); redraw && redraw(); }
    if (b.dataset.act === 'edit') editWord(id);
  };
}
async function editWord(id) {
  const s = S(); const w = id ? L.wordById(id) : null;
  const arts = L.allWords().filter(x => !x.custom);
  const ov = $('#overlay');
  ov.innerHTML = '<div class="modal" style="text-align:left;font-size:1.7rem"><h2>' + (w ? 'Изменить слово' : 'Новое слово') + '</h2>' +
    frow('English', '<input type="text" id="eEn" value="' + esc(w ? w.en : '') + '">') +
    frow('Русский', '<input type="text" id="eRu" value="' + esc(w ? w.ru : '') + '">') +
    (w && !w.custom ? '' : frow('Остров', '<select id="eIs">' + D.ISLANDS.map(i => '<option value="' + i.id + '"' + (w && w.island === i.id ? ' selected' : '') + '>' + esc(i.ru) + '</option>').join('') + '</select>') +
      frow('Уровень', '<select id="eLv">' + [1, 2, 3, 4, 5].map(l => '<option' + (w && w.level === l ? ' selected' : '') + '>' + l + '</option>').join('') + '</select>') +
      frow('Картинка', '<select id="eArt"><option value="__letter">Карточка с буквой</option>' + arts.map(a => '<option value="' + a.id + '"' + (w && w.art === a.id ? ' selected' : '') + '>' + esc(a.en) + '</option>').join('') + '</select>')) +
    '<p style="font-size:1.5rem">' + (w && !w.custom ? 'Изменение английского слова отключит готовую британскую запись: оно будет звучать голосом планшета (en-GB).' : 'Новые слова произносятся голосом планшета (en-GB).') + '</p>' +
    '<div class="row"><button class="sbtn" data-x="cancel">Отмена</button>' + (w && !w.custom && s.edits[w.id] ? '<button class="sbtn" data-x="reset">Вернуть исходное</button>' : '') + (w && w.custom ? '<button class="sbtn danger" data-x="del">Удалить</button>' : '') + '<button class="sbtn pri" data-x="ok">Сохранить</button></div></div>';
  ov.classList.add('on');
  ov.onclick = e => {
    const x = e.target.closest('[data-x]'); if (!x) return;
    const act = x.dataset.x;
    if (act === 'ok') {
      const en = $('#eEn').value.trim(), ru = $('#eRu').value.trim(); if (!en) return;
      if (w && !w.custom) { const orig = D.BY_ID[w.id]; s.edits[w.id] = { en, ru }; if (orig.en === en) s.edits[w.id] = { ru }; if (orig.en !== en) s.edits[w.id].custom = true; }
      else {
        const nw = { id: w ? w.id : 'c_' + Date.now().toString(36), en, ru, level: +$('#eLv').value, island: $('#eIs').value, category: $('#eIs').value, phrase: false, custom: true };
        const a = $('#eArt').value; nw.art = a === '__letter' ? nw.id : a;
        s.custom = (s.custom || []).filter(c => c.id !== nw.id).concat([nw]);
      }
    }
    if (act === 'reset') delete s.edits[w.id];
    if (act === 'del') { s.custom = s.custom.filter(c => c.id !== w.id); delete s.words[w.id]; }
    ov.classList.remove('on'); ov.onclick = null;
    if (act !== 'cancel') { L.invalidateWords(); L.save(); L.toast('Сохранено'); render(); }
  };
}
function frow(label, ctrl) { return '<div class="frow"><label>' + esc(label) + '</label>' + ctrl + '</div>'; }

/* ---------- plan ---------- */
function plan(m) {
  const s = S();
  m.innerHTML = '<h2>План первых 30 дней</h2><div class="pbox" style="margin-bottom:1.4rem;font-size:1.6rem">Каждый день открывается один новый остров: Fruits → Animals → Colors → Toys → Food… Занятие: сначала проверка знакомых слов, затем 10 <b>разных</b> новых слов (10 звёзд). В тот же день можно выучить ещё 10 слов, но только после проверки всех старых слов на 100% (каждое слово угадано с первого раза, без подсказки). Повторения подбираются по интервалам 1 → 2 → 4 → 7 → 14 → 30 дней.<br><br>Сейчас: <b>день ' + Math.min(s.planDay, 30) + (s.planDay > 30 ? ' (план завершён)' : '') + '</b></div>' +
    D.PLAN.map(p => {
      const cls = p.day === s.planDay ? 'cur' : p.day < s.planDay ? 'past' : '';
      const isl = D.ISLANDS.find(i => i.id === p.island);
      const g = p.games.map(id => (D.GAMES.find(x => x.id === id) || {}).ru).join(', ');
      return '<div class="planday ' + cls + '"><div><b>День ' + p.day + '</b><span class="lab">' + (isl ? esc(isl.ru) : 'повторение') + '</span></div>' +
        '<div><span class="lab">Новые слова</span>' + (p.newWords.length ? p.newWords.map(id => '<b>' + esc(L.wordById(id).en) + '</b>').join(', ') : '—') + '</div>' +
        '<div><span class="lab">Повторение</span>' + (p.review.length ? p.review.map(id => esc(L.wordById(id).en)).join(', ') : '—') + '</div>' +
        '<div><span class="lab">Игры и цель</span>' + esc(g) + '<br>' + esc(p.goal) + (p.reward ? '<br>🏆 ' + esc((D.STICKERS.find(x => x.id === p.reward) || {}).en || '') : '') +
        '<br><button class="sbtn small" data-day="' + p.day + '" style="margin-top:.6rem">Сделать текущим</button></div></div>';
    }).join('');
  m.onclick = e => { const b = e.target.closest('[data-day]'); if (b) { s.planDay = +b.dataset.day; s.current = null; L.save(); L.toast('Текущий день: ' + b.dataset.day); plan(m); } };
}

/* ---------- settings ---------- */
function settings(m) {
  const s = S(), st = s.settings;
  const vs = L.voices();
  const en = vs.filter(v => /^en/i.test(v.lang)), ru = vs.filter(v => /^ru/i.test(v.lang));
  const opt = (list, cur) => '<option value="">Автоматически</option>' + list.map(v => '<option value="' + esc(v.name) + '"' + (cur === v.name ? ' selected' : '') + '>' + esc(v.name + ' (' + v.lang + ')') + '</option>').join('');
  const chk = (id, on) => '<input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + ' style="width:2.6rem;height:2.6rem">';
  m.innerHTML = '<h2>Настройки</h2>' +
    '<h3>Ребёнок</h3><div class="pbox">' + frow('Имя ребёнка', '<input type="text" id="sName" value="' + esc(s.name) + '">') + frow('Лулу называет имя вслух', chk('sSayName', st.sayName)) + '</div>' +
    '<h3>Произношение (British English)</h3><div class="pbox">' +
    frow('Готовые британские записи', chk('sRec', st.useRecorded) + ' <span style="color:var(--mute)">320 слов, голос Kore, акцент RP</span>') +
    frow('Скорость слов', '<input type="range" id="sRate" min="0.6" max="1.1" step="0.05" value="' + st.wordRate + '"> <b id="sRateV">' + st.wordRate + '</b> <button class="sbtn small" id="tRate">▶ Проверить</button>') +
    frow('Медленное произношение', '<input type="range" id="sSlowR" min="0.5" max="0.9" step="0.05" value="' + st.slowRate + '"> <b id="sSlowV">' + st.slowRate + '</b>') +
    frow('Запасной английский голос', '<select id="sVEn">' + opt(en, st.voiceEn) + '</select> <button class="sbtn small" id="tVEn">▶</button>') +
    frow('Только британский (en-GB)', chk('sBrit', st.britishOnly)) +
    frow('Русский голос (для имени)', '<select id="sVRu">' + opt(ru, st.voiceRu) + '</select>') +
    frow('Перевод нового слова на русский', chk('sTr', st.translate)) + '</div>' +
    '<h3>Обучение</h3><div class="pbox">' +
    frow('Режим помощи (подсказки Лулу)', chk('sHelp', st.help)) +
    frow('Сложность', '<select id="sDiff"><option value="auto">Автоматически</option><option value="easy">Легко (3 картинки)</option><option value="normal">Обычно (4 картинки)</option><option value="hard">Сложно (похожие картинки)</option></select>') +
    frow('Новых слов за занятие (= звёзд)', '<input type="number" min="3" max="10" id="sNpd" value="' + st.newPerDay + '">') +
    frow('Спокойный режим', chk('sCalm', st.calm)) +
    frow('Открыть всю грамматику сразу', chk('sGrAll', st.grammarAll)) + '</div>' +
    '<h3>Награда</h3><div class="pbox">' +
    frow('Показывать экран награды', chk('sRw', st.rewardEnabled)) +
    frow('Кому отдать планшет (дательный падеж)', '<input type="text" id="sWho" value="' + esc(st.rewardWho) + '">') +
    frow('Сколько минут YouTube', '<input type="number" min="5" max="180" step="5" id="sMin" value="' + st.rewardMinutes + '">') +
    frow('Награда только раз в день', chk('sOnce', st.rewardOncePerDay)) +
    '<p style="font-size:1.5rem;color:var(--mute)">Приложение только показывает экран награды. YouTube включает взрослый вручную.</p></div>' +
    '<h3>Звук</h3><div class="pbox">' + frow('Звуковые эффекты', chk('sSnd', st.sounds)) + frow('Голос Лулу', chk('sVoice', st.voiceOn)) + '</div>' +
    '<h3>Игровые миры</h3><div class="pbox">' + D.ISLANDS.map(i => frow(i.ru + ' (' + i.en + ')', '<select data-isl="' + i.id + '"><option value="">Автоматически</option><option value="open">Открыт</option><option value="locked">Закрыт</option></select> <span class="pill">' + ({ locked: 'закрыт', open: 'открыт', done: 'пройден' })[L.islandState(i.id)] + '</span>')).join('') + '</div>' +
    '<h3>Обучающий тур</h3><div class="pbox"><button class="sbtn" id="sTour">Показать тур с Лулу ещё раз</button></div>';
  $('#sDiff', m).value = st.difficulty;
  $$('[data-isl]', m).forEach(sel => sel.value = s.islandMode[sel.dataset.isl] || '');
  const bind = (id, fn, ev) => { const e = $('#' + id, m); e.addEventListener(ev || 'change', () => { fn(e); L.save(); if ((ev || 'change') === 'change') L.toast('Сохранено'); }); };
  bind('sName', e => { if (e.value.trim()) s.name = e.value.trim().slice(0, 20); });
  bind('sSayName', e => st.sayName = e.checked);
  bind('sRec', e => st.useRecorded = e.checked);
  bind('sRate', e => { st.wordRate = +e.value; $('#sRateV').textContent = e.value; }, 'input');
  bind('sSlowR', e => { st.slowRate = +e.value; $('#sSlowV').textContent = e.value; }, 'input');
  bind('sVEn', e => st.voiceEn = e.value); bind('sVRu', e => st.voiceRu = e.value); bind('sBrit', e => st.britishOnly = e.checked);
  bind('sTr', e => st.translate = e.checked); bind('sHelp', e => st.help = e.checked); bind('sDiff', e => st.difficulty = e.value);
  bind('sNpd', e => st.newPerDay = clamp(+e.value, 3, 10));
  bind('sCalm', e => { st.calm = e.checked; document.body.classList.toggle('calm', st.calm); });
  bind('sRw', e => st.rewardEnabled = e.checked); bind('sWho', e => st.rewardWho = e.value.trim() || L.DEFAULT_SETTINGS.rewardWho);
  bind('sMin', e => st.rewardMinutes = clamp(+e.value, 5, 180)); bind('sOnce', e => st.rewardOncePerDay = e.checked);
  bind('sGrAll', e => st.grammarAll = e.checked);
  bind('sSnd', e => st.sounds = e.checked); bind('sVoice', e => st.voiceOn = e.checked);
  $$('[data-isl]', m).forEach(sel => sel.onchange = () => { if (sel.value) s.islandMode[sel.dataset.isl] = sel.value; else delete s.islandMode[sel.dataset.isl]; if (sel.value === 'open') s.islandsOpen[sel.dataset.isl] = s.islandsOpen[sel.dataset.isl] || L.today(); L.save(); L.toast('Сохранено'); settings(m); });
  $('#tRate', m).onclick = () => L.say('apple');
  $('#tVEn', m).onclick = () => L.tts('Apple. Banana. Good morning!', 'en');
  $('#sTour', m).onclick = () => { L.go('home'); setTimeout(L.runTour, 500); };
  m.onclick = null;
}

/* ---------- history ---------- */
function history(m) {
  const s = S();
  const sess = s.sessions.slice().reverse();
  const learned = L.known().sort((a, b) => s.words[b.id].introduced.localeCompare(s.words[a.id].introduced));
  const ev = s.events.slice().reverse();
  const reviews = [];
  L.known().forEach(w => s.words[w.id].hist.forEach(h => reviews.push({ w, h })));
  reviews.sort((a, b) => b.h.d.localeCompare(a.h.d));
  m.innerHTML = '<h2>История</h2>' +
    '<h3>Занятия</h3>' + (sess.length ? '<table class="pt"><thead><tr><th>Дата</th><th>День плана</th><th class="num">Звёзды</th><th class="num">С 1-й попытки</th><th class="num">Ошибки</th><th>Новые слова</th><th>Проверка</th><th class="num">Минут</th><th>Награда</th></tr></thead><tbody>' +
      sess.slice(0, 100).map(x => '<tr><td>' + esc(x.date) + (x.bonus ? ' <span class="pill">+10 слов</span>' : '') + '</td><td>' + (x.planDay <= 30 ? x.planDay : '—') + (x.planAdvanced ? ' → ' + (x.planDay + 1) : ' (повтор)') + '</td><td class="num">' + x.stars + '</td><td class="num">' + x.firstTry + ' / ' + x.tasks + '</td><td class="num">' + x.mistakes + '</td><td>' + esc((x.newWords || []).map(id => (L.wordById(id) || { en: id }).en).join(', ')) + '</td><td>' + (x.check ? (x.check.count ? (x.check.passed ? '100%' : '—') + ', попыток: ' + x.check.attempts : 'нет') : '—') + '</td><td class="num">' + x.minutes + '</td><td>' + (x.reward ? 'YouTube' : '—') + '</td></tr>').join('') + '</tbody></table>' : '<div class="pbox">Занятий пока не было.</div>') +
    '<h3>Изученные слова</h3>' + (learned.length ? '<table class="pt"><thead><tr><th>Дата</th><th>Слово</th><th>Перевод</th><th>Статус</th></tr></thead><tbody>' + learned.map(w => '<tr><td>' + esc(s.words[w.id].introduced) + '</td><td><b>' + esc(w.en) + '</b></td><td>' + esc(w.ru) + '</td><td><span class="pill ' + s.words[w.id].status + '">' + STATUS_RU[s.words[w.id].status] + '</span></td></tr>').join('') + '</tbody></table>' : '<div class="pbox">—</div>') +
    '<h3>Повторения (последние 100)</h3>' + (reviews.length ? '<table class="pt"><thead><tr><th>Дата</th><th>Слово</th><th>Где</th><th class="num">Попыток</th></tr></thead><tbody>' + reviews.slice(0, 100).map(r => '<tr><td>' + esc(r.h.d) + '</td><td>' + esc(r.w.en) + '</td><td>' + esc(r.h.s === 'lesson' ? 'занятие' : 'игра') + '</td><td class="num">' + r.h.t + '</td></tr>').join('') + '</tbody></table>' : '<div class="pbox">—</div>') +
    '<h3>Ошибки (последние 100)</h3>' + tableEv(ev.filter(e => e.type === 'mistake').slice(0, 100), e => esc((L.wordById(e.id) || { en: e.id }).en), 'Ошибок') +
    '<h3>Награды</h3>' + (s.rewards.length ? '<table class="pt"><thead><tr><th>Дата</th><th>Награда</th></tr></thead><tbody>' + s.rewards.slice().reverse().map(r => '<tr><td>' + esc(r.d) + '</td><td>' + (r.type === 'youtube' ? 'YouTube, ' + r.minutes + ' мин' : 'Наклейка: ' + esc((D.STICKERS.find(x => x.id === r.id) || { en: r.id }).en)) + '</td></tr>').join('') + '</tbody></table>' : '<div class="pbox">—</div>');
}
function tableEv(list, name, col) {
  if (!list.length) return '<div class="pbox">—</div>';
  return '<table class="pt"><thead><tr><th>Дата</th><th>Время</th><th>Слово</th><th class="num">' + col + '</th></tr></thead><tbody>' + list.map(e => '<tr><td>' + esc(e.d) + '</td><td>' + new Date(e.t).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) + '</td><td>' + name(e) + '</td><td class="num">' + e.n + '</td></tr>').join('') + '</tbody></table>';
}

/* ---------- data / reset ---------- */
function data(m) {
  m.innerHTML = '<h2>Данные и сброс</h2>' +
    '<div class="pbox" style="font-size:1.6rem">Весь прогресс хранится только на этом планшете (IndexedDB + резервная копия в localStorage). Аккаунт не нужен. Сделайте резервную копию, чтобы перенести прогресс на другое устройство.</div>' +
    '<h3>Резервная копия</h3><div class="pbox"><button class="sbtn pri" id="dExp">Скачать копию (.json)</button> <label class="sbtn" style="display:inline-flex;align-items:center">Загрузить копию<input type="file" id="dImp" accept=".json,application/json" style="display:none"></label></div>' +
    '<h3>Сброс прогресса</h3><div class="pbox" style="font-size:1.6rem">Удалит все слова, звёзды, наклейки, историю и настройки. Отменить это нельзя.<br><br>Чтобы подтвердить, введите слово <b>СБРОС</b>:<div class="frow"><input type="text" id="dRc" placeholder="СБРОС"> <button class="sbtn danger" id="dReset">Сбросить всё</button></div></div>';
  $('#dExp', m).onclick = () => {
    const blob = new Blob([JSON.stringify(L.state, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'little-english-' + L.today() + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
  $('#dImp', m).onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = async () => {
      try { const o = JSON.parse(r.result); if (!o || typeof o.words !== 'object') throw 0;
        const v = await L.modal('<h2>Загрузить копию?</h2><p>Текущий прогресс будет заменён данными из файла.</p><div class="row"><button class="btn ghost" data-v="no">Отмена</button><button class="btn orange" data-v="yes">Загрузить</button></div>');
        if (v === 'yes') { L.state = Object.assign(L.freshState(), o); L.state.settings = Object.assign({}, L.DEFAULT_SETTINGS, o.settings || {}); L.invalidateWords(); L.save(true); L.toast('Копия загружена'); render(); }
      } catch (err) { L.toast('Файл не подходит'); }
    }; r.readAsText(f);
  };
  $('#dReset', m).onclick = async () => {
    if ($('#dRc', m).value.trim().toUpperCase() !== 'СБРОС') { L.toast('Введите слово СБРОС'); return; }
    const v = await L.modal('<h2>Точно сбросить?</h2><p>Весь прогресс ребёнка будет удалён без возможности восстановления.</p><div class="row"><button class="btn green" data-v="no">Нет, оставить</button><button class="btn" style="background:#C0392B" data-v="yes">Да, удалить всё</button></div>');
    if (v === 'yes') { L.state = L.freshState(); L.invalidateWords(); L.save(true); L.go('onboard'); }
  };
}
})();
