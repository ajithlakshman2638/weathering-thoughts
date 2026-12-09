/* Stage 4 – Journal Studio: structured, reflective journal writing.
   One "Weathering Thoughts" page per trip, laid out like the project
   template: Temperature and Date, What's Happening Outside?, Weather Art
   Studio, What's Up with the Sky?, Weather and Me. The learner builds each
   part with stamps, sentence tiles and drawing stickers; Weather and Me is
   open-ended: the learner writes it in their own words in a text box.
   The facts come from the day the learner chose. */
(function () {
  'use strict';
  var App = window.App;
  var FIELDS = App.Assess.JOURNAL_FIELDS;
  var LABEL = { stamp: 'Temperature and Date', outside: 'What’s Happening Outside?', art: 'Weather Art Studio', sky: 'What’s Up with the Sky?', me: 'Weather and Me' };
  var FEELINGS = ['happy', 'excited', 'calm', 'cosy', 'curious'];
  var STICKERS = ['st_sun', 'st_cloud', 'st_greycloud', 'st_drops', 'st_lightning', 'st_wind', 'st_rainbow', 'st_kite', 'st_camel', 'st_tea', 'st_waterfall', 'st_boat'];
  var ART_MAX = 6;
  var el, ctx, active = null;

  function d() { return App.State.data('journal'); }
  function trip() { return App.TRIPS[Math.min(d().index, App.TRIPS.length - 1)]; }
  function day() { return App.Reports.chosenDay(trip().id); }
  function entry() { var e = d().entries; if (!e[trip().id]) e[trip().id] = { art: [], ok: {} }; return e[trip().id]; }
  function allDone() { return App.Assess.journalDone(d()); }
  function rnd(n) { return App.rng(App.Reports.seed() + 41 + d().index * 7 + n); }

  /* ---------- what each field offers ---------- */
  function options(field) {
    var dy = day(), t = trip(), r = rnd(FIELDS.indexOf(field));
    switch (field) {
      case 'stamp':
        return {
          date: App.shuffle([dy.date - 1, dy.date, dy.date + 1].filter(function (x) { return x >= 1 && x <= 30; }), r),
          temp: App.shuffle(uniq([dy.temp, dy.temp + 2, dy.temp - 3]), r)
        };
      case 'outside':
        return {
          a: App.shuffle(['sunny', 'cloudy', 'lightrain', 'windy', 'storm'].map(function (k) { return App.WX[k].outside; }), r),
          b: App.FEELS.slice()
        };
      case 'sky':
        return { a: App.shuffle(uniq([dy.kind, 'sunny', 'cloudy', 'lightrain', 'windy']).slice(0, 4).map(function (k) { return App.WX[k].sky; }), r) };
      case 'me':
        return { a: ['I would feel'].concat(FEELINGS), b: ['because', 'Aarav can', App.Path.activity(t.id).title.toLowerCase(), t.place] };
      default: return {};
    }
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function filled(field) {
    var e = entry();
    switch (field) {
      case 'stamp': return e.date != null && e.temp != null;
      case 'outside': return !!(e.outside && e.outside[0] && e.outside[1]);
      case 'art': return (e.art || []).length > 0;
      case 'sky': return !!e.sky;
      case 'me': return App.Assess.meWords(e) >= App.Assess.ME_MIN_WORDS;
    }
    return false;
  }
  function firstOpen() { var e = entry(); for (var i = 0; i < FIELDS.length; i++) if (!e.ok[FIELDS[i]] && !filled(FIELDS[i])) return FIELDS[i]; for (i = 0; i < FIELDS.length; i++) if (!e.ok[FIELDS[i]]) return FIELDS[i]; return null; }

  /* ---------- the page ---------- */
  function blank(v, slot, ph) { return '<span class="jslot' + (v ? ' is-full' : '') + '" data-slot="' + slot + '" data-drop="' + slot + '">' + (v || ph || '…') + '</span>'; }
  function mark(f) { var e = entry(); return e.ok[f] ? '<span class="jmark is-ok">' + App.icon('check') + '</span>' : (e.bad && e.bad[f] ? '<span class="jmark is-bad">!</span>' : ''); }
  function page() {
    var e = entry(), look = (App.Path.pick('look') || { key: 'explorer' }).key, locked = e.checked;
    var art = (e.art || []).map(function (a, i) { return '<button type="button" class="jart__st" data-i="' + i + '" style="left:' + a.x + '%;top:' + a.y + '%" aria-label="Remove sticker"' + (locked ? ' disabled' : '') + '>' + App.ART.img(App.ART.obj(a.k), '') + '</button>'; }).join('');
    return '<div class="jpage jpage--' + look + (locked ? ' is-locked' : '') + '">' +
      '<div class="jpage__top"><h2 class="jpage__title">Weathering Thoughts</h2><span class="jpage__where">' + App.ART.img(App.ART.obj(trip().sticker), '') + trip().place + '</span></div>' +
      '<div class="jfield jfield--stamp" data-field="stamp">' + mark('stamp') +
        '<span class="jlab">Temperature:</span>' + blank(e.temp != null ? e.temp + '°C' : '', 'temp') +
        '<span class="jlab">Date:</span>' + blank(e.date != null ? App.dateLabel(e.date, true) : '', 'date') + '</div>' +
      '<div class="jgrid">' +
        '<div class="jcol">' +
          '<div class="jfield" data-field="outside">' + mark('outside') + '<h3 class="jq">What’s Happening Outside?</h3><p class="jline">It is ' + blank(e.outside && e.outside[0], 'out0') + '. It feels ' + blank(e.outside && e.outside[1], 'out1') + '.</p></div>' +
          '<div class="jfield" data-field="sky">' + mark('sky') + '<h3 class="jq">What’s Up with the Sky?</h3><p class="jline">The sky is ' + blank(e.sky, 'sky') + '.</p></div>' +
          '<div class="jfield" data-field="me">' + mark('me') + '<h3 class="jq"><label for="jwrite">Weather and Me</label></h3>' +
            '<textarea id="jwrite" class="jwrite" rows="3" maxlength="' + App.Assess.ME_MAX_CHARS + '" spellcheck="true" placeholder="I would feel … because …"' + (locked ? ' disabled' : '') + '>' + esc(App.Assess.meText(e)) + '</textarea></div>' +
        '</div>' +
        '<div class="jfield jfield--art" data-field="art">' + mark('art') + '<h3 class="jq">Weather Art Studio</h3><div class="jart" data-drop="art" data-slot="art">' + art + (art ? '' : '<span class="jart__empty">Drop stickers here to draw the weather</span>') + '</div></div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- the tray for the active field ---------- */
  function tile(text, slot, extra) { return '<button type="button" class="jtile ' + (extra || '') + '" data-slot="' + slot + '" data-v="' + String(text).replace(/"/g, '&quot;') + '">' + text + '</button>'; }
  function tray() {
    var f = active, o = options(f), t = trip(), dy = day(), e = entry();
    var head = '<div class="jticket">' + App.ART.img(App.ART.wx(dy.kind), 'jticket__wx') + '<div><b>' + t.place + '</b><span>' + App.dateLabel(dy.date, true) + '</span><span>' + App.WX[dy.kind].name + ', ' + dy.temp + '°C</span></div></div>';
    var body = '';
    if (e.checked) body = '<p class="jtray__done">' + App.icon('check') + 'This page is finished.</p>';
    else if (f === 'stamp') body = '<p class="label">Date stamps</p><div class="jtiles">' + o.date.map(function (x) { return tile(App.dateLabel(x, true), 'date', 'jtile--stamp'); }).join('') + '</div>' +
      '<p class="label">Temperature stickers</p><div class="jtiles">' + o.temp.map(function (x) { return tile(x + '°C', 'temp', 'jtile--temp'); }).join('') + '</div>';
    else if (f === 'outside') body = '<p class="label">It is …</p><div class="jtiles">' + o.a.map(function (x) { return tile(x, 'out0'); }).join('') + '</div><p class="label">It feels …</p><div class="jtiles">' + o.b.map(function (x) { return tile(x, 'out1'); }).join('') + '</div>';
    else if (f === 'sky') body = '<p class="label">The sky is …</p><div class="jtiles jtiles--col">' + o.a.map(function (x) { return tile(x, 'sky'); }).join('') + '</div>';
    else if (f === 'me') body = '<p class="jtray__ask">Write how this weather would make you feel, and why.</p>' +
      '<p class="label">Word helpers (tap to add)</p><div class="jtiles">' + o.a.concat(o.b).map(function (x) { return '<button type="button" class="jtile jword" data-w="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' +
      '<p class="jcount" aria-live="polite">' + countText() + '</p>';
    else if (f === 'art') body = '<p class="label">Stickers (' + (e.art || []).length + ' of ' + ART_MAX + ')</p><div class="jstickers">' + STICKERS.map(function (k) { return '<button type="button" class="jstk" data-k="' + k + '" aria-label="' + k.replace('st_', '') + ' sticker">' + App.ART.img(App.ART.obj(k), '') + '</button>'; }).join('') + '</div>';
    return head + '<p class="jtray__field">' + LABEL[f] + '</p>' + body;
  }

  function countText() {
    var n = App.Assess.meWords(entry()), need = App.Assess.ME_MIN_WORDS;
    return n >= need ? App.icon('check') + n + ' words. Well written!' : n + ' of ' + need + ' words';
  }
  /* typing never re-draws the page, so the cursor stays where it is */
  function typed(v) {
    var e = entry();
    if (e.checked) return;
    e.me = String(v).slice(0, App.Assess.ME_MAX_CHARS);
    if (e.bad) delete e.bad.me;
    App.State.save();
    var c = el.querySelector('.jcount'); if (c) { c.innerHTML = countText(); c.classList.toggle('is-ok', filled('me')); }
    ctx.refresh();
  }
  function addWord(w) {
    var ta = el.querySelector('.jwrite'); if (!ta || ta.disabled) return;
    var v = ta.value, s = ta.selectionStart != null && document.activeElement === ta ? ta.selectionStart : v.length;
    var before = v.slice(0, s), after = v.slice(s);
    var ins = (before && !/\s$/.test(before) ? ' ' : '') + w + (after && /^\S/.test(after) ? ' ' : ' ');
    ta.value = (before + ins + after).slice(0, App.Assess.ME_MAX_CHARS);
    ta.focus(); var p = Math.min(ta.value.length, (before + ins).length); ta.setSelectionRange(p, p);
    App.Sound.play('tap'); typed(ta.value);
  }
  function render() {
    var data = d();
    if (!active || entry().ok[active]) active = firstOpen() || 'stamp';
    el.innerHTML =
      '<div class="journal">' +
        '<div class="journal__left">' +
          '<div class="jtabs" role="group" aria-label="Journal pages">' + App.TRIPS.map(function (t, i) {
            var e = data.entries[t.id], st = e && e.checked ? 'is-done' : i === data.index ? 'is-on' : i > data.index ? 'is-locked' : '';
            return '<span class="jtab ' + st + '">' + App.ART.img(App.ART.obj(t.sticker), '') + t.place + '</span>';
          }).join('') + '</div>' +
          page() +
        '</div>' +
        '<aside class="jtray">' + tray() + '</aside>' +
      '</div>';
    el.querySelectorAll('.jfield').forEach(function (f) {
      f.classList.toggle('is-active', f.dataset.field === active && !entry().checked);
      f.addEventListener('click', function (ev) {
        if (ev.target.closest('.jart__st') || entry().checked) return;
        if (active !== f.dataset.field) {
          active = f.dataset.field; App.Sound.play('tap'); render(); ctx.refresh();
          var ta = active === 'me' && el.querySelector('.jwrite'); if (ta && !ta.disabled) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
        }
      });
    });
    var ta = el.querySelector('.jwrite');
    if (ta) {
      ta.addEventListener('input', function () { typed(ta.value); });
      ta.addEventListener('focus', function () { if (active !== 'me' && !entry().checked) { active = 'me'; el.querySelector('.jtray').innerHTML = tray(); bindTray(); el.querySelectorAll('.jfield').forEach(function (f) { f.classList.toggle('is-active', f.dataset.field === 'me'); }); ctx.refresh(); } });
    }
    bindTray();
    el.querySelectorAll('.jart__st').forEach(function (b) {
      b.addEventListener('click', function () {
        if (entry().checked || entry().ok.art) return;
        entry().art.splice(+b.dataset.i, 1); App.State.save(); App.Sound.play('tap'); render(); ctx.refresh();
      });
    });
  }
  /* the tray's tiles and stickers (the tray is re-drawn on its own when the text box gets focus) */
  function bindTray() {
    var tr = el.querySelector('.jtray');
    tr.querySelectorAll('.jword').forEach(function (b) {
      b.addEventListener('mousedown', function (ev) { ev.preventDefault(); });   // keep the cursor in the text box
      b.addEventListener('click', function () { addWord(b.dataset.w); });
    });
    tr.querySelectorAll('.jtile:not(.jword)').forEach(function (b) {
      App.Drag.attach(b, {
        drop: '[data-drop="' + b.dataset.slot + '"]',
        onDrop: function (t) { if (t) put(b.dataset.slot, b.dataset.v); },
        onClick: function () { put(b.dataset.slot, b.dataset.v); }
      });
    });
    tr.querySelectorAll('.jstk').forEach(function (b) {
      App.Drag.attach(b, {
        drop: '.jart',
        onDrop: function (t, ev) {
          if (!t) return;
          var r = t.getBoundingClientRect();
          addSticker(b.dataset.k, (ev.clientX - r.left) / r.width * 100, (ev.clientY - r.top) / r.height * 100);
        },
        onClick: function () { addSticker(b.dataset.k); }
      });
    });
  }

  function put(slot, v) {
    var e = entry();
    if (e.checked) return;
    var f = { date: 'stamp', temp: 'stamp', out0: 'outside', out1: 'outside', sky: 'sky', me0: 'me', me1: 'me' }[slot];
    if (e.ok[f]) return;
    if (slot === 'date') e.date = +String(v).match(/(\d+) September/)[1];
    if (slot === 'temp') e.temp = parseInt(v, 10);
    if (slot === 'out0' || slot === 'out1') { e.outside = e.outside || ['', '']; e.outside[slot === 'out0' ? 0 : 1] = v; }
    if (slot === 'sky') e.sky = v;
    if (slot === 'me0' || slot === 'me1') { e.me = e.me || ['', '']; e.me[slot === 'me0' ? 0 : 1] = v; }
    if (e.bad) delete e.bad[f];
    App.State.save(); App.Sound.play('move');
    if (filled(f)) { var nx = firstOpen(); if (nx && !filled(nx)) active = nx; }
    render(); ctx.refresh();
    var s = el.querySelector('.jslot[data-slot="' + slot + '"]'); if (s) s.classList.add('pop-in');
  }
  function addSticker(k, x, y) {
    var e = entry();
    if (e.checked || e.ok.art) return;
    if (e.art.length >= ART_MAX) { ctx.feedback('The art box is full. Tap a sticker in it to take it off.', 'info'); return; }
    var n = e.art.length;
    if (x == null) { x = 18 + (n % 3) * 32; y = 28 + Math.floor(n / 3) * 44; }
    e.art.push({ k: k, x: Math.max(10, Math.min(90, Math.round(x))), y: Math.max(14, Math.min(86, Math.round(y))) });
    if (e.bad) delete e.bad.art;
    App.State.save(); App.Sound.play('move');
    render(); ctx.refresh();
  }

  var WHY = {
    stamp: function (dy) { return 'Copy the date and temperature from the ticket: ' + App.dateLabel(dy.date, true) + ', ' + dy.temp + '°C.'; },
    outside: function (dy) { return 'On a ' + App.WX[dy.kind].name.toLowerCase() + ' day it is ' + App.WX[dy.kind].outside + ', and ' + dy.temp + '°C feels ' + App.feel(dy.temp) + '.'; },
    art: function (dy, res) { return res.artClash.length ? 'Some stickers show other weather. Take off the ' + res.artClash.map(function (k) { return k.replace('st_', '').replace('greycloud', 'grey cloud'); }).join(' and ') + '.' : 'Your picture needs to show ' + App.WX[dy.kind].name.toLowerCase() + ' weather.'; },
    sky: function (dy) { return 'On a ' + App.WX[dy.kind].name.toLowerCase() + ' day the sky is ' + App.WX[dy.kind].sky + '.'; },
    me: function () { return 'Write a little more: how would you feel, and why? Use at least ' + App.Assess.ME_MIN_WORDS + ' words.'; }
  };
  function reveal(f, dy) {
    var e = entry(), wx = App.WX[dy.kind];
    if (f === 'stamp') { e.date = dy.date; e.temp = dy.temp; }
    if (f === 'outside') e.outside = [wx.outside, App.feel(dy.temp)];
    if (f === 'sky') e.sky = wx.sky;
    if (f === 'me') { e.me = 'I would feel happy because ' + App.Path.activity(trip().id).reason + '.'; }
    if (f === 'art') {
      e.art = e.art.filter(function (a) { return wx.clash.indexOf(a.k) < 0; });
      wx.need.forEach(function (n) { var k = n.split('|')[0]; if (!e.art.some(function (a) { return n.split('|').indexOf(a.k) >= 0; })) e.art.push({ k: k, x: 20 + e.art.length * 18, y: 30 }); });
    }
  }
  function check() {
    var e = entry(), t = trip(), dy = day(), data = d();
    App.Assess.attempt('journal');
    var res = App.Assess.journalCheck(t.id, e), wrong = [];
    e.bad = {};
    FIELDS.forEach(function (f) {
      if (e.ok[f]) return;
      var key = t.id + ':' + f;
      if (res[f]) { e.ok[f] = true; App.Assess.award('journal:' + key, App.Assess.pointsFor(data.tries[key] || 0, 5)); return; }
      data.tries[key] = (data.tries[key] || 0) + 1;
      if (data.tries[key] >= App.Assess.REVEAL_AFTER) { reveal(f, dy); e.ok[f] = true; e.revealed = (e.revealed || []).concat(f); }
      else { e.bad[f] = true; wrong.push(f); }
    });
    var done = FIELDS.every(function (f) { return e.ok[f]; });
    if (done) {
      e.checked = true; App.State.save(); App.Sound.play('ok');
      ctx.feedback(e.revealed && e.revealed.length ? 'Your ' + t.place + ' page is finished. I filled in ' + e.revealed.map(function (f) { return LABEL[f]; }).join(' and ') + ' for you.' : 'A perfect ' + t.place + ' page!', e.revealed && e.revealed.length ? 'info' : 'ok');
      render();
      if (allDone()) App.Assess.complete('journal');
    } else {
      App.State.save(); App.Sound.play('bad');
      active = wrong[0];
      var last = wrong.some(function (f) { return data.tries[t.id + ':' + f] === App.Assess.REVEAL_AFTER - 1; });
      ctx.feedback(LABEL[wrong[0]] + ': ' + WHY[wrong[0]](dy, res) + (last ? ' One more try, then I will show you.' : ''), 'bad');
      render();
      App.Anim.shake(el.querySelector('.jfield[data-field="' + wrong[0] + '"]'));
    }
    ctx.refresh();
  }
  function nextEntry() {
    var data = d();
    if (data.index < App.TRIPS.length - 1) { data.index++; active = null; App.State.save(); App.Sound.play('open'); ctx.feedback(''); render(); }
    ctx.refresh();
  }
  function allFilled() { return FIELDS.every(function (f) { return entry().ok[f] || filled(f); }); }

  /* the right tile for the next empty slot of the active field (for the hand) */
  function rightTile() {
    var e = entry(), dy = day(), wx = App.WX[dy.kind], f = active;
    if (!f || e.checked) return null;
    var want = null;
    if (f === 'stamp') want = e.date !== dy.date ? ['date', App.dateLabel(dy.date, true)] : e.temp !== dy.temp ? ['temp', dy.temp + '°C'] : null;
    if (f === 'outside') want = !(e.outside && e.outside[0] === wx.outside) ? ['out0', wx.outside] : !(e.outside && e.outside[1] === App.feel(dy.temp)) ? ['out1', App.feel(dy.temp)] : null;
    if (f === 'sky') want = e.sky !== wx.sky ? ['sky', wx.sky] : null;
    if (f === 'me') return filled('me') ? null : { write: true };
    if (f === 'art') {
      var have = (e.art || []).map(function (a) { return a.k; });
      var miss = wx.need.filter(function (n) { return !n.split('|').some(function (k) { return have.indexOf(k) >= 0; }); })[0];
      if (miss) return { st: miss.split('|')[0] };
      var cl = have.filter(function (k) { return wx.clash.indexOf(k) >= 0; })[0];
      if (cl) return { remove: have.indexOf(cl) };
      return null;
    }
    return want ? { slot: want[0], v: want[1] } : null;
  }
  function tileEl(rt) {
    if (!rt) return null;
    if (rt.write) return el.querySelector('.jwrite');
    if (rt.st) return el.querySelector('.jstk[data-k="' + rt.st + '"]');
    if (rt.remove != null) return el.querySelector('.jart__st[data-i="' + rt.remove + '"]');
    var all = el.querySelectorAll('.jtile[data-slot="' + rt.slot + '"]');
    for (var i = 0; i < all.length; i++) if (all[i].dataset.v === rt.v) return all[i];
    return null;
  }
  /* the next field that is still wrong or empty */
  function nextField() {
    var e = entry(), dy = day(), keep = active;
    for (var i = 0; i < FIELDS.length; i++) {
      var f = FIELDS[i]; if (e.ok[f]) continue;
      active = f; var rt = rightTile(); active = keep;
      if (rt) return f;
    }
    return null;
  }

  App.Activities.journal = {
    mount: function (root, c) { el = root; ctx = c; active = null; render(); },
    progress: function () {
      var data = d(), n = 0;
      App.TRIPS.forEach(function (t) { var e = data.entries[t.id]; if (e) n += e.checked ? 1 : Object.keys(e.ok || {}).length / (FIELDS.length + 1); });
      return n / App.TRIPS.length;
    },
    cta: function () {
      if (allDone()) return null;
      if (entry().checked) return { label: 'Next page', enabled: true, action: nextEntry };
      return { label: 'Check page', enabled: allFilled(), action: check };
    },
    guide: function () {
      if (allDone()) return 'All four pages are written. Press Next to pack.';
      if (entry().checked) return 'Press Next page for the next trip.';
      if (allFilled()) return 'Every part has an answer. Press Check page.';
      var f = active;
      if (f === 'art') return 'Draw the weather: tap or drag stickers into the art box.';
      if (f === 'stamp') return 'Stamp the date and the temperature from Aarav’s ticket.';
      if (f === 'me') return 'Write how this weather would make you feel, and why.';
      return 'Fill “' + LABEL[f] + '” with the tiles on the right.';
    },
    pointer: function (level) {
      var snap = JSON.stringify([entry(), active, d().index]);
      return {
        find: function () {
          if (allDone() || entry().checked) return App.$next();
          var rt = rightTile();
          if (!rt) {
            var nf = nextField();
            if (nf && nf !== active) return el.querySelector('.jfield[data-field="' + nf + '"]');
            var open = FIELDS.filter(function (f) { return !entry().ok[f] && !filled(f); })[0];
            if (open && open !== active) return el.querySelector('.jfield[data-field="' + open + '"]');
            return App.$next();
          }
          return level >= 1 || rt.write ? tileEl(rt) : (rt.st ? el.querySelector('.jstickers') : rt.remove != null ? tileEl(rt) : el.querySelector('.jtray'));
        },
        to: function () {
          var rt = rightTile();
          if (!rt || rt.remove != null || rt.write || level < 1) return null;
          return rt.st ? el.querySelector('.jart') : el.querySelector('.jslot[data-slot="' + rt.slot + '"]');
        },
        done: function () { return JSON.stringify([entry(), active, d().index]) !== snap; }
      };
    },
    hints: function () {
      var dy = day(), wx = App.WX[dy.kind];
      return ['A journal entry starts with the date and temperature, then says what you saw and how you felt.',
        'Look at the ticket on the right: it is ' + wx.name.toLowerCase() + ' and ' + dy.temp + '°C.',
        active === 'art' ? 'Use stickers that show ' + wx.name.toLowerCase() + ' weather, and add a picture of ' + trip().place + '.' :
        active === 'me' ? 'Start with “I would feel …”, then say why. Think about what Aarav can do on a ' + wx.name.toLowerCase() + ' day.' : 'Match each tile to the weather on the ticket.'];
    }
  };
})();
