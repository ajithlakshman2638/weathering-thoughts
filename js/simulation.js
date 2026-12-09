/* ==========================================================
   simulation.js – simulation engines (no UI flow, no scoring)
   - App.PEOPLE   : the guide and the traveller
   - App.ART      : paths of the AI-generated pictures (Codex)
   - App.WX       : weather kinds, their sky-dial rules, words and stickers
   - App.TRIPS    : Aarav's four holiday weeks and each week's challenge
   - App.Reports  : seeded 7-day weather reports (different for every learner)
   - App.Sky      : live sky scene driven by sun / cloud / rain / wind levels
   - App.Sound    : short synthesised sound effects (Web Audio, no files)
   - App.Drag     : pointer drag-and-drop with tap/keyboard fallback
   - App.Anim     : transform animations that respect reduced motion
   ========================================================== */
(function () {
  'use strict';
  var App = window.App = window.App || {};

  /* ---------------- PROJECT: people ---------------- */
  App.PEOPLE = {
    guide: { name: 'Vihaan', img: 'Assets/Images/Characters/vihaan-half.webp', role: 'your weather-wise friend' },
    aarav: { name: 'Aarav', img: 'Assets/Images/Characters/aarav-half.webp', role: 'the traveller' }
  };

  /* ---------------- AI-generated art (Codex image generation, cut into WebP) ---------------- */
  var IMG = 'Assets/Images/';
  App.ART = {
    scene: function (k) { return IMG + 'Scenes/' + k + '.webp'; },
    obj: function (k) { return IMG + 'Objects/' + k + '.webp'; },
    wx: function (k) { return 'Assets/Icons/' + k + '.webp'; },
    img: function (src, cls, alt) { return '<img class="' + (cls || '') + '" src="' + src + '" alt="' + (alt || '') + '" draggable="false">'; }
  };

  /* ---------------- weather kinds ----------------
     dial rules: [min,max] for sun, cloud, rain, wind (each 0-3) on the Sky Mixer.
     outside: words for "What's Happening Outside?"  sky: words for "What's Up with the Sky?"
     need: stickers the Weather Art box must show; clash: stickers that would tell a different weather. */
  App.WX = {
    sunny:      { name: 'Sunny', dial: { sun: [3, 3], cloud: [0, 1], rain: [0, 0], wind: [0, 1] }, outside: 'sunny and bright', sky: 'clear and bright blue', need: ['st_sun'], clash: ['st_drops', 'st_lightning', 'st_greycloud'] },
    partly:     { name: 'Partly cloudy', dial: { sun: [2, 2], cloud: [1, 2], rain: [0, 0], wind: [0, 1] }, outside: 'sunny with some clouds', sky: 'blue with a few white clouds', need: ['st_sun', 'st_cloud'], clash: ['st_drops', 'st_lightning'] },
    cloudy:     { name: 'Cloudy', dial: { sun: [0, 1], cloud: [3, 3], rain: [0, 0], wind: [0, 1] }, outside: 'cloudy and dull', sky: 'covered in soft grey clouds', need: ['st_cloud'], clash: ['st_drops', 'st_lightning', 'st_sun', 'st_greycloud'] },
    lightrain:  { name: 'Light rain', dial: { sun: [0, 0], cloud: [2, 3], rain: [1, 1], wind: [0, 1] }, outside: 'drizzling gently', sky: 'grey with a soft drizzle', need: ['st_drops|st_greycloud'], clash: ['st_lightning', 'st_sun', 'st_rainbow'] },
    storm:      { name: 'Storm', dial: { sun: [0, 0], cloud: [3, 3], rain: [3, 3], wind: [2, 3] }, outside: 'pouring and stormy', sky: 'dark, with flashes of lightning', need: ['st_lightning'], clash: ['st_sun', 'st_rainbow'] },
    windy:      { name: 'Windy', dial: { sun: [1, 3], cloud: [0, 2], rain: [0, 0], wind: [2, 2] }, outside: 'breezy and windy', sky: 'full of fast-moving clouds', need: ['st_wind'], clash: ['st_drops', 'st_lightning'] },
    strongwind: { name: 'Strong wind', dial: { sun: [0, 3], cloud: [0, 3], rain: [0, 1], wind: [3, 3] }, outside: 'blowing a strong gale', sky: 'wild, with clouds racing past', need: ['st_wind'], clash: ['st_sun'] }
  };
  App.WX_DIALS = ['sun', 'cloud', 'rain', 'wind'];
  /* the first weather kind whose dial rule fits the dials, or null */
  App.classifySky = function (d) {
    var keys = Object.keys(App.WX);
    for (var i = 0; i < keys.length; i++) {
      var r = App.WX[keys[i]].dial, ok = true;
      App.WX_DIALS.forEach(function (k) { if (d[k] < r[k][0] || d[k] > r[k][1]) ok = false; });
      if (ok) return keys[i];
    }
    return null;
  };
  /* how hot a temperature feels (words used in the journal) */
  App.feel = function (t) { return t >= 32 ? 'hot' : t >= 27 ? 'warm' : t >= 23 ? 'pleasant' : 'cool'; };
  App.FEELS = ['hot', 'warm', 'pleasant', 'cool'];

  /* ---------------- Aarav's month: one place each week (from the project summary) ---------------- */
  App.YEAR = 2027;
  App.TRIPS = [
    { id: 'jai', place: 'Jaisalmer', state: 'Rajasthan', week: 1, start: 1, scene: 'jaisalmer', want: 'sunny', pick: 'min',
      rule: 'the coolest sunny day', why: 'Jaisalmer is a hot desert, so a cooler sunny day is best for exploring.', range: [31, 38],
      mix: ['sunny', 'sunny', 'sunny', 'partly', 'partly', 'windy', 'cloudy'], sticker: 'st_camel' },
    { id: 'mun', place: 'Munnar', state: 'Kerala', week: 2, start: 8, scene: 'munnar', want: 'cloudy', pick: 'max',
      rule: 'the warmest cloudy day', why: 'Munnar’s hills are chilly, so the warmest cloudy day is the most comfortable.', range: [18, 25],
      mix: ['cloudy', 'cloudy', 'cloudy', 'lightrain', 'lightrain', 'partly', 'storm'], sticker: 'st_tea' },
    { id: 'che', place: 'Cherrapunji', state: 'Meghalaya', week: 3, start: 15, scene: 'cherrapunji', want: 'lightrain', pick: 'only',
      rule: 'the day with light rain, not a storm', why: 'Cherrapunji is one of the wettest places on Earth. Light rain is safe; storms are not.', range: [19, 24],
      mix: ['lightrain', 'storm', 'storm', 'storm', 'storm', 'cloudy', 'cloudy'], sticker: 'st_waterfall' },
    { id: 'ram', place: 'Rameswaram', state: 'Tamil Nadu', week: 4, start: 22, scene: 'rameswaram', want: 'windy', pick: 'min',
      rule: 'the coolest windy day without strong winds', why: 'A breeze makes the beach fun, but strong winds make the sea rough.', range: [27, 33],
      mix: ['windy', 'windy', 'windy', 'strongwind', 'strongwind', 'sunny', 'sunny'], sticker: 'st_boat' }
  ];

  /* ---------------- seeded reports ---------------- */
  function rng(seed) { // mulberry32
    var a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function shuffle(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], DOW_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  App.dateLabel = function (d, long) {
    var w = new Date(App.YEAR, 8, d).getDay();
    return long ? DOW_LONG[w] + ', ' + d + ' September' : DOW[w] + ' ' + d + ' Sep';
  };

  /* One week's report for a trip. Built so that:
     - exactly one day matches the challenge, with no tie;
     - a day that does NOT have the wanted weather beats it on temperature,
       so the learner must check the weather first, then the temperature. */
  function buildWeek(trip, r) {
    for (var attempt = 0; attempt < 200; attempt++) {
      var kinds = shuffle(trip.mix, r), lo = trip.range[0], hi = trip.range[1];
      var temps = kinds.map(function () { return lo + Math.floor(r() * (hi - lo + 1)); });
      var days = kinds.map(function (k, i) { return { date: trip.start + i, kind: k, temp: temps[i] }; });
      var match = days.filter(function (d) { return d.kind === trip.want; });
      var other = days.filter(function (d) { return d.kind !== trip.want; });
      var ans;
      if (trip.pick === 'only') { if (match.length !== 1) continue; ans = match[0]; }
      else {
        var vals = match.map(function (d) { return d.temp; });
        var best = trip.pick === 'min' ? Math.min.apply(null, vals) : Math.max.apply(null, vals);
        if (vals.filter(function (v) { return v === best; }).length !== 1) continue;
        ans = match.filter(function (d) { return d.temp === best; })[0];
        // a decoy: another weather that is even cooler (min) or warmer (max)
        var decoy = other.some(function (d) { return trip.pick === 'min' ? d.temp < best : d.temp > best; });
        if (!decoy) continue;
      }
      // the answer must not sit on the first day, so nobody wins by tapping first
      if (ans.date === trip.start) continue;
      return { trip: trip.id, days: days, answer: ans.date };
    }
    // fallback (never reached in tests): a fixed, valid week
    var fixed = trip.mix.map(function (k, i) { return { date: trip.start + i, kind: k, temp: trip.range[0] + ((i * 3) % (trip.range[1] - trip.range[0] + 1)) }; });
    return { trip: trip.id, days: fixed, answer: fixed[0].date };
  }

  App.Reports = {
    /* the learner's seed is made once on the brief screen and kept in their save */
    seed: function () {
      var p = App.State.get().path;
      if (!p.seed) { p.seed = 1 + Math.floor(Math.random() * 2147483646); App.State.save(); }
      return p.seed;
    },
    all: function () {
      var r = rng(this.seed());
      return App.TRIPS.map(function (t) { return buildWeek(t, r); });
    },
    week: function (tripId) { return this.all().filter(function (w) { return w.trip === tripId; })[0]; },
    day: function (tripId, date) { return this.week(tripId).days.filter(function (d) { return d.date === date; })[0]; },
    answerDay: function (tripId) { var w = this.week(tripId); return this.day(tripId, w.answer); },
    /* the day the learner chose in Pick the Day (or the answer once it was revealed) */
    chosenDay: function (tripId) {
      var d = App.State.data('picker'), date = d && d.chosen[tripId];
      return date ? this.day(tripId, date) : null;
    }
  };
  App.tripById = function (id) { return App.TRIPS.filter(function (t) { return t.id === id; })[0]; };
  App.rng = rng; App.shuffle = shuffle;

  /* ---------------- live sky scene ----------------
     A destination picture with code-driven weather on top: the sun glows,
     clouds gather, rain falls and wind blows in proportion to each level. */
  App.Sky = {
    html: function (scene) {
      return '<div class="sky" data-sun="0" data-cloud="0" data-rain="0" data-wind="0">' +
        '<img class="sky__bg" src="' + App.ART.scene(scene) + '" alt="" draggable="false">' +
        '<div class="sky__tint"></div>' +
        '<img class="sky__sun" src="' + App.ART.obj('st_sun') + '" alt="" draggable="false">' +
        '<div class="sky__clouds">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<img class="sky__cloud c' + i + '" src="' + App.ART.obj('st_cloud') + '" alt="" draggable="false">'; }).join('') + '</div>' +
        '<div class="sky__rain"></div><div class="sky__wind"></div><div class="sky__flash"></div>' +
      '</div>';
    },
    set: function (root, d) {
      var sky = root.querySelector('.sky');
      if (!sky) return;
      App.WX_DIALS.forEach(function (k) { sky.setAttribute('data-' + k, d[k]); });
      // rain: more drops, faster, as the level rises
      var rain = sky.querySelector('.sky__rain'), want = [0, 18, 45, 90][d.rain];
      if (rain.childElementCount !== want) {
        var h = '';
        for (var i = 0; i < want; i++) h += '<i style="left:' + ((i * 37) % 100) + '%;animation-delay:-' + ((i * 0.13) % 1).toFixed(2) + 's"></i>';
        rain.innerHTML = h;
      }
      var wind = sky.querySelector('.sky__wind'), wn = [0, 3, 6, 10][d.wind];
      if (wind.childElementCount !== wn) {
        var w = '';
        for (var j = 0; j < wn; j++) w += '<i style="top:' + (8 + (j * 29) % 70) + '%;animation-delay:-' + ((j * 0.37) % 1.6).toFixed(2) + 's"></i>';
        wind.innerHTML = w;
      }
    }
  };

  /* ---------------- line icons (UI chrome) ---------------- */
  var ICONS = {
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    reset: '<path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4"/><path d="M4 3.5v4.8h4.8"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    cross: '<path d="M6 6l12 12M18 6L6 18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4a1.5 1.5 0 0 1 3 0v8M14 11.5V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 7-6.5 7S5 18.5 4 15l-1-3a1.5 1.5 0 0 1 2.6-1.4L8 13"/>',
    star: '<path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    sound: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>',
    restart: '<path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4"/><path d="M4 3.5v4.8h4.8"/>',
    sky: '<circle cx="8" cy="8" r="3"/><path d="M8 2v1.5M2 8h1.5M3.8 3.8l1 1M12.2 3.8l-1 1"/><path d="M8 19h10a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.6 1.5A2.8 2.8 0 0 0 8 19z"/>',
    thermo: '<path d="M10 4a2 2 0 0 1 4 0v10.5a4 4 0 1 1-4 0z"/><path d="M12 9v8"/>',
    picker: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8.5 15l2 2 4-4"/>',
    journal: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6"/>',
    pack: '<rect x="5" y="7" width="14" height="14" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2M5 13h14M11 13v2h2v-2"/>',
    pin: '<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    report: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>'
  };
  App.icon = function (name, cls) {
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
  };

  /* =====================================================================
     App.Sound – brief synthesised effects, only after a learner action.
     ===================================================================== */
  var actx = null;
  App.Sound = {
    play: function (kind) {
      if (App.State && App.State.get().muted) return;
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === 'suspended') actx.resume();
      } catch (e) { return; }
      var seq = {
        tap: [[660, .05]], move: [[520, .05]], ok: [[660, .08], [880, .12]],
        bad: [[240, .12], [190, .16]], win: [[523, .09], [659, .09], [784, .09], [1046, .22]], open: [[440, .06], [560, .08]]
      }[kind] || [[600, .05]];
      var t = actx.currentTime;
      seq.forEach(function (n) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = kind === 'bad' ? 'triangle' : 'sine';
        o.frequency.value = n[0];
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + n[1]);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + n[1] + .02);
        t += n[1] * .9;
      });
    }
  };

  /* =====================================================================
     App.Anim – transform animations (skipped when reduced motion is on)
     ===================================================================== */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  App.Anim = {
    reduced: function () { return !!(reduce && reduce.matches); },
    from: function (el, fromTransform, ox, oy, ms) {
      if (!el || !el.animate || this.reduced()) return;
      el.style.transformOrigin = ox + 'px ' + oy + 'px';
      el.animate([{ transform: fromTransform }, { transform: 'none' }], { duration: ms || 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
    },
    pop: function (el) {
      if (!el || !el.animate || this.reduced()) return;
      el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'ease-out' });
    },
    shake: function (el) {
      if (!el || !el.animate || this.reduced()) return;
      el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(0)' }], { duration: 360 });
    }
  };

  /* =====================================================================
     App.Drag – drag a source onto [data-drop] targets.
     Tap / Enter still work as plain clicks (select then place).
     ===================================================================== */
  App.Drag = {
    attach: function (el, opt) {
      el.addEventListener('pointerdown', function (e) {
        if (e.button > 0 || (opt.enabled && !opt.enabled())) return;
        var sx = e.clientX, sy = e.clientY, dragging = false, ghost = null, over = null;
        var rect = el.getBoundingClientRect(), gx = sx - rect.left, gy = sy - rect.top;
        try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        function move(ev) {
          if (!dragging && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) {
            dragging = true;
            ghost = el.cloneNode(true);
            ghost.removeAttribute('id');
            ghost.classList.add('drag-ghost');
            ghost.style.width = el.offsetWidth + 'px'; ghost.style.height = el.offsetHeight + 'px';
            ghost.style.transform = 'scale(' + (App.scale || 1) + ')';
            document.body.appendChild(ghost);
            el.classList.add('is-dragging');
            if (opt.onStart) opt.onStart();
          }
          if (!dragging) return;
          ev.preventDefault();
          ghost.style.left = (ev.clientX - gx) + 'px'; ghost.style.top = (ev.clientY - gy) + 'px';
          var t = document.elementFromPoint(ev.clientX, ev.clientY);
          t = t && t.closest ? t.closest(opt.drop || '[data-drop]') : null;
          if (t !== over) { if (over) over.classList.remove('is-over'); over = t; if (over) over.classList.add('is-over'); }
        }
        function end(ev, cancelled) {
          el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', cancel);
          if (over) over.classList.remove('is-over');
          if (ghost) ghost.remove();
          el.classList.remove('is-dragging');
          if (dragging) {
            el._suppressClick = true; setTimeout(function () { el._suppressClick = false; }, 0);
            if (!cancelled) opt.onDrop(over, ev);
          }
        }
        function up(ev) { end(ev, false); }
        function cancel(ev) { end(ev, true); }
        el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', cancel);
      });
      if (opt.onClick) el.addEventListener('click', function (e) { if (el._suppressClick) return; opt.onClick(e); });
    }
  };

  /* small DOM helper used by all activities */
  App.el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
})();
