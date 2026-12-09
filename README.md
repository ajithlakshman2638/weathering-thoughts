# Weathering Thoughts – The Great Holiday Adventure (L1LC01)

A browser simulation project for lower-grade learners (Level 1, Language and Communication). The learner helps Aarav plan a month-long holiday across four places in India. Along the way they read weather symbols, thermometers and weekly weather reports, choose the best travel day for each week, write one *Weathering Thoughts* journal page per trip, and pack his bag. Vihaan, Aarav's friend, is the guide.

## Learning objective
Taken from `Input/Weathering_Thoughts_Summary.docx`. Learners:
- identify weather conditions
- read dates and temperatures
- compare daily reports
- choose suitable travel dates
- illustrate the weather
- write simple journal entries and reflect on how weather affects feelings and activities

The main outcome is **structured, reflective journal writing**. The final deliverable is four completed journal entries plus a travel calendar of four places. The calendar shows each date, weather, temperature, activity and the things to carry.

## Target learner
Lower-grade learners, about ages 6–8. Every on-screen instruction is one short sentence, and Vihaan reads it aloud. Learners type in only two places: the **Weather and Me** box on each journal page (open-ended, in their own words) and their name on the certificate. The other journal parts use word tiles and stickers.

## Project overview
| # | Stage | What the learner does | Journey step |
|---|---|---|---|
| – | Intro | Meet Vihaan and Aarav; see the four places | – |
| – | Aarav's Holiday Style | Choose Adventure Seeker, Nature Lover or Water Fan | Decide |
| 1 | **Sky Mixer** | Turn four dials (sunshine, clouds, rain, wind) until a live sky matches each of 5 weather symbols | Explore |
| 2 | **Thermo Tuner** | Drag a thermometer's red line to 3 report temperatures (a live °C reading moves with it) and read how each one feels; then drag 4 days onto a cool-to-warm line | Observe |
| 3 | **Pick the Day** | For each week's 7-day report: cross out days with the wrong weather, then drop Aarav's ticket on the best day (coolest sunny, warmest cloudy, light rain not a storm, coolest windy without strong wind) | Analyse → Decide |
| 4 | **Journal Studio** | Choose a journal look, then fill one template page per trip: temperature, date, *What's Happening Outside?*, *Weather Art Studio* (stickers), *What's Up with the Sky?*, and *Weather and Me*, written freely in a text box | Create → Reflect |
| 5 | **Pack the Bag** | Put the right two items into each place’s pocket; snow boots, a winter coat and one spare sunny item stay out | Apply |
| – | Finish | Certificate with XP, and **My project**: a travel calendar plus four journal pages, printable as a PDF | – |

The four trips follow the summary:

| Week | Place | Wanted weather |
|---|---|---|
| 1 | Jaisalmer | coolest **sunny** day |
| 2 | Munnar | warmest **cloudy** day |
| 3 | Cherrapunji | the **light rain** day, not a storm |
| 4 | Rameswaram | coolest **windy** day, not strong wind |

## How each learner's project is unique
- **Holiday style** (3 options): changes Aarav's activity and the reason given for each place, the activity column of the calendar, the *Weather and Me* answers and the certificate line.
- **Journal look** (3 options: Explorer notebook, Postcard, Scrapbook): changes the look of the journal pages and of the project page.
- **Seeded weather reports**: on the brief screen each learner gets a random seed. The seed builds all four 7-day reports, so the dates and temperatures of their answers differ from a classmate's. Every seeded week is guaranteed to have:
  - exactly one correct day;
  - a decoy day with the wrong weather but a "better" temperature (for min/max weeks);
  - the answer never on day 1.

  This was tested over 5,000 seeds (20,000 weeks): no invalid week.
- **Art placement**: learners place their own weather stickers on each art box, and the positions are kept on the printed page.

Path code (shown in testing only): `S<style>-<look>-#<seed>`.

## Simulation mechanisms
- **Sky Mixer**: a layered live sky, made of the place's AI-painted scene plus CSS layers: sun, 6 clouds, rain drops, wind streaks and a storm flash.
  - Each dial has 4 levels and drives `data-*` attributes on the sky. The sky greys, sways, rains or flashes accordingly, and a "Your sky looks…" chip names the current weather (`App.classifySky`).
  - Feedback names the dial to change.
- **Thermo Tuner**: an SVG thermometer from 15 to 40 °C. Learners drag it (pointer or keyboard) or nudge it with the arrow buttons.
  - The current temperature is always on screen: a red °C tag rides beside the line, and a large "Thermometer shows" number updates on every move.
  - A "feels" word (cool, pleasant, warm, hot) updates live.
  - The warmth line takes drag or tap-then-tap.
