# /// script
# requires-python = ">=3.10"
# dependencies = ["mwclient==0.11.0"]
# ///

"""Check that continued file queries keep every usage entry."""

from wiki import Wiki


responses = iter([
    {'query': {'pages': [{'title': 'File:A.png', 'fileusage': [{'title': 'One'}]}]},
     'continue': {'fucontinue': '2'}},
    {'query': {'pages': [{'title': 'File:A.png', 'fileusage': [{'title': 'Two'}]}]}},
])
wiki = Wiki()
wiki.request = lambda action, **parameters: next(responses)
[page] = wiki.images(['A.png'], usage=True)
assert page['fileusage'] == [{'title': 'One'}, {'title': 'Two'}]
print('OK')
