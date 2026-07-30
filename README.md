# Muad'Dib's Way

A practical reparsing of Frank Herbert's first four Dune novels — Dune (1965), Dune Messiah (1969), Children of Dune (1976), and God Emperor of Dune (1981) — one chapter per book, each in three reading registers (plain / standard / academic), two essays, a glossary, steelmanned objections, contemporary applications, a full-text search, and an alignment reader.

Forked from [Pedagogy Unbound](https://pedagogy.neintruths.com)'s reparsing template — see that repo's `TEMPLATE.md` for the engine/content schema this site is built on. Built using the `reading-guide` Claude Code skill.

## Structure

- `react-app/` — the canonical source:
  - `index.html` — the `<x-dc>` template + inline `Component extends DCLogic` logic (routing, search index, register/light state). Unmodified from the template — book-agnostic.
  - `support.js` — the `dc-runtime`. Generated output — don't hand-edit.
  - `content/book.js` — site-level config: title, hero copy, front-matter walkthrough, citation strings.
  - `content/core.js` — the glossary and four chapters, one per novel, each with a codification plate, sections in three registers, application cases, and objections.
  - `content/apparatus.js` — two essays (on Herbert's anti-heroic intent and its reception, and on the Golden Path as a utilitarian argument) plus four articles: where to start, a Herbert timeline, reception and afterlives, and a shelf of public-domain texts making an overlapping case.
  - `content/expand.js` — upgrades every chapter's bare objections into full steelman exchanges.

## Running it locally

```bash
cd react-app && python3 -m http.server 8000
```

Open `http://localhost:8000/`.

## Origin

Content authored for this site; not reproduced from Herbert's text beyond short phrases quoted for identification. Forked from the Pedagogy Unbound reparsing template — see `TEMPLATE.md` in that repo for the schema and fork checklist this site follows.
