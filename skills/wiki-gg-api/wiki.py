# /// script
# requires-python = ">=3.10"
# dependencies = ["mwclient==0.11.0"]
# ///

"""Read articles and file metadata from the maintained Lord of the Mysteries wiki."""

import argparse
import json
import sys
import time

import mwclient


class Wiki:
    def __init__(self):
        # wiki.gg allows mwclient's default User-Agent.
        self.site = mwclient.Site('lordofmysteries.wiki.gg', path='/', do_init=False)
        self.last_request = 0.0

    def request(self, action, **parameters):
        # Stay comfortably below wiki.gg's API rate limit.
        time.sleep(max(0, 1 - (time.monotonic() - self.last_request)))
        self.last_request = time.monotonic()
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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='command', required=True)

    search = commands.add_parser('search', help='Find articles')
    search.add_argument('query')
    search.add_argument('--limit', type=int, default=20, choices=range(1, 501), metavar='1–500')

    sections = commands.add_parser('sections', help='List article sections and anchors')
    sections.add_argument('page')

    read = commands.add_parser('read', help='Read an article or section')
    read.add_argument('page')
    read.add_argument('--section', help='Section index or exact heading')
    read.add_argument('--wikitext', action='store_true', help='Return raw source markup')

    files = commands.add_parser('files', help='List files in a category')
    files.add_argument('category')

    image = commands.add_parser('image', help='Get image URLs and dimensions')
    image.add_argument('titles', nargs='+')

    args = parser.parse_args()
    wiki = Wiki()

    if args.command == 'search':
        result = wiki.request('query', list='search', srsearch=args.query, srlimit=args.limit)
        output = result['query']['search']
    elif args.command == 'sections':
        output = wiki.parse(args.page, 'sections')
    elif args.command == 'read':
        parameters = {}
        if args.section is not None:
            index = args.section
            if not index.isdecimal():
                matches = [s['index'] for s in wiki.parse(args.page, 'sections')
                           if s['line'] == index and s['index']]
                if len(matches) != 1:
                    raise ValueError(f'Section {index!r} is missing or ambiguous. Run sections to find its index.')
                index = matches[0]
            parameters['section'] = index
        output = wiki.parse(args.page, 'wikitext' if args.wikitext else 'text', **parameters)
    elif args.command == 'files':
        output = list(wiki.category_files(args.category))
    else:
        output = []
        for offset in range(0, len(args.titles), 50):
            titles = [title if title.startswith('File:') else f'File:{title}'
                      for title in args.titles[offset:offset + 50]]
            result = wiki.request('query', titles='|'.join(titles), prop='imageinfo', iiprop='url|size')
            output.extend(result['query']['pages'])

    print(output if isinstance(output, str) else json.dumps(output, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    try:
        main()
    except Exception as error:
        print(f'Wiki request failed: {error}', file=sys.stderr)
        sys.exit(1)
