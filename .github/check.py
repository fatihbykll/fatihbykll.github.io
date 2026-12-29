from pathlib import Path
import subprocess
from html.parser import HTMLParser
from urllib.request import urlopen

class Policy(HTMLParser):
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'meta' and a.get('http-equiv') == 'Content-Security-Policy':
            self.csp = a['content']
        if tag == 'script' and a.get('type') != 'application/ld+json':
            assert a.get('src') in ('fatihOS.js','fatihOS.en.js','analytics.js')
        assert not any(k.startswith('on') for k in a)

for page in ('index.html','en.html','404.html'):
    parser = Policy()
    parser.feed(urlopen('http://127.0.0.1:8944/'+page).read().decode())
    for rule in ("default-src 'none'", "base-uri 'none'", "form-action 'none'"):
        assert rule in parser.csp
    assert 'unsafe-eval' not in parser.csp
for name in subprocess.check_output(['git','ls-files'],text=True).splitlines():
    assert not Path(name).name.startswith('.env') and not name.endswith(('.pem','.p12','.key'))
print('Policy checks passed')
