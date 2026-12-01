/* LITTLE ENGLISH ADVENTURE — 10 mini-games.
   window.LEA_GAMES[id].start(ctx) — see CONTRACT.md. */
(function () {
  'use strict';

  var CANCEL = { cancelled: true };

  // ---------- small helpers ----------
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  var ICONS = {
    speaker: '<svg viewBox="0 0 100 100"><path d="M18 38h15l21-17v58L33 62H18z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M66 35q11 15 0 30M75 26q19 24 0 48" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 100 100"><path d="M22 52l18 18 38-40" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 100 100"><path d="M50 8l12.6 27.8 30.4 3.3-22.7 20.5 6.4 29.9L50 74.3 23.3 89.5l6.4-29.9L7 39.1l30.4-3.3z" fill="#FFD45C" stroke="#E0A92A" stroke-width="4" stroke-linejoin="round"/></svg>',
    paw: '<svg viewBox="0 0 100 100"><g fill="#fff" opacity=".9"><ellipse cx="50" cy="63" rx="20" ry="17"/><circle cx="27" cy="40" r="9"/><circle cx="42" cy="28" r="9"/><circle cx="58" cy="28" r="9"/><circle cx="73" cy="40" r="9"/></g></svg>'
  };
  function uiIcon(name) { return ICONS[name] || ''; }

  var BUSH = '<svg viewBox="0 0 120 64" preserveAspectRatio="none"><g fill="#4FA34A" stroke="#3B2F2A" stroke-width="3"><circle cx="24" cy="40" r="22"/><circle cx="60" cy="30" r="29"/><circle cx="96" cy="40" r="22"/></g><g fill="#6DBE5C"><circle cx="24" cy="40" r="20.5"/><circle cx="60" cy="30" r="27.5"/><circle cx="96" cy="40" r="20.5"/><rect x="4" y="38" width="112" height="26"/></g><g fill="#8BD17C" opacity=".8"><circle cx="50" cy="20" r="7"/><circle cx="88" cy="32" r="5"/><circle cx="20" cy="32" r="5"/></g></svg>';

  function sceneSvg(island) {
    try {
      if (window.LEA_ART && typeof LEA_ART.scene === 'function') {
        var s = LEA_ART.scene(island);
        if (s && /viewBox="0 0 400 240"/.test(s) && s.length > 1500) return s; // skip placeholder art
      }
    } catch (e) { /* fall back to CSS scene */ }
    return '';
  }

  // ---------- word picking ----------
  function poolOf(ctx) {
    var p = (ctx.pool || []).filter(Boolean);
    return p.length ? p : (ctx.all || []).slice(0, 8);
  }
  function enKey(w) { return String(w.en).toLowerCase().replace(/[^a-z]/g, ''); }
  function distinctEn(list) {
    var seen = {};
    return list.filter(function (w) {
      var k = enKey(w);
      if (seen[k]) return false;
      seen[k] = 1; return true;
    });
  }
  // n targets, preferring the known pool; repeats only if the pool is tiny.
  function pickTargets(ctx, n, filter) {
    filter = filter || function () { return true; };
    var src = distinctEn(shuffle(poolOf(ctx).filter(filter)));
    if (src.length < Math.min(n, 3)) {
      var extra = distinctEn(shuffle((ctx.all || []).filter(filter)));
      for (var i = 0; i < extra.length && src.length < n; i++) {
        if (!src.some(function (w) { return enKey(w) === enKey(extra[i]); })) src.push(extra[i]);
      }
    }
    if (!src.length) return [];
    var out = [], base = src.slice();
    while (out.length < n) {
      if (!src.length) src = shuffle(base);
      var w = src.shift();
      if (out.length && enKey(out[out.length - 1]) === enKey(w) && base.length > 1) { src.push(w); continue; }
      out.push(w);
    }
    return out;
  }
  // n distractors for target, distinct english words, same "phrase-ness".
  function distractors(ctx, target, n, exclude) {
    exclude = (exclude || []).map(enKey);
    var used = [enKey(target)].concat(exclude);
    var ok = function (w) {
      return used.indexOf(enKey(w)) < 0 && !!w.phrase === !!target.phrase;
    };
    var sameIsland = ctx.level >= 3;
    var out = [];
    var add = function (list) {
      for (var i = 0; i < list.length && out.length < n; i++) {
        if (ok(list[i])) { out.push(list[i]); used.push(enKey(list[i])); }
      }
    };
    var pool = shuffle(poolOf(ctx));
    var all = shuffle(ctx.all || []);
    if (sameIsland) add(pool.filter(function (w) { return w.island === target.island; }));
    else add(pool.filter(function (w) { return w.island !== target.island; }));
    add(pool);
    if (sameIsland) add(all.filter(function (w) { return w.island === target.island && w.level <= 3; }));
    add(all.filter(function (w) { return w.level <= 2; }));
    add(all);
    return out;
  }

  // ---------- session (one running game) ----------
  function makeSession(ctx, id) {
    var s = { ctx: ctx, id: id, dead: false, timers: [], cleanups: [], finished: false };
    s.wait = function (ms) {
      return new Promise(function (res, rej) {
        var t = setTimeout(function () { s.dead ? rej(CANCEL) : res(); }, ms);
        s.timers.push(t);
      });
    };
    s.guard = function (p) {
      return Promise.resolve(p).then(function (v) { if (s.dead) throw CANCEL; return v; });
    };
    s.say = function (wid, o) { return s.guard(ctx.say(wid, o)); };
    s.ru = function (t) { return s.guard(ctx.sayRu(t)); };
    s.seq = function (items) { return s.guard(ctx.seq(items)); };
    s.ask = function (wid) {
      ctx.root.setAttribute('data-target', wid);
      return s.seq([{ ru: 'Найди' }, { w: wid }]);
    };
    s.tiggy = function (st) { try { ctx.tiggy && ctx.tiggy(st); } catch (e) { /* ignore */ } };
    s.sfx = function (n) { try { ctx.sfx && ctx.sfx(n); } catch (e) { /* ignore */ } };
    s.onCleanup = function (fn) { s.cleanups.push(fn); };

    var root = ctx.root;
    root.innerHTML = '';
    root.classList.add('g-root', 'g-game-' + id);
    if (ctx.calm) root.classList.add('g-calm');

    var bar = el('div', 'g-bar');
    var dots = el('div', 'g-dots');
    var rep = el('button', 'g-repeat', uiIcon('speaker'));
    rep.type = 'button';
    rep.setAttribute('aria-label', 'Послушать ещё раз');
    bar.appendChild(dots);
    bar.appendChild(rep);
    var area = el('div', 'g-area');
    root.appendChild(bar);
    root.appendChild(area);
    s.area = area; s.bar = bar;

    var repeatFn = null, repBusy = false;
    rep.addEventListener('click', function () {
      if (!repeatFn || repBusy) return;
      repBusy = true;
      rep.classList.add('g-pulse');
      Promise.resolve().then(repeatFn).catch(function () {}).then(function () {
        repBusy = false; rep.classList.remove('g-pulse');
      });
    });
    s.setRepeat = function (fn) { repeatFn = fn; };

    s.progress = function (i, total) {
      if (dots.childNodes.length !== total) {
        dots.innerHTML = '';
        for (var k = 0; k < total; k++) dots.appendChild(el('span', 'g-dot'));
      }
      for (var j = 0; j < total; j++) dots.childNodes[j].classList.toggle('on', j < i);
    };
    s.finish = function (score, total) {
      if (s.finished || s.dead) return;
      s.finished = true;
      s.progress(total, total);
      s.tiggy('celebration');
      s.sfx('win');
      root.removeAttribute('data-target');
      ctx.done({ won: true, score: score, total: total });
    };

    ctx.onExit(function () {
      s.dead = true;
      s.timers.forEach(clearTimeout);
      s.cleanups.forEach(function (f) { try { f(); } catch (e) { /* ignore */ } });
      root.innerHTML = '';
      root.className = 'game-stage';
      root.removeAttribute('data-target');
    });
    return s;
  }

  function picCard(s, w, cls) {
    var c = el('button', 'g-card ' + (cls || ''));
    c.type = 'button';
    c.setAttribute('data-id', w.id);
    c.setAttribute('aria-label', w.en);
    c.innerHTML = '<div class="g-pic">' + s.ctx.art(w.id) + '</div>';
    return c;
  }
  function flash(node, cls, ms) {
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
    setTimeout(function () { node.classList.remove(cls); }, ms || 600);
  }

  // Generic "tap the right one". items: [{id, el}]. Resolves with firstTry (bool) once correct.
  function choose(s, targetId, items, opts) {
    opts = opts || {};
    items.forEach(function (it) {
      it.el.classList.remove('g-off', 'g-glow', 'g-right', 'g-gone');
      it.el.classList.add('g-opt');
    });
    return new Promise(function (resolve) {
      var wrongs = 0, busy = false, finished = false;
      function find(node) {
        for (var i = 0; i < items.length; i++) if (items[i].el === node) return items[i];
        return null;
      }
      function onTap(ev) {
        var it = find(ev.currentTarget);
        if (!it || busy || finished || s.dead) return;
        if (it.el.classList.contains('g-off') || it.el.classList.contains('g-gone')) return;
        busy = true;
        if (it.id === targetId) {
          finished = true;
          items.forEach(function (x) { x.el.removeEventListener('click', onTap); });
          it.el.classList.remove('g-glow');
          it.el.classList.add('g-right');
          if (opts.onRight) opts.onRight(it);
          s.tiggy('happy');
          s.guard(s.ctx.correct(targetId, wrongs === 0)).then(function () {
            resolve(wrongs === 0);
          }, function () { /* cancelled */ });
        } else {
          wrongs++;
          flash(it.el, 'g-wobble', 600);
          it.el.classList.add('g-off');
          s.tiggy('thinking');
          s.guard(s.ctx.wrong(targetId)).then(function () {
            if (wrongs >= 2) return help();
            return opts.reask ? opts.reask() : s.say(targetId);
          }).then(function () { busy = false; s.tiggy('listening'); }, function () { /* cancelled */ });
        }
      }
      function help() {
        var right = items.filter(function (x) { return x.id === targetId; })[0];
        if (right) right.el.classList.add('g-glow');
        var others = items.filter(function (x) {
          return x.id !== targetId && !x.el.classList.contains('g-off') && !x.el.classList.contains('g-gone');
        });
        if (others.length) others[0].el.classList.add('g-gone');
        s.tiggy('helping');
        return s.ru('Я помогу тебе!').then(function () { return s.say(targetId, { slow: true }); });
      }
      items.forEach(function (it) { it.el.addEventListener('click', onTap); });
    });
  }

  // Drag (pointer events) + tap (click). onDrop(underElement) is called after a drag.
  function draggable(s, node, onDrop) {
    var st = null, suppress = false;
    node.style.touchAction = 'none';
    function down(e) {
      if (e.button > 0) return;
      st = { x: e.clientX, y: e.clientY, id: e.pointerId, drag: false };
      try { node.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    }
    function move(e) {
      if (!st || e.pointerId !== st.id) return;
      var dx = e.clientX - st.x, dy = e.clientY - st.y;
      if (!st.drag && Math.sqrt(dx * dx + dy * dy) > 12) { st.drag = true; node.classList.add('g-dragging'); }
      if (st.drag) node.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.08)';
    }
    function up(e) {
      if (!st || e.pointerId !== st.id) return;
      var wasDrag = st.drag;
      st = null;
      node.classList.remove('g-dragging');
      node.style.transform = '';
      if (wasDrag) {
        suppress = true;
        setTimeout(function () { suppress = false; }, 50);
        node.style.visibility = 'hidden';
        var under = document.elementFromPoint(e.clientX, e.clientY);
        node.style.visibility = '';
        onDrop(under);
      }
    }
    function cancel() { st = null; node.classList.remove('g-dragging'); node.style.transform = ''; }
    function click(e) { if (suppress) { e.stopImmediatePropagation(); e.preventDefault(); } }
    node.addEventListener('pointerdown', down);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', cancel);
    node.addEventListener('click', click, true);
  }

  // ======================================================================
  // GAME 1 — LISTEN AND FIND
  function gListen(s) {
    var ctx = s.ctx, rounds = 6, n = (ctx.calm || ctx.level <= 1) ? 3 : 4;
    var targets = pickTargets(ctx, rounds), score = 0, i = 0;
    function round() {
      if (i >= rounds) return s.finish(score, rounds);
      s.progress(i, rounds);
      var t = targets[i];
      var opts = shuffle([t].concat(distractors(ctx, t, n - 1)));
      s.area.innerHTML = '';
      var row = el('div', 'g-row g-n' + opts.length);
      s.area.appendChild(row);
      var items = opts.map(function (w, k) {
        var c = picCard(s, w, 'g-in');
        c.style.animationDelay = (k * 90) + 'ms';
        row.appendChild(c);
        return { id: w.id, el: c };
      });
      s.setRepeat(function () { return s.ask(t.id); });
      s.tiggy('listening');
      var p = choose(s, t.id, items);
      return s.ask(t.id).then(function () { return p; }).then(function (first) {
        if (first) score++;
        i++;
        return s.wait(650).then(round);
      });
    }
    return s.ru('Послушай и найди картинку!').then(round);
  }

  // GAME 2 — WHAT DISAPPEARED?
  function gDisappear(s) {
    var ctx = s.ctx, rounds = 5;
    var k = ctx.calm ? 3 : (ctx.level <= 1 ? 3 : ctx.level === 2 ? 4 : 5);
    var score = 0, i = 0;
    function round() {
      if (i >= rounds) return s.finish(score, rounds);
      s.progress(i, rounds);
      var set = pickTargets(ctx, k);
      set = distinctEn(set);
      if (set.length < 3) set = set.concat(distractors(ctx, set[0], 3 - set.length, set));
      s.area.innerHTML = '';
      var wrap = el('div', 'g-dis');
      var boardWrap = el('div', 'g-board-wrap');
      var board = el('div', 'g-row g-board g-n' + set.length);
      var curtain = el('div', 'g-curtain');
      boardWrap.appendChild(board); boardWrap.appendChild(curtain);
      var optRow = el('div', 'g-row g-opts');
      wrap.appendChild(boardWrap); wrap.appendChild(optRow);
      s.area.appendChild(wrap);
      var slots = set.map(function (w, n2) {
        var slot = el('div', 'g-slot');
        var c = picCard(s, w, 'g-in g-small');
        c.style.animationDelay = (n2 * 90) + 'ms';
        c.addEventListener('click', function () { s.say(w.id).catch(function () {}); });
        slot.appendChild(c); board.appendChild(slot);
        return { w: w, slot: slot, card: c };
      });
      var missing = slots[Math.floor(Math.random() * slots.length)];
      s.setRepeat(function () { return s.ru('Что пропало?'); });
      s.tiggy('curious');
      // 1) look & listen
      return s.ru('Посмотри внимательно!').then(function () {
        var chain = Promise.resolve();
        slots.forEach(function (sl) {
          chain = chain.then(function () {
            sl.card.classList.add('g-lit');
            return s.say(sl.w.id).then(function () { sl.card.classList.remove('g-lit'); return s.wait(ctx.calm ? 450 : 250); });
          });
        });
        return chain;
      }).then(function () { return s.wait(ctx.calm ? 1200 : 700); })
        .then(function () {
          // 2) curtain down, one item leaves, curtain up
          s.sfx('whoosh');
          curtain.classList.add('down');
          return s.wait(800);
        }).then(function () {
          missing.card.style.visibility = 'hidden';
          missing.slot.classList.add('g-empty');
          return s.wait(500);
        }).then(function () {
          curtain.classList.remove('down');
          return s.wait(650);
        }).then(function () {
          // 3) options
          var seen = slots.filter(function (x) { return x !== missing; }).map(function (x) { return x.w; });
          var opts;
          if (ctx.level <= 1 || ctx.calm) opts = [missing.w].concat(distractors(ctx, missing.w, 2, set));
          else opts = [missing.w, seen[Math.floor(Math.random() * seen.length)]].concat(distractors(ctx, missing.w, 1, set));
          opts = shuffle(opts);
          var items = opts.map(function (w, n3) {
            var c = picCard(s, w, 'g-in');
            c.style.animationDelay = (n3 * 90) + 'ms';
            optRow.appendChild(c);
            return { id: w.id, el: c };
          });
          s.tiggy('thinking');
          var p = choose(s, missing.w.id, items, { reask: function () { return s.ru('Что пропало?'); } });
          ctx.root.setAttribute('data-target', missing.w.id);
          return s.ru('Что пропало?').then(function () { return p; });
        }).then(function (first) {
          if (first) score++;
          missing.card.style.visibility = '';
          missing.slot.classList.remove('g-empty');
          flash(missing.card, 'g-back', 700);
          return s.say(missing.w.id);
        }).then(function () { i++; return s.wait(700); }).then(round);
    }
    return round();
  }

  // GAME 3 — MEMORY MATCH
  function gMemory(s) {
    var ctx = s.ctx;
    var boards = ctx.calm ? [3, 3] : ctx.level <= 1 ? [3, 3] : ctx.level === 2 ? [4, 4] : [6];
    var total = boards.reduce(function (a, b) { return a + b; }, 0);
    var matched = 0, b = 0;
    function board() {
      if (b >= boards.length) return s.finish(total, total);
      var pairs = boards[b];
      var words = distinctEn(pickTargets(ctx, pairs + 2)).slice(0, pairs);
      if (words.length < pairs) words = words.concat(distractors(ctx, words[0], pairs - words.length, words));
      var deck = shuffle(words.concat(words));
      s.area.innerHTML = '';
      var cols = deck.length <= 6 ? 3 : 4;
      var grid = el('div', 'g-mem-grid g-cols' + cols);
      s.area.appendChild(grid);
      var open = [], lock = false, left = pairs;
      s.setRepeat(function () { return s.ru('Найди пару!'); });
      return new Promise(function (resolve) {
        deck.forEach(function (w, k) {
          var c = el('button', 'g-mem g-in');
          c.type = 'button';
          c.style.animationDelay = (k * 60) + 'ms';
          c.setAttribute('data-id', w.id);
          c.innerHTML = '<div class="g-mem-in"><div class="g-mem-back">' + uiIcon('paw') + '</div><div class="g-mem-front">' + ctx.art(w.id) + '</div></div>';
          grid.appendChild(c);
          c.addEventListener('click', function () {
            if (lock || s.dead || c.classList.contains('open') || c.classList.contains('done')) return;
            s.sfx('flip');
            c.classList.add('open');
            open.push(c);
            s.say(w.id).catch(function () {});
            if (open.length < 2) return;
            lock = true;
            var a = open[0], bb = open[1];
            open = [];
            if (a.getAttribute('data-id') === bb.getAttribute('data-id')) {
              s.wait(500).then(function () {
                a.classList.add('done'); bb.classList.add('done');
                s.tiggy('happy');
                matched++; left--;
                s.progress(matched, total);
                return s.guard(ctx.correct(w.id, true));
              }).then(function () {
                lock = false;
                if (left === 0) resolve();
              }, function () { /* cancelled */ });
            } else {
              s.tiggy('thinking');
              s.wait(ctx.calm ? 1500 : 1100).then(function () {
                a.classList.remove('open'); bb.classList.remove('open');
                s.sfx('flip');
                lock = false;
              }, function () { /* cancelled */ });
            }
          });
        });
      }).then(function () { b++; return s.wait(900); }).then(board);
    }
    s.progress(0, total);
    s.tiggy('curious');
    return s.ru('Найди пару!').then(board);
  }

  // shared scene builder (animal + world)
  function buildScene(s, island) {
    var sc = el('div', 'g-scene g-scene-' + island);
    var svg = sceneSvg(island);
    if (svg) sc.innerHTML = '<div class="g-scene-bg">' + svg + '</div>';
    else sc.innerHTML = '<div class="g-scene-bg g-scene-css"><i class="h1"></i><i class="h2"></i><i class="sunny"></i></div>';
    s.area.appendChild(sc);
    return sc;
  }

  // GAME 4 — FIND THE ANIMAL
  function gAnimal(s) {
    var ctx = s.ctx, rounds = 5;
    var isAnimal = function (w) { return w.island === 'animals'; };
    var count = (ctx.calm || ctx.level <= 1) ? 6 : 8;
    var targets = distinctEn(pickTargets(ctx, rounds, isAnimal));
    var animals = distinctEn(targets.concat(shuffle((ctx.all || []).filter(isAnimal)))).slice(0, count);
    targets = animals.slice(0, Math.min(rounds, animals.length));
    // make sure the targets are the known ones first
    var known = poolOf(ctx).filter(isAnimal).map(enKey);
    targets = targets.slice().sort(function (a, b2) { return (known.indexOf(enKey(b2)) >= 0) - (known.indexOf(enKey(a)) >= 0); });
    rounds = targets.length;
    s.area.innerHTML = '';
    var sc = buildScene(s, 'animals');
    var SLOTS = shuffle([[6, 52], [21, 30], [35, 58], [50, 26], [64, 56], [78, 30], [88, 60], [44, 74], [14, 76], [72, 78]]);
    var items = animals.map(function (w, k) {
      var pos = SLOTS[k % SLOTS.length];
      var c = el('button', 'g-critter');
      c.type = 'button';
      c.setAttribute('data-id', w.id);
      c.style.left = pos[0] + '%';
      c.style.top = pos[1] + '%';
      c.style.animationDelay = (-rnd(0, 3)).toFixed(2) + 's';
      c.innerHTML = '<div class="g-pic">' + ctx.art(w.id) + '</div>';
      sc.appendChild(c);
      if (k % 2 === 0) {
        var bush = el('div', 'g-bush', BUSH);
        bush.style.left = (pos[0] - 1.5) + '%';
        bush.style.top = (pos[1] + 11) + '%';
        sc.appendChild(bush);
      }
      return { id: w.id, el: c };
    });
    var i = 0, score = 0;
    function round() {
      if (i >= rounds) return s.finish(score, rounds);
      s.progress(i, rounds);
      var t = targets[i];
      var live = items.filter(function (x) { return !x.el.classList.contains('g-found'); });
      s.setRepeat(function () { return s.ask(t.id); });
      s.tiggy('listening');
      var p = choose(s, t.id, live, { onRight: function (it) { it.el.classList.add('g-found'); } });
      return s.ask(t.id).then(function () { return p; }).then(function (first) {
        if (first) score++;
        i++;
        return s.wait(700).then(round);
      });
    }
    return s.ru('Найди зверька!').then(round);
  }

  // GAME 5 — LISTEN AND TAP (balloons)
  var BALLOON_COLORS = ['#F6A04D', '#5FB7E8', '#8BD17C', '#F28FA6', '#C9B8F0', '#FFD45C'];
  function gTap(s) {
    var ctx = s.ctx, rounds = 6, n = (ctx.calm || ctx.level <= 1) ? 3 : (ctx.level === 2 ? 4 : 5);
    var targets = pickTargets(ctx, rounds), i = 0, score = 0;
    s.area.innerHTML = '';
    var sky = el('div', 'g-sky');
    sky.innerHTML = '<i class="g-cloud c1"></i><i class="g-cloud c2"></i><i class="g-cloud c3"></i>';
    s.area.appendChild(sky);
    function round() {
      if (i >= rounds) return s.finish(score, rounds);
      s.progress(i, rounds);
      var t = targets[i];
      var opts = shuffle([t].concat(distractors(ctx, t, n - 1)));
      Array.prototype.slice.call(sky.querySelectorAll('.g-balloon')).forEach(function (b) { b.remove(); });
      var H = sky.clientHeight || 560;
      var dur = ctx.calm ? 26 : 19;
      var items = opts.map(function (w, k) {
        var b = el('button', 'g-balloon');
        b.type = 'button';
        b.setAttribute('data-id', w.id);
        var lane = (k + 0.5) / opts.length * 100;
        b.style.left = 'calc(' + lane.toFixed(1) + '% - 85px)';
        b.style.setProperty('--h', H + 'px');
        b.style.animationDuration = (dur + rnd(-2, 2)).toFixed(1) + 's';
        // start mid-flight so every balloon is visible right away
        b.style.animationDelay = (-(dur * (0.25 + 0.35 * ((k * 37) % 10) / 10))).toFixed(1) + 's';
        var color = BALLOON_COLORS[(k + i) % BALLOON_COLORS.length];
        b.innerHTML = '<div class="g-sway" style="animation-delay:' + (-rnd(0, 3)).toFixed(1) + 's"><div class="g-bal" style="background:' + color + '"><div class="g-bal-pic">' + ctx.art(w.id) + '</div><i class="g-shine"></i></div><i class="g-knot" style="border-bottom-color:' + color + '"></i><i class="g-string"></i></div>';
        sky.appendChild(b);
        return { id: w.id, el: b };
      });
      s.setRepeat(function () { return s.ask(t.id); });
      s.tiggy('listening');
      var p = choose(s, t.id, items, {
        onRight: function (it) { s.sfx('pop'); it.el.classList.add('g-popped'); }
      });
      return s.ask(t.id).then(function () { return p; }).then(function (first) {
        if (first) score++;
        i++;
        return s.wait(800).then(round);
      });
    }
    return s.ru('Лопни шарик!').then(round);
  }

  // GAME 6 — PICTURE PUZZLE
  function gPuzzle(s) {
    var ctx = s.ctx;
    var grid = ctx.calm || ctx.level <= 1 ? [2, 2] : ctx.level === 2 ? [2, 3] : [3, 3];
    var count = ctx.level <= 1 || ctx.calm ? 4 : 3;
    var words = pickTargets(ctx, count), i = 0, score = 0;
    function puzzle() {
      if (i >= count) return s.finish(score, count);
      s.progress(i, count);
      var w = words[i];
      var rows = grid[0], cols = grid[1], n = rows * cols;
      s.area.innerHTML = '';
      var wrap = el('div', 'g-pz');
      var side = el('div', 'g-pz-side');
      var prev = el('div', 'g-pz-prev', '<div class="g-pic">' + ctx.art(w.id) + '</div>');
      side.appendChild(prev);
      var boardEl = el('div', 'g-pz-board');
      wrap.appendChild(side); wrap.appendChild(boardEl);
      s.area.appendChild(wrap);
      var avail = Math.min(s.area.clientHeight - 40, 470);
      var size = Math.max(300, avail || 420);
      boardEl.style.width = size + 'px'; boardEl.style.height = size + 'px';
      var tw = size / cols, th = size / rows, gap = 6;
      var order = [];
      for (var k = 0; k < n; k++) order.push(k);
      do { order = shuffle(order); } while (order.filter(function (v, idx) { return v !== idx; }).length < Math.min(n, 3));
      var tiles = [];
      for (var piece = 0; piece < n; piece++) {
        var t = el('div', 'g-tile');
        t.setAttribute('data-piece', piece);
        t.style.width = (tw - gap) + 'px'; t.style.height = (th - gap) + 'px';
        var pr = Math.floor(piece / cols), pc = piece % cols;
        t.innerHTML = '<div class="g-tile-img" style="width:' + size + 'px;height:' + size + 'px;left:' + (-pc * tw - gap / 2) + 'px;top:' + (-pr * th - gap / 2) + 'px">' + ctx.art(w.id) + '</div>';
        boardEl.appendChild(t);
        tiles.push(t);
      }
      function place() {
        for (var p = 0; p < n; p++) {
          var tile = tiles[order[p]];
          tile.setAttribute('data-pos', p);
          tile.style.left = ((p % cols) * tw + gap / 2) + 'px';
          tile.style.top = (Math.floor(p / cols) * th + gap / 2) + 'px';
          tile.classList.toggle('g-ok', order[p] === p);
        }
      }
      place();
      s.setRepeat(function () { return s.ru('Собери картинку!'); });
      return new Promise(function (resolve) {
        var sel = null, solved = false;
        function posOf(tile) { return parseInt(tile.getAttribute('data-pos'), 10); }
        function swap(a, b) {
          var pa = posOf(a), pb = posOf(b);
          var tmp = order[pa]; order[pa] = order[pb]; order[pb] = tmp;
          s.sfx('flip');
          place();
          if (order.every(function (v, idx) { return v === idx; })) {
            solved = true;
            boardEl.classList.add('g-solved');
            s.tiggy('happy');
            s.wait(500).then(function () { return s.say(w.id); })
              .then(function () { return s.guard(ctx.correct(w.id, true)); })
              .then(resolve, function () { /* cancelled */ });
          }
        }
        tiles.forEach(function (tile) {
          tile.addEventListener('click', function () {
            if (solved || s.dead) return;
            if (!sel) { sel = tile; tile.classList.add('g-sel'); s.sfx('tap'); return; }
            if (sel === tile) { tile.classList.remove('g-sel'); sel = null; return; }
            var a = sel; sel = null; a.classList.remove('g-sel');
            swap(a, tile);
          });
          draggable(s, tile, function (under) {
            if (solved) return;
            var target = under && under.closest ? under.closest('.g-tile') : null;
            if (sel) { sel.classList.remove('g-sel'); sel = null; }
            if (target && target !== tile && boardEl.contains(target)) swap(tile, target);
          });
        });
      }).then(function () { score++; i++; return s.wait(900); }).then(puzzle);
    }
    s.tiggy('curious');
    return s.ru('Собери картинку!').then(puzzle);
  }

  // GAME 7 — SORT THE THINGS
  var SORT_PREF = ['animals', 'fruit', 'toys', 'food', 'transport', 'home', 'nature', 'ocean', 'weather', 'body', 'family', 'adventure', 'colors', 'numbers'];
  function gSort(s) {
    var ctx = s.ctx, D = window.LEA_DATA;
    var nCats = (ctx.calm || ctx.level <= 1) ? 2 : 3;
    var pool = poolOf(ctx), all = ctx.all || [];
    var counts = {};
    pool.forEach(function (w) { counts[w.island] = (counts[w.island] || 0) + 1; });
    var cats = SORT_PREF.slice().sort(function (a, b) { return (counts[b] || 0) - (counts[a] || 0) || SORT_PREF.indexOf(a) - SORT_PREF.indexOf(b); });
    cats = cats.filter(function (c) { return all.filter(function (w) { return w.island === c; }).length >= 4; });
    cats = shuffle(cats.slice(0, nCats + 1)).slice(0, nCats);
    var per = nCats === 2 ? 3 : 2;
    var islands = cats.map(function (c) {
      return (D && D.ISLANDS || []).filter(function (x) { return x.id === c; })[0] || { id: c, icon: null };
    });
    var itemsW = [];
    islands.forEach(function (isl) {
      var iconId = isl.icon;
      var known = shuffle(pool.filter(function (w) { return w.island === isl.id && w.id !== iconId; }));
      var more = shuffle(all.filter(function (w) { return w.island === isl.id && w.id !== iconId && w.level <= 3; }));
      var picked = distinctEn(known.concat(more)).filter(function (w) {
        return !itemsW.some(function (x) { return enKey(x) === enKey(w); });
      }).slice(0, per);
      itemsW = itemsW.concat(picked);
    });
    itemsW = shuffle(itemsW);
    var total = itemsW.length, placed = 0;
    s.area.innerHTML = '';
    var wrap = el('div', 'g-sort');
    var tray = el('div', 'g-tray');
    var houses = el('div', 'g-houses g-n' + islands.length);
    wrap.appendChild(tray); wrap.appendChild(houses);
    s.area.appendChild(wrap);
    var houseEls = islands.map(function (isl) {
      var h = el('button', 'g-house');
      h.type = 'button';
      h.setAttribute('data-island', isl.id);
      h.style.setProperty('--hc', isl.color || '#5FB7E8');
      var icon = isl.icon ? ctx.art(isl.icon) : '';
      h.innerHTML = '<div class="g-roof"></div><div class="g-house-body"><div class="g-house-icon">' + icon + '</div><div class="g-basket"></div></div>';
      houses.appendChild(h);
      return { isl: isl, el: h };
    });
    var selected = null, busy = false, wrongs = {};
    var itemEls = itemsW.map(function (w, k) {
      var c = picCard(s, w, 'g-item g-in');
      c.setAttribute('data-island', w.island);
      c.style.animationDelay = (k * 80) + 'ms';
      tray.appendChild(c);
      c.addEventListener('click', function () {
        if (busy || s.dead || c.classList.contains('g-placed')) return;
        if (selected) selected.classList.remove('g-sel');
        selected = c;
        c.classList.add('g-sel');
        s.sfx('tap');
        ctx.root.setAttribute('data-target', w.id);
        s.say(w.id).catch(function () {});
        if ((wrongs[w.id] || 0) >= 2) glowHouse(w.island);
      });
      draggable(s, c, function (under) {
        var h = under && under.closest ? under.closest('.g-house') : null;
        if (h) drop(c, h);
      });
      return c;
    });
    function glowHouse(isl) {
      houseEls.forEach(function (h) { h.el.classList.toggle('g-glow', h.isl.id === isl); });
    }
    function drop(card, houseEl) {
      if (busy || s.dead) return;
      var w = itemsW[itemEls.indexOf(card)];
      var isl = houseEl.getAttribute('data-island');
      busy = true;
      if (selected) { selected.classList.remove('g-sel'); selected = null; }
      if (w.island === isl) {
        houseEls.forEach(function (h) { h.el.classList.remove('g-glow'); });
        card.classList.add('g-placed');
        var mini = el('div', 'g-mini', ctx.art(w.id));
        houseEl.querySelector('.g-basket').appendChild(mini);
        flash(houseEl, 'g-bump', 500);
        s.tiggy('happy');
        placed++;
        s.progress(placed, total);
        s.guard(ctx.correct(w.id, !wrongs[w.id])).then(function () {
          busy = false;
          if (placed >= total) s.finish(total - Object.keys(wrongs).length, total);
        }, function () { /* cancelled */ });
      } else {
        wrongs[w.id] = (wrongs[w.id] || 0) + 1;
        flash(card, 'g-wobble', 600);
        s.tiggy('thinking');
        s.guard(ctx.wrong(w.id)).then(function () {
          if (wrongs[w.id] >= 2) {
            glowHouse(w.island);
            return s.ru('Я помогу тебе!');
          }
        }).then(function () { busy = false; }, function () { /* cancelled */ });
      }
    }
    houseEls.forEach(function (h) {
      h.el.addEventListener('click', function () {
        if (busy || s.dead) return;
        if (selected) { drop(selected, h.el); return; }
        flash(h.el, 'g-bump', 500);
        if (h.isl.icon) s.say(h.isl.icon).catch(function () {});
      });
    });
    function intro() {
      var chain = s.ru('Разложи по домикам!');
      houseEls.forEach(function (h) {
        chain = chain.then(function () {
          flash(h.el, 'g-bump', 600);
          return h.isl.icon ? s.say(h.isl.icon) : null;
        });
      });
      return chain;
    }
    s.setRepeat(intro);
    s.progress(0, total);
    s.tiggy('helping');
    return intro();
  }

  // GAME 8 — WHAT IS IT?
  var BUBBLE_COLORS = ['#5FB7E8', '#F6A04D', '#8BD17C'];
  function gWhatIsIt(s) {
    var ctx = s.ctx, rounds = 6, n = (ctx.calm || ctx.level <= 1) ? 2 : 3;
    var targets = pickTargets(ctx, rounds), i = 0, score = 0;
    function round() {
      if (i >= rounds) return s.finish(score, rounds);
      s.progress(i, rounds);
      var t = targets[i];
      ctx.root.setAttribute('data-target', t.id);
      var opts = shuffle([t].concat(distractors(ctx, t, n - 1)));
      s.area.innerHTML = '';
      var wrap = el('div', 'g-what');
      var big = picCard(s, t, 'g-big g-in');
      big.removeAttribute('data-id');
      var col = el('div', 'g-bubbles');
      var check = el('button', 'g-check', uiIcon('check'));
      check.type = 'button';
      check.setAttribute('aria-label', 'Это ответ');
      wrap.appendChild(big); wrap.appendChild(col); wrap.appendChild(check);
      s.area.appendChild(wrap);
      big.addEventListener('click', function () { s.ru('Это что?').catch(function () {}); });
      var wrongs = 0, sel = null, busy = false;
      return new Promise(function (resolve) {
        var bubbles = opts.map(function (w, k) {
          var b = el('button', 'g-bubble g-in g-opt');
          b.type = 'button';
          b.setAttribute('data-id', w.id);
          b.style.background = BUBBLE_COLORS[k % BUBBLE_COLORS.length];
          b.style.animationDelay = (k * 100) + 'ms';
          b.innerHTML = '<span class="g-bub-ic">' + uiIcon('speaker') + '</span><span class="g-wave"><i></i><i></i><i></i><i></i><i></i></span>';
          col.appendChild(b);
          b.addEventListener('click', function () {
            if (busy || s.dead || b.classList.contains('g-off')) return;
            if (sel === b) { answer(b); return; }
            bubbles.forEach(function (x) { x.classList.remove('g-sel'); });
            sel = b; b.classList.add('g-sel', 'g-playing');
            check.classList.add('show');
            s.say(w.id).then(function () { b.classList.remove('g-playing'); }, function () {});
          });
          return b;
        });
        check.addEventListener('click', function () { if (sel && !busy) answer(sel); });
        function answer(b) {
          if (busy || s.dead) return;
          busy = true;
          var id = b.getAttribute('data-id');
          if (id === t.id) {
            b.classList.add('g-right');
            check.classList.remove('show');
            s.tiggy('happy');
            s.guard(ctx.correct(t.id, wrongs === 0)).then(function () { resolve(wrongs === 0); }, function () {});
          } else {
            wrongs++;
            flash(b, 'g-wobble', 600);
            b.classList.add('g-off'); b.classList.remove('g-sel');
            sel = null; check.classList.remove('show');
            s.tiggy('thinking');
            s.guard(ctx.wrong(t.id)).then(function () {
              if (wrongs >= 2) {
                var right = bubbles.filter(function (x) { return x.getAttribute('data-id') === t.id; })[0];
                right.classList.add('g-glow');
                s.tiggy('helping');
                return s.ru('Я помогу тебе!').then(function () { return s.say(t.id, { slow: true }); });
              }
            }).then(function () { busy = false; }, function () {});
          }
        }
        s.setRepeat(function () { return s.ru('Нажми на правильное слово!'); });
        s.tiggy('curious');
        (i === 0 ? s.ru('Это что?').then(function () { return s.ru('Нажми на правильное слово!'); }) : s.ru('Это что?')).catch(function () {});
      }).then(function (first) {
        if (first) score++;
        i++;
        return s.wait(700).then(round);
      });
    }
    return round();
  }

  // GAME 9 — FIND IT IN THE WORLD
  function gWorld(s) {
    var ctx = s.ctx, pool = poolOf(ctx), all = ctx.all || [];
    var island = ctx.island;
    if (!island || island === 'phrases') {
      var counts = {};
      pool.forEach(function (w) { if (w.island !== 'phrases') counts[w.island] = (counts[w.island] || 0) + 1; });
      island = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })[0] || 'fruit';
    }
    var max = (ctx.calm || ctx.level <= 1) ? 8 : 11;
    var known = shuffle(pool.filter(function (w) { return w.island === island; }));
    var objs = distinctEn(known.concat(shuffle(all.filter(function (w) { return w.island === island; })))).slice(0, max);
    if (objs.length < 6) objs = distinctEn(objs.concat(shuffle(pool))).slice(0, max);
    var rounds = Math.min(6, objs.length);
    var knownKeys = known.map(enKey);
    var targets = objs.slice().sort(function (a, b) { return (knownKeys.indexOf(enKey(b)) >= 0) - (knownKeys.indexOf(enKey(a)) >= 0); }).slice(0, rounds);
    targets = shuffle(targets);
    s.area.innerHTML = '';
    var sc = buildScene(s, island);
    // 6 x 3 slot grid with jitter
    var slots = [];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 6; c++) slots.push([c, r]);
    slots = shuffle(slots);
    var items = objs.map(function (w, k) {
      var sl = slots[k];
      var o = el('button', 'g-obj');
      o.type = 'button';
      o.setAttribute('data-id', w.id);
      o.style.left = (3 + sl[0] * 16 + rnd(-2, 2)).toFixed(1) + '%';
      o.style.top = (8 + sl[1] * 29 + rnd(-3, 3)).toFixed(1) + '%';
      o.style.setProperty('--rot', rnd(-10, 10).toFixed(1) + 'deg');
      o.style.animationDelay = (-rnd(0, 4)).toFixed(1) + 's';
      o.innerHTML = '<div class="g-pic">' + ctx.art(w.id) + '</div>';
      sc.appendChild(o);
      return { id: w.id, el: o };
    });
    var i = 0, score = 0;
    function round() {
      if (i >= rounds) return s.finish(score, rounds);
      s.progress(i, rounds);
      var t = targets[i];
      var live = items.filter(function (x) { return !x.el.classList.contains('g-found'); });
      s.setRepeat(function () { return s.ask(t.id); });
      s.tiggy('listening');
      var p = choose(s, t.id, live, { onRight: function (it) { it.el.classList.add('g-found'); } });
      return s.ask(t.id).then(function () { return p; }).then(function (first) {
        if (first) score++;
        i++;
        return s.wait(700).then(round);
      });
    }
    return s.ru('Найди на острове!').then(round);
  }

  // GAME 10 — LITTLE ADVENTURE
  var DOOR = '<svg viewBox="0 0 100 130"><path d="M8 128V48a42 42 0 0 1 84 0v80z" fill="#B07A45" stroke="#3B2F2A" stroke-width="4"/><path d="M18 128V50a32 32 0 0 1 64 0v78z" fill="#4A3426"/></svg>';
  var LEAF = '<svg viewBox="0 0 64 80"><path d="M2 78V34A30 30 0 0 1 62 34v44z" fill="#E59B52" stroke="#3B2F2A" stroke-width="3.5"/><path d="M14 72V36M32 72V20M50 72V36" stroke="#C47A35" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="52" r="5" fill="#FFD45C" stroke="#3B2F2A" stroke-width="2.5"/></svg>';
  var CHEST = '<div class="g-chest-base"><svg viewBox="0 0 120 70"><rect x="4" y="4" width="112" height="62" rx="10" fill="#C98444" stroke="#3B2F2A" stroke-width="4"/><rect x="4" y="22" width="112" height="10" fill="#FFD45C" stroke="#3B2F2A" stroke-width="3"/><rect x="50" y="14" width="20" height="26" rx="5" fill="#FFD45C" stroke="#3B2F2A" stroke-width="3"/></svg><div class="g-gold"><i></i><i></i><i></i><i></i><i></i></div></div><div class="g-chest-lid"><svg viewBox="0 0 120 50"><path d="M4 46V30Q4 4 60 4t56 26v16z" fill="#D9934F" stroke="#3B2F2A" stroke-width="4"/><path d="M30 8v38M90 8v38" stroke="#FFD45C" stroke-width="7"/></svg></div>';

  function gAdventure(s) {
    var ctx = s.ctx, steps = 5, n = ctx.calm ? 2 : 3;
    var targets = pickTargets(ctx, steps), score = 0;
    var island = ctx.island && ctx.island !== 'phrases' ? ctx.island : 'nature';
    s.area.innerHTML = '';
    var sc = buildScene(s, island);
    sc.classList.add('g-adv');
    var P = [[6, 70], [21, 46], [36, 70], [51, 46], [66, 70], [81, 46], [93, 70]];
    var path = el('div', 'g-path');
    var d = 'M' + P.map(function (p) { return (p[0] * 10) + ' ' + (p[1] * 6 + 40); }).join(' L');
    path.innerHTML = '<svg viewBox="0 0 1000 600" preserveAspectRatio="none"><path d="' + d + '" fill="none" stroke="#F3D9A4" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 26" stroke-linecap="round" opacity=".8"/></svg>';
    sc.appendChild(path);
    var gates = [];
    for (var g = 1; g <= steps; g++) {
      var gate = el('div', 'g-gate');
      gate.style.left = P[g][0] + '%';
      gate.style.top = P[g][1] + '%';
      gate.innerHTML = '<div class="g-door">' + DOOR + '<div class="g-leaf">' + LEAF + '</div></div>';
      sc.appendChild(gate);
      gates.push(gate);
    }
    var chest = el('div', 'g-chest', CHEST);
    chest.style.left = P[6][0] + '%'; chest.style.top = P[6][1] + '%';
    sc.appendChild(chest);
    var inv = el('div', 'g-inv');
    for (var k = 0; k < steps; k++) inv.appendChild(el('div', 'g-inv-slot'));
    sc.appendChild(inv);
    var hero = el('div', 'g-hero');
    var heroCtl = null;
    try {
      if (window.Tiggy && typeof Tiggy.mount === 'function') heroCtl = Tiggy.mount(hero);
      else hero.innerHTML = (window.LEA_ART && LEA_ART.word) ? LEA_ART.word('tiger') : '<div class="g-hero-dot"></div>';
    } catch (e) { hero.innerHTML = '<div class="g-hero-dot"></div>'; }
    sc.appendChild(hero);
    function heroState(st) { try { if (heroCtl && heroCtl.set) heroCtl.set(st); } catch (e) { /* ignore */ } }
    function walkTo(p, dx) {
      hero.classList.add('g-walking');
      heroState('dancing');
      hero.style.left = (p[0] + (dx || 0)) + '%';
      hero.style.top = p[1] + '%';
      return s.wait(ctx.calm ? 1700 : 1300).then(function () { hero.classList.remove('g-walking'); heroState('idle'); });
    }
    hero.style.left = P[0][0] + '%'; hero.style.top = P[0][1] + '%';
    var panel = el('div', 'g-panel');
    var prow = el('div', 'g-row g-n' + n);
    panel.appendChild(prow);
    sc.appendChild(panel);
    var step = 0;
    function next() {
      if (step >= steps) return finale();
      s.progress(step, steps);
      var t = targets[step];
      return walkTo(P[step + 1], -6).then(function () {
        heroState('curious');
        var opts = shuffle([t].concat(distractors(ctx, t, n - 1)));
        prow.innerHTML = '';
        var items = opts.map(function (w, j) {
          var c = picCard(s, w, 'g-in');
          c.style.animationDelay = (j * 90) + 'ms';
          prow.appendChild(c);
          return { id: w.id, el: c };
        });
        panel.classList.add('show');
        s.setRepeat(function () { return s.ask(t.id); });
        var p = choose(s, t.id, items);
        return s.ru('Открой дверь!').then(function () { return s.ask(t.id); }).then(function () { return p; });
      }).then(function (first) {
        if (first) score++;
        panel.classList.remove('show');
        gates[step].classList.add('g-open');
        s.sfx('unlock');
        var slot = inv.childNodes[step];
        slot.innerHTML = ctx.art(t.id);
        slot.classList.add('got');
        heroState('happy');
        return s.wait(700);
      }).then(function () {
        return walkTo(P[step + 1], 3);
      }).then(function () { step++; return next(); });
    }
    function finale() {
      s.progress(steps, steps);
      return walkTo(P[6], -7).then(function () {
        chest.classList.add('g-open');
        heroState('celebration');
        s.sfx('win');
        return s.ru('Ура! Сокровище!');
      }).then(function () { return s.wait(1200); }).then(function () { s.finish(score, steps); });
    }
    s.tiggy('happy');
    return s.ru('Отправляемся в приключение!').then(next);
  }

  // ---------- registry ----------
  function wrap(id, fn) {
    return {
      start: function (ctx) {
        var s = makeSession(ctx, id);
        Promise.resolve().then(function () { return fn(s); }).catch(function (e) {
          if (e !== CANCEL) console.warn('[game ' + id + ']', e);
        });
        return s;
      }
    };
  }

  window.LEA_GAMES = {
    listen: wrap('listen', gListen),
    disappear: wrap('disappear', gDisappear),
    memory: wrap('memory', gMemory),
    animal: wrap('animal', gAnimal),
    tap: wrap('tap', gTap),
    puzzle: wrap('puzzle', gPuzzle),
    sort: wrap('sort', gSort),
    whatisit: wrap('whatisit', gWhatIsIt),
    world: wrap('world', gWorld),
    adventure: wrap('adventure', gAdventure)
  };
})();
