# ChemPrep – IGCSE Chemistry 0620

An interactive, free revision website for the **Cambridge IGCSE Chemistry (0620)** syllabus for 2026–2028.

Live site: https://ahsanfarooqui.github.io/ChemPrep/

## Features
- **Theory for all 12 syllabus topics**, organised by syllabus section numbers, with Supplement (Extended) content clearly marked.
- **37 interactive widgets**: particle and diffusion simulations, electron-shell builder, Mr / mole / empirical-formula calculators, electrolysis predictor, reaction-pathway and bond-energy tools, rate-of-reaction lab, Le Chatelier predictor, pH slider, solubility grid, salt-preparation planner, blast furnace, fractional distillation column, polymer builder, virtual titration, chromatogram reader, mystery-ion lab, flame tests and more.
- **Past-paper question bank (2020 to June 2026, newest first)**, sorted by syllabus topic:
  - **Paper 2** (Extended MCQ): 1,782 questions with instant answers from the published mark schemes. 145 are retyped as text with explanations; the rest are shown as images of the original paper.
  - **Paper 4** (Theory): 282 structured questions with the official mark scheme shown underneath and a self-marking box.
  - **Paper 6** (Alternative to Practical): 184 structured questions with mark schemes.
  - Filters by year, session and topic; every question links to its original question paper and mark scheme.
  - Questions from 2020–2022 (previous syllabus) that test content no longer in the syllabus were removed (Paper 2) or flagged (Papers 4 and 6).
- **Mixed quizzes and mock tests**, **flashcards**, **written exam-style questions with model answers**, a **syllabus checklist**, and a **past-paper index** (2016–2026).
- **Interactive periodic table** popup (button, floating button, or press **P**) with Cambridge data-sheet relative atomic masses.
- Progress is saved in the browser. Light and dark mode. Works on phones.

## Development
Plain HTML, CSS and JavaScript, with no build step. Serve the folder locally, e.g. `python -m http.server`, and open http://localhost:8000.

| File | Purpose |
| --- | --- |
| `js/content1.js`, `js/content2.js` | Theory, topics 1–6 and 7–12 |
| `js/questions.js` | Retyped MCQs with explanations, and written questions |
| `js/bank-p2.js`, `js/bank-p46.js` | Past-paper question index (topic tags, answers, marks, image sizes) |
| `img/p2`, `img/p4`, `img/p6` | Question and mark-scheme crops from the past-paper PDFs |
| `js/syllabus.js` | Learning-outcome checklist |
| `js/widgets.js` | Interactive widgets |
| `js/elements.js` | Periodic table data |
| `js/app.js` | Routing, pages, quizzes, periodic table |

## Disclaimer
Not affiliated with or endorsed by Cambridge University Press & Assessment. Past-paper questions and mark schemes are © UCLES / Cambridge University Press & Assessment and are reproduced for non-commercial revision, with links to their source. The past-paper PDFs were obtained from [bestexamhelp.com](https://bestexamhelp.com/exam/cambridge-igcse/chemistry-0620/index.php). Many thanks to Cambridge and to bestexamhelp.com.
