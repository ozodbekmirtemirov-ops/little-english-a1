/* LULU — the friendly girl bunny. Original character for Little English Adventure A1.
   Same API as Tiggy: Lulu.svg() / Lulu.svgStatic(state) / Lulu.mount(el) -> { set(state), say(on), el, state }
   Exported as window.Lulu and window.Tiggy (so the shared app code works unchanged).
   Parts carry class names t-<part> (and data-part) so several Lulus can live on one page. */
(function () {
  var OUT = '#3B2F2A', FUR = '#F4ECF7', FUR2 = '#E6D9EE', LAV = '#C9B8F0', PAD = '#F7B3C8',
      PINK = '#F27E95', BLUSH = '#F9A7B0', EARIN = '#F7B6CD', BOW = '#F58AB3', BOW2 = '#E8679A';
  var uid = 0;

  function parts(p) {
    var s = '';
    s += '<defs>' +
      '<radialGradient id="' + p + 'gH" cx="42%" cy="30%" r="78%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="' + FUR + '"/></radialGradient>' +
      '<radialGradient id="' + p + 'gB" cx="45%" cy="30%" r="80%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="' + FUR2 + '"/></radialGradient>' +
      '</defs>';
    s += '<ellipse class="t-shadow" data-part="shadow" cx="100" cy="212" rx="50" ry="6" fill="rgba(59,47,42,.14)"/>';
    s += '<g class="t-all" data-part="all">';
    // fluffy round tail
    s += '<g class="t-tail" data-part="tail">' +
      '<circle cx="146" cy="186" r="15" fill="#fff" stroke="' + OUT + '" stroke-width="3"/>' +
      '<circle cx="156" cy="178" r="9" fill="#fff" stroke="' + OUT + '" stroke-width="3"/>' +
      '<circle cx="146" cy="186" r="13" fill="#fff"/><circle cx="155" cy="179" r="7" fill="#fff"/>' +
      '<path d="M140 182 q4 -4 9 -2" stroke="#E7DDEE" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
    // big bunny feet
    s += '<g class="t-feet" data-part="feet">' +
      '<ellipse cx="74" cy="203" rx="23" ry="11" fill="' + FUR + '" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="126" cy="203" rx="23" ry="11" fill="' + FUR + '" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="66" cy="205" rx="6" ry="4" fill="' + PAD + '"/><ellipse cx="134" cy="205" rx="6" ry="4" fill="' + PAD + '"/>' +
      '<circle cx="79" cy="201" r="2.6" fill="' + PAD + '"/><circle cx="85" cy="204" r="2.6" fill="' + PAD + '"/>' +
      '<circle cx="121" cy="201" r="2.6" fill="' + PAD + '"/><circle cx="115" cy="204" r="2.6" fill="' + PAD + '"/>' +
      '</g>';
    // body with a little dress collar
    s += '<g class="t-body" data-part="body">' +
      '<ellipse cx="100" cy="168" rx="44" ry="39" fill="url(#' + p + 'gB)" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="100" cy="176" rx="26" ry="25" fill="#FFFFFF"/>' +
      '<path d="M66 142 q34 22 68 0 l-3 15 q-31 18 -62 0 z" fill="' + LAV + '" stroke="' + OUT + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M100 157 l-9 -6 q-3 6 0 12 z M100 157 l9 -6 q3 6 0 12 z" fill="' + BOW + '" stroke="' + OUT + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="157" r="3.5" fill="' + BOW2 + '" stroke="' + OUT + '" stroke-width="2"/>' +
      '</g>';
    // head (ears first so they sit behind the face)
    s += '<g class="t-head" data-part="head">' +
      '<g class="t-earL" data-part="earL">' +
        '<path d="M70 62 C 50 40, 46 2, 62 -14 C 78 -24, 92 -6, 90 22 C 89 40, 86 54, 84 62 Z" fill="' + FUR + '" stroke="' + OUT + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M74 56 C 62 38, 58 8, 66 -4 C 75 -11, 83 2, 82 22 C 81 38, 80 48, 79 56 Z" fill="' + EARIN + '"/></g>' +
      '<g class="t-earR" data-part="earR">' +
        '<path d="M116 62 C 112 44, 112 16, 124 0 C 134 -12, 152 -8, 150 8 C 148 28, 138 48, 130 62 Z" fill="' + FUR + '" stroke="' + OUT + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M120 56 C 118 40, 120 18, 128 8 C 135 0, 144 2, 143 12 C 141 28, 134 44, 126 56 Z" fill="' + EARIN + '"/>' +
      '</g>' +
      '<ellipse cx="100" cy="100" rx="64" ry="53" fill="url(#' + p + 'gH)" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="84" cy="64" rx="24" ry="8" fill="#fff" opacity=".7"/>' +
      '<g class="t-bow" data-part="bow">' +
        '<g transform="translate(128 56) rotate(-18) scale(1.15)">' +
          '<path d="M0 0 L-17 -10 Q-21 0 -17 10 Z" fill="' + BOW + '" stroke="' + OUT + '" stroke-width="2.5" stroke-linejoin="round"/>' +
          '<path d="M0 0 L17 -10 Q21 0 17 10 Z" fill="' + BOW + '" stroke="' + OUT + '" stroke-width="2.5" stroke-linejoin="round"/>' +
          '<circle cx="0" cy="0" r="5.5" fill="' + BOW2 + '" stroke="' + OUT + '" stroke-width="2.5"/>' +
          '<circle cx="-12" cy="-3" r="2" fill="#fff" opacity=".7"/><circle cx="10" cy="-4" r="2" fill="#fff" opacity=".7"/></g>' +
      '</g>' +
      // fluffy fringe
      '<path d="M88 50 q6 -8 12 0 q6 -8 12 0" fill="' + FUR + '" stroke="' + OUT + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="127" rx="24" ry="16" fill="#FFFFFF"/>' +
      '<ellipse cx="58" cy="120" rx="11" ry="6.5" fill="' + BLUSH + '" opacity=".75"/>' +
      '<ellipse cx="142" cy="120" rx="11" ry="6.5" fill="' + BLUSH + '" opacity=".75"/>' +
      // whiskers
      '<g stroke="#B9A9C2" stroke-width="2" stroke-linecap="round" fill="none">' +
        '<path d="M70 126 l-20 -3"/><path d="M70 131 l-19 3"/><path d="M130 126 l20 -3"/><path d="M130 131 l19 3"/></g>' +
      // eyes (open) with lashes
      '<g class="t-eyes" data-part="eyes">' +
        '<ellipse cx="77" cy="99" rx="14" ry="16.5" fill="#fff" stroke="' + OUT + '" stroke-width="3"/>' +
        '<ellipse cx="123" cy="99" rx="14" ry="16.5" fill="#fff" stroke="' + OUT + '" stroke-width="3"/>' +
        '<path d="M64 88 l-6 -5 M67 84 l-4 -6 M136 88 l6 -5 M133 84 l4 -6" stroke="' + OUT + '" stroke-width="2.5" stroke-linecap="round"/>' +
        '<g class="t-pupils" data-part="pupils">' +
          '<ellipse cx="79" cy="102" rx="9.5" ry="11.5" fill="#3A2A3F"/><ellipse cx="121" cy="102" rx="9.5" ry="11.5" fill="#3A2A3F"/>' +
          '<ellipse cx="79" cy="106" rx="6" ry="5" fill="#7B5A8C" opacity=".55"/><ellipse cx="121" cy="106" rx="6" ry="5" fill="#7B5A8C" opacity=".55"/>' +
          '<circle cx="83" cy="96" r="4.3" fill="#fff"/><circle cx="125" cy="96" r="4.3" fill="#fff"/>' +
          '<circle cx="75" cy="107" r="2" fill="#fff"/><circle cx="117" cy="107" r="2" fill="#fff"/>' +
        '</g>' +
      '</g>' +
      '<g class="t-eyesClosed" data-part="eyesClosed" fill="none" stroke="' + OUT + '" stroke-width="4" stroke-linecap="round">' +
        '<path d="M64 102 q13 9 26 0"/><path d="M110 102 q13 9 26 0"/><path d="M64 102 l-5 3 M136 102 l5 3" stroke-width="2.5"/></g>' +
      '<g class="t-eyesHappy" data-part="eyesHappy" fill="none" stroke="' + OUT + '" stroke-width="4.5" stroke-linecap="round">' +
        '<path d="M64 105 q13 -15 26 0"/><path d="M110 105 q13 -15 26 0"/></g>' +
      // nose
      '<path d="M94 117 q6 -4 12 0 q-1 5 -6 7 q-5 -2 -6 -7 z" fill="' + PINK + '" stroke="' + OUT + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<ellipse cx="98" cy="118" rx="2.4" ry="1.3" fill="#fff" opacity=".8"/>' +
      // mouths
      '<g class="t-mouthSmile" data-part="mouthSmile">' +
        '<path d="M100 124 v4" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="95.5" y="129" width="9" height="7" rx="1.5" fill="#fff" stroke="' + OUT + '" stroke-width="2"/><path d="M100 129 v7" stroke="' + OUT + '" stroke-width="1.5"/>' +
        '<path d="M90 128 q5 5 10 0 q5 5 10 0" fill="none" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<g class="t-mouthOpen" data-part="mouthOpen">' +
        '<path d="M100 124 v3" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M89 128 q11 3 22 0 q-1 15 -11 15 q-10 0 -11 -15 z" fill="#8E3B55" stroke="' + OUT + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="95.5" y="128.5" width="9" height="6" rx="1.5" fill="#fff" stroke="' + OUT + '" stroke-width="1.8"/><path d="M100 128.5 v6" stroke="' + OUT + '" stroke-width="1.4"/>' +
        '<ellipse cx="100" cy="139" rx="5.5" ry="3" fill="#F48AA6"/></g>' +
      '<g class="t-mouthO" data-part="mouthO">' +
        '<path d="M100 124 v3" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>' +
        '<ellipse cx="100" cy="133" rx="5" ry="6" fill="#8E3B55" stroke="' + OUT + '" stroke-width="2.5"/></g>' +
      '</g>';
    // arms
    s += '<g class="t-armL" data-part="armL">' +
      '<path d="M68 152 L 63 176" stroke="' + OUT + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M68 152 L 63 176" stroke="' + FUR + '" stroke-width="16" stroke-linecap="round"/>' +
      '<circle cx="63" cy="180" r="11.5" fill="' + FUR + '" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="63" cy="182" rx="5" ry="3.6" fill="' + PAD + '"/></g>';
    s += '<g class="t-armR" data-part="armR">' +
      '<path d="M132 152 L 137 176" stroke="' + OUT + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M132 152 L 137 176" stroke="' + FUR + '" stroke-width="16" stroke-linecap="round"/>' +
      '<circle cx="137" cy="180" r="11.5" fill="' + FUR + '" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="137" cy="182" rx="5" ry="3.6" fill="' + PAD + '"/></g>';
    s += '</g>'; // t-all
    // props
    s += '<g class="t-zzz" data-part="zzz" font-family="Nunito, Trebuchet MS, sans-serif" font-weight="900" fill="#7C8FE0" stroke="#fff" stroke-width="1.5" paint-order="stroke">' +
      '<text class="z1" x="160" y="60" font-size="18">z</text><text class="z2" x="173" y="44" font-size="24">Z</text><text class="z3" x="188" y="28" font-size="14">z</text></g>';
    s += '<g class="t-think" data-part="think" fill="#fff" stroke="' + OUT + '" stroke-width="2.5">' +
      '<circle class="d1" cx="32" cy="78" r="4"/><circle class="d2" cx="22" cy="61" r="6"/><circle class="d3" cx="18" cy="38" r="10"/>' +
      '<text x="18" y="43" font-size="13" font-family="Nunito, sans-serif" font-weight="900" text-anchor="middle" fill="' + OUT + '" stroke="none">?</text></g>';
    s += '<g class="t-bang" data-part="bang" font-family="Nunito, Trebuchet MS, sans-serif" font-weight="900">' +
      '<text x="176" y="78" font-size="38" text-anchor="middle" fill="#C98AD6" stroke="' + OUT + '" stroke-width="2.5" paint-order="stroke">!</text>' +
      '<path d="M162 52 l-6 -6 M178 42 l2 -8 M192 52 l7 -4" stroke="#C98AD6" stroke-width="3" stroke-linecap="round"/></g>';
    s += '<g class="t-waves" data-part="waves" fill="none" stroke="#5FB7E8" stroke-width="4" stroke-linecap="round">' +
      '<path class="w1" d="M172 104 q7 9 0 18"/><path class="w2" d="M181 97 q12 16 0 32"/></g>';
    s += '<g class="t-heart" data-part="heart"><path d="M30 120 c-6 -8 -18 -2 -12 8 l12 11 l12 -11 c6 -10 -6 -16 -12 -8z" fill="#F27E95" stroke="' + OUT + '" stroke-width="2.5" stroke-linejoin="round"/></g>';
    s += '<g class="t-sparkle" data-part="sparkle" fill="#FFD45C" stroke="' + OUT + '" stroke-width="1.5">' +
      star(22, 120, 9) + star(182, 110, 8) + star(28, 40, 7) + star(178, 36, 10) + star(14, 176, 6) + star(190, 176, 6) + '</g>';
    return s;
  }
  function star(x, y, r) {
    var i = r * 0.35;
    return '<path class="sp" d="M' + x + ' ' + (y - r) + ' Q' + (x + i) + ' ' + (y - i) + ' ' + (x + r) + ' ' + y +
      ' Q' + (x + i) + ' ' + (y + i) + ' ' + x + ' ' + (y + r) + ' Q' + (x - i) + ' ' + (y + i) + ' ' + (x - r) + ' ' + y +
      ' Q' + (x - i) + ' ' + (y - i) + ' ' + x + ' ' + (y - r) + 'Z"/>';
  }

  function svg() {
    uid++;
    return '<svg class="tiggy-svg" viewBox="0 -28 200 248" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lulu">' + parts('lu' + uid + '_') + '</svg>';
  }

  // ---- Static poses (for stickers / thumbnails) ----------------------------
  var POSE = {
    idle:        { },
    happy:       { all: 'translate(0 -4)', armL: 'rotate(30 66 150)', armR: 'rotate(-30 134 150)', eyes: 'happy', mouth: 'open' },
    thinking:    { head: 'rotate(-7 100 140)', armR: 'rotate(118 134 150)', pupils: 'translate(-3 -4)', show: ['think'] },
    helping:     { head: 'rotate(5 100 140)', armL: 'rotate(128 66 150)', mouth: 'open', show: ['heart'] },
    listening:   { head: 'rotate(8 100 140)', armR: 'rotate(-150 134 150)', pupils: 'translate(3 0)', show: ['waves'] },
    pointing:    { all: 'rotate(3 100 210)', armR: 'rotate(-86 134 150)', pupils: 'translate(4 0)', mouth: 'open' },
    'pointing-left': { all: 'rotate(-3 100 210)', armL: 'rotate(86 66 150)', pupils: 'translate(-4 0)', mouth: 'open' },
    celebration: { all: 'translate(0 -10)', armL: 'rotate(158 66 150)', armR: 'rotate(-158 134 150)', eyes: 'happy', mouth: 'open', show: ['sparkle'] },
    sleeping:    { head: 'rotate(8 100 140) translate(0 4)', earL: 'rotate(-42 80 58)', earR: 'rotate(46 120 58)', eyes: 'closed', mouth: 'o', show: ['zzz'] },
    dancing:     { all: 'rotate(-8 100 210)', armL: 'rotate(150 66 150)', armR: 'rotate(-40 134 150)', eyes: 'happy', mouth: 'open' },
    curious:     { all: 'rotate(4 100 210)', eyesScale: true, mouth: 'o', show: ['bang'] },
    thinkingEars: {}
  };

  function svgStatic(state) {
    var p = POSE[state] || POSE.idle;
    uid++;
    var s = parts('lus' + uid + '_');
    function tr(cls, t) {
      if (!t) return;
      s = s.replace('class="' + cls + '"', 'class="' + cls + '" transform="' + t + '"');
    }
    tr('t-all', p.all); tr('t-head', p.head); tr('t-earL', p.earL); tr('t-earR', p.earR); tr('t-armL', p.armL); tr('t-armR', p.armR); tr('t-pupils', p.pupils);
    if (p.eyesScale) tr('t-eyes', 'translate(100 100) scale(1.12) translate(-100 -100)');
    var hide = ['t-heart', 't-zzz', 't-think', 't-bang', 't-waves', 't-sparkle', 't-eyesClosed', 't-eyesHappy', 't-mouthOpen', 't-mouthO'];
    if (p.eyes === 'happy') { hide.push('t-eyes'); hide.splice(hide.indexOf('t-eyesHappy'), 1); }
    if (p.eyes === 'closed') { hide.push('t-eyes'); hide.splice(hide.indexOf('t-eyesClosed'), 1); }
    if (p.mouth === 'open') { hide.push('t-mouthSmile'); hide.splice(hide.indexOf('t-mouthOpen'), 1); }
    if (p.mouth === 'o') { hide.push('t-mouthSmile'); hide.splice(hide.indexOf('t-mouthO'), 1); }
    (p.show || []).forEach(function (n) { var k = hide.indexOf('t-' + n); if (k >= 0) hide.splice(k, 1); });
    hide.forEach(function (c) { s = s.replace('class="' + c + '"', 'class="' + c + '" display="none"'); });
    return '<svg class="tiggy-static" viewBox="0 -28 200 248" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lulu">' + s + '</svg>';
  }

  // ---- CSS -----------------------------------------------------------------
  var CSS = [
    '.tiggy{position:relative;--spd:1}',
    'body.calm .tiggy{--spd:1.8}',
    '.tiggy svg{width:100%;height:100%;display:block;overflow:visible}',
    '.tiggy svg *{transform-box:view-box}',
    '.tiggy .t-all{transform-origin:100px 210px;transition:transform .35s}',
    '.tiggy .t-head{transform-origin:100px 150px;transition:transform .35s}',
    '.tiggy .t-armL{transform-origin:66px 150px;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}',
    '.tiggy .t-armR{transform-origin:134px 150px;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}',
    '.tiggy .t-tail{transform-origin:146px 186px;animation:lu-tail calc(1.6s*var(--spd)) ease-in-out infinite}',
    '.tiggy .t-body{transform-origin:100px 206px;animation:tg-breathe calc(3s*var(--spd)) ease-in-out infinite}',
    '.tiggy .t-eyes{transform-origin:100px 100px;animation:tg-blink calc(4.6s*var(--spd)) infinite}',
    '.tiggy .t-pupils{transition:transform .3s}',
    '.tiggy .t-earL{transform-origin:80px 58px;transition:transform .4s}.tiggy .t-earR{transform-origin:120px 58px;transition:transform .4s}',
    '.tiggy.t-idle .t-earL{animation:lu-earL calc(3.2s*var(--spd)) ease-in-out infinite}.tiggy.t-idle .t-earR{animation:lu-earR calc(3.2s*var(--spd)) ease-in-out infinite}',
    '.t-happy .t-earL,.t-celebration .t-earL,.t-dancing .t-earL{animation:lu-flapL calc(.6s*var(--spd)) ease-in-out infinite}.t-happy .t-earR,.t-celebration .t-earR,.t-dancing .t-earR{animation:lu-flapR calc(.6s*var(--spd)) ease-in-out infinite}',
    '.t-thinking .t-earR{transform:rotate(38deg)}.t-thinking .t-earL{transform:rotate(-6deg)}',
    '.t-helping .t-earL{transform:rotate(-12deg)}.t-helping .t-earR{transform:rotate(12deg)}',
    '.t-sleeping .t-earL{transform:rotate(-42deg)}.t-sleeping .t-earR{transform:rotate(46deg)}',
    '.tiggy .t-shadow{transform-origin:100px 212px}',
    // hidden by default
    '.tiggy .t-eyesClosed,.tiggy .t-eyesHappy,.tiggy .t-mouthOpen,.tiggy .t-mouthO,.tiggy .t-zzz,.tiggy .t-think,.tiggy .t-bang,.tiggy .t-waves,.tiggy .t-sparkle,.tiggy .t-heart{display:none}',
    // idle
    '.tiggy.t-idle .t-head{animation:tg-bob calc(3s*var(--spd)) ease-in-out infinite}',
    // happy
    '.t-happy .t-all{animation:tg-bounce calc(.6s*var(--spd)) ease-in-out infinite}',
    '.t-happy .t-shadow{animation:tg-shadow calc(.6s*var(--spd)) ease-in-out infinite}',
    '.t-happy .t-armL{transform:rotate(35deg)}.t-happy .t-armR{transform:rotate(-35deg)}',
    '.t-happy .t-eyes,.t-celebration .t-eyes,.t-dancing .t-eyes{display:none}',
    '.t-happy .t-eyesHappy,.t-celebration .t-eyesHappy,.t-dancing .t-eyesHappy{display:inline}',
    '.t-happy .t-mouthSmile,.t-celebration .t-mouthSmile,.t-dancing .t-mouthSmile,.t-helping .t-mouthSmile,.t-pointing .t-mouthSmile{display:none}',
    '.t-happy .t-mouthOpen,.t-celebration .t-mouthOpen,.t-dancing .t-mouthOpen,.t-helping .t-mouthOpen,.t-pointing .t-mouthOpen{display:inline}',
    // thinking
    '.t-thinking .t-head{transform:rotate(-7deg)}',
    '.t-thinking .t-armR{transform:rotate(118deg)}',
    '.t-thinking .t-pupils{transform:translate(-3px,-4px)}',
    '.t-thinking .t-think{display:inline}',
    '.t-thinking .t-think .d1{animation:tg-pop calc(1.8s*var(--spd)) infinite}',
    '.t-thinking .t-think .d2{animation:tg-pop calc(1.8s*var(--spd)) .3s infinite}',
    '.t-thinking .t-think .d3{animation:tg-pop calc(1.8s*var(--spd)) .6s infinite}',
    '.t-think circle{transform-origin:center;transform-box:fill-box}',
    // helping
    '.t-helping .t-head{transform:rotate(5deg)}',
    '.t-helping .t-heart{display:inline;transform-box:fill-box;transform-origin:center;animation:tg-pop calc(1.4s*var(--spd)) infinite}',
    '.t-helping .t-armL{transform:rotate(128deg);animation:tg-offer calc(1.4s*var(--spd)) ease-in-out infinite}',
    // listening
    '.t-listening .t-head{transform:rotate(8deg)}',
    '.t-listening .t-armR{transform:rotate(-150deg)}',
    '.t-listening .t-pupils{transform:translate(3px,0)}',
    '.t-listening .t-earR{animation:lu-twitch calc(.8s*var(--spd)) ease-in-out infinite}.t-listening .t-earL{transform:rotate(-8deg)}',
    '.t-listening .t-waves{display:inline}',
    '.t-listening .t-waves .w1{animation:tg-fade calc(1.2s*var(--spd)) infinite}',
    '.t-listening .t-waves .w2{animation:tg-fade calc(1.2s*var(--spd)) .4s infinite}',
    // pointing
    '.t-pointing .t-all{transform:rotate(3deg)}',
    '.t-pointing .t-armR{animation:tg-point calc(1s*var(--spd)) ease-in-out infinite}',
    '.t-pointing .t-pupils{transform:translate(4px,0)}',
    '.t-pointing.t-left .t-all{transform:rotate(-3deg)}',
    '.t-pointing.t-left .t-armR{animation:none;transform:none}',
    '.t-pointing.t-left .t-armL{animation:tg-pointL calc(1s*var(--spd)) ease-in-out infinite}',
    '.t-pointing.t-left .t-pupils{transform:translate(-4px,0)}',
    // celebration
    '.t-celebration .t-all{animation:tg-jump calc(.8s*var(--spd)) ease-in-out infinite}',
    '.t-celebration .t-shadow{animation:tg-shadow calc(.8s*var(--spd)) ease-in-out infinite}',
    '.t-celebration .t-armL{transform:rotate(158deg);animation:tg-cheerL calc(.4s*var(--spd)) ease-in-out infinite alternate}',
    '.t-celebration .t-armR{transform:rotate(-158deg);animation:tg-cheerR calc(.4s*var(--spd)) ease-in-out infinite alternate}',
    '.t-celebration .t-sparkle{display:inline}',
    '.t-celebration .t-sparkle .sp{transform-box:fill-box;transform-origin:center;animation:tg-twinkle calc(.9s*var(--spd)) ease-in-out infinite}',
    '.t-celebration .t-sparkle .sp:nth-child(2n){animation-delay:.45s}',
    // sleeping
    '.t-sleeping .t-eyes,.t-sleeping .t-mouthSmile{display:none}',
    '.t-sleeping .t-eyesClosed,.t-sleeping .t-mouthO,.t-sleeping .t-zzz{display:inline}',
    '.t-sleeping .t-head{transform:rotate(8deg) translateY(4px)}',
    '.t-sleeping .t-body{animation-duration:calc(4.5s*var(--spd))}',
    '.t-sleeping .t-tail{animation:none}',
    '.t-sleeping .t-mouthO{transform-origin:100px 133px;animation:tg-snore calc(4.5s*var(--spd)) ease-in-out infinite}',
    '.t-zzz text{transform-box:fill-box;transform-origin:center}',
    '.t-sleeping .t-zzz .z1{animation:tg-z calc(3s*var(--spd)) infinite}',
    '.t-sleeping .t-zzz .z2{animation:tg-z calc(3s*var(--spd)) 1s infinite}',
    '.t-sleeping .t-zzz .z3{animation:tg-z calc(3s*var(--spd)) 2s infinite}',
    // dancing
    '.t-dancing .t-all{animation:tg-sway calc(1s*var(--spd)) ease-in-out infinite}',
    '.t-dancing .t-armL{animation:tg-danceL calc(1s*var(--spd)) ease-in-out infinite}',
    '.t-dancing .t-armR{animation:tg-danceR calc(1s*var(--spd)) ease-in-out infinite}',
    '.t-dancing .t-head{animation:tg-headbob calc(.5s*var(--spd)) ease-in-out infinite}',
    // curious
    '.t-curious .t-all{transform:rotate(4deg)}',
    '.t-curious .t-head{animation:tg-lean calc(1.6s*var(--spd)) ease-in-out infinite}',
    '.t-curious .t-eyes{transform:scale(1.13);animation:none}',
    '.t-curious .t-mouthSmile{display:none}.t-curious .t-mouthO{display:inline}',
    '.t-curious .t-bang{display:inline;transform-origin:176px 66px;animation:tg-bang calc(1.2s*var(--spd)) ease-in-out infinite}',
    '.t-curious .t-earL{animation:lu-perkL calc(1.2s*var(--spd)) ease-in-out infinite}.t-curious .t-earR{animation:lu-perkR calc(1.2s*var(--spd)) ease-in-out infinite}',
    // talking
    '.tiggy.t-say .t-mouthSmile,.tiggy.t-say .t-mouthO{display:none}',
    '.tiggy.t-say .t-mouthOpen{display:inline;transform-origin:100px 128px;animation:tg-talk .22s ease-in-out infinite alternate}',
    // keyframes
    '@keyframes lu-tail{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(10deg) scale(1.06)}}',
    '@keyframes lu-earL{0%,100%{transform:rotate(0)}50%{transform:rotate(-5deg)}}',
    '@keyframes lu-earR{0%,100%{transform:rotate(0)}50%{transform:rotate(6deg)}}',
    '@keyframes lu-flapL{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(-20deg)}}',
    '@keyframes lu-flapR{0%,100%{transform:rotate(4deg)}50%{transform:rotate(22deg)}}',
    '@keyframes lu-perkL{0%,100%{transform:rotate(6deg) scaleY(1.06)}50%{transform:rotate(2deg) scaleY(1.1)}}',
    '@keyframes lu-perkR{0%,100%{transform:rotate(-6deg) scaleY(1.06)}50%{transform:rotate(-2deg) scaleY(1.1)}}',
    '@keyframes lu-twitch{0%,100%{transform:rotate(0)}30%{transform:rotate(14deg)}60%{transform:rotate(4deg)}}',
    '@keyframes tg-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.015,1.035)}}',
    '@keyframes tg-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}',
    '@keyframes tg-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(2px) rotate(-1deg)}}',
    '@keyframes tg-bounce{0%,100%{transform:translateY(0) scale(1,1)}10%{transform:translateY(0) scale(1.04,.96)}50%{transform:translateY(-14px) scale(.98,1.03)}}',
    '@keyframes tg-shadow{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.75);opacity:.6}}',
    '@keyframes tg-jump{0%,100%{transform:translateY(0) scale(1.05,.95)}45%,55%{transform:translateY(-26px) scale(.97,1.04)}}',
    '@keyframes tg-cheerL{from{transform:rotate(150deg)}to{transform:rotate(170deg)}}',
    '@keyframes tg-cheerR{from{transform:rotate(-150deg)}to{transform:rotate(-170deg)}}',
    '@keyframes tg-twinkle{0%,100%{transform:scale(.6) rotate(0);opacity:.5}50%{transform:scale(1.2) rotate(20deg);opacity:1}}',
    '@keyframes tg-pop{0%,100%{transform:scale(.8);opacity:.6}50%{transform:scale(1.12);opacity:1}}',
    '@keyframes tg-offer{0%,100%{transform:rotate(120deg)}50%{transform:rotate(134deg)}}',
    '@keyframes tg-ear{0%,100%{transform:rotate(0)}50%{transform:rotate(-10deg)}}',
    '@keyframes tg-fade{0%{opacity:0}40%{opacity:1}100%{opacity:0}}',
    '@keyframes tg-point{0%,100%{transform:rotate(-86deg)}50%{transform:rotate(-80deg) translateX(3px)}}',
    '@keyframes tg-pointL{0%,100%{transform:rotate(86deg)}50%{transform:rotate(80deg) translateX(-3px)}}',
    '@keyframes tg-snore{0%,100%{transform:scale(.8)}50%{transform:scale(1.15)}}',
    '@keyframes tg-z{0%{transform:translate(-10px,14px) scale(.5);opacity:0}30%{opacity:1}100%{transform:translate(8px,-10px) scale(1.1);opacity:0}}',
    '@keyframes tg-sway{0%,100%{transform:rotate(-8deg) translateX(-4px)}50%{transform:rotate(8deg) translateX(4px)}}',
    '@keyframes tg-danceL{0%,100%{transform:rotate(150deg)}50%{transform:rotate(30deg)}}',
    '@keyframes tg-danceR{0%,100%{transform:rotate(-30deg)}50%{transform:rotate(-150deg)}}',
    '@keyframes tg-headbob{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}',
    '@keyframes tg-lean{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(3px,3px) rotate(4deg)}}',
    '@keyframes tg-bang{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.15) rotate(8deg)}}',
    '@keyframes tg-talk{from{transform:scaleY(.35)}to{transform:scaleY(1)}}',
    '@media (prefers-reduced-motion:reduce){.tiggy *{animation-duration:3s !important}}'
  ].join('\n');

  function injectCSS() {
    if (document.getElementById('tiggy-css')) return;
    var st = document.createElement('style');
    st.id = 'tiggy-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  var STATES = ['idle', 'happy', 'thinking', 'helping', 'listening', 'pointing', 'celebration', 'sleeping', 'dancing', 'curious'];

  function mount(el) {
    injectCSS();
    el.innerHTML = svg();
    el.classList.add('tiggy');
    var ctrl = {
      el: el,
      state: 'idle',
      set: function (state) {
        state = state || 'idle';
        var left = false;
        if (state === 'pointing-left') { state = 'pointing'; left = true; }
        if (state === 'pointing-right') state = 'pointing';
        if (STATES.indexOf(state) < 0) state = 'idle';
        STATES.forEach(function (s) { el.classList.remove('t-' + s); });
        el.classList.remove('t-left');
        el.classList.add('t-' + state);
        if (left) el.classList.add('t-left');
        ctrl.state = state;
        return ctrl;
      },
      say: function (on) { el.classList.toggle('t-say', !!on); return ctrl; }
    };
    ctrl.set('idle');
    return ctrl;
  }

  window.Lulu = { svg: svg, svgStatic: svgStatic, mount: mount, STATES: STATES, injectCSS: injectCSS, name: 'Lulu' };
  window.Tiggy = window.Lulu;
})();
