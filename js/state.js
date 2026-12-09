/* ==========================================================
   state.js – single source of truth for learner progress.
   Saved to localStorage so the learner can resume after reload.
   No personal information is stored or transmitted.
   ========================================================== */
(function () {
  'use strict';
  var App = window.App = window.App || {};
  var KEY = 'ulipsu_L1LC01_weather_v1';

  /* PROJECT: one entry per stage */
  function freshData() {
    return {
      sky: { order: null, index: 0, dials: { sun: 0, cloud: 0, rain: 0, wind: 0 }, solved: {}, tries: {} },   // Sky Mixer rounds
      thermo: { index: 0, reading: 25, solved: {}, tries: {}, line: [], lineOk: false, lineTries: 0 },      // readings, then the warmth line
      picker: { index: 0, crossed: {}, chosen: {}, tries: {}, crossTries: {} },                              // per trip: crossed-out dates and the chosen date
      journal: { index: 0, entries: {}, tries: {} },                                                         // per trip: the learner's journal entry
      pack: { pockets: {}, tries: {} }                                                                       // per trip: items packed
    };
  }

  function defaults() {
    return {
      version: 2,
      stage: 0,             // index into App.STAGES
      unlocked: 0,          // highest stage index the learner may open
      completed: {},        // stageId -> true (set only by assessment rules)
      awards: {},           // awardKey -> points (each key awarded once)
      hints: {},            // stageId -> number of hints opened
      attempts: {},         // stageId -> number of checks made
      muted: false,
      path: { s: null, q: [null], seed: null }, // brief: holiday style + journal look, and the seed of this learner's weather reports
      data: freshData(),
      finishedAt: null
    };
  }

  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && raw.version === 2) {
        var d = defaults();
        Object.keys(d).forEach(function (k) { if (!(k in raw)) raw[k] = d[k]; });
        var fd = freshData();
        Object.keys(fd).forEach(function (k) { if (!raw.data[k]) raw.data[k] = fd[k]; });
        return raw;
      }
    } catch (e) { /* storage unavailable or corrupt – start fresh */ }
    return defaults();
  }

  var s = load();
  var listeners = [];

  App.State = {
    get: function () { return s; },
    data: function (id) { return s.data[id]; },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignore quota / private mode */ }
      listeners.forEach(function (fn) { fn(s); });
    },
    onChange: function (fn) { listeners.push(fn); },
    xp: function () {
      return Object.keys(s.awards).reduce(function (t, k) { return t + s.awards[k]; }, 0);
    },
    /* reset only one activity: its data, its completion and the XP earned inside it */
    resetStage: function (id) {
      s.data[id] = freshData()[id];
      delete s.completed[id];
      Object.keys(s.awards).forEach(function (k) { if (k.indexOf(id + ':') === 0) delete s.awards[k]; });
      s.finishedAt = null;
      this.save();
    },
    /* start the whole project over: every saved trace of this project is removed
       (the current save and any older saves of it); only the sound setting is kept */
    resetAll: function () {
      var muted = s.muted;
      try {
        Object.keys(localStorage).forEach(function (k) { if (k.indexOf('ulipsu_L1LC01_weather') === 0) localStorage.removeItem(k); });
      } catch (e) { /* storage blocked: the fresh state below still applies */ }
      s = defaults();
      s.muted = muted;
      this.save();
    }
  };
})();
