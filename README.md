# Blind 75 in animated lessons

The 75 classic coding-interview problems of the Blind 75 list, one animated lesson each. A lesson is a diagram you
step through: array cells light up, pointers move and the answer builds up, while the solution's code sits next to
it in Python, TypeScript, JavaScript or Java with the lines that step runs highlighted. A short quiz closes it.

Live at https://cfarfan.github.io/blind75-lessons/. The engine is the one behind
[fde-roadmap-lessons](https://github.com/cfarfan/fde-roadmap-lessons), plus a code panel and compact `cell` nodes.

| Course | Folder | Based on |
|---|---|---|
| Blind 75 | `courses/blind75/` | the [Blind 75 problem list](https://leetcode.com/problem-list/oizxjoit/), grouped into 13 patterns |

## Run it

Open `index.html` in a browser. There is no build step and no server, and it works offline
(only the "Go deeper" and reading-list links go online). `index.html?course=<id>` opens a given course;
without it the first course in `courses/index.js` opens.

```sh
xdg-open index.html            # or: python3 -m http.server and visit http://localhost:8000
```

- **Home:** the course's landing page: its steps, your progress, and a course picker once there is more than one course.
- **Sidebar:** the course's steps; the current step expands to its lessons. `/` searches.
- **Lesson:** `←` / `→` or Back / Next; the ↻ button replays the animation; the bars jump to a step.
- **Step pages:** the full reading list for that step, with checkboxes to track what you've read.
- **Themes:** `Alt+T` cycles light, dark, citrus, bubblegum, synthwave, volt and 8-bit (`Alt+Shift+T` goes back).
- **Progress** is saved in the browser's localStorage, per course. Theme and language are shared by all courses.

## Layout

```
index.html, app.js, styles.css   the engine (vanilla JS, SVG diagrams, hash routing)
layout.js                        node text layout, shared by the app and the validator
themes.css                       color themes
landing.css                      the home page (#/): hero, step cards, how-it-works; landing colors per theme
assets/pixel-font.css            "Field Pixel", the 8-bit theme's font, embedded (built by scripts/make_pixel_font.py)
icons.js                         the icon set and the rules that pick an icon for each node
i18n/core.js                     picks the course and language, loads the course, overlays translations
i18n/ui.js                       interface strings shared by every course
courses/index.js                 the site name and the list of courses
courses/<id>/course.js           course settings: number of lesson files, translations, landing picture, step icons
courses/<id>/ui.js               the course's own text: tab title, sidebar subtitle, landing copy
courses/<id>/roadmap.js          steps, phases, intros and reading lists
courses/<id>/lessons/stepNN.js   lessons for step NN (schema in CONTENT.md)
courses/<id>/i18n/<lang>/        translated roadmap and lessons
scripts/validate.js              check lesson files (references, bounds, overlaps, quiz answers), every course
scripts/i18n.js                  print English source for translators; check translations
scripts/shot.sh                  headless-Chromium screenshot of any route, prints console errors
scripts/shots.mjs                many screenshots (every step of given lessons) with one headless Chromium
```

## Adding or editing lessons

See [CONTENT.md](CONTENT.md) for the lesson schema, the style guide and how to add a course, then:

```sh
node scripts/validate.js                       # every course; or: node scripts/validate.js blind75
node scripts/shots.mjs /tmp/shots two-sum         # every step of a lesson, one browser
```

## Credits

The problem selection is the Blind 75 list, first shared on Blind by Yangshun Tay, as kept on
[LeetCode](https://leetcode.com/problem-list/oizxjoit/). The problems and their statements belong to LeetCode;
lessons only describe each problem briefly and link to it. The step intros, lesson text, diagrams and solution code
in `courses/blind75/` are original to this repository.
