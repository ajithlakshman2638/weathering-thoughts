/* Decision screens of the brief.
   q = -1: Aarav's holiday style (1 of 3).
   q = 0..: a decision asked at the start of the stage it changes.
   A locked-in choice stays for the whole project. */
(function () {
  'use strict';
  var App = window.App;
  var NODE = ['n1', 'n2', 'n3'];
  var el, ctx, sel = null;

  function q() { return App.Activities.decide.q; }
  function Q() { return App.Path.QUESTIONS[q()]; }
  function options() { return q() < 0 ? App.Path.SCENARIOS : Q().options; }
  function locked() { return App.Path.answered(q()); }
  function chosenIndex() { var p = App.State.get().path; return q() < 0 ? p.s : p.q[q()]; }

  /* option art: AI-generated stickers; the journal looks show a small page */
  function art(o) {
    if (q() >= 0) {
      return '<div class="opt__art"><div class="look look--' + o.key + '"><span class="look__tape"></span>' +
        App.ART.img(App.ART.obj(o.sticker), 'look__st') + '<i></i><i></i><i></i></div></div>';
    }
    return '<div class="opt__art">' + App.ART.img(App.ART.obj(o.sticker), 'opt__img') + '</div>';
  }

  function card(o, i) {
    var mine = locked() && chosenIndex() === i, dim = locked() && !mine;
    var body = q() < 0
      ? '<h3 class="opt__title">' + o.title + '</h3><p class="opt__text">' + o.problem + '</p><div class="opt__need"><span class="opt__need-label">Aarav will try</span>' +
        o.need.map(function (n) { return '<span class="chip chip--sm">' + n + '</span>'; }).join('') + '</div>'
      : '<h3 class="opt__title">' + o.title + '</h3><p class="opt__text">' + o.text + '</p>';
    return '<button type="button" class="opt opt--' + NODE[i] + (q() < 0 ? ' opt--brief' : '') + (sel === i || mine ? ' is-on' : '') + (dim ? ' is-dim' : '') + '" data-i="' + i + '" aria-pressed="' + (sel === i || mine) + '"' + (locked() ? ' disabled' : '') + '>' +
      '<span class="opt__num">' + (i + 1) + '</span>' + art(o) + body + '</button>';
  }

  function paint() {
    var head = q() < 0
      ? { kicker: 'Aarav’s holiday brief', ask: 'What kind of traveller is Aarav?' }
      : { kicker: 'Journal decision', ask: Q().ask };
    el.innerHTML =
      '<div class="decide' + (q() < 0 ? ' decide--brief' : '') + '">' +
        '<div class="decide__head"><p class="decide__kicker">' + head.kicker + '</p><h2 class="decide__ask">' + head.ask + '</h2></div>' +
        '<div class="decide__opts" role="group" aria-label="Options">' + options().map(card).join('') + '</div>' +
      '</div>';
    el.querySelectorAll('.opt').forEach(function (b) {
      b.addEventListener('click', function () { if (locked()) return; sel = +b.dataset.i; App.Sound.play('tap'); paint(); ctx.refresh(); });
    });
  }

  function lockIn() {
    if (sel == null || locked()) return;
    var i = q();
    App.Path.choose(i, sel);
    App.Sound.play('ok');
    sel = null;
    if (i < 0) {
      var s = App.State.get();
      s.completed.brief = true;
      s.unlocked = Math.max(s.unlocked, 2);
      App.State.save();
      App.Nav.go(2);
    } else App.Nav.mount();     // the stage itself opens next
  }

  App.Activities.decide = {
    q: -1,
    mount: function (root, c) { el = root; ctx = c; sel = null; paint(); },
    cta: function () {
      if (locked()) return q() < 0 ? { label: 'Next', enabled: true, action: function () { App.Nav.go(2); } } : null;
      return { label: 'Lock in choice', enabled: sel != null, action: lockIn };
    },
    guide: function () {
      if (locked()) return 'Aarav is a ' + App.Path.scenario().title + '. Press Next to read the sky.';
      if (sel == null) return q() < 0 ? 'Tap the holiday style that suits Aarav.' : 'Tap the look you like best.';
      return 'You picked ' + options()[sel].title + '. Press Lock in choice, or tap another card.';
    },
    pointer: function () {
      var snap = sel;
      return {
        find: function () { return sel == null && !locked() ? el.querySelector('.opt') : App.$next(); },
        done: function () { return sel !== snap; }
      };
    },
    hints: function () {
      if (q() < 0) return ['There is no wrong choice. Each style gives Aarav different plans, so your journal will be your own.'];
      return ['There is no wrong choice. The look changes how your finished journal pages appear.'];
    }
  };
})();
