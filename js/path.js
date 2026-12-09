/* ==========================================================
   path.js – the learner's brief (PROJECT block).
   1. Brief: Aarav's holiday style (3 options), chosen on the brief screen.
   2. One design decision, asked where it changes things: the journal look.
   3. A seed, made once per learner, builds that learner's own weekly
      weather reports (App.Reports), so the chosen dates, temperatures,
      journal entries and travel calendar differ for every learner.
   ========================================================== */
(function () {
  'use strict';
  var App = window.App = window.App || {};

  /* PROJECT: BRIEF – the three holiday styles. Each one changes the
     activities Aarav plans, the "Weather and Me" reasons and the calendar. */
  var SCENARIOS = [
    { key: 'adventure', title: 'Adventure Seeker', sticker: 'st_camel',
      problem: 'Aarav wants thrills: camel rides, hill treks, root bridges and kites. Pick days when it is safe to go!',
      need: ['Camel safari', 'Hill trek', 'Root bridge walk', 'Kite flying'] },
    { key: 'nature', title: 'Nature Lover', sticker: 'st_tea',
      problem: 'Aarav wants to see nature at its best: glowing dunes, tea gardens, waterfalls and seashells.',
      need: ['Dune sunset', 'Tea-garden walk', 'Waterfall view', 'Shell hunt'] },
    { key: 'water', title: 'Water Fan', sticker: 'st_boat',
      problem: 'Aarav loves water: lake boats, clear streams and a glass-bottom boat. Calm days only!',
      need: ['Lake boat ride', 'Dam boat ride', 'Stream splash', 'Glass-bottom boat'] }
  ];

  /* PROJECT: CONTENT – the activity for each place, by style, and why the weather suits it */
  var ACTIVITY = {
    adventure: {
      jai: { title: 'Camel safari', reason: 'the sunshine is great for a camel safari over the dunes' },
      mun: { title: 'Hill trek', reason: 'the cool clouds are just right for a hill trek' },
      che: { title: 'Root bridge walk', reason: 'light rain is safe for a walk to the living root bridge' },
      ram: { title: 'Kite flying', reason: 'a steady breeze is perfect for flying a kite on the beach' }
    },
    nature: {
      jai: { title: 'Dune sunset', reason: 'the clear sky will make the dunes glow at sunset' },
      mun: { title: 'Tea-garden walk', reason: 'a cloudy day is perfect for a walk through the tea gardens' },
      che: { title: 'Waterfall view', reason: 'a gentle drizzle makes the waterfall look its best' },
      ram: { title: 'Shell hunt', reason: 'the breeze is lovely for collecting shells along the shore' }
    },
    water: {
      jai: { title: 'Lake boat ride', reason: 'a sunny day is lovely for a boat ride on Gadisar Lake' },
      mun: { title: 'Dam boat ride', reason: 'soft clouds make a boat ride at Mattupetty Dam comfortable' },
      che: { title: 'Stream splash', reason: 'light rain is fine for splashing in a clear, shallow stream' },
      ram: { title: 'Glass-bottom boat', reason: 'a gentle breeze keeps the sea calm for a glass-bottom boat' }
    }
  };
  /* reasons that do not fit that week's weather (one wrong pair per place) */
  var WRONG = {
    jai: ['the heavy rain is perfect for jumping in puddles', 'the snow is great for building a snowman'],
    mun: ['the scorching sun is great for sunbathing', 'the thunderstorm is perfect for a picnic'],
    che: ['the hot, dry sun is great for sunbathing', 'the wild storm is perfect for a long hike'],
    ram: ['there is no wind at all, so a kite will fly high', 'the snow makes the beach sparkle']
  };

  /* decisions asked inside stages: stage = where it is asked */
  var QUESTIONS = [
    { key: 'look', stage: 'journal', ask: 'Which look will Aarav’s journal have?',
      options: [
        { key: 'explorer', title: 'Explorer notebook', text: 'Brown kraft pages, like a real explorer’s field book.', sticker: 'st_camel' },
        { key: 'postcard', title: 'Postcard diary', text: 'Each entry looks like a postcard sent home.', sticker: 'st_boat' },
        { key: 'scrapbook', title: 'Sticker scrapbook', text: 'Bright paper with tape and stickers everywhere.', sticker: 'st_rainbow' }
      ] }
  ];

  function st() {
    var s = App.State.get();
    if (!s.path) s.path = { s: null, q: [null], seed: null };
    return s.path;
  }

  var Path = {
    SCENARIOS: SCENARIOS,
    QUESTIONS: QUESTIONS,
    ACTIVITY: ACTIVITY,
    WRONG: WRONG,
    scenario: function () { var p = st(); return p.s == null ? null : SCENARIOS[p.s]; },
    style: function () { var sc = this.scenario(); return sc ? sc.key : 'adventure'; },
    activity: function (tripId) { return ACTIVITY[this.style()][tripId]; },
    pick: function (key) {
      var p = st();
      for (var i = 0; i < QUESTIONS.length; i++) if (QUESTIONS[i].key === key) return p.q[i] == null ? null : QUESTIONS[i].options[p.q[i]];
      return null;
    },
    answered: function (i) { var p = st(); return i < 0 ? p.s != null : p.q[i] != null; },
    /* -1: the brief itself (brief stage); 0..: a decision of this stage; -2: none left */
    pending: function (stageId) {
      if (stageId === 'brief') return st().s == null ? -1 : -2;
      for (var i = 0; i < QUESTIONS.length; i++) if (QUESTIONS[i].stage === stageId && st().q[i] == null) return i;
      return -2;
    },
    choose: function (i, opt) {
      var p = st();
      if (i < 0) { p.s = opt; if (App.Reports) App.Reports.seed(); } else p.q[i] = opt;
      App.State.save();
    },
    /* e.g. "S2-3-#48213": style, journal look and report seed */
    code: function () {
      var p = st();
      return 'S' + (p.s == null ? '?' : p.s + 1) + '-' + p.q.map(function (v) { return v == null ? '?' : v + 1; }).join('-') + '-#' + String(p.seed || 0).slice(-5);
    }
  };

  App.Path = Path;
})();
