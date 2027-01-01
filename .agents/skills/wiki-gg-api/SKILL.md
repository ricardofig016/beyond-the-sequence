---
name: wiki-gg-api
description: Research Lord of the Mysteries lore, recipes, references and artwork on the maintained English wiki.
---

# wiki.gg API

Run the bundled script from the repository root. It handles API access without a browser or login. Make every wiki request through it (or import its `Wiki` class), because Cloudflare blocks direct PowerShell requests.

```powershell
uv run .agents/skills/wiki-gg-api/wiki.py search "potion formula"
uv run .agents/skills/wiki-gg-api/wiki.py search "sacred emblem" --files
uv run .agents/skills/wiki-gg-api/wiki.py sections "Moon Pathway/Advancement"
uv run .agents/skills/wiki-gg-api/wiki.py read "Moon Pathway/Advancement" --section "Sequence 9: Apothecary"
uv run .agents/skills/wiki-gg-api/wiki.py read "Moon Pathway" "Sun Pathway" --wikitext
uv run .agents/skills/wiki-gg-api/wiki.py files "Cropped Images"
uv run .agents/skills/wiki-gg-api/wiki.py image "Adam Official Crop.png" --usage --download "$env:TEMP/lotm"
```

- `read` returns the rendered article as text, including every tab and footnote. Omit `--section` for the whole article, or pass an index or exact heading from `sections`. Multiple pages are separated by `===== Title =====` lines.
- `--wikitext` is best for inline citations and infobox filenames, but misses generated content such as potion formulas. Infobox values can span several lines, so read up to the next field. `--html` returns the rendered markup.
- `search` and `sections` print one line per result. `files` and `image` return JSON.
- `image` accepts multiple filenames. `--download DIR` saves the originals, and `--usage` adds each file's categories and the pages using it.
- To find related artwork, check a known file's categories with `image --usage`, then list the category with `files`.
- If sandbox networking fails, retry the script through permitted network escalation.

## Research

- Inspect all relevant rendered tabs, including formulas, rituals and backlash. Resolve footnotes from the full article when necessary.
- Cite the relevant wiki article or section and record the cited underlying source when available.
- Distinguish genuinely undocumented details from research that is still pending.
