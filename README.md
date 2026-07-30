# Muad'Dib's Way

A practical reparsing of Frank Herbert's first four Dune novels — Dune (1965), Dune Messiah (1969), Children of Dune (1976), and God Emperor of Dune (1981) — one chapter per book, each in three reading registers (plain / standard / academic), two essays, a glossary, steelmanned objections, contemporary applications, a full-text search, and an alignment reader.

Live at **https://arrakis.neintruths.com**.

Forked from [Pedagogy Unbound](https://pedagogy.neintruths.com)'s reparsing template — see that repo's `TEMPLATE.md` for the engine/content schema this site is built on. Built and deployed end-to-end using the `reading-guide` Claude Code skill.

## Structure

- `react-app/` — the canonical source, and what local dev runs against:
  - `index.html` — the `<x-dc>` template + inline `Component extends DCLogic` logic (routing, search index, register/light state). Unmodified from the template — book-agnostic.
  - `support.js` — the `dc-runtime`. Generated output — don't hand-edit.
  - `content/book.js` — site-level config: title, hero copy, front-matter walkthrough, citation strings.
  - `content/core.js` — the glossary and four chapters, one per novel, each with a codification plate, sections in three registers, application cases, and objections.
  - `content/apparatus.js` — two essays (on Herbert's anti-heroic intent and its reception, and on the Golden Path as a utilitarian argument) plus four articles: where to start, a Herbert timeline, reception and afterlives, and a shelf of public-domain texts making an overlapping case.
  - `content/expand.js` — upgrades every chapter's bare objections into full steelman exchanges.
- `wp-theme/muaddibs-way/` — a minimal WordPress passthrough theme that serves `react-app/` on the `wp-multisite` network at `arrakis.neintruths.com`, built by the `reading-guide` skill's `make-wp-theme.py`:
  - `index.php` streams `index.html` verbatim for every request — there's only one template.
  - `support.js` and `content/*.js` are copied in and referenced by **absolute theme URL** (`/wp-content/themes/muaddibs-way/...`), served directly by Apache rather than routed through PHP.

## Running it locally

```bash
cd react-app && python3 -m http.server 8000
```

Open `http://localhost:8000/`.

## Updating the live site

1. Edit content in `react-app/content/*.js` (or the template/logic in `react-app/index.html`).
2. Test locally (above), and re-verify structurally:
   ```bash
   node ~/.claude/skills/reading-guide/assets/scripts/verify-content.mjs react-app
   ```
3. Rebuild and ship the theme:
   ```bash
   python3 ~/.claude/skills/reading-guide/assets/scripts/make-wp-theme.py \
     --react-app react-app --out wp-theme \
     --slug muaddibs-way --title "Muad'Dib's Way" \
     --repo-url https://github.com/irgendjemandkeinkorper/muaddibs-way
   scp wp-theme/muaddibs-way.zip hetzner:/tmp/
   ssh hetzner "sudo -u www-data wp --path=/var/www/neintruths.com theme install --force /tmp/muaddibs-way.zip"
   curl -sI https://arrakis.neintruths.com | head -1
   ```

The subsite itself was created once via the `wp-multisite` network's `site-ops` GitHub Action
(`gh workflow run site-ops.yml --repo irgendjemandkeinkorper/wp-multisite-admin-dashboard -f action=create -f slug=arrakis -f title="Muad'Dib's Way"`)
and the theme activated on it specifically with
`wp --url=https://arrakis.neintruths.com theme activate muaddibs-way` — see that repo's
`LAUNCH-SITES.md` for the wider network.

## Origin

Content authored for this site; not reproduced from Herbert's text beyond short phrases quoted for identification. Forked from the Pedagogy Unbound reparsing template — see `TEMPLATE.md` in that repo for the schema and fork checklist this site follows.
