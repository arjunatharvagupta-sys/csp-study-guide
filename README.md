# AP CSP — Field Guide

> The whole AP Computer Science Principles course on one page: five Big Ideas, thirty-five topics, the exam weightings, and a practice bank that explains *why* an answer is right.

It's a static site — plain HTML, CSS and JavaScript — so it runs straight from a browser tab, with no build step, no dependencies and no server.

Built as a study companion rather than a textbook. Every topic mirrors the structure of the official College Board Course and Exam Description, so you can work through it in the same order your class does — and every practice question teaches the reasoning, not just the letter.

## What's in it

| Piece | Count | Where |
|---|---|---|
| Big Ideas | 5 | `curriculum.js`, `curriculum-b3.js` |
| Numbered topics | 35 (1.1 – 5.6) | same |
| Practice questions | 105 | `questions-a.js` … `questions-d.js` |
| Glossary terms | 94 | `app.js` |
| Exam weightings | per Big Idea | `curriculum.js` |

Topics carry the official exam weighting and a note on how that Big Idea shows up in the **Create performance task**, because that's where most of the marks actually are.

## Run it

Download or clone the repo and open the guide:

```bash
open index.html
```

Or serve it if you want a clean URL:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

### `preview.html`

A single self-contained file (~310 KB) with every script and stylesheet inlined — the version to send to someone, drop in a folder, or open on a machine with no other files. `index.html` is the one to edit; `preview.html` is the bundled copy.

## How to study with it

1. **Start with the Big Idea you're weakest on**, not topic 1.1. Each one opens with its weighting so you can spend effort where the points are.
2. **Read the topic, then answer its questions.** The bank is grouped by topic, three per topic, single- and multiple-select mixed the way the exam mixes them.
3. **Read the explanation even when you're right.** Every item explains the reasoning and, where relevant, why the tempting wrong answer is wrong.
4. **Use the glossary as a final pass.** Ninety-four terms is roughly the vocabulary the exam assumes you can define without prompting.

Question types:

- **Single-select** — one correct answer of four.
- **Multiple-select** — exactly two of four, and the UI tells you when you've picked the right *number* of choices before you submit.

## File map

| File | What it is |
|---|---|
| `index.html` | The app shell — loads the data files and `app.js` |
| `curriculum.js` | Big Ideas and their topics: summaries, sections, bullets, exam notes |
| `curriculum-b3.js` | The remainder of the knowledge base, split so no single file gets unwieldy |
| `questions-a.js` … `questions-d.js` | The practice bank, 105 items with explanations |
| `app.js` | Routing, rendering, the glossary (94 terms), question scoring |
| `styles.css` | The whole design system |
| `preview.html` | Self-contained bundle for sharing |

Content is plain data: a topic is an object with `id`, `code`, `title`, `summary` and `sections`; a question is `{topic, prompt, choices, correct, multiSelect, explanation}`. Adding a topic or a question never touches the rendering code.

## Notes on accuracy

- Topic numbering, Big Idea names and weightings follow the College Board CED. Where the CED is ambiguous, the guide says so rather than inventing a rule.
- This is an independent study aid. It is **not** affiliated with or endorsed by the College Board, and it is not a substitute for the official CED.
- The Create performance task requirements have changed between exam years — check the current year's CED before relying on any task-specific note here.

## License

Personal study project, shared freely for other students. AP and College Board are trademarks of the College Board.
