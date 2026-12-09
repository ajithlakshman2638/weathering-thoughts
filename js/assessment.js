/* ==========================================================
   assessment.js – learning validation and scoring rules.
   Activities report learner actions here; only these rules can
   mark a stage complete, so progress cannot be faked by navigation.
   ========================================================== */
(function () {
  'use strict';
  var App = window.App = window.App || {};

  var Assess = {
    /* XP: each key is awarded once. Fewer tries = more points. */
    award: function (key, pts) {
      var s = App.State.get();
      if (s.awards[key] != null) return 0;
      s.awards[key] = pts;
      App.State.save();
      if (App.Progress) App.Progress.xpBump(pts);
      return pts;
    },
    pointsFor: function (wrongTries, full) {
      full = full || 10;
      return wrongTries <= 0 ? full : wrongTries === 1 ? Math.round(full * .6) : Math.round(full * .3);
    },
    attempt: function (stageId) {
      var s = App.State.get();
      s.attempts[stageId] = (s.attempts[stageId] || 0) + 1;
    },

    REVEAL_AFTER: 3,   // wrong tries before the correct answer is shown

    /* ---------- PROJECT: Stage 1 Sky Mixer ---------- */
    SKY_ROUNDS: ['sunny', 'cloudy', 'lightrain', 'storm', 'windy'],
    /* compare the learner's dials with the target weather; tips name what is off */
    skyCheck: function (target, d) {
      var rule = App.WX[target].dial, tips = [];
      var WORD = { sun: 'sunshine', cloud: 'clouds', rain: 'rain', wind: 'wind' };
      App.WX_DIALS.forEach(function (k) {
        if (d[k] < rule[k][0]) tips.push('more ' + WORD[k]);
        else if (d[k] > rule[k][1]) tips.push('less ' + WORD[k]);
      });
      return { ok: tips.length === 0, tips: tips, looks: App.classifySky(d) };
    },
    skyDone: function (d) { return this.SKY_ROUNDS.every(function (k) { return d.solved[k]; }); },

    /* ---------- PROJECT: Stage 2 Thermo Tuner ---------- */
    THERMO_READS: 3,
    thermoDone: function (d) { return Object.keys(d.solved).length >= this.THERMO_READS && d.lineOk; },
    /* the warmth line is right when the temperatures rise from left to right */
    lineOk: function (temps) { for (var i = 1; i < temps.length; i++) if (temps[i] < temps[i - 1]) return false; return temps.length === 4; },

    /* ---------- PROJECT: Stage 3 Pick the Day ---------- */
    /* a day may be crossed out only when its weather is not the one wanted */
    mayCross: function (trip, day) { return day.kind !== trip.want; },
    crossDone: function (trip, crossed) {
      return App.Reports.week(trip.id).days.every(function (dy) { return dy.kind === trip.want || crossed.indexOf(dy.date) >= 0; });
    },
    pickRight: function (trip, date) { return App.Reports.week(trip.id).answer === date; },
    pickerDone: function (d) { return App.TRIPS.every(function (t) { return d.chosen[t.id]; }); },

    /* ---------- PROJECT: Stage 4 Journal Studio ---------- */
    JOURNAL_FIELDS: ['stamp', 'outside', 'art', 'sky', 'me'],
    journalCheck: function (tripId, e) {
      var day = App.Reports.chosenDay(tripId), wx = App.WX[day.kind], res = {};
      e = e || {};
      res.stamp = !!(e.date === day.date && e.temp === day.temp);
      res.outside = !!(e.outside && e.outside[0] === wx.outside && e.outside[1] === App.feel(day.temp));
      var have = (e.art || []).map(function (a) { return a.k; });
      var needOk = wx.need.every(function (n) { return n.split('|').some(function (k) { return have.indexOf(k) >= 0; }); });
      var clash = have.filter(function (k) { return wx.clash.indexOf(k) >= 0; });
      res.art = needOk && clash.length === 0;
      res.artClash = clash;
      res.sky = e.sky === wx.sky;
      res.me = this.meWords(e) >= this.ME_MIN_WORDS;   // open-ended: the learner's own sentence
      res.ok = this.JOURNAL_FIELDS.every(function (f) { return res[f]; });
      return res;
    },
    /* Weather and Me is written by the learner (open-ended), kept as plain text */
    ME_MIN_WORDS: 5,
    ME_MAX_CHARS: 200,
    meText: function (e) {
      if (!e || !e.me) return '';
      if (typeof e.me === 'string') return e.me;
      return e.me[0] && e.me[1] ? 'I would feel ' + e.me[0] + ' because ' + e.me[1] + '.' : '';   // saves from the tile version
    },
    meWords: function (e) { var t = this.meText(e).trim(); return t ? t.split(/\s+/).filter(function (w) { return /[a-z0-9]/i.test(w); }).length : 0; },
    journalDone: function (d) {
      return App.TRIPS.every(function (t) { var e = d.entries[t.id]; return e && e.checked; });
    },

    /* ---------- PROJECT: Stage 5 Pack the Bag ---------- */
    PACK: {
      // each item suits one place only, so no choice can block another pocket
      sunscreen: ['jai'], sunhat: ['jai'], sunglasses: ['jai'], sweater: ['mun'], shoes: ['mun'],
      raincoat: ['che'], umbrella: ['che'], windcheater: ['ram'], st_kite: ['ram'], snowboots: [], wintercoat: []
    },
    PACK_SLOTS: 2,
    packFits: function (item, tripId) { return (this.PACK[item] || []).indexOf(tripId) >= 0; },
    packDone: function (d) { var n = this.PACK_SLOTS; return App.TRIPS.every(function (t) { return (d.pockets[t.id] || []).length >= n; }); },

    /* ---------- completion ---------- */
    complete: function (stageId) {
      var s = App.State.get();
      var idx = App.STAGES.findIndex(function (st) { return st.id === stageId; });
      var first = !s.completed[stageId];
      s.completed[stageId] = true;
      s.unlocked = Math.max(s.unlocked, idx + 1);
      App.State.save();
      if (first) {
        App.Sound.play('win');
        if (App.Progress) App.Progress.celebrate(stageId);
        if (App.Mission) App.Mission.show(stageId);
        if (App.Hints) App.Hints.hide();
      }
      if (App.Nav) App.Nav.refresh();
    },
    allLearningDone: function () {
      var s = App.State.get();
      return App.STAGES.filter(function (st) { return st.inBar; }).every(function (st) { return s.completed[st.id]; });
    }
  };

  App.Assess = Assess;
})();
