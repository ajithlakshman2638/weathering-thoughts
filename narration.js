/* ==========================================================
   narration.js – every voice-over line Vihaan says, one clip per line.
   VO Studio reads this file: open the Output folder there to make a
   clip for each line. Clips go to vo/<clip id>.mp3 and Vihaan plays
   them; a line with no clip is spoken by the browser voice. Edit
   wording here only; after a change, make that clip again in VO Studio.
   NARRATION  clip id -> the words (what VO Studio records)
   SCREENS    stage id -> the clips Vihaan says on that screen, in order
   ========================================================== */
(function () {
  'use strict';
  var NARRATION = window.NARRATION = {
    intro1: "Hi, I’m Vihaan! My friend Aarav has a whole month of holiday.",
    intro2: "He will visit four places in India, one each week: a desert, misty hills, a rainy waterfall and a windy beach.",
    intro3: "You will mix skies, read thermometers, study weather reports, choose the best travel days and pack his bag.",
    intro4: "Along the way you will learn to write a weather journal: the date, the temperature, what you see, and how the weather makes you feel.",
    intro5: "Your weather reports are made just for you, so your journal will be one of a kind. Press Start!",
    n_brief: "Every traveller is different. Choose the kind of holiday Aarav will enjoy most.",
    n_sky: "Weather watchers start with the sky. Turn the four dials until the sky matches each weather symbol.",
    n_thermo: "A thermometer tells us how hot or cold it is. Drag the red line to each reading, then line the days up from cool to warm.",
    n_picker: "Here are your four weekly reports. Cross out the days with the wrong weather, then drop Aarav’s ticket on the best day.",
    n_journal: "Time to write! Fill one Weathering Thoughts page for each trip, just like a real journal.",
    n_pack: "Last job: pack the bag. Each place needs two things that suit its weather.",
    n_done: "Aarav is ready for his adventure, thanks to you! Open My project to see your journal and travel calendar."
  };
  var SCREENS = {
    intro: ['intro1', 'intro2', 'intro3', 'intro4', 'intro5'],
    brief: ['n_brief'],
    sky: ['n_sky'],
    thermo: ['n_thermo'],
    picker: ['n_picker'],
    journal: ['n_journal'],
    pack: ['n_pack'],
    done: ['n_done']
  };
  /* the app reads App.NARRATION (lines per screen) and App.NARRATION_IDS (clip ids per screen) */
  var App = window.App = window.App || {};
  App.NARRATION = {}; App.NARRATION_IDS = SCREENS;
  Object.keys(SCREENS).forEach(function (k) { App.NARRATION[k] = SCREENS[k].map(function (id) { return NARRATION[id]; }); });
})();
