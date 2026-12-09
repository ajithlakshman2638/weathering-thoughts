Ulipsu L1LC01 - Weathering Thoughts (V2)
========================================
An 8-slide kids lesson: a 4-day weather journal where students observe the
sky, sketch it, and write about their feelings and plans.

HOW TO OPEN
-----------
1. Unzip the folder anywhere.
2. Double-click index.html. It opens in any modern browser (Chrome, Edge,
   Firefox, Safari). No install, no server and no internet connection needed.
3. Best viewed in landscape. The 1920x1080 stage scales to fit the window.
   Use the browser's full screen (F11) for class display.

Optional local server (if your browser blocks local files):
   python -m http.server 8000     then open http://localhost:8000

Student work is saved in the browser (localStorage) on that computer.
"Save PDF" (slide 8) shows a preview of the 4-day journal page with
three choices: Save PDF (downloads a one-page A4 PDF), Save Image (PNG)
or Print. Word Check and the portfolio unlock once every part of all
4 days has been tried.
Note: opened straight from a folder (file://), the PDF shows the text
"ulipsu" instead of the logo picture, because browsers block reading
local images into a download. From a web server, the logo picture is used.

FOLDERS
-------
index.html          Page structure (all 8 slides).
css/styles.css      Lesson styles (colours, layout, animations, print).
css/tailwind.css    Tailwind CSS v3.4, prebuilt and minified (replaces the
                    Tailwind CDN script, so the page works offline).
css/fonts.css       @font-face rules for the local fonts.
fonts/              Fredoka (500/600/700) and Patrick Hand, .woff2, from
                    Google Fonts (SIL Open Font License).
js/app.js           All behaviour: slides, canvas drawing, checklists,
                    saving, sounds, print sheet.
images/             Ulipsu logo and favicon.
images/weather/     Full-screen weather photos (sunny, cloudy, rainy, windy).
audio/              Voice-over: VO_SCRIPT.txt lists every line and the MP3 name
                    it expects. Drop recorded MP3s here; until then the
                    browser's built-in voice reads the lines.

VOICE GUIDE
-----------
A guide strip in the footer shows and speaks short instructions.
- On open, the welcome voice (audio/vo_01_welcome.mp3) and the music
  (BGM.mp3) start automatically where the browser allows it. Slide 1 is
  locked while the welcome plays; when it ends, the hand appears on
  "Let's Start". If the browser blocks sound on open, the first tap
  anywhere starts it (the tap does not press any button).
  True autoplay with no tap: Chrome/Edge started with
  --autoplay-policy=no-user-gesture-required (kiosk/classroom PCs), sound
  allowed for the site in browser settings, or an LMS that allows it.
- Header "Sound On / Muted" button mutes and unmutes everything (voice,
  music and click sounds). The choice is remembered.
- Full-screen Weather Window: when a day opens, its weather photo
  (images/weather/: sunny, cloudy, rainy, windy) fills the screen. The
  student taps the weather they see (a wrong pick shakes and gives a hint;
  after 2 wrong picks the right one glows), sets the temperature with
  - / + or by typing, and taps Next. The window then shrinks into the small
  Weather Window and the drawing step starts. "Big view" on the small
  window opens it again. Without a photo the drawn scene is shown. See
  images/weather/README.txt for the photo names and sizes.
- Day slides: each part (weather, drawing, then the 3 writing boxes) has
  its own instruction. While it plays the page is locked. When it ends,
  that part unlocks and glows. The footer Next button (it reads
  "Done" on the last part) moves on to the next part.
- Bridge words unlock only while a writing box is the current part.
- "Fill Day Sample" unlocks only after all five parts are done.
- No answer checking: a day counts as done once every part has been
  tried (sketch + all 3 boxes). The habit checklist is feedback only.
- Guide buttons: Hear Again, Skip (while speaking), Voice On/Off.
- The header Sound button still controls the click and chime sounds only.

EDITING NOTES
-------------
If you add new Tailwind classes to index.html or js/app.js, rebuild
css/tailwind.css (Node.js needed), from this folder:
   npx tailwindcss@3 -i tw-input.css -o css/tailwind.css --minify --content "./index.html,./js/app.js"
where tw-input.css contains:
   @tailwind base; @tailwind components; @tailwind utilities;
Classes already used on the page need no rebuild.
