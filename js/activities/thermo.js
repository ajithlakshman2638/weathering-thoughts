/* Stage 2 – Thermo Tuner: read and compare temperatures.
   Part 1: a day card from the learner's own reports shows a temperature.
           The learner drags the red line of a thermometer (15-40 °C, a mark
           for every degree, numbers every 5) to that reading. No number is
           shown next to the line: the learner reads the scale.
   Part 2: four days go on the warmth line, coolest to warmest. */
(function () {
  'use strict';
  var App = window.App;
  var LO = 15, HI = 40, TOP = 30, BOT = 430;      // thermometer scale in SVG units
  var el, ctx, sel = null;

  function d() { return App.State.data('thermo'); }
  /* the days used here come from the learner's own reports, never the answer days of Pick the Day */
  function days() {
    var r = App.rng(App.Reports.seed() + 23), out = [], seen = {};
    App.TRIPS.forEach(function (t) {
      var w = App.Reports.week(t.id), pool = App.shuffle(w.days.filter(function (x) { return x.date !== w.answer; }), r);
      // four different temperatures for the warmth line, taken unchanged from the reports
      var dy = pool.filter(function (x) { return !seen[x.temp]; })[0] || pool[0];
      seen[dy.temp] = true;
      out.push({ trip: t.id, date: dy.date, temp: dy.temp, kind: dy.kind });
    });
    return out;
  }
  function reads() { return days().slice(0, App.Assess.THERMO_READS); }
  function onLine() { return d().index >= App.Assess.THERMO_READS; }
  function cur() { return reads()[d().index]; }
  function solvedNow() { return !onLine() && !!d().solved[d().index]; }
  function allDone() { return App.Assess.thermoDone(d()); }
  function y(t) { return BOT - (t - LO) * (BOT - TOP) / (HI - LO); }
  function tFromY(py) { return Math.max(LO, Math.min(HI, Math.round(LO + (BOT - py) * (HI - LO) / (BOT - TOP)))); }
  function key(o) { return o.trip + ':' + o.date; }

  function dayCard(o, extra) {
    var t = App.tripById(o.trip);
    return '<div class="tcard ' + (extra || '') + '" data-key="' + key(o) + '">' +
      App.ART.img(App.ART.scene(t.scene), 'tcard__pic') +
      '<div class="tcard__info"><b class="tcard__place">' + t.place + '</b><span class="tcard__date">' + App.dateLabel(o.date) + '</span>' +
      '<span class="tcard__meta">' + App.ART.img(App.ART.wx(o.kind), 'tcard__wx', App.WX[o.kind].name) + '<span class="tcard__temp">' + o.temp + '°C</span></span></div></div>';
  }

  function thermoSVG() {
    var s = '<svg class="thermo__svg" viewBox="0 0 220 520" role="slider" tabindex="0" aria-label="Thermometer" aria-valuemin="' + LO + '" aria-valuemax="' + HI + '">';
    s += '<rect x="86" y="14" width="48" height="440" rx="24" fill="#fff" stroke="#c9c1d8" stroke-width="4"/>';
    s += '<circle cx="110" cy="470" r="40" fill="#e23b3b" stroke="#b02525" stroke-width="4"/>';
    s += '<rect class="thermo__col" x="98" y="0" width="24" height="0" rx="12" fill="#e23b3b"/>';
    for (var t = LO; t <= HI; t++) {
      var big = t % 5 === 0;
      s += '<line x1="' + (big ? 138 : 140) + '" x2="' + (big ? 168 : 154) + '" y1="' + y(t) + '" y2="' + y(t) + '" stroke="#4a4550" stroke-width="' + (big ? 3 : 1.6) + '"/>';
      if (big) s += '<text x="174" y="' + (y(t) + 7) + '" font-size="20" font-weight="800" fill="#231f20">' + t + '</text>';
    }
    s += '<text x="174" y="' + (TOP - 14) + '" font-size="16" font-weight="800" fill="#6b6b6b">°C</text>';
    s += '<rect class="thermo__grip" x="70" y="0" width="80" height="22" rx="11" fill="#410099" opacity=".9"/>';
    // live reading that rides beside the red line
    s += '<g class="thermo__tag" aria-hidden="true"><path d="M2 -17 H58 Q66 -17 66 -9 V-6 L74 0 L66 6 V9 Q66 17 58 17 H2 Z" fill="#e23b3b"/>' +
      '<text class="thermo__tagtxt" x="33" y="7" font-size="19" font-weight="800" fill="#fff" text-anchor="middle"></text></g>';
    s += '</svg>';
    return s;
  }

  function render() {
    if (onLine()) return renderLine();
    var o = cur(), data = d();
    el.innerHTML =
      '<div class="thermo">' +
        '<div class="thermo__card"><p class="label">Reading ' + (data.index + 1) + ' of ' + App.Assess.THERMO_READS + '</p>' + dayCard(o, 'tcard--big') + '</div>' +
        '<div class="thermo__dev">' + thermoSVG() + '</div>' +
        '<div class="thermo__side">' +
          App.ART.img(App.ART.wx('thermometer'), 'thermo__ico') +
          '<p class="label">Thermometer shows</p><p class="thermo__now" aria-live="polite"></p>' +
          '<p class="label">It feels</p><p class="thermo__feel"></p>' +
          '<div class="thermo__nudge"><button type="button" class="icon-btn icon-btn--tool" id="tUp" aria-label="One degree warmer" data-tip="Warmer">' + App.icon('up') + '</button>' +
          '<button type="button" class="icon-btn icon-btn--tool" id="tDown" aria-label="One degree cooler" data-tip="Cooler">' + App.icon('down') + '</button></div>' +
        '</div>' +
      '</div>';
    var svg = el.querySelector('.thermo__svg');
    var drag = function (e) {
      if (solvedNow()) return;
      var r = svg.getBoundingClientRect(), py = (e.clientY - r.top) * 520 / r.height;
      setReading(tFromY(py));
    };
    svg.addEventListener('pointerdown', function (e) {
      if (solvedNow()) return;
      try { svg.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
      drag(e);
      var mv = function (ev) { drag(ev); }, up = function () { svg.removeEventListener('pointermove', mv); svg.removeEventListener('pointerup', up); ctx.refresh(); };
      svg.addEventListener('pointermove', mv); svg.addEventListener('pointerup', up);
    });
    svg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') { e.preventDefault(); setReading(d().reading + 1); ctx.refresh(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); setReading(d().reading - 1); ctx.refresh(); }
    });
    el.querySelector('#tUp').addEventListener('click', function () { setReading(d().reading + 1); ctx.refresh(); });
    el.querySelector('#tDown').addEventListener('click', function () { setReading(d().reading - 1); ctx.refresh(); });
    paintThermo();
  }
  function setReading(t) {
    if (solvedNow()) return;
    t = Math.max(LO, Math.min(HI, t));
    if (t === d().reading) return;
    d().reading = t; App.State.save();
    App.Sound.play('move');
    paintThermo();
  }
  function paintThermo() {
    var t = d().reading, col = el.querySelector('.thermo__col'), grip = el.querySelector('.thermo__grip');
    if (!col) return;
    col.setAttribute('y', y(t)); col.setAttribute('height', 470 - y(t));
    grip.setAttribute('y', y(t) - 11);
    el.querySelector('.thermo__svg').setAttribute('aria-valuenow', t);
    el.querySelector('.thermo__svg').setAttribute('aria-valuetext', t + ' degrees Celsius');
    el.querySelector('.thermo__tag').setAttribute('transform', 'translate(0 ' + y(t) + ')');
    el.querySelector('.thermo__tagtxt').textContent = t + '°C';
    var now = el.querySelector('.thermo__now');
    if (now.textContent !== t + '°C') { now.textContent = t + '°C'; now.classList.remove('is-bump'); void now.offsetWidth; now.classList.add('is-bump'); }
    var f = el.querySelector('.thermo__feel'); f.textContent = App.feel(t); f.className = 'thermo__feel is-' + App.feel(t);
    el.querySelector('#tUp').disabled = el.querySelector('#tDown').disabled = solvedNow();
  }

  function checkRead() {
    var data = d(), o = cur(), i = data.index;
    if (solvedNow()) return;
    App.Assess.attempt('thermo');
    if (data.reading === o.temp) {
      data.solved[i] = true; App.State.save();
      App.Assess.award('thermo:r' + i, App.Assess.pointsFor(data.tries[i] || 0, 20));
      App.Sound.play('ok');
      ctx.feedback('Spot on: ' + o.temp + '°C feels ' + App.feel(o.temp) + '.', 'ok');
    } else {
      data.tries[i] = (data.tries[i] || 0) + 1;
      if (data.tries[i] >= App.Assess.REVEAL_AFTER) {
        data.reading = o.temp; data.solved[i] = true; App.State.save();
        App.Sound.play('tap');
        ctx.feedback('Here it is: the red line stops at the ' + o.temp + ' mark. Count the small marks from the nearest number.', 'info');
        el.querySelector('.thermo__dev').classList.add('is-revealed');
      } else {
        App.State.save();
        App.Sound.play('bad');
        var diff = o.temp - data.reading;
        ctx.feedback('Your line shows ' + data.reading + '°C. Move it ' + Math.abs(diff) + ' mark' + (Math.abs(diff) === 1 ? '' : 's') + (diff > 0 ? ' higher' : ' lower') + '.' + (data.tries[i] === App.Assess.REVEAL_AFTER - 1 ? ' One more try, then I will show you.' : ''), 'bad');
        App.Anim.shake(el.querySelector('.thermo__dev'));
      }
    }
    paintThermo();
    ctx.refresh();
  }
  function nextRead() {
    var data = d();
    data.index++; data.reading = 25; App.State.save();
    App.Sound.play('open'); ctx.feedback(''); render(); ctx.refresh();
  }

  /* ---------- part 2: the warmth line ---------- */
  function lineAt(k) { return d().line.indexOf(k); }
  function renderLine() {
    var data = d(), all = days();
    if (!data.line || data.line.length !== 4) { data.line = [null, null, null, null]; App.State.save(); }
    var tray = all.filter(function (o) { return lineAt(key(o)) < 0; });
    el.innerHTML =
      '<div class="wline">' +
        '<div class="wline__tray" aria-label="Days to place">' + tray.map(function (o) { return dayCard(o, 'tcard--drag' + (sel === key(o) ? ' is-selected' : '')); }).join('') +
          (tray.length ? '' : '<p class="wline__empty">' + App.icon('check') + 'All four days are on the line.</p>') + '</div>' +
        '<div class="wline__line"><span class="wline__end wline__end--cool">Coolest</span>' +
          data.line.map(function (k, i) {
            var o = k && all.filter(function (x) { return key(x) === k; })[0];
            return '<div class="wline__slot' + (o ? ' is-full' : '') + '" data-drop="' + i + '" role="button" tabindex="0" aria-label="Place ' + (i + 1) + '">' + (o ? dayCard(o, 'tcard--placed') : '<span>' + (i + 1) + '</span>') + '</div>';
          }).join('') +
        '<span class="wline__end wline__end--warm">Warmest</span></div>' +
      '</div>';
    el.querySelectorAll('.wline__tray .tcard').forEach(function (c) {
      c.setAttribute('role', 'button'); c.tabIndex = 0;
      App.Drag.attach(c, {
        enabled: function () { return !data.lineOk; },
        drop: '[data-drop]',
        onDrop: function (t) { if (t) place(c.dataset.key, +t.dataset.drop); },
        onClick: function () { sel = sel === c.dataset.key ? null : c.dataset.key; App.Sound.play('tap'); renderLine(); ctx.refresh(); }
      });
    });
    el.querySelectorAll('.wline__slot').forEach(function (s) {
      var go = function () {
        if (data.lineOk) return;
        if (sel) { place(sel, +s.dataset.drop); return; }
        var k = data.line[+s.dataset.drop];
        if (k) { data.line[+s.dataset.drop] = null; App.State.save(); App.Sound.play('tap'); renderLine(); ctx.refresh(); }   // tap a placed card to take it back
      };
      s.addEventListener('click', go);
      s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
  }
  function place(k, i) {
    var data = d();
    if (data.lineOk) return;
    var was = data.line.indexOf(k);
    if (was >= 0) data.line[was] = null;
    var prev = data.line[i];
    data.line[i] = k;
    if (prev && was >= 0) data.line[was] = prev;   // swap
    sel = null; App.State.save(); App.Sound.play('move'); renderLine(); ctx.refresh();
  }
  function lineFull() { return d().line && d().line.length === 4 && d().line.every(function (k) { return k; }); }
  function tempOf(k) { return days().filter(function (o) { return key(o) === k; })[0].temp; }
  function checkLine() {
    var data = d();
    var temps = data.line.map(tempOf);
    App.Assess.attempt('thermo');
    if (App.Assess.lineOk(temps)) {
      data.lineOk = true; App.State.save();
      App.Assess.award('thermo:line', App.Assess.pointsFor(data.lineTries, 40));
      App.Sound.play('ok');
      ctx.feedback('From ' + temps[0] + '°C up to ' + temps[3] + '°C: perfect order!', 'ok');
      renderLine();
      if (allDone()) App.Assess.complete('thermo');
    } else {
      data.lineTries++;
      if (data.lineTries >= App.Assess.REVEAL_AFTER) {
        data.line = days().slice().sort(function (a, b) { return a.temp - b.temp; }).map(key);
        data.lineOk = true; App.State.save();
        App.Sound.play('tap');
        ctx.feedback('Here is the order: the smaller the number, the cooler the day.', 'info');
        renderLine();
        el.querySelector('.wline__line').classList.add('is-revealed');
        if (allDone()) App.Assess.complete('thermo');
      } else {
        App.State.save(); App.Sound.play('bad');
        var bad = 0; for (var i = 1; i < 4; i++) if (temps[i] < temps[i - 1]) { bad = i; break; }
        ctx.feedback(temps[bad] + '°C is cooler than ' + temps[bad - 1] + '°C, so it goes further left.' + (data.lineTries === App.Assess.REVEAL_AFTER - 1 ? ' One more try, then I will show you.' : ''), 'bad');
        App.Anim.shake(el.querySelector('.wline__line'));
      }
    }
    ctx.refresh();
  }
  /* where the next card should go (for the hand) */
  function nextPlace() {
    var sorted = days().slice().sort(function (a, b) { return a.temp - b.temp; }).map(key), line = d().line;
    for (var i = 0; i < 4; i++) if (line[i] !== sorted[i]) return { k: sorted[i], i: i };
    return null;
  }

  App.Activities.thermo = {
    mount: function (root, c) { el = root; ctx = c; sel = null; render(); },
    progress: function () { var data = d(); return (Object.keys(data.solved).length + (data.lineOk ? 1 : data.line.filter(Boolean).length / 4)) / (App.Assess.THERMO_READS + 1); },
    cta: function () {
      if (allDone()) return null;
      if (onLine()) return { label: 'Check order', enabled: lineFull(), action: checkLine };
      if (solvedNow()) return { label: d().index === App.Assess.THERMO_READS - 1 ? 'Warmth line' : 'Next reading', enabled: true, action: nextRead };
      return { label: 'Check reading', enabled: true, action: checkRead };
    },
    guide: function () {
      if (allDone()) return 'You can read and compare temperatures. Press Next.';
      if (onLine()) {
        if (lineFull()) return 'Press Check order.';
        return sel ? 'Now tap a place on the warmth line.' : 'Drag the four days onto the line, coolest on the left.';
      }
      if (solvedNow()) return 'Press the button to go on.';
      return 'Drag the red line to ' + cur().temp + '°C, then press Check reading.';
    },
    pointer: function (level) {
      var snap = JSON.stringify([d().reading, d().index, d().line, sel, d().solved]);
      return {
        find: function () {
          if (allDone() || solvedNow() || (onLine() && lineFull())) return App.$next();
          if (onLine()) {
            var np = nextPlace();
            if (sel) return el.querySelector('.wline__slot[data-drop="' + (np ? np.i : 0) + '"]');
            var c = np && el.querySelector('.wline__tray [data-key="' + np.k + '"]');
            return c || el.querySelector('.wline__slot.is-full');
          }
          if (d().reading === cur().temp) return App.$next();
          if (level >= 1) { var svg = el.querySelector('.thermo__svg'); return { el: svg, x: 152, y: y(cur().temp) }; }
          return el.querySelector(d().reading < cur().temp ? '#tUp' : '#tDown');
        },
        to: function () {
          if (!onLine() || sel || lineFull()) return null;
          var np = nextPlace();
          return np && level >= 1 ? el.querySelector('.wline__slot[data-drop="' + np.i + '"]') : el.querySelector('.wline__line');
        },
        done: function () { return JSON.stringify([d().reading, d().index, d().line, sel, d().solved]) !== snap; }
      };
    },
    hints: function () {
      if (onLine()) return ['Smaller numbers are cooler. Put the smallest temperature on the left.',
        'Compare two cards at a time: which number is smaller?'];
      return ['Find the nearest big number on the scale, then count the small marks: each mark is 1 degree.',
        cur().temp % 5 === 0 ? cur().temp + ' has its own number on the scale: line the red top up with it.'
          : cur().temp + ' is ' + (cur().temp % 5) + ' small mark' + (cur().temp % 5 === 1 ? '' : 's') + ' above ' + (cur().temp - cur().temp % 5) + '.'];
    }
  };
})();
