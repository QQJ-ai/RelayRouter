"""Publish previews from the public gallery. Does not execute site JavaScript."""
import base64
import hashlib
import io
import os
import re
import sys
from collections import Counter
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from time import sleep
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / 'gallery'
SITE = 'https://qqj-ai.github.io/RelayRouter/'
GALLERY = SITE + 'gallery/'
CDN = 'https://cdn.jsdelivr.net/gh/QQJ-ai/RelayRouter@'
MEDIA = CDN + 'ASSET_REVISION/.github/gallery/'
PENDING = ROOT / 'README.pending'
README = ROOT / 'README.md'
TOOL = 'https://www.relayrouter.app/register?channel=c_v5ynsuqi'
MARK = '<!-- catalogue -->'
STEP = 352


def site_url(ref):
    url = urljoin(GALLERY, ref)
    if not url.startswith(SITE) or any(c in url for c in '"<>\\\r\n'):
        raise ValueError('Expected a project link')
    return url


def load(ref):
    url = site_url(ref)
    if os.getenv('GITHUB_EVENT_NAME') == 'page_build':
        url += ('&' if '?' in url else '?') + 'publish=' + os.environ['GITHUB_RUN_ID']
    if len(sys.argv) == 2:  # Test against a local copy of the published site.
        root = Path(sys.argv[1]).resolve()
        path = (root / urlsplit(url).path.removeprefix('/RelayRouter/')).resolve()
        if not path.is_relative_to(root):
            raise ValueError('Unexpected file path')
        return (path / 'index.html' if path.is_dir() else path).read_bytes()
    for attempt in range(4):
        try:
            req = Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'QQJ-ai-gallery-sync'})
            with urlopen(req, timeout=22) as res:
                site_url(res.geturl())
                data = res.read(20_000_001)
                if len(data) > 20_000_000:
                    raise ValueError('Image is too large')
                return data
        except OSError:
            if attempt == 3:
                raise
            sleep(4 * 2**attempt)


class Gallery(HTMLParser):
    def __init__(self):
        super().__init__()
        self.works = []
        self.item = self.field = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        classes = a.get('class', '').split()
        if tag == 'article' and 'work' in classes:
            key = a['data-key']
            if not re.fullmatch(r'[a-z0-9_-]{1,64}', key):
                raise ValueError('Invalid work key')
            self.item = dict(key=key, kind=a['data-category'], category=a['data-search'].split()[0],
                             alt=a.get('data-alt'), title='', time='', description='')
        if self.item is None:
            return
        if tag == 'a' and ('film' in classes or 'video' in classes):
            self.item['film' if 'film' in classes else 'video'] = site_url(a['href'])
        elif tag == 'img' and 'image' not in self.item:
            self.item['image'] = a['src']
        elif tag == 'h3':
            self.field = 'title'
        elif tag == 'time':
            self.field = 'time'
        elif tag == 'p' and 'description' in classes:
            self.field = 'description'

    def handle_data(self, data):
        if self.item is not None and self.field:
            self.item[self.field] += data

    def handle_endtag(self, tag):
        if tag in ('h3', 'time', 'p'):
            self.field = None
        if tag == 'article' and self.item is not None:
            if not all(self.item.get(k) for k in ('title', 'image', 'film', 'category')):
                raise ValueError('Incomplete gallery entry')
            self.works.append(self.item)
            self.item = self.field = None


def thumbnail(ref):
    with Image.open(io.BytesIO(load(ref))) as src:
        if src.width * src.height > 36_000_000:
            raise ValueError('Unexpected image dimensions')
        img = ImageOps.fit(src.convert('RGB'), (640, 360), method=Image.Resampling.LANCZOS)
    mask = Image.new('L', (1280, 720))
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, 1279, 719), radius=80, fill=255)
    img.putalpha(mask.resize(img.size, Image.Resampling.LANCZOS))
    output = io.BytesIO()
    img.save(output, 'WEBP', quality=84, method=5)
    return output.getvalue()


