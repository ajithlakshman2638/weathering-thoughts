/* Stage 5 – Pack the Bag: apply the weather to real choices.
   Aarav's bag has one pocket per trip, two spaces each. The learner drags
   travel items into pockets; each pocket only takes things that suit the
   weather of the day the learner chose. Two items suit no trip at all. */
(function () {
  'use strict';
  var App = window.App;
  var ITEMS = {
    sunscreen: { name: 'Sunscreen', use: 'protects skin from strong sun' },
    sunhat: { name: 'Sun hat', use: 'shades your head from the hot sun' },
    sunglasses: { name: 'Sunglasses', use: 'protect your eyes from bright desert sunshine' },
    sweater: { name: 'Light sweater', use: 'keeps you warm on cool, cloudy hills' },
    shoes: { name: 'Walking shoes', use: 'grip on steep hill paths' },
    raincoat: { name: 'Raincoat', use: 'keeps you dry in the rain' },
    umbrella: { name: 'Umbrella', use: 'keeps the drizzle off' },
    windcheater: { name: 'Windcheater', use: 'blocks the breeze on a windy beach' },
    st_kite: { name: 'Kite', use: 'needs a steady breeze to fly' },
    snowboots: { name: 'Snow boots', use: 'are for snow and ice' },
    wintercoat: { name: 'Winter coat', use: 'is for freezing cold' }
  };
  var el, ctx, sel = null;

  function d() { return App.State.data('pack'); }
  function pocket(id) { var p = d().pockets; if (!p[id]) p[id] = []; return p[id]; }
  function used(k) { return App.TRIPS.some(function (t) { return pocket(t.id).indexOf(k) >= 0; }); }
  function allDone() { return App.Assess.packDone(d()); }
  function order() { return App.shuffle(Object.keys(ITEMS), App.rng(App.Reports.seed() + 57)); }

  function render() {
    el.innerHTML =
      '<div class="pack">' +
        '<div class="pack__shelf"><p class="label">Things to pack</p><div class="pack__items">' + order().map(function (k) {
          var u = used(k);
          return '<button type="button" class="pitem' + (u ? ' is-used' : '') + (sel === k ? ' is-selected' : '') + '" data-item="' + k + '"' + (u ? ' disabled' : '') + ' aria-label="' + ITEMS[k].name + '">' + App.ART.img(App.ART.obj(k), '') + '<span>' + ITEMS[k].name + '</span></button>';
        }).join('') + '</div></div>' +
        '<div class="bag">' + App.ART.img(App.ART.obj('backpack'), 'bag__img') +
          '<div class="bag__pockets">' + App.TRIPS.map(function (t) {
            var dy = App.Reports.chosenDay(t.id), p = pocket(t.id);
            var slots = ''; for (var i = 0; i < App.Assess.PACK_SLOTS; i++) slots += '<span class="pslot' + (p[i] ? ' is-full' : '') + '">' + (p[i] ? App.ART.img(App.ART.obj(p[i]), '', ITEMS[p[i]].name) : '') + '</span>';
            return '<div class="pocket' + (p.length >= App.Assess.PACK_SLOTS ? ' is-full' : '') + '" data-drop="' + t.id + '" role="button" tabindex="0" aria-label="' + t.place + ' pocket">' +
              '<div class="pocket__head">' + App.ART.img(App.ART.wx(dy.kind), 'pocket__wx') + '<div><b>' + t.place + '</b><span>' + App.dateLabel(dy.date) + ' · ' + App.WX[dy.kind].name + ', ' + dy.temp + '°C</span></div></div>' +
              '<div class="pocket__slots">' + slots + '</div></div>';
          }).join('') + '</div>' +
        '</div>' +
      '</div>';
    el.querySelectorAll('.pitem:not(.is-used)').forEach(function (b) {
      App.Drag.attach(b, {
        drop: '.pocket',
        onDrop: function (t) { if (t) put(b.dataset.item, t.dataset.drop, b); },
        onClick: function () { sel = sel === b.dataset.item ? null : b.dataset.item; App.Sound.play('tap'); render(); ctx.refresh(); }
      });
    });
    el.querySelectorAll('.pocket').forEach(function (p) {
      var go = function () { if (sel) put(sel, p.dataset.drop, el.querySelector('.pitem[data-item="' + sel + '"]')); };
      p.addEventListener('click', go);
      p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
  }

  function put(k, tripId, itemEl) {
    var data = d(), t = App.tripById(tripId), p = pocket(tripId), dy = App.Reports.chosenDay(tripId);
    if (used(k)) return;
    if (p.length >= App.Assess.PACK_SLOTS) { ctx.feedback('The ' + t.place + ' pocket is full.', 'info'); return; }
    App.Assess.attempt('pack');
    if (App.Assess.packFits(k, tripId)) {
      p.push(k); sel = null; App.State.save();
      App.Assess.award('pack:' + tripId + ':' + k, App.Assess.pointsFor(data.tries[tripId] || 0, 12));
      App.Sound.play('ok');
      ctx.feedback(ITEMS[k].name + ' ' + ITEMS[k].use + '. Good for ' + t.place + '!', 'ok');
      render();
      if (allDone()) App.Assess.complete('pack');
    } else {
      data.tries[tripId] = (data.tries[tripId] || 0) + 1;
      if (data.tries[tripId] >= App.Assess.REVEAL_AFTER) {
        // third wrong try: a right item jumps into this pocket
        var right = order().filter(function (x) { return !used(x) && App.Assess.packFits(x, tripId); })[0];
        if (right) p.push(right);
        data.tries[tripId] = 0; sel = null; App.State.save(); App.Sound.play('tap');
        ctx.feedback('Here is one: ' + (right ? ITEMS[right].name.toLowerCase() + ' ' + ITEMS[right].use : 'this pocket is ready') + '.', 'info');
        render();
        var pk = el.querySelector('.pocket[data-drop="' + tripId + '"]'); if (pk) pk.classList.add('is-revealed');
        if (allDone()) App.Assess.complete('pack');
      } else {
        App.State.save(); App.Sound.play('bad');
        ctx.feedback(ITEMS[k].name + ' ' + ITEMS[k].use + ', but ' + t.place + ' will be ' + App.WX[dy.kind].name.toLowerCase() + ' and ' + App.feel(dy.temp) + '.' + (data.tries[tripId] === App.Assess.REVEAL_AFTER - 1 ? ' One more try, then I will show you.' : ''), 'bad');
        if (itemEl) App.Anim.shake(itemEl);
      }
    }
    ctx.refresh();
  }

  /* next pocket that needs an item, and an item that fits it */
  function nextMove() {
    for (var i = 0; i < App.TRIPS.length; i++) {
      var t = App.TRIPS[i];
      if (pocket(t.id).length >= App.Assess.PACK_SLOTS) continue;
      var k = order().filter(function (x) { return !used(x) && App.Assess.packFits(x, t.id) && !needElsewhere(x, t.id); })[0] ||
              order().filter(function (x) { return !used(x) && App.Assess.packFits(x, t.id); })[0];
      if (k) return { trip: t.id, item: k };
    }
    return null;
  }
  /* an item another unfinished pocket can only fill with this one */
  function needElsewhere(k, tripId) {
    return App.TRIPS.some(function (t) {
      if (t.id === tripId || pocket(t.id).length >= App.Assess.PACK_SLOTS) return false;
      var left = order().filter(function (x) { return !used(x) && App.Assess.packFits(x, t.id); });
      return left.length <= App.Assess.PACK_SLOTS - pocket(t.id).length && left.indexOf(k) >= 0;
    });
  }

  App.Activities.pack = {
    mount: function (root, c) { el = root; ctx = c; sel = null; render(); },
    progress: function () { var n = 0; App.TRIPS.forEach(function (t) { n += pocket(t.id).length; }); return n / (App.TRIPS.length * App.Assess.PACK_SLOTS); },
    guide: function () {
      if (allDone()) return 'The bag is packed. Press Finish.';
      return sel ? 'Now tap the pocket where it belongs.' : 'Drag each thing into the pocket whose weather needs it.';
    },
    pointer: function (level) {
      var snap = JSON.stringify([d().pockets, sel]);
      return {
        find: function () {
          if (allDone()) return App.$next();
          var m = nextMove(); if (!m) return null;
          if (sel) return el.querySelector('.pocket[data-drop="' + (App.Assess.packFits(sel, m.trip) ? m.trip : App.TRIPS.filter(function (t) { return App.Assess.packFits(sel, t.id) && pocket(t.id).length < App.Assess.PACK_SLOTS; }).map(function (t) { return t.id; })[0] || m.trip) + '"]');
          return el.querySelector('.pitem[data-item="' + m.item + '"]');
        },
        to: function () {
          if (sel || allDone()) return null;
          var m = nextMove();
          return m ? (level >= 1 ? el.querySelector('.pocket[data-drop="' + m.trip + '"]') : el.querySelector('.bag__pockets')) : null;
        },
        done: function () { return JSON.stringify([d().pockets, sel]) !== snap; }
      };
    },
    hints: function () {
      var m = nextMove();
      return ['Read the weather on each pocket. Hot sun, cool clouds, rain or wind: what would you need?',
        'Two things are not needed anywhere: none of Aarav’s places will have snow or freezing cold. One sunny thing will be left over too.',
        m ? ITEMS[m.item].name + ' ' + ITEMS[m.item].use + '. It fits ' + App.tripById(m.trip).place + '.' : 'Every pocket is full.'];
    }
  };
})();
