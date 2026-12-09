/* Intro – the title and the AI-generated art only; Vihaan (narrator.js) explains the project aloud. */
(function () {
  'use strict';
  var App = window.App;

  function start() {
    var s = App.State.get();
    s.unlocked = Math.max(s.unlocked, 1);
    App.State.save();
    App.Sound.play('open');
    // resume where the learner stopped, otherwise begin with the brief
    var resume = Math.min(Math.max(1, s.resumeStage || 1), s.unlocked);
    App.Nav.go(resume);
  }

  App.Activities.intro = {
    mount: function (el, ctx) {
      el.innerHTML =
        '<div class="intro">' +
          '<div class="intro__fill" style="background-image:url(' + App.ART.scene('intro') + ')"></div>' +
          App.ART.img(App.ART.scene('intro'), 'intro__bg') +
          '<div class="intro__card">' +
            '<p class="intro__kicker">L1LC01 · Language and Communication</p>' +
            '<h2 class="intro__title">Weathering Thoughts</h2>' +
            '<p class="intro__sub">The Great Holiday Adventure</p>' +
            '<ul class="intro__trip">' + App.TRIPS.map(function (t) {
              return '<li>' + App.ART.img(App.ART.obj(t.sticker), 'intro__st') + '<b>' + t.place + '</b><span>Week ' + t.week + '</span></li>';
            }).join('') + '</ul>' +
          '</div>' +
          App.ART.img(App.PEOPLE.aarav.img, 'intro__aarav', 'Aarav') +
        '</div>';
      void ctx;
    },
    guide: function () { return App.Narrator && App.Narrator.isOpen() ? '' : 'Press Start to plan Aarav’s holiday.'; },
    pointer: function () { return { find: function () { return App.$next(); }, done: function () { return false; } }; },
    hints: function () { return ['Press the button in the bottom-right corner to begin.']; },
    cta: function () { return { label: 'Start', enabled: true, action: start }; }
  };
})();
