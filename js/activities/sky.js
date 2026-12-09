/* Stage 1 – Sky Mixer: identify weather conditions.
   A live sky over one of Aarav's destinations. Four dials (sun, clouds,
   rain, wind; 0-3) change the sky at once. The learner rebuilds the sky
   each weather symbol stands for, so symbols get linked to what you see. */
(function () {
  'use strict';
  var App = window.App;
  var START = { sun: 1, cloud: 1, rain: 0, wind: 0 };
  var LEVEL = ['None', 'A little', 'Some', 'Lots'];
  var DIAL = { sun: 'Sunshine', cloud: 'Clouds', rain: 'Rain', wind: 'Wind' };
  var el, ctx;

  function d() { return App.State.data('sky'); }
  function order() {
    var data = d();
    if (!data.order) { data.order = App.shuffle(App.Assess.SKY_ROUNDS, App.rng(App.Reports.seed() + 11)); App.State.save(); }
    return data.order;
  }
  function target() { return order()[Math.min(d().index, order().length - 1)]; }
  function solvedNow() { return !!d().solved[target()]; }
  function allDone() { return App.Assess.skyDone(d()); }
  function scene() { return App.TRIPS[d().index % App.TRIPS.length].scene; }

  function render() {
    var data = d(), t = target(), wx = App.WX[t];
    el.innerHTML =
      '<div class="skymix">' +
        '<div class="skymix__view">' + App.Sky.html(scene()) +
          '<div class="skymix__now" aria-live="polite"></div>' +
        '</div>' +
        '<div class="skymix__side">' +
          '<div class="skymix__target">' +
            '<p class="label">Make this sky</p>' +
            App.ART.img(App.ART.wx(t), 'skymix__icon', wx.name) +
            '<h3 class="skymix__name">' + wx.name + '</h3>' +
            '<p class="skymix__round">Sky ' + (data.index + 1) + ' of ' + order().length + '</p>' +
          '</div>' +
          '<div class="dials">' + App.WX_DIALS.map(function (k) {
            return '<div class="dial" data-dial="' + k + '"><span class="dial__name">' + DIAL[k] + '</span><div class="dial__steps" role="radiogroup" aria-label="' + DIAL[k] + '">' +
              LEVEL.map(function (lv, i) {
                return '<button type="button" class="dial__btn" role="radio" data-dial="' + k + '" data-v="' + i + '" aria-label="' + DIAL[k] + ': ' + lv + '">' + '<i style="--n:' + i + '"></i><span>' + lv + '</span></button>';
              }).join('') + '</div></div>';
          }).join('') + '</div>' +
        '</div>' +
      '</div>';
    el.querySelectorAll('.dial__btn').forEach(function (b) {
      b.addEventListener('click', function () {
        if (solvedNow()) return;
        d().dials[b.dataset.dial] = +b.dataset.v;
        App.State.save();
        App.Sound.play('move');
        paintDials();
        ctx.refresh();
      });
    });
    paintDials();
  }

  function paintDials() {
    var dl = d().dials;
    el.querySelectorAll('.dial__btn').forEach(function (b) {
      var on = dl[b.dataset.dial] === +b.dataset.v;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
      b.disabled = solvedNow();
    });
    App.Sky.set(el, dl);
    var looks = App.classifySky(dl), now = el.querySelector('.skymix__now');
    now.innerHTML = looks ? App.ART.img(App.ART.wx(looks), 'skymix__nowicon') + '<span>Your sky looks <b>' + App.WX[looks].name.toLowerCase() + '</b></span>' : '<span>Your sky does not match a symbol yet</span>';
  }

  function check() {
    var data = d(), t = target();
    if (solvedNow()) return;
    App.Assess.attempt('sky');
    var r = App.Assess.skyCheck(t, data.dials);
    if (r.ok) {
      data.solved[t] = true;
      App.State.save();
      App.Assess.award('sky:' + t, App.Assess.pointsFor(data.tries[t] || 0, 20));
      App.Sound.play('ok');
      ctx.feedback('Yes! That is a ' + App.WX[t].name.toLowerCase() + ' sky.', 'ok');
      paintDials();
      if (allDone()) App.Assess.complete('sky');
    } else {
      data.tries[t] = (data.tries[t] || 0) + 1;
      if (data.tries[t] >= App.Assess.REVEAL_AFTER) {
        // third wrong try: the dials move to a right setting and the sky shows it
        var rule = App.WX[t].dial;
        App.WX_DIALS.forEach(function (k) { data.dials[k] = rule[k][0]; });
        data.solved[t] = true;
        App.State.save();
        App.Sound.play('tap');
        ctx.feedback('Here it is: ' + App.WX[t].name.toLowerCase() + ' needs ' + describe(t) + '.', 'info');
        paintDials();
        el.querySelector('.dials').classList.add('is-revealed');
        if (allDone()) App.Assess.complete('sky');
      } else {
        App.State.save();
        App.Sound.play('bad');
        var looks = r.looks ? 'Your sky looks ' + App.WX[r.looks].name.toLowerCase() + '. ' : '';
        ctx.feedback(looks + 'Try ' + r.tips.join(' and ') + '.' + (data.tries[t] === App.Assess.REVEAL_AFTER - 1 ? ' One more try, then I will show you.' : ''), 'bad');
        App.Anim.shake(el.querySelector('.dials'));
      }
    }
    ctx.refresh();
  }
  function describe(t) {
    var rule = App.WX[t].dial;
    var SAY = ['no', 'a little', 'some', 'lots of'];
    var parts = App.WX_DIALS.map(function (k) { return SAY[rule[k][0]] + ' ' + DIAL[k].toLowerCase(); });
    return parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
  }
  function nextRound() {
    var data = d();
    if (data.index < order().length - 1) {
      data.index++;
      data.dials = { sun: START.sun, cloud: START.cloud, rain: START.rain, wind: START.wind };
      App.State.save();
      App.Sound.play('open');
      ctx.feedback('');
      render();
    }
    ctx.refresh();
  }
  /* the first dial that is off, and the level that fixes it */
  function fix() {
    var rule = App.WX[target()].dial, dl = d().dials;
    for (var i = 0; i < App.WX_DIALS.length; i++) {
      var k = App.WX_DIALS[i];
      if (dl[k] < rule[k][0]) return { k: k, v: rule[k][0] };
      if (dl[k] > rule[k][1]) return { k: k, v: rule[k][1] };
    }
    return null;
  }

  App.Activities.sky = {
    mount: function (root, c) {
      el = root; ctx = c;
      var data = d();
      if (data.index === 0 && !Object.keys(data.solved).length && !data.touched) { data.dials = { sun: START.sun, cloud: START.cloud, rain: START.rain, wind: START.wind }; data.touched = true; App.State.save(); }
      render();
    },
    progress: function () { return Object.keys(d().solved).length / App.Assess.SKY_ROUNDS.length; },
    cta: function () {
      if (allDone()) return null;     // the shell shows Next
      if (solvedNow()) return { label: 'Next sky', enabled: true, action: nextRound };
      return { label: 'Check sky', enabled: true, action: check };
    },
    guide: function () {
      if (allDone()) return 'You can read every weather symbol. Press Next.';
      if (solvedNow()) return 'Press Next sky for a new symbol.';
      var f = fix();
      if (!f) return 'Your sky matches. Press Check sky.';
      return 'Turn the dials until the sky shows ' + App.WX[target()].name.toLowerCase() + '.';
    },
    pointer: function (level) {
      var snap = JSON.stringify(d().dials) + d().index + solvedNow();
      return {
        find: function () {
          if (solvedNow() || allDone() || !fix()) return App.$next();
          var f = fix();
          return level >= 1 ? el.querySelector('.dial__btn[data-dial="' + f.k + '"][data-v="' + f.v + '"]') : el.querySelector('.dial[data-dial="' + f.k + '"]');
        },
        done: function () { return JSON.stringify(d().dials) + d().index + solvedNow() !== snap; }
      };
    },
    hints: function () {
      var f = fix(), t = target();
      var h = ['Look closely at the symbol: is there a sun, a cloud, rain or wind lines?',
               'Light rain has only a little rain. A storm has lots of rain, dark clouds and wind.'];
      if (f && !solvedNow()) h.push('Set ' + DIAL[f.k] + ' to "' + LEVEL[f.v] + '" for ' + App.WX[t].name.toLowerCase() + '.');
      return h;
    }
  };
})();
