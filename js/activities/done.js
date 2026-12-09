/* Completion – shown only after every learning milestone is met.
   A certificate with the learner's total XP, and the project page in the
   source template's format: a travel calendar, then one "Weathering
   Thoughts" page per trip, written from the learner's own choices. */
(function () {
  'use strict';
  var App = window.App;
  var SKILLS = [
    { icon: 'sky', text: 'Weather symbols' },
    { icon: 'thermo', text: 'Reading temperatures' },
    { icon: 'picker', text: 'Comparing reports' },
    { icon: 'journal', text: 'Journal writing' }
  ];
  var ITEM_NAME = { sunscreen: 'sunscreen', sunhat: 'sun hat', sunglasses: 'sunglasses', sweater: 'light sweater', shoes: 'walking shoes', raincoat: 'raincoat', umbrella: 'umbrella', windcheater: 'windcheater', st_kite: 'kite' };

  function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function carry(id) { var p = (App.State.data('pack').pockets[id] || []).map(function (k) { return ITEM_NAME[k] || k; }); return p.length ? p.join(' and ') : '–'; }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }

  function calendarTable() {
    return '<table class="pp__cal"><thead><tr><th>Week</th><th>Place</th><th>Date</th><th>Weather</th><th>Temp.</th><th>Activity</th><th>Things to carry</th></tr></thead><tbody>' +
      App.TRIPS.map(function (t) {
        var dy = App.Reports.chosenDay(t.id);
        return '<tr><td>' + t.week + '</td><td><b>' + t.place + '</b><br><small>' + t.state + '</small></td><td>' + App.dateLabel(dy.date, true) + '</td>' +
          '<td class="pp__wxcell">' + App.ART.img(App.ART.wx(dy.kind), 'pp__wx') + App.WX[dy.kind].name + '</td><td>' + dy.temp + '°C</td>' +
          '<td>' + App.Path.activity(t.id).title + '</td><td>' + cap(carry(t.id)) + '</td></tr>';
      }).join('') + '</tbody></table>';
  }

  /* one page in the template's layout */
  function journalPage(t) {
    var e = App.State.data('journal').entries[t.id] || {}, dy = App.Reports.chosenDay(t.id);
    var art = (e.art || []).map(function (a) { return '<img src="' + App.ART.obj(a.k) + '" alt="" style="left:' + a.x + '%;top:' + a.y + '%">'; }).join('');
    return '<section class="wt">' +
      '<div class="wt__in">' +
        '<div class="wt__head"><span class="pp__logo"><img src="Assets/Logo/ulipsu-logo.svg" alt="Ulipsu"></span></div>' +
        '<h2 class="wt__title">Weathering<br>Thoughts</h2>' +
        '<div class="wt__row"><span><b>Temperature:</b> <u>' + (e.temp != null ? e.temp : dy.temp) + '°C</u></span><span><b>Date:</b> <u>' + App.dateLabel(e.date || dy.date, true) + '</u></span></div>' +
        '<p class="wt__q">What’s Happening Outside?</p><div class="wt__box">It is ' + esc(e.outside && e.outside[0]) + '. It feels ' + esc(e.outside && e.outside[1]) + '.</div>' +
        '<p class="wt__q">Weather Art Studio:</p><div class="wt__box wt__art"><div class="wt__canvas">' + art + '</div></div>' +
        '<p class="wt__q">What’s Up with the Sky?</p><div class="wt__box">The sky is ' + esc(e.sky) + '.</div>' +
        '<p class="wt__q">Weather and Me:</p><div class="wt__box wt__write">' + esc(App.Assess.meText(e)) + '</div>' +
        '<p class="wt__trip"><b>Destination:</b> ' + t.place + ', ' + t.state + ' · <b>Activity:</b> ' + App.Path.activity(t.id).title + ' · <b>Things to carry:</b> ' + carry(t.id) + '</p>' +
      '</div></section>';
  }

  function projectHTML() {
    var sc = App.Path.scenario(), look = (App.Path.pick('look') || { key: 'explorer', title: 'Explorer notebook' });
    return '<div class="pp pp--' + look.key + '">' +
      '<div class="pp__top"><div><p class="pp__kicker">L1LC01 Project · ' + look.title + '</p><h1>Aarav’s Holiday Weather Plan</h1></div><span class="pp__logo"><img src="Assets/Logo/ulipsu-logo.svg" alt="Ulipsu"></span></div>' +
      '<section class="pp__box"><h2>The mission</h2><p>Aarav has a month-long holiday and will visit four places in India, one each week. He is ' + (/^[aeiou]/i.test(sc.title) ? 'an' : 'a') + ' <b>' + sc.title.toLowerCase() + '</b>. I studied each week’s weather report, chose the best day for each trip and kept a weather journal.</p></section>' +
      '<section class="pp__box"><h2>Travel calendar · September ' + App.YEAR + '</h2>' + calendarTable() + '</section>' +
      App.TRIPS.map(journalPage).join('') +
    '</div>';
  }
  function dateText() {
    var s = App.State.get(), d = s.finishedAt ? new Date(s.finishedAt) : new Date();
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function certHTML(forPrint) {
    var s = App.State.get(), name = s.learnerName || '', sc = App.Path.scenario();
    return '<div class="cert' + (forPrint ? ' cert--print' : '') + '">' +
      '<div class="cert__inner">' +
        '<header class="cert__head"><img class="cert__logo" src="Assets/Logo/ulipsu-logo.svg" alt="Ulipsu">' +
        '<p class="cert__kicker">Certificate of Completion</p></header>' +
        '<div class="cert__body">' +
          '<p class="cert__small">This certifies that</p>' +
          (forPrint ? '<p class="cert__name-print">' + (esc(name) || '&nbsp;') + '</p>'
                    : '<input class="cert__name" id="certName" type="text" maxlength="40" autocomplete="off" placeholder="Type your name" aria-label="Your name for the certificate" value="' + esc(name) + '">') +
          '<p class="cert__small">has completed the project</p>' +
          '<h2 class="cert__title">Weathering Thoughts</h2>' +
          '<p class="cert__brief">A holiday weather plan for Aarav, the ' + sc.title.toLowerCase() + '</p>' +
        '</div>' +
        '<ul class="cert__skills">' + SKILLS.map(function (k) { return '<li>' + App.icon(k.icon) + '<span>' + k.text + '</span></li>'; }).join('') + '</ul>' +
        '<div class="cert__foot">' +
          '<div class="cert__meta"><b>' + dateText() + '</b><span>Date</span></div>' +
          '<div class="cert__xp">' + App.icon('star') + '<b>' + App.State.xp() + '</b><span>XP earned</span></div>' +
          '<div class="cert__meta"><b>L1LC01</b><span>Project</span></div>' +
        '</div>' +
      '</div></div>';
  }

  function printCert() {
    var area = document.getElementById('printArea');
    area.className = 'print-area print-area--cert';
    area.innerHTML = certHTML(true);
    window.print();
  }
  function printProject() {
    var area = document.getElementById('printArea');
    area.className = 'print-area';
    area.innerHTML = projectHTML();
    window.print();
  }
  var view = 'cert';
  function paintView(el) {
    var box = el.querySelector('.done__main');
    box.innerHTML = view === 'cert' ? certHTML(false) : '<div class="done__project">' + projectHTML() + '</div>';
    el.querySelectorAll('.done__tab').forEach(function (b) { var on = b.dataset.view === view; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    var nameIn = el.querySelector('#certName');
    if (nameIn) nameIn.addEventListener('input', function () { App.State.get().learnerName = nameIn.value.slice(0, 40); App.State.save(); });
  }

  App.Activities.done = {
    mount: function (el) {
      if (!App.Assess.allLearningDone()) { App.Nav.goId('intro'); return; }
      var s = App.State.get();
      if (!s.finishedAt) { s.finishedAt = new Date().toISOString(); App.State.save(); }
      el.innerHTML =
        '<div class="done">' +
          '<div class="done__left"><div class="done__main"></div></div>' +
          '<aside class="done__side">' +
            '<div class="done__tabs" role="group" aria-label="Show">' +
              '<button type="button" class="done__tab" data-view="cert">' + App.icon('star') + 'Certificate</button>' +
              '<button type="button" class="done__tab" data-view="project">' + App.icon('report') + 'My project</button>' +
            '</div>' +
            '<div class="done__snap">' + App.ART.img(App.PEOPLE.aarav.img, 'done__aarav', 'Aarav') + '</div>' +
            '<button type="button" class="btn btn--primary btn--block" id="donePrint">' + App.icon('print') + 'Print certificate</button>' +
            '<button type="button" class="btn btn--accent btn--block" id="doneProject">' + App.icon('report') + 'Save project page</button>' +
            '<button type="button" class="btn btn--secondary btn--block" id="doneJournal">' + App.icon('journal') + 'Open my journal</button>' +
          '</aside>' +
        '</div>';
      view = 'cert';
      paintView(el);
      el.querySelectorAll('.done__tab').forEach(function (b) { b.addEventListener('click', function () { view = b.dataset.view; App.Sound.play('tap'); paintView(el); App.State.get().sawProject = App.State.get().sawProject || view === 'project'; App.State.save(); }); });
      el.querySelector('#donePrint').addEventListener('click', printCert);
      el.querySelector('#doneProject').addEventListener('click', printProject);
      el.querySelector('#doneJournal').addEventListener('click', function () { App.Nav.goId('journal'); });
      if (!App.Anim.reduced()) confetti(el);
    },
    guide: function () {
      var s = App.State.get();
      if (!s.learnerName && view === 'cert') return 'You did it! Type your name on the certificate.';
      if (!s.sawProject) return 'Open My project to see your journal and travel calendar.';
      return 'Print your certificate, or save your project page as a PDF.';
    },
    pointer: function () {
      var s0 = App.State.get(), snap = [!!s0.learnerName, !!s0.sawProject, view].join();
      return {
        find: function () {
          var s = App.State.get();
          if (!s.learnerName && view === 'cert') return document.getElementById('certName');
          if (!s.sawProject) return document.querySelector('.done__tab[data-view="project"]');
          return document.getElementById(view === 'cert' ? 'donePrint' : 'doneProject');
        },
        done: function () { var s = App.State.get(); return [!!s.learnerName, !!s.sawProject, view].join() !== snap; }
      };
    },
    hints: function () { return ['Your project has a travel calendar and four journal pages built from your own weather reports. Choose "Save as PDF" in the print window.']; },
    cta: function () { return null; }
  };

  function confetti(el) {
    var box = App.el('div', 'confetti');
    var cols = ['#410099', '#f6a800', '#26a9b8', '#e2558f', '#7cb342'];
    for (var i = 0; i < 40; i++) {
      var p = App.el('i');
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = cols[i % cols.length];
      p.style.animationDelay = (Math.random() * .6) + 's';
      box.appendChild(p);
    }
    el.appendChild(box);
    setTimeout(function () { box.remove(); }, 3200);
  }
})();