- **Pick the Day**: seeded reports with weather icons and temperatures. Learners must cross out every wrong-weather day before the ticket unlocks. A September calendar fills in as days are chosen.
- **Journal Studio**: a page laid out like `Input/L1LC01 - Project Template.pdf`.
  - Each field has a tray of tiles or stickers. Learners drag them or tap-then-tap.
  - Feedback is per field. The art check flags clashing stickers, for example lightning on a sunny day.
  - **Weather and Me is open-ended**: a text box (up to 200 characters) where the learner writes how the weather would make them feel and why. Tappable word helpers ("I would feel", feelings, "because", the place and activity) insert at the cursor, and a live counter shows progress. Any sentence of at least 5 words is accepted; there is no single right answer, so it is never revealed or marked wrong.
  - The art box is a fixed 4:3 canvas, and stickers are sized from it. The project page and PDF use the same canvas, so each picture prints exactly as the learner arranged it.
- **Pack the Bag**: 11 items, 4 pockets with 2 slots each. Each item fits exactly one place, so there are no dead ends. Each drop is checked with a reason, for example "Sun hat shades your head from the hot sun."

## Guidance, hints and feedback
- One instruction line under the title. Vihaan's voice line opens each stage, and it can be skipped or replayed.
- Hints only appear in the footer (2–3 levels per step) with the **hint hand**, which points at the exact control. The thermometer hand points at the exact scale mark.
- After a wrong try, feedback says what to change. After **3 wrong tries** the answer is revealed (shown with a dashed outline) and the learner continues. Points: full, 60 % or 30 %, depending on the number of wrong tries.
- Every stage ends with **Mission Passed**; Next unlocks 2 s later.
- Total available: **496 XP**.

## Type hierarchy and text roles
Unchanged from the Sample shell (`css/style.css` tokens: hero 72, display 44, h1 32, h2 26, h3 20, lead 18, body 16, small 14, caption 12; Baloo 2 headings, Nunito body).

| Role | Font | Colour |
|---|---|---|
| Title | Baloo 2 | purple |
| Question | Baloo 2 + orange "?" badge | teal |
| Instruction | Nunito 800 + orange dot | ink |
| CTA | Baloo 2 on button | white on purple / ink on orange |
| Feedback | Nunito 800 | green / red |
| Hint | Nunito 700 italic | brown on yellow |
| Label | Nunito 800 capitals | grey-purple |

## Simulation-to-instruction ratio
For a first run of about 30 minutes:

| Part | Est. time | Type |
|---|---|---|
| Intro (5 short voice lines) | ~1 min | Instruction |
| Task lines, hints and feedback read while working | ~2 min | Instruction |
| Holiday style + journal look choices | ~1.5 min | Learner choice |
| Sky Mixer, Thermo Tuner, Pick the Day, Journal Studio, Pack the Bag, project page | ~25.5 min | Simulation |

The result is about **90 % simulation / 10 % instruction** (85 / 15 if the two choice screens are counted as instruction). Counted by actions, the hand-guided test run took 142 learner actions, and only the 6 voice-line screens are instruction.

## Technical architecture
- Plain HTML5, CSS3 and JavaScript. There are no frameworks, no build step and no network requests. Classic scripts are used, so it runs from `file://` and offline. The 1280 × 720 stage scales to fit the window.
- `simulation.js` holds the people, art paths, weather kinds, trips, seeded reports and the live sky (no scoring). `assessment.js` holds every check and completion rule. `path.js` holds the brief, the journal-look question and the seed. Each `activities/*.js` file is one stage controller.
- **Privacy**: progress is saved only in this browser's `localStorage` (key `ulipsu_L1LC01_weather_v1`). The learner's Weather and Me sentences and the optional certificate name stay local and are shown as plain text (never as HTML), and Restart (two clicks within 3 s) or clearing site data removes it. Nothing is sent anywhere.

### File structure
```
Output/
├── index.html · README.md · narration.js (Vihaan's lines) · project.json · .nojekyll
├── vo/            (recorded clips <clip id>.mp3 – empty; Vihaan uses the browser voice until clips exist)
├── css/  style.css · components.css · animations.css · responsive.css
├── js/   state · simulation · path · assessment · progress · hints · narrator · navigation · main
│   └── activities/  intro · decide · sky · thermo · picker · journal · pack · done
└── Assets/
    ├── Logo/ulipsu-logo.svg · Fonts/ (Baloo 2, Nunito, OFL)
    ├── Images/Characters/ vihaan-half.webp · aarav-half.webp
    ├── Images/Scenes/ intro · jaisalmer · munnar · cherrapunji · rameswaram
    ├── Images/Objects/ 24 pack items and journal stickers
    └── Icons/ 7 weather symbols + thermometer   (Animations/ Audio/ Simulation/ Videos/ are empty)
```

