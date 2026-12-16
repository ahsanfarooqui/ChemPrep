# ChemPrep – IGCSE Chemistry 0620

An interactive, free revision website for the **Cambridge IGCSE Chemistry (0620)** syllabus for 2026–2028.

Live site: https://ahsanfarooqui.github.io/ChemPrep/

## Features
- **Theory for all 12 syllabus topics**, organised by syllabus section numbers, with Supplement (Extended) content clearly marked.
- **37 interactive widgets**: particle and diffusion simulations, electron-shell builder, Mr / mole / empirical-formula calculators, electrolysis predictor, reaction-pathway and bond-energy tools, rate-of-reaction lab, Le Chatelier predictor, pH slider, solubility grid, salt-preparation planner, blast furnace, fractional distillation column, polymer builder, virtual titration, chromatogram reader, mystery-ion lab, flame tests and more.
- **Past-paper practice**: Paper 2 (Extended) multiple-choice questions from 2023–2025, tagged by topic, with answers from the published mark schemes and links to the original papers.
- **Mixed quizzes and mock tests**, **flashcards**, **written exam-style questions with model answers**, a **syllabus checklist**, and a **past-paper index** (2016–2026).
- **Interactive periodic table** popup (button, floating button, or press **P**) with Cambridge data-sheet relative atomic masses.
- Progress is saved in the browser. Light and dark mode. Works on phones.

## Development
Plain HTML, CSS and JavaScript, with no build step. Serve the folder locally, e.g. `python -m http.server`, and open http://localhost:8000.

| File | Purpose |
| --- | --- |
| `js/content1.js`, `js/content2.js` | Theory, topics 1–6 and 7–12 |
| `js/questions.js` | MCQ bank and written questions |
| `js/syllabus.js` | Learning-outcome checklist |
| `js/widgets.js` | Interactive widgets |
| `js/elements.js` | Periodic table data |
| `js/app.js` | Routing, pages, quizzes, periodic table |

## Disclaimer
Not affiliated with or endorsed by Cambridge University Press & Assessment. Past-paper questions are © UCLES / Cambridge University Press & Assessment and are reproduced for revision, with links to their source.
