---
name: fandom-api
description: Research Lord of the Mysteries lore, recipes, references and other wiki content through the public Fandom MediaWiki API.
---

# Fandom API

Use the public endpoint `https://lordofthemysteries.fandom.com/api.php`. Request JSON with `format=json&formatversion=2`. It requires no account for public read requests.

## Find and read articles

- Discover unknown titles with `action=query&list=search&srsearch=<query>`.
- Read rendered content with `action=parse&page=<title>&prop=text&redirects=1`. Read `parse.text` as HTML.
- For long articles, request `prop=sections` first, then `prop=text&section=<index>` using the returned numeric section index.
- Use `prop=wikitext` for source markup when needed. Advancement pages use Lua-generated tabs, so the raw section may contain only an invocation. Rendered HTML expands the formula, ritual and backlash tabs even when the browser displays only the overview. Inspect every relevant tab and its citations.
- Resolve footnotes from the article's references, using the full rendered page if sections do not include them. Follow relevant linked articles when necessary.

For example, retrieve the Apothecary advancement section in PowerShell:

```powershell
$api = 'https://lordofthemysteries.fandom.com/api.php'
$page = [uri]::EscapeDataString('Moon Pathway/Advancement')
$sections = Invoke-RestMethod -Uri "${api}?action=parse&page=$page&prop=sections&format=json&formatversion=2" -TimeoutSec 30
$section = $sections.parse.sections | Where-Object line -eq 'Sequence 9: Apothecary'
$result = Invoke-RestMethod -Uri "${api}?action=parse&page=$page&section=$($section.index)&prop=text&format=json&formatversion=2" -TimeoutSec 30
$result.parse.text
```

## Complete the research

- Check HTTP and JSON API errors, missing pages and continuation tokens. If sandbox networking fails, retry the public read request through the permitted network escalation mechanism. If the API remains unavailable, use the same wiki in the browser.
- Cite the relevant wiki article or section and record the cited underlying source when available.
- For item records, inspect the complete relevant source before considering the record finished. Distinguish genuinely undocumented details from research that is still pending.