## How to launch
Open `Output/index.html` in a browser, or serve the folder with `npx http-server Output -p 8732` and open http://localhost:8732.

## Supported devices
Current Chrome, Edge, Firefox and Safari on desktop, laptop, tablet and classroom displays (mouse, touch, keyboard). Phones work in landscape; in portrait they show a rotate message.

## Assets (Codex) and Higgsfield
- **All artwork was generated with the Codex CLI** (`codex exec`, image generation) in one shared style: flat 2D children's-book illustration with bold outlines, no text. There were 9 generations:
  - the characters;
  - 5 scenes;
  - 3 grid sheets: weather symbols, pack items, stickers.
- The sheets were cut with `sharp`:
  - Faint halo pixels were cleared.
  - Slivers from neighbouring cells were removed.
  - Each picture was trimmed and saved as WebP.

  The images total about 1.4 MB.
- **Every scene is shown whole.** Scenes are 3:2. The Sky Mixer view, the Thermo cards and the Pick the Day header are all shaped 3:2, and the intro shows the full picture over a blurred copy of itself. A crop audit measures how much of every on-screen picture is visible: all content pictures show 100%. The one exception is the Sky Mixer scene during its wind sway animation, which zooms the scene 3% so its edges stay hidden. The generation and cutting scripts live outside the Output folder (`_work/`). No learner data went into any prompt.
- **Higgsfield was not used.** No working Higgsfield generation tool was available, and Codex covered every asset.
- Sounds are short Web Audio tones. Vihaan's voice is the browser's speech synthesis until recorded clips are added to `vo/` (see `narration.js`).

## Testing and validation
All tests were run in Chromium (the Claude browser pane and headless Chrome via puppeteer-core):
- **Full hand-only play-through**, from a clean start to the certificate and project page. Only the hint hand's targets were used. Result: 142–143 actions, every stage completed, 496 / 496 XP. It was run several times over http and once from `file://`.
- **No console errors**. The only failed requests over `file://` are the 7 voice clips not yet recorded (`vo/*.mp3`); the browser voice is used instead.
- **No requests left localhost** (http) or the local disk (`file://`).
- **Layout audit** on every screen at 1280 × 720:
  - task line present;
  - hints present;
  - hint-hand target visible;
  - no text overflow;
  - nothing outside the stage;
  - no broken images.

  Final run: no problems.
- **Wrong answers**: 3 wrong tries reveal the answer, the reveal text reads naturally, and Next continues.
- **Restart**: the first click arms it, and a second click within 3 s clears all progress (stage, XP, seed).
- **Seeded reports**: 5,000 seeds and 20,000 weeks gave 0 invalid weeks and 0 answers on day 1.
- **Print**:
  - the certificate prints as one A4 landscape page;
  - the project page prints as 5 A4 pages (calendar plus 4 journal pages);
  - there are no links in the PDF.
- All JS passes `node --check`.
- **Writing box**: real keystrokes plus a word-helper tap keep the cursor in the box. The word counter updates live, Check page unlocks at 5 words, and the text appears on the project page and in the PDF.
- **Live temperature**: the °C tag and the large reading follow dragging, the arrow buttons and the keyboard.

**Not tested:** real touch devices, Safari, Firefox, screen readers, or a printer (PDF only).

## Known limitations
- No recorded voice clips yet, so the browser voice depends on the device.
- Weather and Me is free writing, so it is only checked for length (at least 5 words), not for meaning. A teacher reviews it on the printed page. Free typing in the journal is an exception to the skill's no-typing rule, made at the client's request.
- The calendar is fixed to September 2027 so dates and weekdays line up.

## Assumptions
- All weather values are simulated for learning, not real forecasts. The summary's example dates (5, 10, 18, 24 Sep) are replaced by seeded dates so each learner's journal is different. The same rules apply.
- "Strong wind" and "storm" are separate weather kinds, so Rameswaram and Cherrapunji have real decoys.
- Vihaan is the guide and Aarav the traveller, as in the summary.

## Missing or conflicting source items
- The skill file referred to a bundle (engine, scripts, references, uniqueness registry, `browser_audit.js`, `check_project.js`) that was not provided. The shell (top bar, footer, hints, Mission Passed, certificate, print) was taken unchanged from `Sample/` (L1MA09), and equivalent audit scripts were written for testing.
- The storyboard (`L1LC01 - SB.docx`) and the summary differ in places. The summary's objective, four-destination plan and journal template were followed, as agreed.
- Earlier L1LC01 weather builds exist in other folders. They were not reused.
