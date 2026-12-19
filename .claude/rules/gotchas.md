# engx gotchas

timestamp: 2026-12-19

The lessons for work on engx, one per table row, with the columns and counting rules of `~/Projects/.claude/rules/rsi/gotchas.md`. The rows moved here from the workspace gotchas on 2026-12-19 and keep their `L` ids. A row shared with other books keeps its id in each.

## Checks

| Id | Trigger | Rule | Why | Hits | LastHit |
| --- | --- | --- | --- | --- | --- |
| L198 | Writing a book or site script step that reads the pages (a new `check:*`, `glossary`, a new book's `package.json`) | list them with `find docs -name '*.md' \| sort \| xargs …` (`-print0 \| sort -z \| xargs -0` for a NUL list), never `git ls-files 'docs/*.md'`; a step that still crashes `ENOENT` on a `D` page → switch it to `find` | `git ls-files` names a page deleted in the working tree and skips an untracked one: it crashed four or five steps on each page move (almaat `09-aton-notation.md`, `08-science-branches`, `050-knowledge.md`) and hid `Monoid`, `Lattice` and `AbelianGroup` of an untracked `04-algebras.md`; on 2026-12-17 almaat, gumanitarium, engx, englang and taalmoed moved to `find` | 11 | 2026-12-17 |
| L200 | Porting a book feature that reads the docs' text (a glossary, an index, a term check) to another book | before calling it done, print a few known terms through it (`jq '.["Set *(Sito)*"]' www/glossary.json`) and click them in the browser; never trust the total count | each book writes terms its own way: almaat's `Set *(Sito)*`, `Array<X>` gave 524 glossary terms but no labels, so `Set` stayed plain until a Chromium check; `labelsOf` then learned to read through the markup | 1 | 2026-12-16 |
