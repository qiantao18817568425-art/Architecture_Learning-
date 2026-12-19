"""Check generated HTML and search targets using the case-sensitive Pages URL tree."""
import json
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parent.parent / 'docs'
BASE = 'https://qiantao18817568425-art.github.io/Architecture_Learning-/'
SITE = urlsplit(BASE)


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.ids = set()
        self.refs = []
        self.duplicates = set()
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            if attrs['id'] in self.ids:
                self.duplicates.add(attrs['id'])
            self.ids.add(attrs['id'])
        self.refs.extend(attrs[k] for k in ('href', 'src', 'poster') if k in attrs)


files = {p.relative_to(ROOT).as_posix(): p for p in ROOT.rglob('*') if p.is_file()}
pages = {key: Page(p.read_text(encoding='utf-8-sig'))
         for key, p in files.items() if key.endswith('.html')}
errors, counts = [], Counter()


def check(origin, href, kind):
    if not href or not href.strip():
        errors.append((origin, 'empty reference', href))
        return
    dest = urlsplit(urljoin(BASE + origin, href))
    if dest.netloc != SITE.netloc or dest.scheme not in ('https', 'http'):
        return
    path = unquote(dest.path)
    if path.startswith('/Cockpit_Knowledge_Galaxy/'):
        counts['galaxy_links'] += 1  # separate repository on the same Pages host
        return
    counts[kind] += 1
    if not path.startswith(SITE.path):
        errors.append((origin, 'outside project', href))
        return
    name = path[len(SITE.path):]
    if path.endswith('/'):
        name += 'index.html'
    if name not in files:
        errors.append((origin, 'missing', href))
    elif dest.fragment and name in pages and unquote(dest.fragment) not in pages[name].ids:
        errors.append((origin, 'fragment', href))
    elif name not in pages and files[name].stat().st_size == 0:
        errors.append((origin, 'empty file', href))


for name, page in pages.items():
    errors.extend((name, 'duplicate', item) for item in page.duplicates)
    for href in page.refs:
        check(name, href, 'local_links')

for name in ['architecture/search.json', 'architecture/source-search.json']:
    for entry in json.loads(files[name].read_text(encoding='utf8')):
        check(name, entry['url'], 'search_targets')

print({'pages': len(pages), **counts, 'errors': errors})
raise SystemExit(bool(errors))
