/* LITTLE ENGLISH A1 — "Grammar Land" engines: bridge (connect words), sentences (build a sentence),
   grammar (rule card + exercises), dialogues (talk with Lulu).
   window.LEA_GRAMMAR.start(sectionId, unitId, ctx) — see CONTRACT.md. */
(function () {
  'use strict';
  var GD = window.LEA_GRAMMAR_DATA;

  /* ---------------- helpers ---------------- */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function chunk(a, n) { var out = []; for (var i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); if (out.length > 1 && out[out.length - 1].length < 3) { var last = out.pop(); out[out.length - 1] = out[out.length - 1].concat(last); } return out; }
  var ICON = {
    speaker: '<svg viewBox="0 0 100 100"><path d="M18 38h15l21-17v58L33 62H18z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M66 35q11 15 0 30M75 26q19 24 0 48" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 100 100"><path d="M22 52l18 18 38-40" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cross: '<svg viewBox="0 0 100 100"><path d="M28 28l44 44M72 28L28 72" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 100 100"><path d="M34 22l44 28-44 28z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></svg>'
  };
  function sectionById(id) { for (var i = 0; i < GD.sections.length; i++) if (GD.sections[i].id === id) return GD.sections[i]; return null; }
  function unitById(sec, id) { for (var i = 0; i < sec.units.length; i++) if (sec.units[i].id === id) return sec.units[i]; return sec.units[0]; }
  function luluFace() {
    try { if (window.Tiggy && Tiggy.svgStatic) return Tiggy.svgStatic('happy'); } catch (e) {}
    return '<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="34" fill="#fff" stroke="#3B2F2A" stroke-width="3"/><ellipse cx="38" cy="18" rx="8" ry="20" fill="#fff" stroke="#3B2F2A" stroke-width="3"/><ellipse cx="62" cy="18" rx="8" ry="20" fill="#fff" stroke="#3B2F2A" stroke-width="3"/><circle cx="40" cy="52" r="4"/><circle cx="60" cy="52" r="4"/><ellipse cx="50" cy="62" rx="4" ry="3" fill="#F7A8BC"/></svg>';
  }

  /* picture spec → html. spec: {id, n, size, far, rel, ref} */
  function picHtml(ctx, spec) {
    if (!spec) return '';
    var a = function (id) { try { return ctx.art(id); } catch (e) { return ''; } };
    if (spec.rel && spec.ref) {
      return '<div class="gr-scene gr-rel-' + spec.rel.replace(' ', '') + '"><div class="gr-ref">' + a(spec.ref) + '</div><div class="gr-obj">' + a(spec.id) + '</div></div>';
    }
    var n = spec.n || 1;
    if (n > 1) {
      var h = '<div class="gr-many gr-n' + Math.min(n, 6) + '">';
      for (var i = 0; i < n; i++) h += '<div class="gr-one">' + a(spec.id) + '</div>';
      return h + '</div>' + (spec.far ? '<span class="gr-far">far</span>' : '');
    }
    var cls = 'gr-single' + (spec.size ? ' gr-' + spec.size : '') + (spec.far ? ' gr-isfar' : '');
    return '<div class="' + cls + '">' + a(spec.id) + '</div>' + (spec.far ? '<span class="gr-far">far</span>' : '');
  }

  /* shell: top bar with title, progress dots and a replay button */
  function shell(ctx, title, total) {
    var root = ctx.root;
    root.innerHTML = '';
    root.classList.add('gr-root');
    var bar = el('div', 'gr-bar');
    var t = el('div', 'gr-title', esc(title));
    var dots = el('div', 'gr-dots');
    for (var i = 0; i < total; i++) dots.appendChild(el('span', 'gr-dot'));
    var rep = el('button', 'gr-repeat', ICON.speaker); rep.setAttribute('aria-label', 'Послушать ещё раз');
    bar.appendChild(t); bar.appendChild(dots); bar.appendChild(rep);
    var area = el('div', 'gr-area');
    root.appendChild(bar); root.appendChild(area);
    var api = {
      area: area, rep: rep, current: null,
      dot: function (i) { var d = dots.children[i]; if (d) d.classList.add('on'); },
      setTotal: function (n) { dots.innerHTML = ''; for (var k = 0; k < n; k++) dots.appendChild(el('span', 'gr-dot')); }
    };
    rep.onclick = function () { ctx.sfx('tap'); if (api.current) { rep.classList.add('gr-pulse'); Promise.resolve(api.current()).then(function () { rep.classList.remove('gr-pulse'); }); } };
    return api;
  }
  function wobble(node) { node.classList.remove('gr-wobble'); void node.offsetWidth; node.classList.add('gr-wobble'); setTimeout(function () { node.classList.remove('gr-wobble'); }, 600); }
  function line(ctx, id) { try { return Promise.resolve(ctx.line ? ctx.line(id) : null); } catch (e) { return Promise.resolve(); } }
  function textOf(ctx, id) { try { if (ctx.textOf) return ctx.textOf(id); } catch (e) {} for (var i = 0; i < GD.audio.length; i++) if (GD.audio[i].id === id) return GD.audio[i].text; return ''; }
  function makeLife(ctx) {
    var life = { alive: true, timers: [] };
    life.later = function (fn, ms) { var t = setTimeout(function () { if (life.alive) fn(); }, ms); life.timers.push(t); return t; };
    life.wait = function (ms) { return new Promise(function (r) { life.later(r, ms); }); };
    ctx.onExit(function () { life.alive = false; life.timers.forEach(clearTimeout); });
    return life;
  }
  function finish(ctx, life, score, total) {
    if (!life.alive) return;
    ctx.sfx('win');
    ctx.sayRu('Готово!');
    life.later(function () { ctx.done({ won: true, score: score, total: total }); }, 900);
  }

  /* ================= 1. BRIDGE ================= */
  function runBridge(ctx, unit) {
    var life = makeLife(ctx);
    var per = (ctx.calm || ctx.level === 1) ? 4 : 5;
    var rounds = chunk(shuffle(unit.items), per);
    var ui = shell(ctx, unit.en, unit.items.length);
    var doneCount = 0, score = 0;
    var COLORS = ['#5FB7E8', '#8BD17C', '#F6A04D', '#C9B8F0', '#F7A8BC', '#FFD45C'];
    ui.current = function () { return ctx.sayRu('Соедини слова!'); };
    ctx.sayRu('Соедини слова!');
    function round(ri) {
      if (!life.alive) return;
      if (ri >= rounds.length) return finish(ctx, life, score, unit.items.length);
      var items = rounds[ri];
      ui.area.innerHTML = '';
      var wrap = el('div', 'gr-bridge');
      var left = el('div', 'gr-col gr-left'), right = el('div', 'gr-col gr-right');
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'gr-lines');
      wrap.appendChild(left); wrap.appendChild(el('div', 'gr-gapcol')); wrap.appendChild(right); wrap.appendChild(svg); ui.area.appendChild(wrap);
      var leftOrder = shuffle(items), rightOrder = shuffle(items);
      var state = { sel: null, selSide: null, wrongs: {}, matched: 0 };
      leftOrder.forEach(function (it) {
        var b = el('button', 'gr-chip gr-in', esc(it.text)); b.dataset.k = it.audio; b.dataset.target = it.audio; left.appendChild(b);
      });
      rightOrder.forEach(function (it) {
        var b = el('button', 'gr-pcard gr-in', picHtml(ctx, it.pic)); b.dataset.k = it.audio; b.dataset.id = it.audio; right.appendChild(b);
      });
      function clearSel() { wrap.querySelectorAll('.gr-sel').forEach(function (n) { n.classList.remove('gr-sel'); }); state.sel = null; state.selSide = null; }
      function drawLine(a, b, color) {
        var r0 = wrap.getBoundingClientRect(), ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        var x1 = ra.right - r0.left, y1 = ra.top + ra.height / 2 - r0.top, x2 = rb.left - r0.left, y2 = rb.top + rb.height / 2 - r0.top;
        var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        var mx = (x1 + x2) / 2;
        p.setAttribute('d', 'M' + x1 + ' ' + y1 + ' C ' + mx + ' ' + y1 + ', ' + mx + ' ' + y2 + ', ' + x2 + ' ' + y2);
        p.setAttribute('stroke', color); p.setAttribute('class', 'gr-path');
        svg.appendChild(p);
      }
      function tryPair(chip, card) {
        var k = chip.dataset.k;
        if (k === card.dataset.k) {
          var first = !state.wrongs[k];
          var color = COLORS[state.matched % COLORS.length];
          state.matched++;
          chip.classList.add('gr-done'); card.classList.add('gr-done');
          chip.style.borderColor = color; card.style.boxShadow = '0 0 0 6px ' + color;
          chip.classList.remove('gr-glow'); card.classList.remove('gr-glow');
          drawLine(chip, card, color);
          ctx.sfx('correct');
          ui.dot(doneCount); doneCount++; if (first) score++;
          ctx.correct(null, first);
          line(ctx, k);
          if (state.matched === items.length) life.later(function () { round(ri + 1); }, 1600);
        } else {
          ctx.sfx('wrong'); wobble(chip); wobble(card);
          state.wrongs[k] = (state.wrongs[k] || 0) + 1;
          ctx.wrong(null);
          if (state.wrongs[k] >= 2) {
            var good = right.querySelector('[data-k="' + k + '"]');
            if (good) good.classList.add('gr-glow');
            chip.classList.add('gr-glow');
            ctx.sayRu('Я помогу тебе!');
          } else ctx.sayRu('Попробуй ещё раз!');
        }
        clearSel();
      }
      wrap.addEventListener('click', function (e) {
        var n = e.target.closest('.gr-chip, .gr-pcard');
        if (!n || n.classList.contains('gr-done')) return;
        var side = n.classList.contains('gr-chip') ? 'L' : 'R';
        ctx.sfx('tap');
        if (side === 'L') line(ctx, n.dataset.k);
        if (state.sel && state.selSide !== side) {
          var chip = side === 'L' ? n : state.sel, card = side === 'L' ? state.sel : n;
          tryPair(chip, card);
          return;
        }
        clearSel(); state.sel = n; state.selSide = side; n.classList.add('gr-sel');
      });
    }
    round(0);
  }

  /* ================= 2. SENTENCES ================= */
  var KEEP = /^(I|I'm|I've|Lulu|Tom|Anna|Sam|Tashkent|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|English|Earth|TV)$/;
  function tokens(text) {
    var m = text.match(/^(.*?)([.?!]?)$/);
    var body = m[1], punct = m[2] || '.';
    var words = body.split(/\s+/).filter(Boolean).map(function (w, i) { return i === 0 && !KEEP.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w; });
    return { words: words, punct: punct };
  }
  function runSentences(ctx, unit) {
    var life = makeLife(ctx);
    var items = (ctx.calm || ctx.level === 1) ? shuffle(unit.items).slice(0, 6) : shuffle(unit.items);
    var ui = shell(ctx, unit.en, items.length);
    var score = 0;
    ctx.sayRu('Собери предложение!');
    function next(i) {
      if (!life.alive) return;
      if (i >= items.length) return finish(ctx, life, score, items.length);
      var it = items[i];
      var tk = tokens(it.text);
      var pos = 0, wrongs = 0, wrongHere = 0;
      ui.current = function () { return line(ctx, it.audio); };
      ui.area.innerHTML = '';
      var box = el('div', 'gr-sent');
      var top = el('div', 'gr-sent-top');
      var pc = el('div', 'gr-pframe gr-in', picHtml(ctx, it.pic));
      var info = el('div', 'gr-sent-info');
      var spk = el('button', 'gr-speak', ICON.speaker); spk.setAttribute('aria-label', 'Послушать');
      var ru = el('div', 'gr-ru', esc(it.ru));
      info.appendChild(spk); info.appendChild(ru);
      top.appendChild(pc); top.appendChild(info);
      var slots = el('div', 'gr-slots');
      tk.words.forEach(function () { slots.appendChild(el('span', 'gr-slot')); });
      var punct = el('span', 'gr-punct', esc(tk.punct)); slots.appendChild(punct);
      var tiles = el('div', 'gr-tiles');
      shuffle(tk.words.map(function (w, k) { return { w: w, k: k }; })).forEach(function (t) {
        var b = el('button', 'gr-tile gr-in', esc(t.w)); b.dataset.w = t.w; b.dataset.target = t.w; tiles.appendChild(b);
      });
      box.appendChild(top); box.appendChild(slots); box.appendChild(tiles); ui.area.appendChild(box);
      tiles.dataset.want = tk.words[0];
      spk.onclick = function () { ctx.sfx('tap'); line(ctx, it.audio); };
      line(ctx, it.audio);
      tiles.addEventListener('click', function (e) {
        var b = e.target.closest('.gr-tile'); if (!b || b.classList.contains('gr-used')) return;
        var want = tk.words[pos];
        if (b.dataset.w === want) {
          ctx.sfx('pop');
          var slot = slots.children[pos];
          var txt = pos === 0 ? want.charAt(0).toUpperCase() + want.slice(1) : want;
          slot.textContent = txt; slot.classList.add('gr-filled');
          b.classList.add('gr-used'); b.classList.remove('gr-glow');
          tiles.querySelectorAll('.gr-glow').forEach(function (n) { n.classList.remove('gr-glow'); });
          pos++; wrongHere = 0; tiles.dataset.want = tk.words[pos] || '';
          if (pos === tk.words.length) {
            punct.classList.add('gr-filled');
            slots.classList.add('gr-complete');
            ctx.sfx('correct');
            ui.dot(i);
            var first = wrongs === 0; if (first) score++;
            ctx.correct(null, first);
            line(ctx, it.audio).then(function () { life.later(function () { next(i + 1); }, 700); });
          }
        } else {
          ctx.sfx('wrong'); wobble(b); wrongs++; wrongHere++;
          ctx.wrong(null);
          if (wrongHere >= 2) {
            var good = Array.prototype.filter.call(tiles.querySelectorAll('.gr-tile:not(.gr-used)'), function (n) { return n.dataset.w === want; })[0];
            if (good) good.classList.add('gr-glow');
            ctx.sayRu('Я помогу тебе!');
          } else ctx.sayRu('Попробуй ещё раз!');
        }
      });
    }
    next(0);
  }

  /* ================= 3. GRAMMAR ================= */
  function hlText(en, hl) {
    if (!hl) return esc(en);
    var i = en.indexOf(hl);
    if (i < 0) return esc(en);
    return esc(en.slice(0, i)) + '<b class="gr-hl">' + esc(hl) + '</b>' + esc(en.slice(i + hl.length));
  }
  function runGrammar(ctx, unit) {
    var life = makeLife(ctx);
    var ui = shell(ctx, unit.en, unit.exercises.length);
    var score = 0;
    // --- rule card
    ui.current = function () { return ctx.sayRu('Послушай Лулу!'); };
    ui.area.innerHTML = '';
    var card = el('div', 'gr-rule gr-in');
    card.innerHTML = '<div class="gr-rule-head"><div class="gr-rule-ava">' + luluFace() + '</div><div><div class="gr-rule-title">' + esc(unit.en) + '</div><div class="gr-rule-ru">' + esc(unit.ru) + '</div></div></div>' +
      '<div class="gr-rule-text">' + unit.explain.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<div class="gr-examples">' + unit.examples.map(function (e) {
        return '<button class="gr-ex" data-a="' + e.audio + '"><span class="gr-ex-spk">' + ICON.speaker + '</span><span class="gr-ex-en">' + hlText(e.en, e.hl) + '</span><span class="gr-ex-ru">' + esc(e.ru) + '</span></button>';
      }).join('') + '</div>' +
      '<button class="gr-go" data-target="go">' + ICON.play + '<span>Let\'s practise!</span></button>';
    ui.area.appendChild(card);
    ctx.sayRu('Послушай Лулу!');
    card.addEventListener('click', function (e) {
      var ex = e.target.closest('.gr-ex');
      if (ex) { ctx.sfx('tap'); ex.classList.add('gr-playing'); line(ctx, ex.dataset.a).then(function () { ex.classList.remove('gr-playing'); }); return; }
      if (e.target.closest('.gr-go')) { ctx.sfx('tap'); start(); }
    });
    var started = false;
    function start() { if (started) return; started = true; exercise(0); }
    function exercise(i) {
      if (!life.alive) return;
      if (i >= unit.exercises.length) return finish(ctx, life, score, unit.exercises.length);
      var ex = unit.exercises[i];
      var wrongs = 0, solved = false;
      ui.area.innerHTML = '';
      var box = el('div', 'gr-exbox');
      box.dataset.answer = ex.t === 'tf' ? (ex.a ? '1' : '0') : String(ex.a);
      ui.area.appendChild(box);
      function solvedOk(node) {
        solved = true;
        ctx.sfx('correct'); ui.dot(i);
        var first = wrongs === 0; if (first) score++;
        if (node) node.classList.add('gr-right');
        ctx.correct(null, first);
        line(ctx, ex.audio).then(function () { life.later(function () { exercise(i + 1); }, 800); });
      }
      function miss(node) {
        ctx.sfx('wrong'); wobble(node); wrongs++;
        life.later(function () { node.classList.add('gr-off'); }, 450);
        ctx.wrong(null);
        return wrongs;
      }
      if (ex.t === 'gap') {
        ui.current = function () { return ctx.sayRu('Выбери правильное слово!'); };
        var parts = ex.q.split('___');
        box.innerHTML = '<div class="gr-gap-row"><div class="gr-pframe gr-in">' + picHtml(ctx, ex.pic) + '</div>' +
          '<div class="gr-q">' + esc(parts[0]) + '<span class="gr-blank">?</span>' + esc(parts[1] || '') + '</div></div>' +
          '<div class="gr-opts">' + shuffle(ex.opts).map(function (o) { return '<button class="gr-opt gr-in" data-v="' + esc(o) + '" data-target="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div>';
        if (i === 0 || unit.exercises[i - 1].t !== 'gap') ctx.sayRu('Выбери правильное слово!');
        box.querySelector('.gr-opts').addEventListener('click', function (e) {
          var b = e.target.closest('.gr-opt'); if (!b || solved || b.classList.contains('gr-off')) return;
          if (b.dataset.v === ex.a) {
            var blank = box.querySelector('.gr-blank'); blank.textContent = ex.a; blank.classList.add('gr-filled');
            solvedOk(b);
          } else {
            var n = miss(b);
            if (n >= 2) { var g = box.querySelector('.gr-opt[data-v="' + ex.a.replace(/"/g, '\\"') + '"]'); if (g) g.classList.add('gr-glow'); ctx.sayRu('Я помогу тебе!'); }
            else ctx.sayRu('Попробуй ещё раз!');
          }
        });
      } else if (ex.t === 'tf') {
        ui.current = function () { return line(ctx, ex.audio); };
        box.innerHTML = '<div class="gr-gap-row"><div class="gr-pframe gr-in">' + picHtml(ctx, ex.pic) + '</div>' +
          '<div class="gr-tfq"><button class="gr-speak gr-big" aria-label="Послушать">' + ICON.speaker + '</button><div class="gr-q gr-hidden">' + esc(ex.text) + '</div></div></div>' +
          '<div class="gr-opts"><button class="gr-opt gr-true gr-in" data-v="1" data-target="1">' + ICON.check + '<span>True</span></button><button class="gr-opt gr-false gr-in" data-v="0" data-target="0">' + ICON.cross + '<span>False</span></button></div>';
        var q = box.querySelector('.gr-q');
        box.querySelector('.gr-speak').onclick = function () { ctx.sfx('tap'); line(ctx, ex.audio); };
        ctx.sayRu('Послушай и ответь!').then(function () { if (life.alive && !solved) line(ctx, ex.audio); });
        box.querySelector('.gr-opts').addEventListener('click', function (e) {
          var b = e.target.closest('.gr-opt'); if (!b || solved || b.classList.contains('gr-off')) return;
          q.classList.remove('gr-hidden');
          if ((b.dataset.v === '1') === ex.a) solvedOk(b);
          else {
            miss(b);
            var g = box.querySelector('.gr-opt[data-v="' + (ex.a ? '1' : '0') + '"]'); if (g) g.classList.add('gr-glow');
            ctx.sayRu('Попробуй ещё раз!');
          }
        });
      } else { // pick
        ui.current = function () { return line(ctx, ex.audio); };
        var order = shuffle(ex.pics.map(function (p, k) { return k; }));
        box.innerHTML = '<div class="gr-pickq"><button class="gr-speak" aria-label="Послушать">' + ICON.speaker + '</button><div class="gr-q">' + esc(ex.text) + '</div></div>' +
          '<div class="gr-picks">' + order.map(function (k) { return '<button class="gr-pcard gr-big gr-in" data-v="' + k + '" data-target="' + k + '">' + picHtml(ctx, ex.pics[k]) + '</button>'; }).join('') + '</div>';
        box.querySelector('.gr-speak').onclick = function () { ctx.sfx('tap'); line(ctx, ex.audio); };
        ctx.sayRu('Прочитай и выбери!').then(function () { if (life.alive && !solved) line(ctx, ex.audio); });
        box.querySelector('.gr-picks').addEventListener('click', function (e) {
          var b = e.target.closest('.gr-pcard'); if (!b || solved || b.classList.contains('gr-off')) return;
          if (+b.dataset.v === ex.a) solvedOk(b);
          else {
            var n = miss(b);
            if (n >= 2) { var g = box.querySelector('.gr-pcard[data-v="' + ex.a + '"]'); if (g) g.classList.add('gr-glow'); ctx.sayRu('Я помогу тебе!'); }
            else ctx.sayRu('Попробуй ещё раз!');
          }
        });
      }
    }
  }

  /* ================= 4. DIALOGUES ================= */
  function runDialogue(ctx, unit) {
    var life = makeLife(ctx);
    var replies = unit.turns.filter(function (t) { return t.who === 'me'; }).length;
    var ui = shell(ctx, unit.en, replies);
    var score = 0, step = 0, replyIdx = 0;
    ui.area.innerHTML = '';
    var box = el('div', 'gr-dlg');
    box.innerHTML = '<div class="gr-dlg-side"><div class="gr-pframe gr-small">' + picHtml(ctx, unit.pic) + '</div><div class="gr-role">' + esc(unit.role) + '</div></div>' +
      '<div class="gr-dlg-main"><div class="gr-chat"></div><div class="gr-replies"></div></div>';
    ui.area.appendChild(box);
    var chat = box.querySelector('.gr-chat'), rep = box.querySelector('.gr-replies');
    var lastLulu = null;
    ui.current = function () { return lastLulu ? line(ctx, lastLulu) : null; };
    function scroll() { chat.scrollTop = chat.scrollHeight; }
    function bubble(who, text, audio) {
      var b = el('div', 'gr-msg gr-' + who + ' gr-in');
      b.innerHTML = (who === 'lulu' ? '<div class="gr-ava">' + luluFace() + '</div>' : '') +
        '<div class="gr-txt">' + esc(text) + '</div>' + (audio ? '<button class="gr-mini-spk" data-a="' + audio + '" aria-label="Послушать">' + ICON.speaker + '</button>' : '');
      chat.appendChild(b); scroll();
      return b;
    }
    chat.addEventListener('click', function (e) { var s = e.target.closest('.gr-mini-spk'); if (s) { ctx.sfx('tap'); line(ctx, s.dataset.a); } });
    ctx.sayRu('Послушай и ответь!').then(function () { life.later(advance, 200); });
    function advance() {
      if (!life.alive) return;
      if (step >= unit.turns.length) return finish(ctx, life, score, replies);
      var t = unit.turns[step];
      if (t.who === 'lulu') {
        lastLulu = t.audio;
        var typing = el('div', 'gr-msg gr-lulu gr-typing', '<div class="gr-ava">' + luluFace() + '</div><div class="gr-txt"><i></i><i></i><i></i></div>');
        chat.appendChild(typing); scroll();
        life.later(function () {
          typing.remove();
          bubble('lulu', t.text, t.audio);
          step++;
          line(ctx, t.audio).then(function () { life.later(advance, 250); });
        }, 650);
        return;
      }
      // child's turn: choose a reply
      var wrongs = 0, solved = false;
      rep.innerHTML = '';
      shuffle(t.options).forEach(function (o) {
        var b = el('button', 'gr-reply gr-in', esc(o.text)); b.dataset.ok = o.ok ? '1' : '0'; b.dataset.target = o.ok ? 'ok' : 'no';
        rep.appendChild(b);
      });
      rep.onclick = function (e) {
        var b = e.target.closest('.gr-reply'); if (!b || solved || b.classList.contains('gr-off')) return;
        if (b.dataset.ok === '1') {
          solved = true;
          var o = t.options[0];
          ctx.sfx('correct'); ui.dot(replyIdx); replyIdx++;
          var first = wrongs === 0; if (first) score++;
          ctx.correct(null, first);
          rep.innerHTML = '';
          bubble('me', o.text, o.audio);
          step++;
          line(ctx, o.audio).then(function () { life.later(advance, 300); });
        } else {
          ctx.sfx('wrong'); wobble(b); wrongs++;
          life.later(function () { b.classList.add('gr-off'); }, 450);
          ctx.wrong(null);
          if (wrongs >= 2) { var g = rep.querySelector('[data-ok="1"]'); if (g) g.classList.add('gr-glow'); ctx.sayRu('Я помогу тебе!'); }
          else ctx.sayRu('Попробуй ещё раз!');
        }
      };
    }
  }

  /* ================= public API ================= */
  var RUN = { bridge: runBridge, sentences: runSentences, grammar: runGrammar, dialogues: runDialogue };
  window.LEA_GRAMMAR = {
    data: GD,
    sections: GD.sections,
    start: function (sectionId, unitId, ctx) {
      var sec = sectionById(sectionId);
      if (!sec) throw new Error('unknown grammar section ' + sectionId);
      var unit = unitById(sec, unitId);
      ctx.onExit(function () { ctx.root.innerHTML = ''; ctx.root.classList.remove('gr-root'); });
      RUN[sectionId](ctx, unit);
    }
  };
})();
