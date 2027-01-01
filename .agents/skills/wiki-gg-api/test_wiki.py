# /// script
# requires-python = ">=3.10"
# dependencies = ["mwclient==0.11.0"]
# ///

"""Check usage merging, plain-text rendering and download verification."""

import hashlib
import tempfile
from pathlib import Path
from types import SimpleNamespace

from wiki import Wiki, plain_text


responses = iter([
    {'query': {'pages': [{'title': 'File:A.png', 'fileusage': [{'title': 'One'}]}]},
     'continue': {'fucontinue': '2'}},
    {'query': {'pages': [{'title': 'File:A.png', 'fileusage': [{'title': 'Two'}]}]}},
])
wiki = Wiki()
wiki.request = lambda action, **parameters: next(responses)
[page] = wiki.images(['A.png'], usage=True)
assert page['fileusage'] == [{'title': 'One'}, {'title': 'Two'}]

text = plain_text(
    '<style>.a{}</style><h2>Formula<span class="mw-editsection">[edit]</span></h2>'
    '<ul><li>Either:<ul><li>Blood<sup>[1]</sup></li><li class="no-bullet">Or</li><li>Heart</li></ul></li></ul>'
    '<table><tr><th>Name</th><td>Seer</td></tr></table><ol><li>Source</li></ol>')
assert text == '## Formula\n- Either:\n  - Blood[1]\n  Or\n  - Heart\nName | Seer\n1. Source', repr(text)

wiki.site = SimpleNamespace(connection=SimpleNamespace(
    get=lambda url, timeout: SimpleNamespace(content=b'art', raise_for_status=lambda: None)))
info = {'url': 'https://example.invalid/A.png?1', 'sha1': hashlib.sha1(b'art').hexdigest()}
with tempfile.TemporaryDirectory() as directory:
    wiki.download({'title': 'File:A.png', 'imageinfo': [info]}, directory)
    assert Path(directory, 'A.png').read_bytes() == b'art'
    try:
        wiki.download({'title': 'File:B.png', 'imageinfo': [info | {'sha1': 'wrong'}]}, directory)
    except ValueError:
        assert not Path(directory, 'B.png').exists()
    else:
        raise AssertionError('A mismatched download was accepted.')
print('OK')
