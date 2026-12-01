import sys, json, xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright
# xml check
d = json.load(open('/tmp/art-dump.json'))
bad = []
for k, v in d.items():
    try:
        ET.fromstring(v)
    except Exception as e:
        bad.append((k, str(e)))
print('svgs:', len(d), 'xml errors:', len(bad))
for b in bad[:20]:
    print(' ', b)
out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/sheet'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 1400, 'height': 900})
    pg.goto('file:///home/claude/a1/test/art-sheet.html')
    pg.wait_for_timeout(300)
    h = pg.evaluate('document.body.scrollHeight')
    i = 0
    y = 0
    while y < h:
        pg.screenshot(path=f'{out}-{i}.png', full_page=True, clip={'x': 0, 'y': y, 'width': 1400, 'height': min(900, h - y)})
        y += 900; i += 1
    print('shots', i)
    b.close()
