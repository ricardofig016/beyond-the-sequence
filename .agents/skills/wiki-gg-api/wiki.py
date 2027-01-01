# /// script
# requires-python = ">=3.10"
# dependencies = ["mwclient==0.11.0"]
# ///

"""Read articles and file metadata from the maintained Lord of the Mysteries wiki."""

import argparse
import hashlib
import html
import json
import re
import sys
import time
from html.parser import HTMLParser
from pathlib import Path

import mwclient


class PlainText(HTMLParser):
    """Turn rendered article HTML into text, keeping list nesting, tables, tabs and footnotes."""

    VOID = {'area', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
    BLOCKS = {'blockquote', 'caption', 'dd', 'div', 'dl', 'dt', 'figcaption', 'figure', 'p', 'table', 'tr', 'ul', 'ol'}

    def __init__(self):
        super().__init__()
        self.parts = []
        self.open = []  # (tag, hidden) for every unclosed element
        self.lists = []  # next number for each open list, None for bullets
        self.cells = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = (attrs.get('class') or '').split()
        hidden = (bool(self.open) and self.open[-1][1]) or tag in ('style', 'script') or (
            'mw-editsection' in classes or attrs.get('id') == 'toc' or 'data-tab-panels-tabs' in attrs)
        if tag not in self.VOID:
            self.open.append((tag, hidden))
        if hidden:
            return
        if tag in ('ul', 'ol'):
            self.lists.append(1 if tag == 'ol' else None)
        if tag in self.BLOCKS or tag == 'br':
            self.parts.append('\n')
        if tag == 'tr':
            self.cells = 0
        elif tag in ('td', 'th'):
            if self.cells:
                self.parts.append(' | ')
            self.cells += 1
        elif re.fullmatch('h[1-6]', tag):
            self.parts.append(f'\n\n{"#" * int(tag[1])} ')
        elif tag == 'li':
            # "Or" separators are list items without a bullet.
            marker = '' if 'no-bullet' in classes else '- '
            if marker and self.lists and self.lists[-1] is not None:
                marker = f'{self.lists[-1]}. '
                self.lists[-1] += 1
            # Non-breaking spaces mark indentation apart from collapsible source whitespace.
            self.parts.append('\n' + '\xa0\xa0' * max(len(self.lists) - 1, 0) + marker)
        elif tag == 'a' and (attrs.get('href') or '').startswith('http'):
            self.parts.append(f'<{attrs["href"]}> ')
        if 'data-tab-panels-panel' in attrs and attrs.get('data-title'):
            self.parts.append(f'\n[Tab: {attrs["data-title"]}]\n')

    def handle_endtag(self, tag):
        for position in range(len(self.open) - 1, -1, -1):
            if self.open[position][0] == tag:
                hidden = self.open[position][1]
                del self.open[position:]
                break
        else:
            return
        if hidden:
            return
        if tag in ('ul', 'ol') and self.lists:
            self.lists.pop()
        if tag in self.BLOCKS or re.fullmatch('h[1-6]', tag):
            self.parts.append('\n')

    def handle_data(self, data):
        if not (self.open and self.open[-1][1]):
            self.parts.append(re.sub(r'\s+', ' ', data))


def plain_text(markup):
    parser = PlainText()
    parser.feed(markup)
    parser.close()
    lines = []
    for line in ''.join(parser.parts).split('\n'):
        line = re.sub(' +', ' ', line).strip(' ').replace('\xa0', ' ')
        if line.strip():
            if line.startswith('#') and lines:
                lines.append('')
            lines.append(line)
    return '\n'.join(lines)


def strip_tags(markup):
    return html.unescape(re.sub(r'<[^>]+>', '', markup))


class Wiki:
    def __init__(self):
        # wiki.gg allows mwclient's default User-Agent.
        self.site = mwclient.Site('lordofmysteries.wiki.gg', path='/', do_init=False)
        self.last_request = 0.0

    def throttle(self):
        # Stay comfortably below wiki.gg's API rate limit.
        time.sleep(max(0, 1 - (time.monotonic() - self.last_request)))
        self.last_request = time.monotonic()

    def request(self, action, **parameters):
        self.throttle()
        return self.site.api(action, formatversion=2, **parameters)

    def category_files(self, category):
        if not category.startswith('Category:'):
            category = f'Category:{category}'
        continuation = {}
        while True:
            result = self.request('query', list='categorymembers', cmtitle=category,
                                  cmtype='file', cmlimit=500, **continuation)
            yield from result['query']['categorymembers']
            continuation = result.get('continue')
            if not continuation:
                break

    def parse(self, page, prop, **parameters):
        return self.request('parse', page=page, prop=prop, redirects=1, **parameters)['parse'][prop]

    def read(self, page, section=None, prop='text'):
        parameters = {}
        if section is not None:
            index = section
            if not index.isdecimal():
                matches = [s['index'] for s in self.parse(page, 'sections')
                           if s['line'] == index and s['index']]
                if len(matches) != 1:
                    raise ValueError(f'Section {index!r} is missing or ambiguous. Run sections to find its index.')
                index = matches[0]
            parameters['section'] = index
        return self.parse(page, prop, **parameters)

    def images(self, titles, usage=False):
        parameters = {'prop': 'imageinfo', 'iiprop': 'url|size|sha1'}
        if usage:
            parameters.update(prop='imageinfo|categories|fileusage', cllimit='max', fulimit='max', fuprop='title')
        for offset in range(0, len(titles), 50):
            batch = [title if title.startswith('File:') else f'File:{title}'
                     for title in titles[offset:offset + 50]]
            pages = {}
            continuation = {}
            while True:
                result = self.request('query', titles='|'.join(batch), **parameters, **continuation)
                # Continued responses repeat each page with only part of its lists.
                for page in result['query']['pages']:
                    merged = pages.setdefault(page['title'], {})
                    for key, value in page.items():
                        if key in ('categories', 'fileusage'):
                            merged.setdefault(key, []).extend(value)
                        else:
                            merged[key] = value
                continuation = result.get('continue')
                if not continuation:
                    break
            yield from pages.values()

    def download(self, page, directory):
        name = re.sub(r'[<>:"/\\|?*]', '_', page['title'].removeprefix('File:'))
        path = Path(directory) / name
        path.parent.mkdir(parents=True, exist_ok=True)
        self.throttle()
        info = page['imageinfo'][0]
        # Without format=original, wiki.gg may serve a re-compressed copy.
        url = info['url'] + ('&' if '?' in info['url'] else '?') + 'format=original'
        response = self.site.connection.get(url, timeout=60)
        response.raise_for_status()
        if hashlib.sha1(response.content).hexdigest() != info['sha1']:
            raise ValueError(f'{page["title"]}: download does not match the original on the wiki. Nothing saved.')
        path.write_bytes(response.content)
        return str(path.resolve())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='command', required=True)

    search = commands.add_parser('search', help='Find articles or files')
    search.add_argument('query')
    search.add_argument('--limit', type=int, default=20, choices=range(1, 501), metavar='1–500')
    search.add_argument('--files', action='store_true', help='Find files instead of articles')

    sections = commands.add_parser('sections', help='List article sections and their indexes')
    sections.add_argument('page')

    read = commands.add_parser('read', help='Read articles or sections')
    read.add_argument('pages', nargs='+', metavar='page')
    read.add_argument('--section', help='Section index or exact heading')
    markup = read.add_mutually_exclusive_group()
    markup.add_argument('--wikitext', action='store_true', help='Return raw source markup')
    markup.add_argument('--html', action='store_true', help='Return rendered HTML')

    files = commands.add_parser('files', help='List files in a category')
    files.add_argument('category')

    image = commands.add_parser('image', help='Get image URLs and dimensions')
    image.add_argument('titles', nargs='+')
    image.add_argument('--download', metavar='DIR', help='Save the original files to DIR')
    image.add_argument('--usage', action='store_true', help='Include categories and pages using each file')

    args = parser.parse_args()
    wiki = Wiki()

    if args.command == 'search':
        result = wiki.request('query', list='search', srsearch=args.query, srlimit=args.limit,
                              srnamespace=6 if args.files else 0)
        lines = []
        for match in result['query']['search']:
            snippet = '' if args.files else ' '.join(strip_tags(match['snippet']).split())
            lines.append(f'{match["title"]}: {snippet}' if snippet else match['title'])
        output = '\n'.join(lines) or 'No results.'
    elif args.command == 'sections':
        output = '\n'.join(
            f'{"  " * (s["toclevel"] - 1)}{s["index"] or "-"}  {strip_tags(s["line"])}'
            for s in wiki.parse(args.page, 'sections')) or 'No sections.'
    elif args.command == 'read':
        prop = 'wikitext' if args.wikitext else 'text'

        def render(page):
            content = wiki.read(page, args.section, prop)
            return content if args.wikitext or args.html else plain_text(content)

        if len(args.pages) == 1:
            output = render(args.pages[0])
        else:
            failed = False
            for page in args.pages:
                print(f'===== {page} =====')
                try:
                    print(render(page))
                except Exception as error:
                    print(f'Wiki request failed for {page!r}: {error}', file=sys.stderr)
                    failed = True
            sys.exit(failed)
    elif args.command == 'files':
        output = list(wiki.category_files(args.category))
    else:
        output = list(wiki.images(args.titles, args.usage))
        if args.download:
            for page in output:
                if 'imageinfo' in page:
                    page['path'] = wiki.download(page, args.download)

    print(output if isinstance(output, str) else json.dumps(output, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    try:
        main()
    except Exception as error:
        print(f'Wiki request failed: {error}', file=sys.stderr)
        sys.exit(1)
