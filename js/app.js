    /* ========================================================================
       1. APPLICATION STATE & CURRICULUM METADATA
       ======================================================================== */
    const STORAGE_KEY = 'ulipsu_l1lc01_weathering_thoughts_v1';

    const SLIDE_TITLES = {
      1: 'Welcome & Mission Setup',
      2: '5 Journal Habits & Word Helpers',
      3: 'Day 1 Studio • Partly Cloudy (24°C)',
      4: 'Day 2 Studio • Chilly & Rainy (22°C)',
      5: 'Day 3 Studio • Clear & Sunny (28°C)',
      6: 'Day 4 Studio • Breezy & Windy (25°C)',
      7: 'My Entries & Word Finder',
      8: '4-Day Portfolio & PDF Export'
    };

    const DAY_DATA = {
      1: {
        date: 'Monday, September 11',
        temp: '24',
        skyType: 'partly',
        label: 'Partly Cloudy & Mild',
        hint: 'Sun playing peek-a-boo with white clouds',
        sampleOutside: 'First of all, I saw the sun playing peek-a-boo with white clouds. The air felt mild, not too hot or cold.',
        sampleSky: 'Partly cloudy with some blue patches in the morning, and the clouds cleared up in the afternoon.',
        sampleMe: 'I felt pretty good and energetic! I played a game of tag outside during recess and finished all my homework quickly.'
      },
      2: {
        date: 'Tuesday, September 12',
        temp: '22',
        skyType: 'rainy',
        label: 'Dark Grey Clouds & Rain',
        hint: 'Raindrops tapping softly on the window',
        sampleOutside: 'First of all, I wore my raincoat to school and my socks got wet. The rain sounded like nature music on the window.',
        sampleSky: 'Dark grey clouds covered the sky with lots of steady rain all day.',
        sampleMe: 'Rain made me feel sleepy and lazy, so we played fun indoor board games. Overall, I planned to read my book on the couch.'
      },
      3: {
        date: 'Wednesday, September 13',
        temp: '28',
        skyType: 'sunny',
        label: 'Clear Blue Sky & Warm Sun',
        hint: 'Bright sunshine all day with no clouds',
        sampleOutside: 'First of all, the warm sun stayed out all day and our garden plants looked a bit droopy from the heat.',
        sampleSky: 'Clear blue sky with bright sunshine and not a single cloud in sight.',
        sampleMe: 'I felt active and played soccer with my friends after school. As a result, I felt really tired in the evening!'
      },
      4: {
        date: 'Thursday, September 14',
        temp: '25',
        skyType: 'windy',
        label: 'Partly Cloudy & Windy',
        hint: 'Strong gusts swirling leaves like a mini tornado',
        sampleOutside: 'First of all, the strong wind messed up my hair and leaves swirled around like a mini tornado.',
        sampleSky: 'Partly cloudy in the morning, and by afternoon the wind blew all the clouds away.',
        sampleMe: 'The windy weather made me feel adventurous! Because of the breeze, I planned to fly a kite high in the sky after school.'
      }
    };

    const PAST_VERBS = [
      'saw', 'felt', 'played', 'wore', 'flew', 'walked', 'noticed', 'stayed',
      'looked', 'cleared', 'got', 'sounded', 'made', 'had', 'went', 'blew',
      'swirled', 'messed', 'finished', 'lived', 'moved', 'imagined', 'planned',
      'watched', 'heard', 'enjoyed', 'rained', 'shined', 'shone', 'breezed'
    ];

    const BRIDGE_WORDS = [
      'first of all', 'first', 'at first', 'interestingly', 'because',
      'as a result', 'for example', 'in conclusion', 'overall', 'ultimately',
      'next', 'then', 'meanwhile', 'however', 'so', 'therefore'
    ];

    const FEELING_PLAN_WORDS = [
      'happy', 'happier', 'good', 'great', 'energetic', 'excited', 'sleepy',
      'lazy', 'tired', 'active', 'adventurous', 'calm', 'cozy', 'chilly',
      'warm', 'cool', 'fun', 'proud', 'curious', 'planned', 'plan', 'wanted',
      'play', 'played', 'read', 'curl', 'fly', 'flew', 'soccer', 'tag',
      'kite', 'raincoat', 'indoor', 'games', 'homework', 'garden', 'outside'
    ];

    const WEATHER_OBSERVATION_WORDS = [
      'sun', 'sunny', 'cloud', 'clouds', 'cloudy', 'rain', 'rainy', 'wind',
      'windy', 'breeze', 'breezy', 'sky', 'blue', 'grey', 'gray', 'warm',
      'hot', 'cold', 'chilly', 'mild', 'bright', 'dark', 'clear', 'gusts',
      'leaves', 'raindrops', 'sunshine', 'patches', 'tornado', 'weather'
    ];

    const CRITERIA_LIST = [
      { id: 'clarity', icon: '💬', title: 'Communication Clarity', tip: 'Write clear, full sentences', bg: 'bg-sky-50/90 border-sky-200' },
      { id: 'accuracy', icon: '✅', title: 'Accuracy & Completion', tip: 'Sky sketch + weather words', bg: 'bg-emerald-50/90 border-emerald-200' },
      { id: 'organisation', icon: '🎨', title: 'Organisation & Neatness', tip: 'Date + °C temp + drawing', bg: 'bg-amber-50/90 border-amber-200' },
      { id: 'thinking', icon: '🧠', title: 'Smart Thinking & Plans', tip: 'Share feelings & daily plans', bg: 'bg-purple-50/90 border-purple-200' },
      { id: 'mastery', icon: '🌟', title: 'Reflective Journal Mastery', tip: 'Use past verbs & bridge words', bg: 'bg-rose-50/90 border-rose-200' }
    ];

    let state = {
      currentSlide: 1,
      studentName: '',
      weatherMode: 'custom',
      soundOn: true,
      soundUserSet: false,
      activeFieldId: 'outside-1',
      benchmarkDay: 1,
      days: {
        1: { date: 'Monday, September 11', temp: '24', skyType: 'partly', outside: '', sky: '', me: '', drawing: null, hasDrawn: false },
        2: { date: 'Tuesday, September 12', temp: '22', skyType: 'rainy', outside: '', sky: '', me: '', drawing: null, hasDrawn: false },
        3: { date: 'Wednesday, September 13', temp: '28', skyType: 'sunny', outside: '', sky: '', me: '', drawing: null, hasDrawn: false },
        4: { date: 'Thursday, September 14', temp: '25', skyType: 'windy', outside: '', sky: '', me: '', drawing: null, hasDrawn: false }
      }
    };

    const canvasTools = {
      1: { color: '#38BDF8', size: 4 },
      2: { color: '#38BDF8', size: 4 },
      3: { color: '#38BDF8', size: 4 },
      4: { color: '#38BDF8', size: 4 }
    };

    const canvasUndoStacks = { 1: [], 2: [], 3: [], 4: [] };

    /* ========================================================================
       2. VIEWPORT SCALING (1920x1080 ZERO-SCROLL STAGE) & STORAGE
       ======================================================================== */
    function scaleStage() {
      const stage = document.getElementById('stage');
      if (!stage) return;
      const scaleX = window.innerWidth / 1920;
      const scaleY = window.innerHeight / 1080;
      const scale = Math.min(scaleX, scaleY);
      stage.style.transform = `scale(${scale})`;
    }

    window.addEventListener('resize', scaleStage);

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.studentName = parsed.studentName || '';
          state.weatherMode = 'custom';
          state.soundOn = true;
          if (parsed.days) {
            for (let d = 1; d <= 4; d++) {
              if (parsed.days[d]) {
                state.days[d] = { ...state.days[d], ...parsed.days[d] };
              }
            }
          }
        }
      } catch (e) {}
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          studentName: state.studentName,
          weatherMode: 'custom',
          soundOn: state.soundOn,
          soundUserSet: Boolean(state.soundUserSet),
          days: state.days
        }));
      } catch (e) {}
    }

    function resetAllData() {
      localStorage.removeItem(STORAGE_KEY);
      if (typeof voReset === 'function') voReset();
      state = {
        currentSlide: 1,
        studentName: '',
        weatherMode: 'custom',
        soundOn: state.soundOn,
        soundUserSet: state.soundUserSet,
        activeFieldId: 'outside-1',
        benchmarkDay: 1,
        days: {
          1: { date: 'Monday, September 11', temp: '24', skyType: 'partly', outside: '', sky: '', me: '', drawing: null, hasDrawn: false },
          2: { date: 'Tuesday, September 12', temp: '22', skyType: 'rainy', outside: '', sky: '', me: '', drawing: null, hasDrawn: false },
          3: { date: 'Wednesday, September 13', temp: '28', skyType: 'sunny', outside: '', sky: '', me: '', drawing: null, hasDrawn: false },
          4: { date: 'Thursday, September 14', temp: '25', skyType: 'windy', outside: '', sky: '', me: '', drawing: null, hasDrawn: false }
        }
      };

      for (let d = 1; d <= 4; d++) {
        canvasUndoStacks[d] = [];
        clearCanvas(d, true);
      }

      syncStateToInputs();
      setWeatherMode('custom');
      setBenchmarkDay(1);
      evaluateAll();
      goToSlide(1);
      playChime('nav');
      showToast('All cleared! Ready to start fresh from Day 1.');
    }

    function formatTempCelsius(rawVal, fallbackVal = '24') {
      const cleaned = String(rawVal ?? '').replace(/°\s*c/gi, '').replace(/°/g, '').trim();
      const numMatch = cleaned.match(/-?\d+(\.\d+)?/);
      const numStr = numMatch ? numMatch[0] : (cleaned || String(fallbackVal).replace(/°\s*c/gi, '').trim());
      return `${numStr}°C`;
    }

    /* ========================================================================
       3. SOUND EFFECTS, BACKGROUND MUSIC, TOAST & HELP OVERLAY
       ======================================================================== */
    let audioCtx = null;

    const BGM_SRC = 'BGM.mp3';
    const BGM_VOLUME = 0.22;
    const BGM_DUCK_VOLUME = 0.08;
    let bgmAudio = null;

    function bgmSyncDucking() {
      if (!bgmAudio) return;
      bgmAudio.volume = (typeof vo !== 'undefined' && vo.speaking) ? BGM_DUCK_VOLUME : BGM_VOLUME;
    }

    function bgmInit() {
      bgmAudio = document.getElementById('bgm-audio');
      if (!bgmAudio) {
        bgmAudio = new Audio(BGM_SRC);
      }
      bgmAudio.loop = true;
      bgmAudio.muted = false;
      bgmAudio.preload = 'auto';
      bgmSyncDucking();

      // Safety fallback in case a browser fires 'ended' despite loop = true.
      bgmAudio.addEventListener('ended', () => {
        bgmAudio.currentTime = 0;
        bgmAudio.play().catch(() => {});
      });

      const onVisible = () => {
        if (!document.hidden) tryStartBgm();
      };

      const removeUnlockListeners = () => {
        document.removeEventListener('pointerdown', tryStartBgm, true);
        document.removeEventListener('click', tryStartBgm, true);
        document.removeEventListener('touchend', tryStartBgm, true);
        document.removeEventListener('keydown', tryStartBgm, true);
        document.removeEventListener('visibilitychange', onVisible);
        window.removeEventListener('load', tryStartBgm);
      };

      const tryStartBgm = () => {
        if (!bgmAudio) return;
        bgmSyncDucking();
        if (!bgmAudio.paused) {
          removeUnlockListeners();
          return;
        }
        const p = bgmAudio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            removeUnlockListeners();
          }).catch(() => {});
        }
      };

      bgmAudio.addEventListener('play', removeUnlockListeners);
      document.addEventListener('pointerdown', tryStartBgm, true);
      document.addEventListener('click', tryStartBgm, true);
      document.addEventListener('touchend', tryStartBgm, true);
      document.addEventListener('keydown', tryStartBgm, true);
      document.addEventListener('visibilitychange', onVisible);
      window.addEventListener('load', tryStartBgm);
      tryStartBgm();
    }

    function playChime(type = 'tap') {
      if (!state.soundOn || audioMuted) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'success') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.08);
          osc.frequency.setValueAtTime(783.99, now + 0.16);
          gain.gain.setValueAtTime(0.14, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
          osc.start(now);
          osc.stop(now + 0.37);
        } else if (type === 'nav') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(587.33, now + 0.11);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
          osc.start(now);
          osc.stop(now + 0.15);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(620, now);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
          osc.start(now);
          osc.stop(now + 0.08);
        }
      } catch (e) {}
    }

    let toastTimer = null;
    function showToast(msg) {
      const pill = document.getElementById('toast-pill');
      const txt = document.getElementById('toast-msg');
      if (!pill || !txt) return;
      txt.textContent = msg;
      pill.style.opacity = '1';
      pill.style.transform = 'translateX(-50%) translateY(0)';
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        pill.style.opacity = '0';
        pill.style.transform = 'translateX(-50%) translateY(-12px)';
      }, 2400);
    }

    function closeLayer() {
      const layer = document.getElementById('layer');
      if (layer) layer.hidden = true;
    }

    function openHelpOverlay() {
      const layer = document.getElementById('layer');
      if (!layer) return;
      layer.innerHTML = `
        <div class="ivory-card p-8 max-w-3xl w-full space-y-5 border-4 border-[#2E2773]">
          <div class="flex items-center justify-between">
            <span class="px-4 py-1.5 rounded-full pill-gold font-bold text-xl">🧭 Quick Scribe Guide</span>
            <button type="button" onclick="closeLayer()" class="px-4 py-1.5 rounded-xl bg-rose-100 text-rose-900 font-bold text-xl cursor-pointer">✕ Close</button>
          </div>
          <h3 class="text-3xl font-bold text-[#2E2773]">How to Complete Your 4-Day Weather Journal</h3>
          <div class="grid grid-cols-2 gap-4 text-xl text-[#1E1B4B]">
            <div class="p-4 rounded-2xl bg-sky-50 border-2 border-sky-200">
              <b>1. Pick Weather &amp; Temp:</b> Choose Sunny, Cloudy, Rainy, or Windy and set the °C temperature.
            </div>
            <div class="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200">
              <b>2. Draw the Sky:</b> Sketch in Weather Art or tap <b>Auto-Sky</b> to illustrate the sky.
            </div>
            <div class="p-4 rounded-2xl bg-purple-50 border-2 border-purple-200">
              <b>3. Write All 3 Boxes:</b> Describe outside, the sky, and your feelings &amp; daily plans.
            </div>
            <div class="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
              <b>4. Unlock Days 1 → 4:</b> Finish each day's checklist to unlock the next day and print your PDF!
            </div>
          </div>
          <div class="flex justify-end">
            <button type="button" onclick="closeLayer()" class="btn pri">Got It! Let's Write →</button>
          </div>
        </div>
      `;
      layer.hidden = false;
      playChime('tap');
    }

    /* ========================================================================
       4. SLIDE NAVIGATION & SEQUENTIAL UNLOCK LOGIC
       ======================================================================== */
    function isDayUnlocked(dayNum) {
      if (dayNum === 1) return true;
      return evaluateDay(dayNum - 1).isComplete;
    }

    function openDayFromIndex(dayNum) {
      if (!isDayUnlocked(dayNum)) {
        playChime('tap');
        showToast(`Finish Day ${dayNum - 1} first to unlock Day ${dayNum}!`);
        return;
      }
      goToSlide(dayNum + 2);
    }

    function goToSlide(slideNum, options = {}) {
      const target = Math.max(1, Math.min(8, slideNum));
      if (target >= 7 && ![1, 2, 3, 4].every(n => evaluateDay(n).isComplete)) {
        showToast('Try every part of all 4 days to unlock Word Check!');
        return;
      }
      if (target >= 4 && target <= 6) {
        const dayNum = target - 2;
        if (!isDayUnlocked(dayNum)) {
          showToast(`Complete Day ${dayNum - 1} first to unlock Day ${dayNum}!`);
          return;
        }
      }

      state.currentSlide = target;
      document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
      const activeSlide = document.getElementById(`slide-${target}`);
      if (activeSlide) activeSlide.classList.add('active');

      if (target >= 3 && target <= 6) state.activeFieldId = `outside-${target - 2}`;
      if (target === 7) renderSlide7Benchmark();
      if (target === 8) renderSlide8Portfolio();

      const stepText = document.getElementById('prog-step-text');
      if (stepText) stepText.textContent = `Slide ${target} of 8 • ${SLIDE_TITLES[target]}`;

      document.querySelectorAll('.pseg').forEach(seg => {
        const n = Number(seg.getAttribute('data-seg'));
        seg.classList.remove('active', 'done');
        if (n < target) seg.classList.add('done');
        else if (n === target) seg.classList.add('active');
      });

      document.querySelectorAll('.fpill').forEach(pill => {
        const n = Number(pill.getAttribute('data-fpill'));
        pill.className = 'fpill px-4 py-2 rounded-xl text-lg font-bold cursor-default select-none transition-all';
        if (n === target) pill.classList.add('pill-gold', 'shadow-sm');
        else if (n < target) pill.classList.add('bg-emerald-100', 'text-emerald-950', 'border', 'border-emerald-300');
        else pill.classList.add('bg-[#FAF6EE]', 'text-slate-600', 'border', 'border-[#E5DEC9]');
      });

      const backBtn = document.getElementById('b-back');
      const mainBtn = document.getElementById('b-main');
      if (backBtn) backBtn.disabled = (target === 1);
      if (mainBtn) {
        if (target === 7) mainBtn.textContent = 'Finish & View Portfolio →';
        else if (target === 8) mainBtn.textContent = '⬇ Save PDF';
        else mainBtn.textContent = 'Next →';
      }

      if (!options.silent) playChime('nav');
      if (typeof voOnSlide === 'function') voOnSlide(target);
    }

    function prevSlide() {
      if (state.currentSlide > 1) goToSlide(state.currentSlide - 1);
    }

    function handleMainFooterAction() {
      if (typeof vo !== 'undefined' && vo.welcomeLock && state.currentSlide === 1) {
        showToast('Listen to the welcome first!');
        return;
      }
      if (typeof WX !== 'undefined' && WX.day) {
        wxConfirm();
        return;
      }
      if (typeof voIsGuiding === 'function' && voIsGuiding()) {
        voNextStep();
        return;
      }
      if (state.currentSlide === 8) {
        openPdfExport();
        return;
      }
      if (state.currentSlide >= 3 && state.currentSlide <= 6) {
        const currentDay = state.currentSlide - 2;
        if (!evaluateDay(currentDay).isComplete) {
          showToast(`Try the Day ${currentDay} sketch & all 3 journal boxes first!`);
          return;
        }
      }
      goToSlide(state.currentSlide + 1);
    }

    /* ========================================================================
       5. WEATHER WINDOW & DAY 1–4 STUDIO RENDERING
       ======================================================================== */
    function renderWeatherSVG(skyType) {
      if (skyType === 'sunny') {
        return `
          <svg viewBox="0 0 400 175" preserveAspectRatio="xMidYMid slice" class="w-full h-full block">
            <defs>
              <linearGradient id="skySun" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0EA5E9"/>
                <stop offset="100%" stop-color="#7DD3FC"/>
              </linearGradient>
            </defs>
            <rect width="400" height="175" fill="url(#skySun)"/>
            <g class="anim-sun" style="transform-origin: 295px 62px;">
              <circle cx="295" cy="62" r="32" fill="#FACC15"/>
              <g stroke="#FACC15" stroke-width="5" stroke-linecap="round">
                <line x1="295" y1="14" x2="295" y2="24"/><line x1="295" y1="100" x2="295" y2="110"/>
                <line x1="247" y1="62" x2="257" y2="62"/><line x1="333" y1="62" x2="343" y2="62"/>
                <line x1="261" y1="28" x2="268" y2="35"/><line x1="322" y1="89" x2="329" y2="96"/>
                <line x1="329" y1="28" x2="322" y2="35"/><line x1="268" y1="89" x2="261" y2="96"/>
              </g>
            </g>
            <path d="M0 142 Q200 124 400 142 L400 175 L0 175 Z" fill="#4ADE80"/>
          </svg>
        `;
      }
      if (skyType === 'rainy') {
        return `
          <svg viewBox="0 0 400 175" preserveAspectRatio="xMidYMid slice" class="w-full h-full block">
            <rect width="400" height="175" fill="#475569"/>
            <g class="anim-cloud">
              <path d="M88 86 H295 A28 28 0 0 0 288 32 A44 44 0 0 0 206 24 A36 36 0 0 0 140 28 A30 30 0 0 0 88 86 Z" fill="#CBD5E1"/>
            </g>
            <g stroke="#38BDF8" stroke-width="4" stroke-linecap="round">
              <line class="anim-rain-a" x1="125" y1="92" x2="115" y2="120"/>
              <line class="anim-rain-b" x1="168" y1="92" x2="158" y2="120"/>
              <line class="anim-rain-c" x1="212" y1="92" x2="202" y2="120"/>
              <line class="anim-rain-a" x1="256" y1="92" x2="246" y2="120"/>
            </g>
            <path d="M0 146 Q200 134 400 146 L400 175 L0 175 Z" fill="#334155"/>
          </svg>
        `;
      }
      if (skyType === 'windy') {
        return `
          <svg viewBox="0 0 400 175" preserveAspectRatio="xMidYMid slice" class="w-full h-full block">
            <defs>
              <linearGradient id="skyWind" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38BDF8"/>
                <stop offset="100%" stop-color="#A5F3FC"/>
              </linearGradient>
            </defs>
            <rect width="400" height="175" fill="url(#skyWind)"/>
            <g class="anim-cloud">
              <path d="M75 76 H210 A20 20 0 0 0 205 38 A32 32 0 0 0 148 32 A26 26 0 0 0 75 76 Z" fill="#FFFFFF"/>
            </g>
            <path d="M60 102 Q195 88 315 102" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity="0.9"/>
            <path d="M95 122 Q225 110 350 122" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity="0.8"/>
            <g class="anim-leaf">
              <path d="M270 68 Q284 56 296 68 Q284 80 270 68 Z" fill="#22C55E"/>
            </g>
            <path d="M0 144 Q200 132 400 144 L400 175 L0 175 Z" fill="#34D399"/>
          </svg>
        `;
      }
      return `
        <svg viewBox="0 0 400 175" preserveAspectRatio="xMidYMid slice" class="w-full h-full block">
          <defs>
            <linearGradient id="skyPartly" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#BAE6FD"/>
            </linearGradient>
          </defs>
          <rect width="400" height="175" fill="url(#skyPartly)"/>
          <g class="anim-sun" style="transform-origin: 262px 54px;">
            <circle cx="262" cy="54" r="28" fill="#FACC15"/>
            <g stroke="#FACC15" stroke-width="4.5" stroke-linecap="round">
              <line x1="262" y1="14" x2="262" y2="22"/><line x1="262" y1="86" x2="262" y2="94"/>
              <line x1="222" y1="54" x2="230" y2="54"/><line x1="294" y1="54" x2="302" y2="54"/>
              <line x1="234" y1="26" x2="240" y2="32"/><line x1="284" y1="76" x2="290" y2="82"/>
            </g>
          </g>
          <g class="anim-cloud">
            <path d="M105 94 H268 A22 22 0 0 0 262 52 A36 36 0 0 0 196 46 A28 28 0 0 0 105 94 Z" fill="#FFFFFF"/>
          </g>
          <path d="M0 144 Q200 130 400 144 L400 175 L0 175 Z" fill="#4ADE80"/>
        </svg>
      `;
    }

    function renderDaySlides() {
      const container = document.getElementById('day-slides-container');
      if (!container) return;

      let html = '';
      for (let d = 1; d <= 4; d++) {
        const meta = DAY_DATA[d];
        const slideNum = d + 2;
        const nextBtnHTML = d < 4
          ? `<button id="next-day-btn-${d}" type="button" disabled onclick="goToSlide(${slideNum + 1})" class="flex-1 py-3.5 px-3 rounded-2xl bg-slate-200 text-slate-500 font-bold text-xl cursor-not-allowed whitespace-nowrap transition-all">🔒 Day ${d + 1}</button>`
          : `<button id="word-check-btn" type="button" disabled onclick="goToSlide(7)" class="flex-1 py-3.5 px-3 rounded-2xl bg-slate-200 text-slate-500 font-bold text-xl cursor-not-allowed whitespace-nowrap transition-all">🔒 Word Check</button>`;

        html += `
          <section id="slide-${slideNum}" class="slide">
            <div style="flex: 1; display: grid; grid-template-columns: 455px 1fr 435px; gap: 18px; align-items: stretch; min-height: 0;">

              <!-- LEFT COLUMN: WEATHER WINDOW + WEATHER ART STUDIO -->
              <div class="flex flex-col gap-3.5 min-h-0">
                <div data-vo-area="weather" class="ivory-card p-4 flex flex-col justify-between gap-2.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="px-3.5 py-1 rounded-full pill-gold font-bold text-lg whitespace-nowrap">🪟 Weather Window • Day ${d}</span>
                    <span class="px-3 py-1 rounded-xl bg-sky-100 border border-sky-300 text-sky-950 font-bold text-sm whitespace-nowrap">🌤️ Custom Mode</span>
                  </div>

                  <div class="relative w-full h-40 rounded-2xl overflow-hidden border-2 border-[#2E2773]/25 bg-sky-200">
                    <div id="weather-svg-${d}" class="w-full h-full">
                      ${renderWeatherSVG(meta.skyType)}
                    </div>
                    <div class="absolute inset-x-3 bottom-2.5 h-9 rounded-full bg-[#1E1B4B]/95 text-white font-bold text-lg flex items-center justify-center shadow px-3">
                      <span id="weather-label-${d}" class="truncate">${meta.label}</span>
                    </div>
                    <button type="button" class="wx-zoom" onclick="wxOpen(${d}, { review: true })" aria-label="Open the big weather window">⛶ Big view</button>
                  </div>

                  <div id="weather-hint-${d}" class="px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-center font-bold text-base text-[#2E2773]">
                    👀 ${meta.hint}
                  </div>

                  <div id="custom-sky-bar-${d}" class="grid grid-cols-4 gap-1.5">
                    <button type="button" onclick="setDaySky(${d}, 'sunny')" class="py-1.5 px-1 rounded-xl bg-amber-100 border border-amber-300 hover:bg-amber-200 font-bold text-sm text-amber-950 cursor-pointer">☀️ Sunny</button>
                    <button type="button" onclick="setDaySky(${d}, 'partly')" class="py-1.5 px-1 rounded-xl bg-sky-100 border border-sky-300 hover:bg-sky-200 font-bold text-sm text-sky-950 cursor-pointer">⛅ Cloudy</button>
                    <button type="button" onclick="setDaySky(${d}, 'rainy')" class="py-1.5 px-1 rounded-xl bg-slate-200 border border-slate-400 hover:bg-slate-300 font-bold text-sm text-slate-900 cursor-pointer">🌧️ Rainy</button>
                    <button type="button" onclick="setDaySky(${d}, 'windy')" class="py-1.5 px-1 rounded-xl bg-teal-100 border border-teal-300 hover:bg-teal-200 font-bold text-sm text-teal-950 cursor-pointer">🍃 Windy</button>
                  </div>

                  <!-- Temperature Row with Constant °C SI Unit -->
                  <div class="px-4 py-2 rounded-2xl bg-white border-2 border-[#E5DEC9] flex items-center justify-between gap-3">
                    <label for="temp-${d}" class="font-bold text-xl text-[#2E2773] shrink-0">🌡️ Temperature:</label>
                    <div class="w-44 px-3 py-1 rounded-xl border-2 border-[#E5DEC9] bg-[#FAF6EE] focus-within:border-[#14B8A6] focus-within:ring-2 focus-within:ring-[#14B8A6]/25 flex items-center justify-center gap-1">
                      <input id="temp-${d}" type="text" inputmode="numeric" maxlength="5" value="${meta.temp}"
                        oninput="updateTempField(${d}, this)"
                        class="journal-input w-20 text-right bg-transparent border-0 p-0 focus:ring-0 focus:shadow-none font-bold text-[#1E1B4B]" />
                      <span class="font-bold text-2xl text-[#2E2773] select-none shrink-0" aria-label="degrees Celsius">°C</span>
                    </div>
                  </div>
                </div>

                <!-- Weather Art Studio Card -->
                <div data-vo-area="art" class="ivory-card p-4 flex-1 flex flex-col justify-between gap-2 min-h-0">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-bold text-xl text-[#2E2773] whitespace-nowrap">🎨 Weather Art</span>
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="autoDrawSky(${d})" class="px-3 py-1.5 rounded-xl pill-mint font-bold text-sm cursor-pointer whitespace-nowrap">✨ Auto-Sky</button>
                      <button type="button" onclick="undoCanvas(${d})" class="px-2.5 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 font-bold text-sm cursor-pointer whitespace-nowrap">↩ Undo</button>
                      <button type="button" onclick="clearCanvas(${d})" class="px-2.5 py-1.5 rounded-xl bg-rose-100 border border-rose-300 text-rose-950 font-bold text-sm cursor-pointer whitespace-nowrap">🗑️ Clear</button>
                    </div>
                  </div>

                  <div class="flex-1 flex items-center justify-center min-h-0">
                    <canvas id="canvas-${d}" width="440" height="220"
                      style="aspect-ratio: 2 / 1; touch-action: none;"
                      class="w-full max-h-[205px] rounded-2xl border-2 border-dashed border-[#8B5CF6]/55 bg-white cursor-crosshair shadow-inner"></canvas>
                  </div>

                  <!-- Color Swatches + Visual Paintbrush Icons (Thin / Thick) -->
                  <div class="flex items-center justify-between gap-2 pt-0.5">
                    <div class="flex items-center gap-2">
                      ${['#38BDF8', '#FACC15', '#94A3B8', '#4ADE80', '#F472B6', '#1E1B4B'].map((col, idx) => `
                        <button type="button" onclick="setBrushColor(${d}, '${col}', this)"
                          aria-label="Color ${col}"
                          style="background:${col};"
                          class="swatch-${d} w-8 h-8 rounded-full border-2 ${idx === 0 ? 'ring-2 ring-offset-1 ring-[#2E2773] border-white' : 'border-white'} shadow cursor-pointer"></button>
                      `).join('')}
                    </div>

                    <div class="flex items-center gap-1.5">
                      <button type="button" id="brush-thin-${d}" onclick="setBrushSize(${d}, 4)" title="Thin Brush" aria-label="Thin Brush"
                        class="w-11 h-9 rounded-xl pill-gold flex flex-col items-center justify-center gap-0.5 cursor-pointer shadow-sm">
                        <svg width="20" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/>
                          <path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/>
                        </svg>
                        <span class="w-5 h-[2px] rounded-full bg-current"></span>
                      </button>

                      <button type="button" id="brush-thick-${d}" onclick="setBrushSize(${d}, 12)" title="Thick Brush" aria-label="Thick Brush"
                        class="w-11 h-9 rounded-xl bg-white border-2 border-[#E5DEC9] text-[#2E2773] flex flex-col items-center justify-center gap-0.5 cursor-pointer">
                        <svg width="20" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/>
                          <path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/>
                        </svg>
                        <span class="w-5 h-[5px] rounded-full bg-current"></span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- CENTER COLUMN: LINED WEATHERING THOUGHTS JOURNAL -->
              <div class="ivory-card p-5 flex flex-col justify-between gap-3 min-h-0">
                <div data-vo-area="weather" class="flex items-center justify-between gap-3 border-b-2 border-[#E5DEC9] pb-2.5">
                  <div class="flex items-center gap-3">
                    <span class="px-4 py-1 rounded-full pill-gold font-bold text-xl">DAY ${d}</span>
                    <h2 class="text-3xl font-bold text-[#2E2773]">Weathering Thoughts</h2>
                  </div>
                  <div class="flex items-center gap-2">
                    <label for="date-${d}" class="font-bold text-lg text-[#2E2773]">📅 Date:</label>
                    <input id="date-${d}" type="text" value="${meta.date}"
                      oninput="updateDayField(${d}, 'date', this.value)"
                      class="journal-input w-64 px-3 py-1 rounded-xl border-2 border-[#E5DEC9] bg-[#FAF6EE] font-bold text-[#1E1B4B]" />
                  </div>
                </div>

                <!-- Box 1: What's Happening Outside? -->
                <div data-vo-area="outside" class="flex-1 flex flex-col gap-1.5 min-h-0">
                  <div class="flex items-center justify-between gap-2">
                    <label for="outside-${d}" class="font-bold text-xl text-[#2E2773]">👀 What's Happening Outside?</label>
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="appendStarter('outside-${d}', 'First of all, I saw ')" class="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-950 font-bold text-sm cursor-pointer hover:bg-amber-200">+ First of all, I saw...</button>
                      <button type="button" onclick="appendStarter('outside-${d}', 'The air felt ')" class="px-3 py-1 rounded-full bg-sky-100 border border-sky-300 text-sky-950 font-bold text-sm cursor-pointer hover:bg-sky-200">+ The air felt...</button>
                    </div>
                  </div>
                  <textarea id="outside-${d}" onfocus="state.activeFieldId='outside-${d}'"
                    oninput="updateDayField(${d}, 'outside', this.value)"
                    placeholder="Write what you saw and felt outside..."
                    class="lined-paper flex-1 w-full rounded-2xl border-2 border-[#E5DEC9] text-[#1E1B4B]"></textarea>
                </div>

                <!-- Box 2: What's Up with the Sky? -->
                <div data-vo-area="sky" class="flex-1 flex flex-col gap-1.5 min-h-0">
                  <div class="flex items-center justify-between gap-2">
                    <label for="sky-${d}" class="font-bold text-xl text-[#2E2773]">☁️ What's Up with the Sky?</label>
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="appendStarter('sky-${d}', 'The sky looked ')" class="px-3 py-1 rounded-full bg-sky-100 border border-sky-300 text-sky-950 font-bold text-sm cursor-pointer hover:bg-sky-200">+ The sky looked...</button>
                      <button type="button" onclick="appendStarter('sky-${d}', 'Interestingly, ')" class="px-3 py-1 rounded-full bg-purple-100 border border-purple-300 text-[#2E2773] font-bold text-sm cursor-pointer hover:bg-purple-200">+ Interestingly...</button>
                    </div>
                  </div>
                  <textarea id="sky-${d}" onfocus="state.activeFieldId='sky-${d}'"
                    oninput="updateDayField(${d}, 'sky', this.value)"
                    placeholder="Describe the clouds, sun, rain, or wind..."
                    class="lined-paper flex-1 w-full rounded-2xl border-2 border-[#E5DEC9] text-[#1E1B4B]"></textarea>
                </div>

                <!-- Box 3: Weather and Me -->
                <div data-vo-area="me" class="flex-1 flex flex-col gap-1.5 min-h-0">
                  <div class="flex items-center justify-between gap-2">
                    <label for="me-${d}" class="font-bold text-xl text-[#2E2773]">💛 Weather and Me (Feelings &amp; Plans)</label>
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="appendStarter('me-${d}', 'I felt ')" class="px-3 py-1 rounded-full bg-pink-100 border border-pink-300 text-pink-950 font-bold text-sm cursor-pointer hover:bg-pink-200">+ I felt...</button>
                      <button type="button" onclick="appendStarter('me-${d}', 'I planned to ')" class="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-950 font-bold text-sm cursor-pointer hover:bg-emerald-200">+ Plan...</button>
                      <button type="button" onclick="appendStarter('me-${d}', 'Overall, ')" class="px-3 py-1 rounded-full bg-purple-100 border border-purple-300 text-[#2E2773] font-bold text-sm cursor-pointer hover:bg-purple-200">+ Overall...</button>
                    </div>
                  </div>
                  <textarea id="me-${d}" onfocus="state.activeFieldId='me-${d}'"
                    oninput="updateDayField(${d}, 'me', this.value)"
                    placeholder="How did the weather make you feel? What did you plan to do?"
                    class="lined-paper flex-1 w-full rounded-2xl border-2 border-[#E5DEC9] text-[#1E1B4B]"></textarea>
                </div>
              </div>

              <!-- RIGHT COLUMN: LIVE CHECKLIST, BRIDGE WORDS & DAY CONTROLS -->
              <div data-vo-area="tools" class="ivory-card p-4 flex flex-col justify-between gap-3 min-h-0">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-3.5 py-1.5 rounded-2xl pill-lavender font-bold text-lg">🧭 Day ${d} Checklist</span>
                  <span id="day-ready-pill-${d}" class="px-3.5 py-1.5 rounded-full pill-gold font-bold text-base">In Progress</span>
                </div>

                <div id="day-crit-list-${d}" class="flex-1 flex flex-col gap-2 min-h-0"></div>

                <div data-vo-area="bridge" class="p-3.5 rounded-2xl bg-purple-50/90 border-2 border-purple-200 space-y-2">
                  <div class="font-bold text-lg text-[#2E2773]">🌉 Tap to Add Bridge Word:</div>
                  <div class="grid grid-cols-2 gap-2">
                    <button type="button" onclick="appendToActiveField('First of all, ')" class="py-2 px-2.5 rounded-xl bg-white border-2 border-purple-200 hover:border-[#8B5CF6] font-bold text-base text-[#2E2773] cursor-pointer">First of all</button>
                    <button type="button" onclick="appendToActiveField('Because ')" class="py-2 px-2.5 rounded-xl bg-white border-2 border-purple-200 hover:border-[#8B5CF6] font-bold text-base text-[#2E2773] cursor-pointer">Because</button>
                    <button type="button" onclick="appendToActiveField('As a result, ')" class="py-2 px-2.5 rounded-xl bg-white border-2 border-purple-200 hover:border-[#8B5CF6] font-bold text-base text-[#2E2773] cursor-pointer">As a result</button>
                    <button type="button" onclick="appendToActiveField('Overall, ')" class="py-2 px-2.5 rounded-xl bg-white border-2 border-purple-200 hover:border-[#8B5CF6] font-bold text-base text-[#2E2773] cursor-pointer">Overall</button>
                  </div>
                </div>

                <div class="space-y-2 pt-1 border-t-2 border-[#E5DEC9]">
                  <button type="button" data-vo-area="sample" onclick="fillSingleDaySample(${d})"
                    class="w-full py-2.5 px-4 rounded-2xl pill-lavender font-bold text-lg cursor-pointer hover:opacity-95 flex items-center justify-center gap-2 whitespace-nowrap">
                    <span>✨</span>
                    <span>Fill Day ${d} Sample</span>
                  </button>

                  <div class="flex items-center gap-2">
                    <button type="button" onclick="resetAllData()"
                      class="flex-1 py-3.5 px-3 rounded-2xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-300 text-rose-900 font-bold text-lg cursor-pointer whitespace-nowrap">
                      🧹 All Clear
                    </button>
                    ${nextBtnHTML}
                  </div>
                </div>
              </div>

            </div>
          </section>
        `;
      }
      container.innerHTML = html;
    }

    function setWeatherMode(mode) {
      state.weatherMode = 'custom';
      saveState();
    }

    function setDaySky(dayNum, skyType) {
      const labels = {
        sunny: { label: 'Clear Blue Sky & Warm Sun', hint: 'Bright sunshine all day with no clouds' },
        partly: { label: 'Partly Cloudy & Mild', hint: 'Sun playing peek-a-boo with white clouds' },
        rainy: { label: 'Dark Grey Clouds & Rain', hint: 'Raindrops tapping softly on the window' },
        windy: { label: 'Partly Cloudy & Windy', hint: 'Strong gusts swirling leaves like a mini tornado' }
      };
      state.days[dayNum].skyType = skyType;
      const svgWrap = document.getElementById(`weather-svg-${dayNum}`);
      const lbl = document.getElementById(`weather-label-${dayNum}`);
      const hint = document.getElementById(`weather-hint-${dayNum}`);
      if (svgWrap) svgWrap.innerHTML = renderWeatherSVG(skyType) + wxPhotoLayer(skyType);
      if (lbl && labels[skyType]) lbl.textContent = labels[skyType].label;
      if (hint && labels[skyType]) hint.textContent = `👀 ${labels[skyType].hint}`;
      playChime('tap');
      evaluateAll();
    }

    function updateDayField(dayNum, key, value) {
      state.days[dayNum][key] = value;
      evaluateAll();
    }

    function updateTempField(dayNum, inputEl) {
      const sanitized = (inputEl.value || '').replace(/[^0-9.-]/g, '');
      if (inputEl.value !== sanitized) {
        inputEl.value = sanitized;
      }
      state.days[dayNum].temp = sanitized;
      evaluateAll();
    }

    function appendStarter(fieldId, starterText) {
      const el = document.getElementById(fieldId);
      if (!el) return;
      state.activeFieldId = fieldId;
      const cur = el.value.trim();
      el.value = cur ? `${cur} ${starterText}` : starterText;
      el.focus();
      const parts = fieldId.split('-');
      updateDayField(Number(parts[1]), parts[0], el.value);
      playChime('tap');
    }

    function appendToActiveField(phrase) {
      const fallbackId = `me-${Math.max(1, Math.min(4, state.currentSlide - 2))}`;
      const targetId = document.getElementById(state.activeFieldId) ? state.activeFieldId : fallbackId;
      appendStarter(targetId, phrase);
    }

    function fillSingleDaySample(dayNum) {
      const meta = DAY_DATA[dayNum];
      if (!meta) return;
      state.days[dayNum].date = meta.date;
      state.days[dayNum].temp = meta.temp;
      state.days[dayNum].skyType = meta.skyType;
      state.days[dayNum].weatherPicked = true;
      state.days[dayNum].outside = meta.sampleOutside;
      state.days[dayNum].sky = meta.sampleSky;
      state.days[dayNum].me = meta.sampleMe;

      setDaySky(dayNum, meta.skyType);
      autoDrawSky(dayNum, true);
      syncStateToInputs();
      evaluateAll();
      playChime('success');
      showToast(`Day ${dayNum} sample filled!`);
    }

    /* ========================================================================
       6. WEATHER ART STUDIO CANVAS ENGINE (2:1 UNCOMPRESSED)
       ======================================================================== */
    function initAllCanvases() {
      for (let d = 1; d <= 4; d++) {
        const canvas = document.getElementById(`canvas-${d}`);
        if (!canvas) continue;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        let drawing = false;

        function getPos(e) {
          const rect = canvas.getBoundingClientRect();
          const clientX = e.touches ? e.touches[0].clientX : e.clientX;
          const clientY = e.touches ? e.touches[0].clientY : e.clientY;
          return {
            x: ((clientX - rect.left) / rect.width) * canvas.width,
            y: ((clientY - rect.top) / rect.height) * canvas.height
          };
        }

        function startStroke(e) {
          e.preventDefault();
          pushCanvasUndo(d);
          drawing = true;
          const pos = getPos(e);
          ctx.beginPath();
          ctx.moveTo(pos.x, pos.y);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.strokeStyle = canvasTools[d].color;
          ctx.lineWidth = canvasTools[d].size;
        }

        function moveStroke(e) {
          if (!drawing) return;
          e.preventDefault();
          const pos = getPos(e);
          ctx.lineTo(pos.x, pos.y);
          ctx.stroke();
        }

        function endStroke() {
          if (!drawing) return;
          drawing = false;
          state.days[d].drawing = canvas.toDataURL('image/png');
          state.days[d].hasDrawn = true;
          evaluateAll();
        }

        canvas.addEventListener('mousedown', startStroke);
        canvas.addEventListener('mousemove', moveStroke);
        window.addEventListener('mouseup', endStroke);

        canvas.addEventListener('touchstart', startStroke, { passive: false });
        canvas.addEventListener('touchmove', moveStroke, { passive: false });
        window.addEventListener('touchend', endStroke);
      }
    }

    function pushCanvasUndo(dayNum) {
      const canvas = document.getElementById(`canvas-${dayNum}`);
      if (!canvas) return;
      canvasUndoStacks[dayNum].push(canvas.toDataURL('image/png'));
      if (canvasUndoStacks[dayNum].length > 15) {
        canvasUndoStacks[dayNum].shift();
      }
    }

    function undoCanvas(dayNum) {
      const canvas = document.getElementById(`canvas-${dayNum}`);
      if (!canvas) return;
      const stack = canvasUndoStacks[dayNum];
      if (!stack || stack.length === 0) {
        clearCanvas(dayNum);
        return;
      }
      const prevDataUrl = stack.pop();
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        state.days[dayNum].drawing = prevDataUrl;
        state.days[dayNum].hasDrawn = stack.length > 0;
        evaluateAll();
      };
      img.src = prevDataUrl;
      playChime('tap');
    }

    function clearCanvas(dayNum, silent = false) {
      const canvas = document.getElementById(`canvas-${dayNum}`);
      if (!canvas) return;
      if (!silent) pushCanvasUndo(dayNum);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      state.days[dayNum].drawing = null;
      state.days[dayNum].hasDrawn = false;
      if (!silent) {
        evaluateAll();
        playChime('tap');
      }
    }

    function setBrushColor(dayNum, color, btnEl) {
      canvasTools[dayNum].color = color;
      document.querySelectorAll(`.swatch-${dayNum}`).forEach(el => {
        el.classList.remove('ring-2', 'ring-offset-1', 'ring-[#2E2773]');
      });
      if (btnEl) {
        btnEl.classList.add('ring-2', 'ring-offset-1', 'ring-[#2E2773]');
      }
      playChime('tap');
    }

    function setBrushSize(dayNum, size) {
      canvasTools[dayNum].size = size;
      const thinBtn = document.getElementById(`brush-thin-${dayNum}`);
      const thickBtn = document.getElementById(`brush-thick-${dayNum}`);
      if (thinBtn && thickBtn) {
        if (size <= 5) {
          thinBtn.className = 'w-11 h-9 rounded-xl pill-gold flex flex-col items-center justify-center gap-0.5 cursor-pointer shadow-sm';
          thickBtn.className = 'w-11 h-9 rounded-xl bg-white border-2 border-[#E5DEC9] text-[#2E2773] flex flex-col items-center justify-center gap-0.5 cursor-pointer';
        } else {
          thickBtn.className = 'w-11 h-9 rounded-xl pill-gold flex flex-col items-center justify-center gap-0.5 cursor-pointer shadow-sm';
          thinBtn.className = 'w-11 h-9 rounded-xl bg-white border-2 border-[#E5DEC9] text-[#2E2773] flex flex-col items-center justify-center gap-0.5 cursor-pointer';
        }
      }
      playChime('tap');
    }

    function autoDrawSky(dayNum, silent = false) {
      const canvas = document.getElementById(`canvas-${dayNum}`);
      if (!canvas) return;
      if (!silent) pushCanvasUndo(dayNum);
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const skyType = state.days[dayNum].skyType || DAY_DATA[dayNum].skyType;

      ctx.clearRect(0, 0, w, h);

      if (skyType === 'sunny') {
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#38BDF8');
        grad.addColorStop(1, '#BAE6FD');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(340, 56, 32, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4ADE80';
        ctx.beginPath();
        ctx.moveTo(0, 175);
        ctx.quadraticCurveTo(220, 152, w, 175);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fill();
      } else if (skyType === 'rainy') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#CBD5E1';
        [150, 195, 245, 290].forEach((cx, i) => {
          ctx.beginPath();
          ctx.arc(cx, i % 2 === 0 ? 64 : 56, 30, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        for (let rx = 135; rx <= 305; rx += 28) {
          ctx.beginPath();
          ctx.moveTo(rx, 102);
          ctx.lineTo(rx - 12, 148);
          ctx.stroke();
        }

        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.moveTo(0, 182);
        ctx.quadraticCurveTo(220, 166, w, 182);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fill();
      } else if (skyType === 'windy') {
        ctx.fillStyle = '#67E8F9';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#FFFFFF';
        [140, 178, 220].forEach((cx, i) => {
          ctx.beginPath();
          ctx.arc(cx, i === 1 ? 54 : 64, 28, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(85, 118);
        ctx.quadraticCurveTo(220, 96, 355, 118);
        ctx.stroke();

        ctx.fillStyle = '#EC4899';
        ctx.beginPath();
        ctx.moveTo(335, 36);
        ctx.lineTo(356, 56);
        ctx.lineTo(335, 82);
        ctx.lineTo(314, 56);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#34D399';
        ctx.beginPath();
        ctx.moveTo(0, 180);
        ctx.quadraticCurveTo(220, 162, w, 180);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fill();
      } else {
        ctx.fillStyle = '#7DD3FC';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(312, 56, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        [155, 198, 245, 285].forEach((cx, i) => {
          ctx.beginPath();
          ctx.arc(cx, i % 2 === 0 ? 74 : 64, 28, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.fillStyle = '#4ADE80';
        ctx.beginPath();
        ctx.moveTo(0, 178);
        ctx.quadraticCurveTo(220, 158, w, 178);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fill();
      }

      state.days[dayNum].drawing = canvas.toDataURL('image/png');
      state.days[dayNum].hasDrawn = true;
      if (!silent) {
        evaluateAll();
        playChime('success');
        showToast(`Day ${dayNum} sky scene drawn!`);
      }
    }

    function syncStateToInputs() {
      const nameInput = document.getElementById('student-name-input');
      if (nameInput) nameInput.value = state.studentName || '';

      for (let d = 1; d <= 4; d++) {
        const dayObj = state.days[d];
        const dateEl = document.getElementById(`date-${d}`);
        const tempEl = document.getElementById(`temp-${d}`);
        const outEl = document.getElementById(`outside-${d}`);
        const skyEl = document.getElementById(`sky-${d}`);
        const meEl = document.getElementById(`me-${d}`);

        if (dateEl) dateEl.value = dayObj.date || DAY_DATA[d].date;
        const cleanTemp = String(dayObj.temp || DAY_DATA[d].temp).replace(/°\s*c/gi, '').replace(/[^0-9.-]/g, '') || DAY_DATA[d].temp;
        state.days[d].temp = cleanTemp;
        if (tempEl) tempEl.value = cleanTemp;
        if (outEl) outEl.value = dayObj.outside || '';
        if (skyEl) skyEl.value = dayObj.sky || '';
        if (meEl) meEl.value = dayObj.me || '';

        setDaySky(d, dayObj.skyType || DAY_DATA[d].skyType);

        if (dayObj.drawing) {
          const canvas = document.getElementById(`canvas-${d}`);
          if (canvas) {
            const ctx = canvas.getContext('2d');
            const img = new Image();
            img.onload = () => {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            };
            img.src = dayObj.drawing;
          }
        }
      }
    }

    /* ========================================================================
       7. REAL-WORD VALIDATION & 5-HABIT CHECKLIST EVALUATION
       ======================================================================== */
    function isRealEnglishWord(rawToken) {
      const w = rawToken.toLowerCase().replace(/[^a-z]/g, '');
      if (!w) return false;
      if (w === 'i' || w === 'a') return true;
      if (w.length < 2 || w.length > 18) return false;
      if (!/[aeiouy]/.test(w)) return false;
      if (/(.)\1{2,}/.test(w)) return false;
      if (w.length >= 6 && new Set(w).size <= 3) return false;
      if (/[bcdfghjklmnpqrstvwxz]{5,}/.test(w)) return false;
      return true;
    }

    function extractValidWords(text) {
      const tokens = (text || '').trim().split(/\s+/);
      return tokens
        .map(t => t.toLowerCase().replace(/[^a-z]/g, ''))
        .filter(isRealEnglishWord);
    }

    function hasMeaningfulPhrase(text, minWords = 3) {
      const words = extractValidWords(text);
      const uniqueWords = new Set(words);
      return words.length >= minWords && uniqueWords.size >= Math.min(minWords, 3);
    }

    function evaluateDay(dayNum) {
      const d = state.days[dayNum];
      const outWords = extractValidWords(d.outside);
      const skyWords = extractValidWords(d.sky);
      const meWords = extractValidWords(d.me);
      const allWords = [...outWords, ...skyWords, ...meWords];
      const combinedLower = `${d.outside} ${d.sky} ${d.me}`.toLowerCase();

      const hasOutside = hasMeaningfulPhrase(d.outside, 3);
      const hasSky = hasMeaningfulPhrase(d.sky, 3);
      const hasMe = hasMeaningfulPhrase(d.me, 3);
      const hasDate = extractValidWords(d.date).length >= 2;
      const hasTemp = /-?\d+/.test(String(d.temp || ''));

      const weatherHits = allWords.filter(w => WEATHER_OBSERVATION_WORDS.includes(w));
      const feelingHits = meWords.filter(w => FEELING_PLAN_WORDS.includes(w));
      const pastHits = allWords.filter(w => PAST_VERBS.includes(w));
      const bridgeHits = BRIDGE_WORDS.filter(b => new RegExp(`\\b${b.replace(/\s+/g, '\\s+')}\\b`, 'i').test(combinedLower));

      const checks = {
        clarity: hasOutside && allWords.length >= 12 && new Set(allWords).size >= 8,
        accuracy: d.hasDrawn && hasOutside && hasSky && hasMe && weatherHits.length >= 2,
        organisation: hasDate && hasTemp && d.hasDrawn,
        thinking: hasMe && feelingHits.length >= 1,
        mastery: pastHits.length >= 1 && (bridgeHits.length >= 1 || meWords.length >= 5)
      };

      // No quality validation: the checklist is feedback only. A day counts as
      // complete once every field has been attempted (sketch + all 3 boxes).
      const attempted = v => String(v || '').trim().length > 0;
      const isComplete = Boolean(d.hasDrawn) && attempted(d.outside) && attempted(d.sky) && attempted(d.me);
      return { checks, isComplete, wordCount: allWords.length, pastHits, bridgeHits, feelingHits };
    }

    function evaluateAll() {
      let completedDays = 0;
      const dayResults = {};

      for (let d = 1; d <= 4; d++) {
        const res = evaluateDay(d);
        dayResults[d] = res;
        if (res.isComplete) completedDays++;

        const listEl = document.getElementById(`day-crit-list-${d}`);
        if (listEl) {
          listEl.innerHTML = CRITERIA_LIST.map(c => {
            const ok = res.checks[c.id];
            return `
              <div class="flex-1 min-h-0 px-3.5 py-1.5 rounded-2xl border-2 ${ok ? 'bg-emerald-50 border-emerald-400 text-emerald-950' : 'bg-white border-[#E5DEC9] text-[#2E2773]'} flex items-center justify-between gap-3 transition-all">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-10 h-10 rounded-xl ${ok ? 'bg-emerald-100' : 'bg-[#FAF6EE]'} flex items-center justify-center text-2xl shrink-0">${c.icon}</span>
                  <div class="min-w-0 leading-tight">
                    <div class="font-bold text-lg truncate">${c.title}</div>
                    <div class="font-semibold text-sm ${ok ? 'text-emerald-800' : 'text-slate-500'} truncate">${c.tip}</div>
                  </div>
                </div>
                <span class="w-8 h-8 rounded-full ${ok ? 'bg-emerald-500 text-white' : 'bg-white border-2 border-[#E5DEC9] text-slate-400'} flex items-center justify-center font-bold text-base shrink-0">${ok ? '✓' : ''}</span>
              </div>
            `;
          }).join('');
        }

        const readyPill = document.getElementById(`day-ready-pill-${d}`);
        if (readyPill) {
          if (res.isComplete) {
            readyPill.className = 'px-3.5 py-1.5 rounded-full pill-mint font-bold text-base';
            readyPill.textContent = '✓ Ready!';
          } else {
            readyPill.className = 'px-3.5 py-1.5 rounded-full pill-gold font-bold text-base';
            readyPill.textContent = 'In Progress';
          }
        }

        if (d === 4) {
          const wcBtn = document.getElementById('word-check-btn');
          if (wcBtn) {
            const allDone = [1, 2, 3, 4].every(n => evaluateDay(n).isComplete);
            wcBtn.disabled = !allDone;
            wcBtn.className = allDone
              ? 'flex-1 py-3.5 px-3 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#E11D48] text-white font-bold text-xl cursor-pointer whitespace-nowrap shadow transition-all'
              : 'flex-1 py-3.5 px-3 rounded-2xl bg-slate-200 text-slate-500 font-bold text-xl cursor-not-allowed whitespace-nowrap transition-all';
            wcBtn.textContent = allDone ? 'Word Check →' : '🔒 Word Check';
          }
        }
        if (d < 4) {
          const nextBtn = document.getElementById(`next-day-btn-${d}`);
          if (nextBtn) {
            if (res.isComplete) {
              nextBtn.disabled = false;
              nextBtn.className = 'flex-1 py-3.5 px-3 rounded-2xl bg-[#2E2773] hover:bg-[#1E1B4B] text-white font-bold text-xl cursor-pointer whitespace-nowrap shadow transition-all';
              nextBtn.textContent = `Day ${d + 1} →`;
            } else {
              nextBtn.disabled = true;
              nextBtn.className = 'flex-1 py-3.5 px-3 rounded-2xl bg-slate-200 text-slate-500 font-bold text-xl cursor-not-allowed whitespace-nowrap transition-all';
              nextBtn.textContent = `🔒 Day ${d + 1}`;
            }
          }
        }

        const cardEl = document.getElementById(`s1-card-${d}`);
        const statusEl = document.getElementById(`s1-status-${d}`);
        const lockEl = document.getElementById(`s1-lock-${d}`);
        const unlocked = isDayUnlocked(d);

        if (cardEl && statusEl && lockEl) {
          if (unlocked) {
            cardEl.classList.remove('opacity-60', 'cursor-not-allowed');
            cardEl.classList.add('kid-card-pop', 'cursor-pointer');
            cardEl.setAttribute('aria-disabled', 'false');
            const emoji = cardEl.querySelector('.text-7xl');
            if (emoji) emoji.classList.remove('opacity-60');

            if (res.isComplete) {
              statusEl.className = 'px-3 py-1 rounded-full pill-mint text-base font-bold';
              statusEl.textContent = '✓ Done';
              lockEl.className = 'px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-950 text-sm font-bold';
              lockEl.textContent = '✎ Edit';
            } else {
              statusEl.className = 'px-3 py-1 rounded-full bg-white border border-sky-200 text-base font-bold text-[#2E2773]';
              statusEl.textContent = '✨ Ready';
              lockEl.className = 'px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-950 text-sm font-bold';
              lockEl.textContent = '▶ Open';
            }
          } else {
            cardEl.classList.add('opacity-60', 'cursor-not-allowed');
            cardEl.classList.remove('kid-card-pop', 'cursor-pointer');
            cardEl.setAttribute('aria-disabled', 'true');
            statusEl.className = 'px-3 py-1 rounded-full bg-white border border-slate-300 text-base font-bold text-slate-500';
            statusEl.textContent = '🔒 Locked';
            lockEl.className = 'px-2.5 py-0.5 rounded-lg bg-slate-200 text-slate-700 text-sm font-bold';
            lockEl.textContent = `Finish Day ${d - 1}`;
          }
        }
      }

      const daysText = document.getElementById('prog-days-text');
      if (daysText) daysText.textContent = `Days Ready: ${completedDays} / 4`;

      const s2Grid = document.getElementById('s2-criteria-cards');
      if (s2Grid) {
        s2Grid.innerHTML = CRITERIA_LIST.map((c, idx) => `
          <div class="ivory-card kid-card-pop p-5 ${c.bg} border-2 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="text-4xl kid-float">${c.icon}</span>
              <span class="px-3 py-1 rounded-full bg-white border border-[#E5DEC9] font-bold text-base text-[#2E2773]">Habit ${idx + 1}</span>
            </div>
            <div class="my-2">
              <h3 class="text-2xl font-bold text-[#2E2773] leading-snug">${c.title}</h3>
              <p class="text-lg font-bold text-slate-700 mt-1">${c.tip}</p>
            </div>
            <div class="grid grid-cols-4 gap-1.5 text-center">
              ${[1, 2, 3, 4].map(d => {
                const ok = dayResults[d].checks[c.id];
                return `<span class="py-1 rounded-lg text-sm font-bold ${ok ? 'bg-emerald-500 text-white' : 'bg-white border border-[#E5DEC9] text-slate-500'}">D${d} ${ok ? '✓' : ''}</span>`;
              }).join('')}
            </div>
          </div>
        `).join('');
      }

      saveState();
      if (typeof voCheck === 'function') voCheck();
      return { completedDays, dayResults };
    }

    /* ========================================================================
       8. SLIDE 7 (MY ENTRIES & WORD FINDER) & SLIDE 8 (CONSOLIDATED PORTFOLIO)
       ======================================================================== */
    function highlightJournalText(text) {
      if (!text || !text.trim()) {
        return '<span class="text-slate-400 italic">Not written yet — go to this day\'s studio to write!</span>';
      }
      let safe = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      BRIDGE_WORDS.forEach(bw => {
        const re = new RegExp(`\\b(${bw.replace(/\s+/g, '\\s+')})\\b`, 'gi');
        safe = safe.replace(re, '<span class="px-1.5 py-0.5 rounded-lg bg-purple-200 text-[#2E2773] font-bold">$1</span>');
      });

      PAST_VERBS.forEach(pv => {
        const re = new RegExp(`\\b(${pv})\\b`, 'gi');
        safe = safe.replace(re, '<span class="px-1.5 py-0.5 rounded-lg bg-amber-200 text-amber-950 font-bold">$1</span>');
      });

      return safe;
    }

    function setBenchmarkDay(dayNum) {
      state.benchmarkDay = dayNum;
      document.querySelectorAll('.bday-tab').forEach(btn => {
        const d = Number(btn.getAttribute('data-bday'));
        btn.className = d === dayNum
          ? 'bday-tab px-4 py-1.5 rounded-xl text-lg font-bold pill-gold cursor-pointer'
          : 'bday-tab px-4 py-1.5 rounded-xl text-lg font-bold bg-[#FAF6EE] border-2 border-[#E5DEC9] cursor-pointer';
      });
      renderSlide7Benchmark();
    }

    function renderSlide7Benchmark() {
      const grid = document.getElementById('s7-sample-grid');
      if (!grid) return;

      const d = state.benchmarkDay || 1;
      const dayObj = state.days[d];
      const meta = DAY_DATA[d];

      grid.innerHTML = `
        <div class="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-sky-50 border-2 border-sky-200">
          <div class="font-bold text-2xl text-[#2E2773]">📅 ${dayObj.date || meta.date}</div>
          <div class="px-4 py-1 rounded-full pill-gold font-bold text-xl">🌡️ ${formatTempCelsius(dayObj.temp, meta.temp)}</div>
        </div>

        <div class="grid grid-cols-1 gap-3 flex-1 my-3 min-h-0">
          <div class="p-4 rounded-2xl bg-white border-2 border-[#E5DEC9] flex flex-col justify-center">
            <div class="font-bold text-lg text-[#2E2773] mb-1">👀 What's Happening Outside?</div>
            <div class="journal-hand text-[#1E1B4B]">${highlightJournalText(dayObj.outside)}</div>
          </div>

          <div class="p-4 rounded-2xl bg-white border-2 border-[#E5DEC9] flex flex-col justify-center">
            <div class="font-bold text-lg text-[#2E2773] mb-1">☁️ What's Up with the Sky?</div>
            <div class="journal-hand text-[#1E1B4B]">${highlightJournalText(dayObj.sky)}</div>
          </div>

          <div class="p-4 rounded-2xl bg-white border-2 border-[#E5DEC9] flex flex-col justify-center">
            <div class="font-bold text-lg text-[#2E2773] mb-1">💛 Weather and Me (Feelings &amp; Plans)</div>
            <div class="journal-hand text-[#1E1B4B]">${highlightJournalText(dayObj.me)}</div>
          </div>
        </div>
      `;

      const foundPast = new Set();
      const foundBridge = new Set();
      const foundFeelings = new Set();

      for (let idx = 1; idx <= 4; idx++) {
        const res = evaluateDay(idx);
        res.pastHits.forEach(w => foundPast.add(w));
        res.bridgeHits.forEach(w => foundBridge.add(w));
        res.feelingHits.forEach(w => foundFeelings.add(w));
      }

      const pastCountEl = document.getElementById('s7-past-count');
      const bridgeCountEl = document.getElementById('s7-bridge-count');
      const feelCountEl = document.getElementById('s7-feelings-count');
      if (pastCountEl) pastCountEl.textContent = `${foundPast.size} found`;
      if (bridgeCountEl) bridgeCountEl.textContent = `${foundBridge.size} found`;
      if (feelCountEl) feelCountEl.textContent = `${foundFeelings.size} found`;

      const renderChips = (elId, setObj, cls, emptyMsg) => {
        const el = document.getElementById(elId);
        if (!el) return;
        if (setObj.size === 0) {
          el.innerHTML = `<span class="text-base font-bold text-slate-400">${emptyMsg}</span>`;
          return;
        }
        el.innerHTML = Array.from(setObj).map(w => `<span class="px-3 py-1 rounded-xl font-bold text-base ${cls}">${w}</span>`).join('');
      };

      renderChips('s7-past-chips', foundPast, 'bg-amber-200 text-amber-950', 'No past verbs detected yet');
      renderChips('s7-bridge-chips', foundBridge, 'bg-teal-200 text-teal-950', 'No bridge words detected yet');
      renderChips('s7-feelings-chips', foundFeelings, 'bg-purple-200 text-[#2E2773]', 'No feeling/plan words detected yet');
    }

    function renderSlide8Portfolio() {
      const { completedDays, dayResults } = evaluateAll();

      const finalDaysEl = document.getElementById('s8-final-days');
      if (finalDaysEl) finalDaysEl.textContent = `${completedDays} / 4 Days`;

      const studentNameEl = document.getElementById('s8-student-name');
      if (studentNameEl) {
        studentNameEl.textContent = state.studentName.trim() || 'Super Scribe Student';
      }

      const stripEl = document.getElementById('s8-criteria-strip');
      if (stripEl) {
        stripEl.innerHTML = CRITERIA_LIST.map(c => {
          const count = [1, 2, 3, 4].filter(d => dayResults[d].checks[c.id]).length;
          return `
            <div class="px-3 py-2 rounded-2xl ${count === 4 ? 'bg-emerald-50 border-2 border-emerald-400' : 'bg-white border-2 border-[#E5DEC9]'} text-center">
              <div class="text-xl">${c.icon}</div>
              <div class="text-xs font-bold text-[#2E2773] truncate">${c.title}</div>
              <div class="text-sm font-bold text-emerald-800">${count} / 4 Days</div>
            </div>
          `;
        }).join('');
      }

      const gridEl = document.getElementById('s8-four-col-grid');
      if (!gridEl) return;

      gridEl.innerHTML = [1, 2, 3, 4].map(d => {
        const dayObj = state.days[d];
        const res = dayResults[d];
        const artHTML = dayObj.drawing
          ? `<img src="${dayObj.drawing}" alt="Day ${d} sky sketch" style="height: 206px;" class="w-full object-contain rounded-2xl border-2 border-[#E5DEC9] bg-white" />`
          : `<div style="height: 206px;" class="w-full rounded-2xl border-2 border-dashed border-[#E5DEC9] bg-sky-50/70 flex flex-col items-center justify-center text-slate-500 font-bold text-lg"><span>🎨 No sky sketch yet</span></div>`;

        return `
          <div class="ivory-card p-4 flex flex-col justify-between gap-2.5 min-h-0">
            <div class="flex items-center justify-between gap-2">
              <span class="px-3.5 py-1 rounded-full pill-gold font-bold text-lg">DAY ${d}</span>
              <span class="px-3 py-1 rounded-full ${res.isComplete ? 'pill-mint' : 'bg-amber-100 text-amber-950'} font-bold text-sm">
                ${res.isComplete ? '✓ Complete' : 'In Progress'}
              </span>
            </div>

            <div>
              <div class="font-bold text-2xl text-[#2E2773] truncate">${dayObj.date || DAY_DATA[d].date}</div>
              <div class="text-lg font-bold text-[#14B8A6]">🌡️ ${formatTempCelsius(dayObj.temp, DAY_DATA[d].temp)}</div>
            </div>

            ${artHTML}

            <div style="flex: 1; display: grid; grid-template-rows: repeat(3, 1fr); gap: 8px; min-height: 0;">
              <div class="px-3 py-2 rounded-xl bg-sky-50/80 border border-sky-200 overflow-hidden">
                <div class="text-xs font-bold text-[#2E2773]">👀 Outside</div>
                <div class="journal-hand text-lg text-[#1E1B4B] line-clamp-2">${dayObj.outside || '—'}</div>
              </div>
              <div class="px-3 py-2 rounded-xl bg-amber-50/80 border border-amber-200 overflow-hidden">
                <div class="text-xs font-bold text-[#2E2773]">☁️ Sky</div>
                <div class="journal-hand text-lg text-[#1E1B4B] line-clamp-2">${dayObj.sky || '—'}</div>
              </div>
              <div class="px-3 py-2 rounded-xl bg-purple-50/80 border border-purple-200 overflow-hidden">
                <div class="text-xs font-bold text-[#2E2773]">💛 Weather &amp; Me</div>
                <div class="journal-hand text-lg text-[#1E1B4B] line-clamp-2">${dayObj.me || '—'}</div>
              </div>
            </div>

            <div class="flex items-center justify-between pt-1">
              <span class="text-sm font-bold text-slate-600">${res.wordCount} valid words</span>
              <button type="button" onclick="goToSlide(${d + 2})" class="px-4 py-1.5 rounded-xl bg-[#2E2773] text-white font-bold text-base cursor-pointer hover:opacity-95">
                ✎ Edit Day ${d}
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    /* ========================================================================
       9. CONSOLIDATED 4-DAY PDF / PRINT GENERATOR
       ======================================================================== */
    function printConsolidatedPDF() {
      const sheet = document.getElementById('print-sheet');
      if (!sheet) return;
      const student = state.studentName.trim() || 'Super Scribe Student';

      const cardsHTML = [1, 2, 3, 4].map(d => {
        const dayObj = state.days[d];
        const art = dayObj.drawing
          ? `<img src="${dayObj.drawing}" style="width:100%; height:145px; object-fit:contain; border:1px solid #CBD5E1; border-radius:10px; background:#FFFFFF;" />`
          : `<div style="width:100%; height:145px; border:1px dashed #CBD5E1; border-radius:10px; display:flex; align-items:center; justify-content:center; color:#64748B;">No Sky Sketch</div>`;

        return `
          <div class="print-day-card" style="padding:12px; border-radius:14px; background:#FFFDF8;">
            <div style="display:flex; justify-content:space-between; font-weight:700; margin-bottom:6px; color:#2E2773;">
              <span>DAY ${d} • ${dayObj.date || DAY_DATA[d].date}</span>
              <span>Temp: ${formatTempCelsius(dayObj.temp, DAY_DATA[d].temp)}</span>
            </div>
            ${art}
            <div style="margin-top:8px; font-size:13px;"><b>What's Happening Outside:</b> ${dayObj.outside || '—'}</div>
            <div style="margin-top:4px; font-size:13px;"><b>What's Up with the Sky:</b> ${dayObj.sky || '—'}</div>
            <div style="margin-top:4px; font-size:13px;"><b>Weather and Me:</b> ${dayObj.me || '—'}</div>
          </div>
        `;
      }).join('');

      sheet.innerHTML = `
        <div style="font-family: 'Fredoka', Arial, sans-serif; padding: 8px;">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:3px solid #2E2773; padding-bottom:10px; margin-bottom:14px;">
            <div>
              <div style="font-size:24px; font-weight:700; color:#2E2773;">Weathering Thoughts — 4-Day Weather Journal</div>
              <div style="font-size:15px; color:#475569;">Student: <b>${student}</b> • Course: L1LC01 Inkspiration</div>
            </div>
            <div style="font-weight:700; font-size:20px; color:#3E1C8A;">ulipsu®</div>
          </div>
          <div style="display:grid; grid-template-columns: repeat(2, 1fr); gap:12px;">
            ${cardsHTML}
          </div>
        </div>
      `;

      window.print();
    }

    /* ========================================================================
       9b. VOICE-OVER GUIDE (STORYBOARD CP_01 / CP_02 BASED)
       - Plays audio/<file>.mp3 when present, otherwise the browser's voice.
       - Day slides: one VO per input area. While VO plays, the whole day
         page is locked. When it ends, only the areas reached so far unlock.
       ======================================================================== */
    const VO_AUDIO_FOLDER = 'audio/';
    const VO_LINES = {
      s1_welcome:  { file: 'vo_01_welcome.mp3',     text: "Hi there! It's time for your project. You will keep a weather journal for four days. Type your name, then tap Let's Start!" },
      s2_guide:    { file: 'vo_02_guide.mp3',       text: "A great journal has five habits. Look at the action words and bridge words. They will help you write. Tap Start Day 1 when you are ready!" },
      day_weather: { file: 'vo_03_day_weather.mp3', text: "Take a peek outside your window. What does the weather look like? Tap the weather you see. Ask a grown-up to help you check the temperature. Then tap Next." },
      day_art:     { file: 'vo_04_day_art.mp3',     text: "Now it's time to get creative! Draw what you see in the sky. Is it bright and sunny, or is there a blanket of clouds? Then tap Next." },
      day_outside: { file: 'vo_05_day_outside.mp3', text: "Pay attention to everything around you. Write what is happening outside. Then tap Next." },
      day_sky:     { file: 'vo_06_day_sky.mp3',     text: "Now describe the sky in words. Is it a peaceful blue, or are stormy clouds rolling in? Then tap Next." },
      day_me:      { file: 'vo_07_day_me.mp3',      text: "Think back on your day. How did the weather make you feel? Did it change your plans? Write it here. Then tap Done." },
      day_done:    { file: 'vo_08_day_done.mp3',    text: "Great job! This day is complete. Tap the next day when you are ready." },
      day4_done:   { file: 'vo_09_day4_done.mp3',   text: "Wonderful! You finished all four days. Tap Word Check to see your words." },
      s7_words:    { file: 'vo_10_word_check.mp3',  text: "Let's check your words! See the action words and bridge words you used. Then tap Finish." },
      s8_portfolio:{ file: 'vo_11_portfolio.mp3',   text: "Well done, weather writer! Print your journal or save it as a PDF. Then upload your project on the Ulipsu platform. Bye!" }
    };
    const VO_STEPS = ['weather', 'art', 'outside', 'sky', 'me'];
    const VO_SLIDE_LINES = { 1: 's1_welcome', 2: 's2_guide', 7: 's7_words', 8: 's8_portfolio' };

    const vo = {
      enabled: true,        // Voice on/off (footer toggle), separate from the chime Sound button
      unlocked: false,      // browsers allow speech only after the first tap/key
      speaking: false,
      token: 0,
      lineId: null,
      pending: null,
      audio: null,
      missingFiles: {},
      said: {},             // non-day slides already narrated this session
      doneSaid: {},
      weatherTouched: {},
      day: null,            // day number of the guided day slide on screen
      step: 0               // 0..4 = VO_STEPS index, 5 = day finished
    };

    function voLoad() {
      vo.enabled = true;
    }

    function voPickVoice() {
      if (!('speechSynthesis' in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      const prefer = ['Google UK English Female', 'Microsoft Neerja', 'Samantha', 'Microsoft Aria', 'Microsoft Jenny', 'Karen', 'Moira', 'Google US English'];
      for (const name of prefer) {
        const v = voices.find(x => x.name.indexOf(name) === 0);
        if (v) return v;
      }
      return voices.find(v => /^en[-_](IN|GB)/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang)) || null;
    }

    function voStopPlayback() {
      vo.token++;
      if (vo.audio) {
        try {
          vo.audio.onended = null;
          vo.audio.onerror = null;
          vo.audio.pause();
        } catch (e) {}
        vo.audio = null;
      }
      if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      vo.speaking = false;
      bgmSyncDucking();
    }

    // Speak one line. onDone runs once, when it ends or is skipped.
    function voSpeak(lineId, onDone, captionPrefix) {
      voStopPlayback();
      const line = VO_LINES[lineId];
      const myToken = vo.token;
      vo.lineId = lineId;
      vo.onDone = onDone || null;
      vo.caption = (captionPrefix ? captionPrefix + ' ' : '') + line.text;
      let finished = false;
      const finish = () => {
        if (finished || myToken !== vo.token) return;
        finished = true;
        vo.speaking = false;
        vo.audio = null;
        voRender();
        const cb = vo.onDone; vo.onDone = null;
        if (cb) cb();
      };
      vo.finishCurrent = finish;

      if (!vo.enabled) { voRender(); finish(); return; }

      vo.pending = null;
      vo.speaking = true;
      voRender();

      const useTTS = () => {
        if (myToken !== vo.token || finished) return;
        if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') { finish(); return; }
        const u = new SpeechSynthesisUtterance(line.text);
        if (audioMuted) u.volume = 0;
        const v = voPickVoice();
        if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'en-GB'; }
        u.rate = 0.9;
        u.pitch = 1.08;
        u.onend = finish;
        u.onerror = (ev) => {
          if (myToken !== vo.token || finished) return;
          if (ev && ev.error === 'not-allowed') {
            vo.unlocked = false;
            vo.pending = { lineId, onDone, captionPrefix };
            vo.speaking = false;
            voRender();
            return;
          }
          finish();
        };
        // Safety net: some browsers never fire onend.
        const words = line.text.split(/\s+/).length;
        setTimeout(finish, words * 520 + 4000);
        setTimeout(() => { if (myToken === vo.token && !finished) window.speechSynthesis.speak(u); }, 60);
      };

      const file = line.file ? VO_AUDIO_FOLDER + line.file : null;
      if (!file || vo.missingFiles[file] || location.protocol === 'about:') { useTTS(); return; }
      let fellBack = false;
      const fallBack = () => {
        if (fellBack || myToken !== vo.token || finished) return;
        fellBack = true;
        vo.missingFiles[file] = true;
        vo.audio = null;
        useTTS();
      };
      try {
        const a = new Audio(file);
        a.muted = audioMuted;
        vo.audio = a;
        a.onended = finish;
        a.onerror = fallBack;
        const p = a.play();
        if (p && p.then) {
          p.then(() => {
            if (myToken !== vo.token || finished) return;
            vo.unlocked = true;
            voRender();
          }).catch(err => {
            if (myToken !== vo.token || finished) return;
            if (err && err.name === 'NotAllowedError') {
              a.onended = null;
              a.onerror = null;
              vo.audio = null;
              vo.unlocked = false;
              vo.pending = { lineId, onDone, captionPrefix };
              vo.speaking = false;
              voRender();
              return;
            }
            fallBack();
          });
        }
      } catch (e) { fallBack(); }
    }

    function voSetWelcomeLock(on) {
      vo.welcomeLock = on;
      const slide = document.getElementById('slide-1');
      if (slide) {
        slide.classList.toggle('vo-welcome-lock', on);
        slide.inert = on;
      }
      const btn = document.getElementById('b-start-day1');
      if (btn) btn.classList.toggle('hand-hidden', on);
    }

    /* ---------- Header mute / unmute: voice, music and chimes ---------- */
    let audioMuted = false;
    try { audioMuted = localStorage.getItem(STORAGE_KEY + '_muted') === '1'; } catch (e) {}

    function applyMuteAll() {
      const bgmEl = document.getElementById('bgm-audio');
      if (bgmEl) bgmEl.muted = audioMuted;
      if (typeof bgmAudio !== 'undefined' && bgmAudio) bgmAudio.muted = audioMuted;
      if (vo.audio) vo.audio.muted = audioMuted;
      const btn = document.getElementById('b-mute');
      if (btn) {
        btn.classList.toggle('muted', audioMuted);
        btn.setAttribute('aria-pressed', String(audioMuted));
        btn.setAttribute('aria-label', audioMuted ? 'Unmute all sound' : 'Mute all sound');
      }
      const label = document.getElementById('b-mute-label');
      if (label) label.textContent = audioMuted ? 'Muted' : 'Sound On';
    }

    function toggleMuteAll() {
      audioMuted = !audioMuted;
      try { localStorage.setItem(STORAGE_KEY + '_muted', audioMuted ? '1' : '0'); } catch (e) {}
      if (audioMuted && 'speechSynthesis' in window && vo.speaking && !vo.audio) {
        // Browser voice cannot be muted mid-line: finish it silently.
        voSkip();
      }
      applyMuteAll();
      if (!audioMuted) playChime('success');
      showToast(audioMuted ? 'All sound is off.' : 'Sound is on!');
    }

    function voSkip() {
      if (!vo.speaking || !vo.finishCurrent) return;
      const fin = vo.finishCurrent;
      if (vo.audio) { try { vo.audio.onended = null; vo.audio.onerror = null; vo.audio.pause(); } catch (e) {} }
      if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      fin();
    }

    function voReplay() {
      playChime('tap');
      vo.unlocked = true;
      vo.enabled = true;
      if (vo.pending) {
        const p = vo.pending;
        vo.pending = null;
        voSpeak(p.lineId, p.onDone, p.captionPrefix);
        return;
      }
      if (!vo.lineId) return;
      if (vo.day && vo.step < 5) { voSpeakStep(); return; }
      voSpeak(vo.lineId, null, vo.day ? `Day ${vo.day}:` : '');
    }

    /* ---------- Day slide guided steps ---------- */
    function voStepDone(d, key) {
      const day = state.days[d];
      if (key === 'weather') return Boolean(day.weatherPicked) || Boolean(vo.weatherTouched[d]) || VO_STEPS.slice(1).some(k => voStepDone(d, k));
      if (key === 'art') return Boolean(day.hasDrawn);
      return String(day[key] || '').trim().length > 0;
    }

    function voFirstOpenStep(d) {
      for (let i = 0; i < VO_STEPS.length; i++) if (!voStepDone(d, VO_STEPS[i])) return i;
      return 5;
    }

    function voSpeakStep() {
      const d = vo.day;
      if (!d) return;
      if (vo.step >= 5) {
        vo.doneSaid[d] = true;
        voSpeak(d === 4 ? 'day4_done' : 'day_done', () => voApplyLocks(), `Day ${d}:`);
        voApplyLocks();
        return;
      }
      voSpeak('day_' + VO_STEPS[vo.step], () => voApplyLocks(), `Day ${d}:`);
      voApplyLocks();
    }

    function voIsGuiding() {
      return Boolean(vo.day) && vo.step < 5;
    }

    function voNextStep() {
      if (!vo.day || vo.step >= 5) return;
      if (vo.speaking) { showToast('Listen to the guide first, or tap Skip.'); return; }
      if (!voStepDone(vo.day, VO_STEPS[vo.step])) {
        playChime('tap');
        showToast(vo.step === 1 ? 'Draw your sky first!' : (vo.step === 0 ? 'Tap the weather you see first!' : 'Write something here first!'));
        return;
      }
      playChime('success');
      let next = vo.step + 1;
      while (next < 5 && voStepDone(vo.day, VO_STEPS[next])) next++;
      vo.step = next;
      voSpeakStep();
    }

    function voApplyLocks() {
      document.querySelectorAll('[data-vo-area]').forEach(el => {
        const section = el.closest('.slide');
        const d = section ? Number(section.id.replace('slide-', '')) - 2 : 0;
        const key = el.getAttribute('data-vo-area');
        let locked = false, dim = false, focus = false;
        if (d === vo.day && vo.step < 5 && (key === 'bridge' || key === 'sample')) {
          // Bridge words: only while a writing box is the current part.
          // Sample fill: only after all five parts are done (step 5).
          const allowed = key === 'bridge' ? vo.step >= 2 : false;
          locked = vo.speaking || !allowed;
          dim = !allowed;
        } else if (d === vo.day && vo.step < 5) {
          const idx = VO_STEPS.indexOf(key);
          const focusKey = VO_STEPS[vo.step];
          if (vo.speaking) {
            locked = true;
            dim = key !== focusKey;
            focus = key === focusKey;
          } else {
            locked = idx > vo.step;
            dim = locked;
            focus = key === focusKey;
          }
        } else if (d === vo.day && vo.speaking) {
          locked = true;
        }
        el.inert = locked;
        el.classList.toggle('vo-locked', locked);
        el.classList.toggle('vo-dim', dim);
        el.classList.toggle('vo-focus', focus);
      });
    }

    /* ---------- Slide hook, live check, render ---------- */
    function voOnSlide(slideNum) {
      voStopPlayback();
      vo.pending = null;
      wxHide();
      vo.day = (slideNum >= 3 && slideNum <= 6) ? slideNum - 2 : null;
      if (vo.day) {
        const d = vo.day;
        vo.step = voFirstOpenStep(d);
        // Weather not named yet: open the full-screen weather window.
        if (vo.step === 0) wxOpen(d);
        if (vo.step >= 5 && vo.doneSaid[d]) {
          vo.lineId = d === 4 ? 'day4_done' : 'day_done';
          vo.caption = `Day ${d}: ` + VO_LINES[vo.lineId].text;
          voApplyLocks();
          voRender();
          return;
        }
        voSpeakStep();
        return;
      }
      voApplyLocks();
      const lineId = VO_SLIDE_LINES[slideNum];
      if (!lineId) return;
      if (slideNum === 1 && !vo.said[1]) {
        // Welcome: lock slide 1 until the line has played, then show the hand.
        vo.said[1] = true;
        voSetWelcomeLock(true);
        voSpeak(lineId, () => voSetWelcomeLock(false));
        return;
      }
      if (slideNum === 1) voSetWelcomeLock(false);
      if (vo.said[slideNum]) {
        vo.lineId = lineId;
        vo.caption = VO_LINES[lineId].text;
        voRender();
        return;
      }
      vo.said[slideNum] = true;
      voSpeak(lineId);
    }

    // Called after every evaluateAll(): keeps the Next button state current.
    function voCheck() {
      if (!vo.day) return;
      // Sample fill (or similar) finished several areas at once: jump to the end.
      if (!vo.speaking && vo.step < 4 && voFirstOpenStep(vo.day) >= 5) {
        vo.step = 5;
        voSpeakStep();
        return;
      }
      voRender();
    }

    function voReset() {
      voStopPlayback();
      vo.said = {};
      vo.doneSaid = {};
      vo.weatherTouched = {};
      vo.day = null;
      vo.step = 0;
    }

    function voRender() {
      bgmSyncDucking();
      wxSyncLock();
      const strip = document.getElementById('vo-strip');
      if (!strip) return;
      const cap = document.getElementById('vo-caption');
      if (cap) cap.textContent = vo.caption || '';
      strip.classList.toggle('speaking', vo.speaking);
      const skip = document.getElementById('vo-skip');
      if (skip) skip.hidden = !vo.speaking;
      const replay = document.getElementById('vo-replay');
      if (replay) {
        // While the browser is still holding the first line back (no tap yet),
        // show no Listen / Hear Again prompt: the first tap anywhere starts it.
        replay.hidden = vo.speaking || Boolean(vo.pending);
        replay.textContent = '↻ Hear Again';
      }
      // The footer Next button drives the guided steps on Day slides.
      const main = document.getElementById('b-main');
      if (main && vo.day) {
        const guided = voIsGuiding();
        const ready = WX.day
          ? Boolean(WX.pick) && (WX.review || !vo.speaking)
          : guided && !vo.speaking && voStepDone(vo.day, VO_STEPS[vo.step]);
        main.classList.toggle('vo-ready', ready);
        main.textContent = (guided && vo.step === 4) ? 'Done ✓' : 'Next →';
      } else if (main) {
        main.classList.remove('vo-ready');
      }
    }

    function voInit() {
      voLoad();
      const unlock = (e) => {
        if (audioCtx && audioCtx.state === 'suspended') {
          try { audioCtx.resume().catch(() => {}); } catch (err) {}
        }
        if (e && e.target && e.target.closest && e.target.closest('#vo-replay')) {
          return;
        }
        if (vo.unlocked && !vo.pending) return;
        if (vo.pending) {
          const p = vo.pending;
          vo.pending = null;
          voSpeak(p.lineId, p.onDone, p.captionPrefix);
        } else {
          vo.unlocked = true;
        }
      };
      document.addEventListener('pointerdown', unlock, true);
      document.addEventListener('click', unlock, true);
      document.addEventListener('touchend', unlock, true);
      document.addEventListener('keydown', unlock, true);
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && vo.pending) unlock();
      });
      window.addEventListener('load', () => {
        if (vo.pending) unlock();
      });
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.onvoiceschanged = () => {}; window.speechSynthesis.getVoices(); } catch (e) {}
      }
      const markWeather = (e) => {
        const area = e.target && e.target.closest ? e.target.closest('[data-vo-area="weather"]') : null;
        if (!area) return;
        const section = area.closest('.slide');
        const d = section ? Number(section.id.replace('slide-', '')) - 2 : 0;
        if (d >= 1 && d <= 4 && (e.type === 'input' || e.target.closest('button'))) {
          vo.weatherTouched[d] = true;
          voRender();
        }
      };
      document.addEventListener('click', markWeather);
      document.addEventListener('input', markWeather);
      voRender();
    }

    /* ========================================================================
       9b-2. FULL-SCREEN WEATHER WINDOW (Day slides, step 1)
       - Shows the day's weather (DAY_DATA skyType) as a full-screen photo
         from images/weather/. Without a photo, the drawn scene is shown.
       - The student names the weather and sets the temperature, then taps
         Next: the window shrinks into the small Weather Window and the
         guide moves on to the drawing step.
       - A wrong pick shakes and gives a hint; after 2 wrong picks the right
         button glows so no one gets stuck.
       ======================================================================== */
    const WX_FOLDER = 'images/weather/';
    const WX_EXTS = ['jpg', 'jpeg', 'png', 'webp'];
    const WX_ORDER = ['sunny', 'partly', 'rainy', 'windy'];
    const WX_TYPES = {
      sunny:  { label: 'Sunny',  emoji: '☀️', file: 'sunny',  hint: 'Look again! Is the sun shining in a clear blue sky?' },
      partly: { label: 'Cloudy', emoji: '⛅', file: 'cloudy', hint: 'Look again! Can you see lots of clouds in the sky?' },
      rainy:  { label: 'Rainy',  emoji: '🌧️', file: 'rainy',  hint: 'Look again! Can you see raindrops and dark clouds?' },
      windy:  { label: 'Windy',  emoji: '🍃', file: 'windy',  hint: 'Look again! Are the trees and leaves blowing about?' }
    };
    const WX = { day: null, pick: null, wrong: 0, review: false, photos: {} };

    // Find each photo once (any of the extensions); redraw windows when found.
    function wxProbePhotos() {
      WX_ORDER.forEach(type => {
        const tryExt = (i) => {
          if (i >= WX_EXTS.length) return;
          const url = `${WX_FOLDER}${WX_TYPES[type].file}.${WX_EXTS[i]}`;
          const img = new Image();
          img.onload = () => { WX.photos[type] = url; wxRefreshPhotos(); };
          img.onerror = () => tryExt(i + 1);
          img.src = url;
        };
        tryExt(0);
      });
    }

    function wxPhotoLayer(type) {
      const url = WX.photos[type];
      return url ? `<div class="wx-photo" style="background-image:url('${url}')"></div>` : '';
    }

    function wxSceneHTML(type) {
      return renderWeatherSVG(type) + wxPhotoLayer(type);
    }

    function wxRefreshPhotos() {
      for (let d = 1; d <= 4; d++) {
        const wrap = document.getElementById(`weather-svg-${d}`);
        if (wrap) wrap.innerHTML = wxSceneHTML(state.days[d].skyType || DAY_DATA[d].skyType);
      }
      if (WX.day) {
        const scene = document.getElementById('wx-scene');
        if (scene) scene.innerHTML = wxSceneHTML(DAY_DATA[WX.day].skyType);
      }
    }

    function wxRenderChoices() {
      const box = document.getElementById('wx-choices');
      if (!box) return;
      const truth = WX.day ? DAY_DATA[WX.day].skyType : null;
      box.innerHTML = WX_ORDER.map(type => {
        const t = WX_TYPES[type];
        const cls = ['wx-choice'];
        if (WX.pick === type) cls.push('selected');
        if (!WX.pick && WX.wrong >= 2 && type === truth) cls.push('reveal');
        return `<button type="button" class="${cls.join(' ')}" data-wx="${type}" onclick="wxChoose('${type}')">
                  <span class="wx-emoji" aria-hidden="true">${t.emoji}</span><span>${t.label}</span>
                </button>`;
      }).join('');
      voRender();   // footer Next pulses once the weather is picked
    }

    function wxOpen(d, opts = {}) {
      const el = document.getElementById('wx-full');
      if (!el || !state.days[d]) return;
      WX.day = d;
      WX.review = Boolean(opts.review);
      WX.wrong = 0;
      WX.pick = WX.review ? DAY_DATA[d].skyType : null;
      el.className = '';
      el.removeAttribute('style');
      const scene = document.getElementById('wx-scene');
      if (scene) scene.innerHTML = wxSceneHTML(DAY_DATA[d].skyType);
      const dayEl = document.getElementById('wx-day');
      if (dayEl) dayEl.textContent = `DAY ${d}`;
      const dateEl = document.getElementById('wx-date');
      if (dateEl) dateEl.textContent = `📅 ${state.days[d].date || DAY_DATA[d].date}`;
      const tempEl = document.getElementById('wx-temp-input');
      if (tempEl) tempEl.value = String(state.days[d].temp || DAY_DATA[d].temp);
      wxRenderChoices();
      el.hidden = false;
      if (WX.review) playChime('tap');
      wxSyncLock();
    }

    function wxHide() {
      const el = document.getElementById('wx-full');
      if (el) {
        el.hidden = true;
        el.className = '';
        el.removeAttribute('style');
      }
      WX.day = null;
      WX.pick = null;
      WX.review = false;
    }

    // While the guide speaks, the panel waits (same rule as the day page).
    function wxSyncLock() {
      const panel = document.getElementById('wx-panel');
      if (!panel) return;
      const wait = Boolean(WX.day) && !WX.review && vo.speaking;
      panel.classList.toggle('wx-wait', wait);
      panel.inert = wait;
    }

    function wxChoose(type) {
      if (!WX.day) return;
      const truth = DAY_DATA[WX.day].skyType;
      if (type !== truth) {
        WX.wrong++;
        WX.pick = null;
        playChime('tap');
        showToast(WX_TYPES[truth].hint);
        wxRenderChoices();
        const btn = document.querySelector(`#wx-choices [data-wx="${type}"]`);
        if (btn) btn.classList.add('wrong');
        return;
      }
      WX.pick = type;
      playChime('success');
      showToast(`Yes! It's ${WX_TYPES[type].label.toLowerCase()} today!`);
      wxRenderChoices();
    }

    function wxSetTemp(val) {
      if (!WX.day) return;
      const d = WX.day;
      state.days[d].temp = val;
      const dayTemp = document.getElementById(`temp-${d}`);
      if (dayTemp) dayTemp.value = val;
      evaluateAll();
    }

    function wxTempInput(inputEl) {
      const sanitized = (inputEl.value || '').replace(/[^0-9.-]/g, '');
      if (inputEl.value !== sanitized) inputEl.value = sanitized;
      wxSetTemp(sanitized);
    }

    function wxStepTemp(delta) {
      const input = document.getElementById('wx-temp-input');
      if (!input) return;
      const cur = parseFloat(input.value);
      const next = Math.max(-30, Math.min(55, Math.round((isNaN(cur) ? 20 : cur) + delta)));
      input.value = String(next);
      playChime('tap');
      wxSetTemp(input.value);
    }

    function wxConfirm() {
      if (!WX.day) return;
      if (vo.speaking && !WX.review) { showToast('Listen to the guide first, or tap Skip.'); return; }
      if (!WX.pick) { playChime('tap'); showToast('Tap the weather you see first!'); return; }
      const d = WX.day;
      if (!/-?\d+/.test(String(state.days[d].temp || ''))) { playChime('tap'); showToast('Set the temperature first!'); return; }
      const review = WX.review;
      state.days[d].weatherPicked = true;
      vo.weatherTouched[d] = true;
      setDaySky(d, WX.pick);
      wxMinimize(() => {
        if (!review && vo.day === d && vo.step === 0) voNextStep();
      });
    }

    // Shrink the full-screen window into the small Weather Window on the page.
    function wxMinimize(onDone) {
      const el = document.getElementById('wx-full');
      const d = WX.day;
      const wrap = document.getElementById(`weather-svg-${d}`);
      const target = wrap ? wrap.parentElement : null;
      const stage = document.getElementById('stage');
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        wxHide();
        if (target) {
          target.classList.remove('wx-landed');
          void target.offsetWidth;
          target.classList.add('wx-landed');
        }
        if (onDone) onDone();
      };
      if (!el || !target || !stage) { finish(); return; }
      const sr = stage.getBoundingClientRect();
      const tr = target.getBoundingClientRect();
      const s = sr.width / 1920 || 1;
      el.classList.add('wx-shrinking');
      void el.offsetWidth;
      el.style.left = `${(tr.left - sr.left) / s}px`;
      el.style.top = `${(tr.top - sr.top) / s}px`;
      el.style.width = `${tr.width / s}px`;
      el.style.height = `${tr.height / s}px`;
      el.style.borderRadius = '16px';
      el.addEventListener('transitionend', (e) => { if (e.target === el && e.propertyName === 'width') finish(); });
      setTimeout(finish, 1000);
    }

    /* ========================================================================
       9c. PORTFOLIO EXPORT: PDF + PNG DOWNLOAD (no libraries, works offline)
       ======================================================================== */
    const EXPORT_W = 1684, EXPORT_H = 1190;   // A4 landscape at 2x of 842 x 595 pt
    let exportCache = null;

    function exRoundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function exWrap(ctx, text, maxW, maxLines) {
      const words = String(text || '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
      const lines = [];
      let cur = '';
      for (let i = 0; i < words.length; i++) {
        const test = cur ? cur + ' ' + words[i] : words[i];
        if (ctx.measureText(test).width <= maxW) { cur = test; continue; }
        if (cur) lines.push(cur);
        cur = words[i];
        if (lines.length === maxLines) break;
      }
      if (cur && lines.length < maxLines) lines.push(cur);
      const used = lines.join(' ').split(' ').filter(Boolean).length;
      if (used < words.length && lines.length) {
        let last = lines[lines.length - 1];
        while (last && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1);
        lines[lines.length - 1] = last.trimEnd() + '…';
      }
      return lines;
    }

    function exLoadImage(src) {
      return new Promise(resolve => {
        if (!src) return resolve(null);
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });
    }

    async function renderPortfolioCanvas(withLogo) {
      try {
        await Promise.all([
          document.fonts.load("700 40px 'Fredoka'"), document.fonts.load("600 20px 'Fredoka'"),
          document.fonts.load("20px 'Patrick Hand'")
        ]);
      } catch (e) {}
      const cv = document.createElement('canvas');
      cv.width = EXPORT_W; cv.height = EXPORT_H;
      const ctx = cv.getContext('2d');
      const F = "'Fredoka', Arial, sans-serif", H = "'Patrick Hand', 'Comic Sans MS', cursive";
      const student = (state.studentName || '').trim() || 'Super Scribe Student';
      const { completedDays } = evaluateAll();

      ctx.fillStyle = '#FAF6EE'; ctx.fillRect(0, 0, EXPORT_W, EXPORT_H);
      const M = 48;

      // Header
      ctx.fillStyle = '#2E2773'; ctx.font = `700 42px ${F}`; ctx.textBaseline = 'alphabetic';
      ctx.fillText('Weathering Thoughts — My 4-Day Weather Journal', M, M + 40);
      ctx.fillStyle = '#475569'; ctx.font = `600 22px ${F}`;
      ctx.fillText(`Student: ${student}   •   L1LC01 Inkspiration   •   Days complete: ${completedDays} / 4`, M, M + 78);
      let logoDrawn = false;
      if (withLogo) {
        const logoEl = document.querySelector('.brand-pill img');
        const logo = logoEl ? await exLoadImage(logoEl.getAttribute('src')) : null;
        if (logo) {
          const lh = 62, lw = logo.naturalWidth * (lh / logo.naturalHeight);
          ctx.drawImage(logo, EXPORT_W - M - lw, M + 4, lw, lh);
          ctx.fillStyle = '#231F20'; ctx.font = `600 13px ${F}`; ctx.textAlign = 'center';
          ctx.fillText('LEARN WHAT YOU WISH TO', EXPORT_W - M - lw / 2, M + 86);
          ctx.textAlign = 'left';
          logoDrawn = true;
        }
      }
      if (!logoDrawn) {
        ctx.fillStyle = '#3E1C8A'; ctx.font = `700 38px ${F}`; ctx.textAlign = 'right';
        ctx.fillText('ulipsu®', EXPORT_W - M, M + 46);
        ctx.font = `600 13px ${F}`; ctx.fillStyle = '#231F20';
        ctx.fillText('LEARN WHAT YOU WISH TO', EXPORT_W - M, M + 76);
        ctx.textAlign = 'left';
      }
      ctx.fillStyle = '#F6A800'; ctx.fillRect(M, M + 100, EXPORT_W - 2 * M, 5);

      // Day cards
      const top = M + 128, gap = 24, cardW = (EXPORT_W - 2 * M - 3 * gap) / 4, cardH = EXPORT_H - top - 70;
      for (let d = 1; d <= 4; d++) {
        const day = state.days[d];
        const x = M + (d - 1) * (cardW + gap), y = top, P = 18, innerW = cardW - 2 * P;
        ctx.fillStyle = '#FFFDF8'; exRoundRect(ctx, x, y, cardW, cardH, 22); ctx.fill();
        ctx.strokeStyle = '#E5DEC9'; ctx.lineWidth = 3; ctx.stroke();

        // Day pill + status
        ctx.fillStyle = '#F6A800'; exRoundRect(ctx, x + P, y + P, 96, 38, 19); ctx.fill();
        ctx.fillStyle = '#1E1B4B'; ctx.font = `700 22px ${F}`; ctx.fillText(`DAY ${d}`, x + P + 16, y + P + 27);
        const done = evaluateDay(d).isComplete;
        ctx.font = `700 16px ${F}`; ctx.textAlign = 'right';
        ctx.fillStyle = done ? '#0F766E' : '#B45309';
        ctx.fillText(done ? '✓ Complete' : 'In Progress', x + cardW - P, y + P + 26);
        ctx.textAlign = 'left';

        let cy = y + P + 72;
        ctx.fillStyle = '#2E2773'; ctx.font = `700 24px ${F}`;
        ctx.fillText(exWrap(ctx, day.date || DAY_DATA[d].date, innerW, 1)[0] || '', x + P, cy);
        cy += 30;
        const label = (document.getElementById(`weather-label-${d}`) || {}).textContent || '';
        ctx.fillStyle = '#0D9488'; ctx.font = `600 19px ${F}`;
        ctx.fillText(exWrap(ctx, `🌡️ ${formatTempCelsius(day.temp, DAY_DATA[d].temp)}   ${label}`, innerW, 1)[0] || '', x + P, cy);
        cy += 16;

        // Sky sketch (2:1)
        const artH = innerW / 2;
        ctx.fillStyle = '#FFFFFF'; exRoundRect(ctx, x + P, cy, innerW, artH, 14); ctx.fill();
        ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2; ctx.stroke();
        const live = document.getElementById(`canvas-${d}`);
        if (day.hasDrawn && live) {
          ctx.save(); exRoundRect(ctx, x + P, cy, innerW, artH, 14); ctx.clip();
          ctx.drawImage(live, x + P, cy, innerW, artH); ctx.restore();
        } else {
          ctx.fillStyle = '#94A3B8'; ctx.font = `600 18px ${F}`; ctx.textAlign = 'center';
          ctx.fillText('No sky sketch yet', x + P + innerW / 2, cy + artH / 2 + 6); ctx.textAlign = 'left';
        }
        cy += artH + 16;

        // Three journal boxes share the remaining height
        const boxes = [
          { title: "👀 What's Happening Outside?", text: day.outside, bg: '#F0F9FF', bd: '#BAE6FD' },
          { title: "☁️ What's Up with the Sky?", text: day.sky, bg: '#FFFBEB', bd: '#FDE68A' },
          { title: '💛 Weather and Me', text: day.me, bg: '#FAF5FF', bd: '#E9D5FF' }
        ];
        const boxGap = 12, boxH = (y + cardH - P - cy - 2 * boxGap) / 3;
        boxes.forEach(b => {
          ctx.fillStyle = b.bg; exRoundRect(ctx, x + P, cy, innerW, boxH, 14); ctx.fill();
          ctx.strokeStyle = b.bd; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = '#2E2773'; ctx.font = `700 17px ${F}`;
          ctx.fillText(b.title, x + P + 12, cy + 26);
          ctx.fillStyle = '#1E1B4B'; ctx.font = `22px ${H}`;
          const lineH = 26, maxLines = Math.max(1, Math.floor((boxH - 44) / lineH));
          const lines = (b.text || '').trim() ? exWrap(ctx, b.text, innerW - 24, maxLines) : ['—'];
          lines.forEach((ln, i) => ctx.fillText(ln, x + P + 12, cy + 56 + i * lineH));
          cy += boxH + boxGap;
        });
      }

      // Footer line
      ctx.fillStyle = '#64748B'; ctx.font = `600 17px ${F}`;
      ctx.fillText('Ulipsu • Inkspiration: The Fundamentals of Journaling • Weathering Thoughts project', M, EXPORT_H - 30);
      ctx.textAlign = 'right';
      ctx.fillText(new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }), EXPORT_W - M, EXPORT_H - 30);
      ctx.textAlign = 'left';
      return cv;
    }

    // Minimal one-page PDF with the page picture as a JPEG.
    function buildPdfFromJpeg(jpegBytes, imgW, imgH) {
      const enc = new TextEncoder();
      const parts = [];
      const offsets = [];
      let length = 0;
      const push = (chunk) => { const b = typeof chunk === 'string' ? enc.encode(chunk) : chunk; parts.push(b); length += b.length; };
      const pageW = 842, pageH = 595;
      const content = `q ${pageW} 0 0 ${pageH} 0 0 cm /Im0 Do Q`;
      push('%PDF-1.4\n%âãÏÓ\n');
      const obj = (n, body) => { offsets[n] = length; push(`${n} 0 obj\n${body}\nendobj\n`); };
      obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
      obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
      obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
      offsets[4] = length;
      push(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`);
      push(jpegBytes);
      push('\nendstream\nendobj\n');
      obj(5, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
      obj(6, '<< /Title (Weathering Thoughts - 4-Day Weather Journal) /Producer (Ulipsu L1LC01) >>');
      const xref = length;
      let x = 'xref\n0 7\n0000000000 65535 f \n';
      for (let i = 1; i <= 6; i++) x += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
      push(x + `trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
      const out = new Uint8Array(length);
      let pos = 0;
      parts.forEach(b => { out.set(b, pos); pos += b.length; });
      return new Blob([out], { type: 'application/pdf' });
    }

    function dataUrlToBytes(dataUrl) {
      const bin = atob(dataUrl.split(',')[1]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return bytes;
    }

    function exportFileBase() {
      const name = (state.studentName || '').trim().replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '');
      return 'Weathering_Thoughts' + (name ? '_' + name : '');
    }

    // Inside the Claude artifact viewer, files must go through its downloads
    // capability. Opened anywhere else (the zip package), a normal link works.
    let exDownloadsNs;
    function exPrepareDownloads() {
      if (exDownloadsNs !== undefined || !window.claude || typeof window.claude.use !== 'function') return;
      exDownloadsNs = null;
      window.claude.use('downloads').then(ns => { exDownloadsNs = ns; }).catch(() => { exDownloadsNs = null; });
    }

    function exDownload(blob, filename) {
      if (exDownloadsNs) {
        exDownloadsNs.save({ filename, data: blob }).catch(err => {
          const code = err && err.code;
          if (code === 'declined') showToast('Download cancelled.');
          else showToast('Download is not available here. Right-click the picture to save it.');
        });
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    }

    async function openPdfExport() {
      const layer = document.getElementById('layer');
      if (!layer) return;
      exPrepareDownloads();
      playChime('tap');
      layer.innerHTML = `<div class="ivory-card p-8 text-3xl font-bold text-[#2E2773]">✨ Making your journal pages…</div>`;
      layer.hidden = false;
      let cv;
      try {
        cv = await renderPortfolioCanvas(true);
        cv.toDataURL('image/png');                 // throws if the logo tainted the canvas (file://)
      } catch (e) {
        cv = await renderPortfolioCanvas(false);
      }
      const png = cv.toDataURL('image/png');
      const jpg = cv.toDataURL('image/jpeg', 0.92);
      exportCache = { png, pdf: buildPdfFromJpeg(dataUrlToBytes(jpg), cv.width, cv.height) };
      layer.innerHTML = `
        <div class="ivory-card p-6 w-full space-y-4 border-4 border-[#2E2773]" style="max-width: 1240px;">
          <div class="flex items-center justify-between">
            <span class="px-4 py-1.5 rounded-full pill-gold font-bold text-xl">📄 My 4-Day Weather Journal</span>
            <button type="button" onclick="closeLayer()" class="px-4 py-1.5 rounded-xl bg-rose-100 text-rose-900 font-bold text-xl cursor-pointer">✕ Close</button>
          </div>
          <img src="${png}" alt="Journal page preview" class="w-full rounded-2xl border-2 border-[#E5DEC9] bg-white" style="max-height: 640px; object-fit: contain;" />
          <div class="flex items-center justify-between gap-3">
            <span class="text-base font-bold text-slate-600">Tip: if a download doesn't start, right-click the picture and choose "Save image".</span>
            <div class="flex items-center gap-3">
              <button type="button" onclick="exportPrint()" class="btn">🖨️ Print</button>
              <button type="button" onclick="exportDownloadPng()" class="btn">🖼️ Save Image</button>
              <button type="button" onclick="exportDownloadPdf()" class="btn pri">⬇ Save PDF</button>
            </div>
          </div>
        </div>`;
    }

    function exportDownloadPdf() {
      if (!exportCache) return;
      exDownload(exportCache.pdf, exportFileBase() + '.pdf');
      playChime('success');
      showToast('Your journal PDF is downloading!');
    }

    function exportDownloadPng() {
      if (!exportCache) return;
      exDownload(new Blob([dataUrlToBytes(exportCache.png)], { type: 'image/png' }), exportFileBase() + '.png');
      playChime('success');
      showToast('Your journal picture is downloading!');
    }

    function exportPrint() {
      closeLayer();
      printConsolidatedPDF();
    }

    /* ========================================================================
       10. INITIALIZATION & KEYBOARD NAVIGATION
       ======================================================================== */
    document.addEventListener('DOMContentLoaded', () => {
      scaleStage();
      loadState();
      renderDaySlides();
      initAllCanvases();
      syncStateToInputs();
      setWeatherMode('custom');

      const nameInput = document.getElementById('student-name-input');
      if (nameInput) {
        nameInput.addEventListener('input', (e) => {
          state.studentName = e.target.value;
          evaluateAll();
        });
      }

      document.addEventListener('keydown', (e) => {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea') return;
        if (e.key === 'ArrowRight') handleMainFooterAction();
        if (e.key === 'ArrowLeft') prevSlide();
      });

      bgmInit();
      applyMuteAll();
      voInit();
      wxProbePhotos();
      goToSlide(1, { silent: true });
      evaluateAll();
    });
