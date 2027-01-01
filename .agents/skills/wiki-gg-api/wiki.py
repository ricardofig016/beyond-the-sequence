# /// script
# requires-python = ">=3.10"
# dependencies = ["mwclient==0.11.0"]
# ///

"""Read articles and file metadata from the maintained Lord of the Mysteries wiki."""

import argparse
import json
import re
import sys
import time
from pathlib import Path

import mwclient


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
        parameters = {'prop': 'imageinfo', 'iiprop': 'url|size'}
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
        response = self.site.connection.get(page['imageinfo'][0]['url'], timeout=60)
        response.raise_for_status()
        path.write_bytes(response.content)
        return str(path.resolve())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='command', required=True)

    search = commands.add_parser('search', help='Find articles')
    search.add_argument('query')
    search.add_argument('--limit', type=int, default=20, choices=range(1, 501), metavar='1–500')

    sections = commands.add_parser('sections', help='List article sections and anchors')
    sections.add_argument('page')

    read = commands.add_parser('read', help='Read articles or sections')
    read.add_argument('pages', nargs='+', metavar='page')
    read.add_argument('--section', help='Section index or exact heading')
    read.add_argument('--wikitext', action='store_true', help='Return raw source markup')

    files = commands.add_parser('files', help='List files in a category')
    files.add_argument('category')

    image = commands.add_parser('image', help='Get image URLs and dimensions')
    image.add_argument('titles', nargs='+')
    image.add_argument('--download', metavar='DIR', help='Save the original files to DIR')
    image.add_argument('--usage', action='store_true', help='Include categories and pages using each file')

    args = parser.parse_args()
    wiki = Wiki()

    if args.command == 'search':
        result = wiki.request('query', list='search', srsearch=args.query, srlimit=args.limit)
        output = result['query']['search']
    elif args.command == 'sections':
        output = wiki.parse(args.page, 'sections')
    elif args.command == 'read':
        prop = 'wikitext' if args.wikitext else 'text'
        if len(args.pages) == 1:
            output = wiki.read(args.pages[0], args.section, prop)
        else:
            failed = False
            for page in args.pages:
                print(f'===== {page} =====')
                try:
                    print(wiki.read(page, args.section, prop))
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