def category_bar(works):
    counts = Counter(w['category'] for w in works)
    icons = {w['category']: w['kind'] for w in works}
    out = ['<g transform="translate(62 199)" font-size="20" font-weight="550">',
           '<rect width="150" height="48" rx="24" class="current"/>',
           f'<text x="75" y="31" text-anchor="middle" class="label">全部作品 {len(works)}</text>']
    categories = list(counts)
    if len(categories) > 5:
        categories = categories[:4] + ['更多分类']
    for i, name in enumerate(categories):
        icon = icons.get(name)
        if icon not in ('nature', 'tech', 'festival', 'food'):
            icon = 'other'
        n = counts[name] or sum(list(counts.values())[4:])
        x = 202 + i * min(217, 864 // len(categories))
        out += [f'<g class="category" transform="translate({x} 0)">',
                f'<use xlink:href="#icon-{icon}" y="12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>',
                f'<text x="34" y="31">{escape(name)}<tspan dx="10" class="count" font-weight="400">{n}</tspan></text></g>']
    return ''.join(out) + '</g>'


def rail(works, bottom):
    name = 'lower' if bottom else 'upper'
    length = len(works) * STEP
    x, y = (-112, 510) if bottom else (86, 296)
    cards = []
    for i in range(len(works)):
        w = works[(i + (len(works) // 2 if bottom else 0)) % len(works)]
        image = base64.b64encode(w['second' if bottom else 'first']).decode('ascii')
        title = w['title'].strip()
        if len(title) > 12:
            title = title[:11] + '…'
        size = min(22, 219 // len(title))
        cards.append(f'<g transform="translate({i * STEP} 0)" clip-path="url(#tile)">'
                     f'<image width="320" height="180" xlink:href="data:image/webp;base64,{image}"/>'
                     '<rect width="320" height="180" fill="url(#shade)"/>'
                     f'<text x="20" y="156" font-size="{size}" font-weight="650" fill="#fff">{escape(title)}</text>'
                     f'<text x="300" y="155" font-size="16" text-anchor="end" fill="#f5f7ff">{escape(w["time"])}</text></g>')
    travel = -length if bottom else length
    seconds = len(works) * (7.6 if bottom else 7.0)
    repeats = ''.join(f'<use xlink:href="#{name}" x="{k * length}"/>' for k in range(-2, 3 + 1200 // length))
    return (f'<defs><g id="{name}">{"".join(cards)}</g></defs>'
            f'<g transform="translate({x} {y})"><g>'
            f'<animateTransform attributeName="transform" type="translate" from="0 0" to="{travel} 0" '
            f'dur="{seconds:.1f}s" calcMode="linear" repeatCount="indefinite"/>{repeats}</g></g>')


def version(content):
    return hashlib.sha256(content).hexdigest()[:12]


def publish():
    doc = Gallery()
    doc.feed(load(GALLERY).decode('utf-8'))
    doc.close()
    works = doc.works
    if not works or doc.item or len({w['key'] for w in works}) != len(works):
        raise ValueError('Gallery unavailable or ambiguous. Leaving the existing preview intact.')
    assets, rows = {}, []
    for w in works:
        cover = w['key'] + '.webp'
        assets[cover] = w['first'] = thumbnail(w['image'])
        w['second'] = thumbnail(w['alt']) if w['alt'] and w['alt'] != w['image'] else w['first']
        detail = escape(' · '.join(filter(None, (w['category'], w['time']))))
        title, href, summary = (escape(w[k]) for k in ('title', 'film', 'description'))
        video = f'　<a href="{escape(w["video"])}">观看 4K ↗</a>' if 'video' in w else ''
        label = '进入互动' if video else '打开作品'
        rows.append(f'<tr>\n<td width="30%"><a href="{href}"><img src="{MEDIA}{cover}?v={version(w["first"])}" width="260" alt="{title}"></a></td>\n'
                    f'<td width="70%"><a href="{href}"><strong>{title}</strong></a>　<sub>{detail}</sub><br>\n'
                    f'{summary}<br>\n<a href="{href}">{label} ↗</a>{video}</td>\n</tr>')

    artwork = ASSETS / 'collection.svg'
    frame, marker, _ = artwork.read_text(encoding='utf-8').partition(MARK)
    if not marker:
        raise ValueError('Missing preview frame')
    svg = (frame + marker + '\n' + category_bar(works) + '\n<g mask="url(#rim)">\n' +
           rail(works, False) + '\n' + rail(works, True) + '\n</g></g></svg>\n').encode()
    # Reject malformed XML before replacing any of the published files.
    ElementTree.fromstring(svg)
    md = f"""<p align="center">
  <a href="{GALLERY}"><img src="{MEDIA}collection.svg?v={version(svg)}" width="100%" alt="作品集 · 打开网页版，搜索、筛选或收藏作品"></a>
</p>

<p align="center">
  <a href="{GALLERY}"><strong>浏览全部作品 ↗</strong></a>　·　<a href="{TOOL}">点击使用同款工具 ↗</a>
</p>

<table width="100%">
<tbody>
{chr(10).join(rows)}
</tbody>
</table>

<p align="center">
  <a href="{TOOL}"><picture><source media="(prefers-color-scheme: dark)" srcset="{MEDIA}brand-night.png"><img width="152" src="{MEDIA}brand.png" alt="RelayRouter"></picture></a>
  <br><sub>QQJ 制作　·　建议佩戴耳机观看</sub>
</p>
"""
    for filename, data in assets.items():
        (ASSETS / filename).write_bytes(data)
    artwork.write_bytes(svg)
    PENDING.write_bytes(md.encode())
    for old in ASSETS.glob('*.webp'):
        if old.name not in assets and re.fullmatch(r'[a-z0-9_-]+\.webp', old.name):
            old.unlink()
    print(f'Synced {len(works)} works, {len(set(w["category"] for w in works))} categories, {len(svg)} bytes')


def check_cached(url, asset):
    expected = asset.read_bytes()
    mime = {'.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png'}[asset.suffix]
    for attempt in range(4):
        try:
            req = Request(url, headers={'User-Agent': 'QQJ-ai-public-preview'})
            with urlopen(req, timeout=20) as response:
                if response.headers.get_content_type() != mime or response.read(len(expected) + 1) != expected:
                    raise ValueError('Cached file differs from ' + asset.name)
            return
        except (OSError, ValueError):
            if attempt == 3:
                raise
            sleep(3 * 2**attempt)


def activate(revision):
    if not re.fullmatch('[a-f0-9]{40}', revision):
        raise ValueError('Invalid preview commit')
    pending = PENDING.read_text(encoding='utf-8')
    live = README.read_text(encoding='utf-8')
    normalized = re.sub(re.escape(CDN) + r'[a-f0-9]{40}/\.github/gallery/', MEDIA, live)
    if normalized == pending:
        print('Existing preview still matches the gallery.')
        PENDING.unlink()
        return
    base = CDN + revision + '/.github/gallery/'
    updated = pending.replace(MEDIA, base)
    urls = re.findall(r'(?:src|srcset)="([^"]+)"', updated)
    if not urls or not urls[0].startswith(base + 'collection.svg?'):
        raise ValueError('Missing animated preview')
    for url in urls:
        name = urlsplit(url).path.rsplit('/', 1)[-1]
        if not url.startswith(base) or not re.fullmatch(r'[a-zA-Z0-9_-]+\.(png|webp|svg)', name):
            raise ValueError('Unexpected preview URL')
        check_cached(url, ASSETS / name)
    README.write_bytes(updated.encode())
    PENDING.unlink()
    print('Verified', len(urls), 'cached images before switching to', revision)


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == '--activate':
        activate(sys.argv[2])
    else:
        publish()
