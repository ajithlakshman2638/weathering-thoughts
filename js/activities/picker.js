/* Stage 3 – Pick the Day: compare daily reports and choose a travel date.
   For each week, the learner's own 7-day report (date, weather symbol,
   temperature) is shown. Step 1: tap the days with the wrong weather to
   cross them out. Step 2: drag Aarav's ticket onto the best remaining day
   (coolest / warmest / the only safe one). The chosen date is stamped on
   Aarav's September calendar, which later becomes the travel calendar. */
(function () {
  'use strict';
  var App = window.App;
  var el, ctx;

  function d() { return App.State.data('picker'); }
  function trip() { return App.TRIPS[Math.min(d().index, App.TRIPS.length - 1)]; }
  function week() { return App.Reports.week(trip().id); }
  function crossed() { var c = d().crossed; if (!c[trip().id]) c[trip().id] = []; return c[trip().id]; }
  function crossDone() { return App.Assess.crossDone(trip(), crossed()); }
  function chosen() { return d().chosen[trip().id]; }
  function allDone() { return App.Assess.pickerDone(d()); }

  function dayCard(dy) {
    var x = crossed().indexOf(dy.date) >= 0, mine = chosen() === dy.date;
    return '<div class="rday' + (x ? ' is-crossed' : '') + (mine ? ' is-chosen' : '') + '" data-date="' + dy.date + '" data-drop="' + dy.date + '" role="button" tabindex="0" aria-label="' + App.dateLabel(dy.date, true) + ', ' + App.WX[dy.kind].name + ', ' + dy.temp + ' degrees' + (x ? ', crossed out' : '') + '">' +
      '<span class="rday__dow">' + App.dateLabel(dy.date).split(' ')[0] + '</span>' +
      '<b class="rday__date">' + dy.date + ' Sep</b>' +
      App.ART.img(App.ART.wx(dy.kind), 'rday__wx', '') +
      '<span class="rday__name">' + App.WX[dy.kind].name + '</span>' +
      '<b class="rday__temp">' + dy.temp + '°C</b>' +
      (x ? '<span class="rday__x" aria-hidden="true">' + App.icon('cross') + '</span>' : '') +
      (mine ? '<span class="rday__ticket" aria-hidden="true">' + App.icon('ticket') + '</span>' : '') +
    '</div>';
  }

  function calendar() {
    var first = new Date(App.YEAR, 8, 1).getDay(), cells = '', ch = d().chosen;
    ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(function (x) { cells += '<span class="cal__dow">' + x + '</span>'; });
    for (var i = 0; i < first; i++) cells += '<span></span>';
    for (var day = 1; day <= 30; day++) {
      var t = App.TRIPS.filter(function (tr) { return ch[tr.id] === day; })[0];
      var inWeek = day >= trip().start && day < trip().start + 7 && !allDone();
      cells += '<span class="cal__d' + (t ? ' is-pin' : '') + (inWeek ? ' is-week' : '') + '">' + (t ? App.ART.img(App.ART.obj(t.sticker), 'cal__st', t.place) : '') + '<i>' + day + '</i></span>';
    }
    return '<div class="cal"><p class="label">Aarav’s September ' + App.YEAR + '</p><div class="cal__grid">' + cells + '</div>' +
      '<ul class="cal__key">' + App.TRIPS.map(function (t) { return '<li class="' + (ch[t.id] ? 'is-set' : '') + '">' + App.ART.img(App.ART.obj(t.sticker), 'cal__k') + '<span>' + t.place + '</span><b>' + (ch[t.id] ? App.dateLabel(ch[t.id]) : '–') + '</b></li>'; }).join('') + '</ul></div>';
  }

  function render() {
    var t = trip(), data = d();
    el.innerHTML =
      '<div class="picker">' +
        '<div class="picker__main">' +
          '<div class="picker__head">' + App.ART.img(App.ART.scene(t.scene), 'picker__pic') +
            '<div><span class="picker__week">Week ' + t.week + ' of 4</span>' +
            '<h2 class="picker__place">' + t.place + ', ' + t.state + '</h2></div>' +
          '</div>' +
          '<p class="picker__q">Choose ' + t.rule + '.</p>' +
          '<div class="report" role="group" aria-label="Weather report, ' + App.dateLabel(t.start) + ' to ' + App.dateLabel(t.start + 6) + '">' + week().days.map(dayCard).join('') + '</div>' +
          '<div class="picker__foot">' +
            (chosen() ? '<p class="picker__why">' + App.icon('check') + t.why + '</p>'
              : '<div class="ticket' + (crossDone() ? '' : ' is-locked') + '" role="button" tabindex="0" aria-label="Aarav’s ticket to ' + t.place + '">' + App.icon('ticket') + '<span><b>Ticket</b>to ' + t.place + '</span></div>' +
                '<p class="picker__step">' + (crossDone() ? 'Step 2: drop the ticket on the best day.' : 'Step 1: cross out every day without ' + App.WX[t.want].name.toLowerCase() + ' weather.') + '</p>') +
          '</div>' +
        '</div>' +
        '<aside class="picker__side">' + calendar() + '</aside>' +
      '</div>';
    el.querySelectorAll('.rday').forEach(function (c) {
      var go = function () { tapDay(+c.dataset.date, c); };
      c.addEventListener('click', go);
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    var tk = el.querySelector('.ticket');
    if (tk) App.Drag.attach(tk, {
      enabled: function () { return crossDone() && !chosen(); },
      drop: '.rday',
      onDrop: function (target) { if (target) drop(+target.dataset.date, target); },
      onClick: function () { if (!crossDone()) { ctx.feedback('Cross out the days with the wrong weather first.', 'info'); return; } tk.classList.toggle('is-selected'); App.Sound.play('tap'); ctx.refresh(); }
    });
  }
  function ticketSelected() { var tk = el.querySelector('.ticket'); return !!(tk && tk.classList.contains('is-selected')); }

  function tapDay(date, card) {
    var t = trip(), data = d();
    if (chosen()) return;
    if (crossDone()) {                       // step 2: a tap places a selected ticket, or explains
      if (ticketSelected()) drop(date, card);
      else ctx.feedback('Drag the ticket onto the day you choose.', 'info');
      return;
    }
    if (crossed().indexOf(date) >= 0) return;
    var dy = App.Reports.day(t.id, date);
    if (App.Assess.mayCross(t, dy)) {
      crossed().push(date); App.State.save(); App.Sound.play('move');
      if (crossDone()) {
        App.Assess.award('picker:x:' + t.id, App.Assess.pointsFor(data.crossTries[t.id] || 0, 10));
        ctx.feedback('Only ' + App.WX[t.want].name.toLowerCase() + ' days are left. Now compare them.', 'ok');
      }
      render();
    } else {
      data.crossTries[t.id] = (data.crossTries[t.id] || 0) + 1;
      if (data.crossTries[t.id] >= App.Assess.REVEAL_AFTER) {
        week().days.forEach(function (x) { if (x.kind !== t.want && crossed().indexOf(x.date) < 0) crossed().push(x.date); });
        App.State.save(); App.Sound.play('tap');
        ctx.feedback('Here they are: every day that is not ' + App.WX[t.want].name.toLowerCase() + ' is crossed out.', 'info');
        render();
        el.querySelector('.report').classList.add('is-revealed');
      } else {
        App.State.save(); App.Sound.play('bad');
        ctx.feedback('Keep ' + App.dateLabel(date) + ': it is ' + App.WX[dy.kind].name.toLowerCase() + ', the weather we want.' + (data.crossTries[t.id] === App.Assess.REVEAL_AFTER - 1 ? ' One more try, then I will show you.' : ''), 'bad');
        App.Anim.shake(card);
      }
    }
    ctx.refresh();
  }

  function drop(date, card) {
    var t = trip(), data = d();
    if (chosen() || !crossDone()) return;
    if (crossed().indexOf(date) >= 0) { ctx.feedback(App.dateLabel(date) + ' is crossed out: its weather is wrong.', 'bad'); App.Sound.play('bad'); ctx.refresh(); return; }
    App.Assess.attempt('picker');
    var dy = App.Reports.day(t.id, date), ans = App.Reports.answerDay(t.id);
    if (App.Assess.pickRight(t, date)) {
      data.chosen[t.id] = date; App.State.save();
      App.Assess.award('picker:t:' + t.id, App.Assess.pointsFor(data.tries[t.id] || 0, 15));
      App.Sound.play('ok');
      ctx.feedback(App.dateLabel(date, true) + ', ' + dy.temp + '°C. Aarav is going!', 'ok');
      render();
      if (allDone()) App.Assess.complete('picker');
    } else {
      data.tries[t.id] = (data.tries[t.id] || 0) + 1;
      if (data.tries[t.id] >= App.Assess.REVEAL_AFTER) {
        data.chosen[t.id] = ans.date; App.State.save(); App.Sound.play('tap');
        ctx.feedback('Here it is: ' + App.dateLabel(ans.date) + ' at ' + ans.temp + '°C is ' + t.rule + '.', 'info');
        render();
        var c = el.querySelector('.rday.is-chosen'); if (c) c.classList.add('is-revealed');
        if (allDone()) App.Assess.complete('picker');
      } else {
        App.State.save(); App.Sound.play('bad');
        var cmp = t.pick === 'min' ? 'cooler' : 'warmer';
        ctx.feedback(App.dateLabel(date) + ' is ' + dy.temp + '°C. Another ' + App.WX[t.want].name.toLowerCase() + ' day is ' + cmp + '.' + (data.tries[t.id] === App.Assess.REVEAL_AFTER - 1 ? ' One more try, then I will show you.' : ''), 'bad');
        App.Anim.shake(card);
      }
    }
    ctx.refresh();
  }

  function nextPlace() {
    var data = d();
    if (data.index < App.TRIPS.length - 1) { data.index++; App.State.save(); App.Sound.play('open'); ctx.feedback(''); render(); }
    ctx.refresh();
  }
  function firstToCross() { var t = trip(); return week().days.filter(function (x) { return x.kind !== t.want && crossed().indexOf(x.date) < 0; })[0]; }

  App.Activities.picker = {
    mount: function (root, c) { el = root; ctx = c; render(); },
    progress: function () {
      var data = d(), n = 0;
      App.TRIPS.forEach(function (t) { if (data.chosen[t.id]) n += 1; else if (t.id === trip().id && crossDone()) n += .5; });
      return n / App.TRIPS.length;
    },
    cta: function () {
      if (allDone()) return null;
      if (chosen()) return { label: 'Next place', enabled: true, action: nextPlace };
      return { label: 'Next place', enabled: false, action: function () {} };
    },
    guide: function () {
      if (allDone()) return 'Every trip has a date. Press Next to write the journal.';
      if (chosen()) return 'Press Next place for the next week.';
      if (!crossDone()) return 'Tap each day that is not ' + App.WX[trip().want].name.toLowerCase() + ' to cross it out.';
      return ticketSelected() ? 'Now tap the best day.' : 'Drag the ticket onto ' + trip().rule + '.';
    },
    pointer: function (level) {
      var snap = JSON.stringify([d().crossed, d().chosen, d().index, ticketSelected()]);
      return {
        find: function () {
          if (allDone() || chosen()) return App.$next();
          if (!crossDone()) { var x = firstToCross(); return x && el.querySelector('.rday[data-date="' + x.date + '"]'); }
          return ticketSelected() ? el.querySelector('.rday[data-date="' + week().answer + '"]') : el.querySelector('.ticket');
        },
        to: function () {
          if (allDone() || chosen() || !crossDone() || ticketSelected()) return null;
          return level >= 1 ? el.querySelector('.rday[data-date="' + week().answer + '"]') : el.querySelector('.report');
        },
        done: function () { return JSON.stringify([d().crossed, d().chosen, d().index, ticketSelected()]) !== snap; }
      };
    },
    hints: function () {
      var t = trip();
      return ['First look only at the weather pictures. Then look at the temperatures of the days that are left.',
        t.pick === 'only' ? 'Light rain is a cloud with a few drops. A storm has lightning and heavy rain.'
          : (t.pick === 'min' ? 'Coolest means the smallest number of degrees.' : 'Warmest means the biggest number of degrees.'),
        t.why];
    }
  };
})();
