"""Static export regression: metadata, structured data, local links/assets, known quote defects."""
from pathlib import Path
from html.parser import HTMLParser
import json
from urllib.parse import urlsplit, unquote
ROOT=Path(__file__).resolve().parents[1]/'out'
class Page(HTMLParser):
 def __init__(self, html):
  super().__init__(); self.assets=[];self.links=[];self.ld=[];self.ids=set();self.canonical=[];self.h1=0;self.inld=False;self.feed(html)
 def handle_starttag(self, tag, attrs):
  a=dict(attrs)
  if a.get('id'): self.ids.add(a['id'])
  if tag=='h1': self.h1+=1
  if tag=='link' and a.get('rel')=='canonical': self.canonical.append(a.get('href'))
  if tag=='script' and a.get('type')=='application/ld+json': self.inld=True
  if tag in ['img','video','source','script'] and a.get('src','').startswith('/'): self.assets.append(a['src'])
  if tag=='a' and a.get('href','').startswith(('/', '#')): self.links.append(a['href'])
 def handle_endtag(self, tag):
  if tag=='script':self.inld=False
 def handle_data(self, data):
  if self.inld:self.ld.append(json.loads(data))
pages={('/' if p.parent==ROOT else '/'+p.parent.relative_to(ROOT).as_posix()+'/'):Page(p.read_text()) for p in ROOT.rglob('index.html') if '_not-found' not in p.parts}
company_sections = ['greeting', 'brand', 'group', 'history']
previous_urls = {f'/about/{key}/' for key in company_sections}
errors=[]
for route,p in pages.items():
 if route=='/404/':continue
 if p.h1!=1:errors.append(f'{route}: h1 count {p.h1}')
 canonical_path = '/about/' if route in previous_urls else route
 if p.canonical!=['https://www.stgolftours.com'+canonical_path]:errors.append(f'{route}: canonical {p.canonical}')
 for typ in ['TravelAgency','WebSite','WebPage']:
  if not any(ld.get('@type')==typ for ld in p.ld): errors.append(f'{route}: missing {typ}')
 for asset in p.assets:
  if not (ROOT/unquote(urlsplit(asset).path).lstrip('/')).is_file(): errors.append(f'{route}: missing asset {asset}')
 for link in p.links:
  u=urlsplit(link); target=unquote(u.path) or route; file=ROOT/target.lstrip('/')
  if not (file.is_file() or (file/'index.html').is_file()):errors.append(f'{route}: broken link {link}')
  if u.fragment and target.rstrip('/')+'/' in pages and u.fragment not in pages[target.rstrip('/')+'/'].ids:errors.append(f'{route}: missing anchor {link}')
 for ld in p.ld:
  if ld.get('@type')=='FAQPage':
   qs=[q['name'] for q in ld['mainEntity']]
   if len(qs)!=len(set(qs)):errors.append(f'{route}: duplicate FAQ')
about_html = (ROOT/'about/index.html').read_text()
assert '<title>회사소개 | 에스티골프투어</title>' in about_html
about = about_html.split('<main', 1)[1].split('</main>', 1)[0]
footer = about_html.split('<footer', 1)[1].split('</footer>', 1)[0]
for term in ['st-links-mobile.webp', 'st-links-desktop.webp', '/brand/st.svg', 'href="/#quick-quote"', 'href="/products/"']:
 assert term in footer, f'company footer: missing {term}'
assert 'footer-golf-20261002' not in footer
share = '/brand/about-st-flag-2027.jpg'
assert (ROOT / share[1:]).is_file()
for tag in ['property="og:image"', 'name="twitter:image"']:
 assert f'{tag} content="https://www.stgolftours.com{share}"' in about_html
hero = about.split('</section>', 1)[0]
for term in ['모두가 골프를 즐기는 세상', 'ST가 만들어 갑니다', '골프 라이프의 모든 순간을 함께',
             '/brand/st.svg', '/brand/st-links-mobile.webp', '/brand/st-links-desktop.webp']:
 assert term in hero, f'company hero: missing {term}'
 if term.startswith('/'): assert (ROOT / term[1:]).is_file(), term
for term in ['25,000','100,000','대회 주최','대회 주관','세종토탈골프클럽', '에스티골프아카데미 GDR세종점']:
 assert term in about, f'company introduction: missing {term}'
assert '세종골프클럽' not in about and '시기별 연혁' not in about
assert 'ST그룹' not in about and 'ST Group' not in about and '브랜드 통합' in about
assert all(f'history-{year}' in pages['/about/'].ids for year in range(2015, 2028))
# All company content is on /about/. Previous bookmarks still have a static fallback.
sitemap = (ROOT/'sitemap.xml').read_text()
assert '<loc>https://www.stgolftours.com/about/</loc>' in sitemap
assert '/about/' in pages['/'].links and 'nav-about' not in pages['/'].ids, 'company header must be a direct link'
for key in company_sections:
 route, target = f'/about/{key}/', f'/about/#{key}'
 assert key in pages['/about/'].ids and target in pages['/about/'].links
 assert target in pages[route].links
 assert 'noindex' in (ROOT/route.strip('/')/'index.html').read_text()
 assert f'<loc>https://www.stgolftours.com{route}</loc>' not in sitemap
assert {'posters','event-photos','history-2015','history-2020','history-2024','history-2026'} <= pages['/about/'].ids
from datetime import datetime, timedelta
modified = next(ld['dateModified'] for ld in pages['/'].ld if ld.get('@type')=='WebPage')
expected = (datetime.fromisoformat(modified)-timedelta(hours=9)).strftime('%Y-%m-%dT%H:%M:%S.000Z')
assert expected in (ROOT/'sitemap.xml').read_text(), 'sitemap freshness'
assert 'Sitemap: https://www.stgolftours.com/sitemap.xml' in (ROOT/'robots.txt').read_text()
manifest=json.loads((ROOT/'manifest.webmanifest').read_text())
assert manifest['display']=='standalone' and manifest['scope']=='/'
for item in manifest['icons']:
 assert (ROOT/item['src'].lstrip('/')).is_file(), 'manifest icon missing'
for item in manifest['shortcuts']:
 assert (ROOT/item['url'].lstrip('/')/'index.html').is_file(), 'manifest shortcut missing'
assert '<loc>https://www.stgolftours.com/events/</loc>' in sitemap
for route in ['/', '/events/']:
 html=(ROOT/route.strip('/')/'index.html').read_text()
 assert '로얄CC 행사 기록' not in html and '에스티행사' in html
 assert 'nav-events' in pages[route].ids and '/events/' in pages[route].links
 for section in [html.split('id="nav-events"', 1)[1].split('</nav>', 1)[0], html.split('<main', 1)[1].split('</main>', 1)[0]]:
  links = Page(section).links
  assert links.index('/products/saga-sakura-2027/') < links.index('/promotion/')
  assert '진행중' in section and '종료' in section
for route in ['/promotion/', '/products/royalcc-festival-2026/']:
 html=(ROOT/route.strip('/')/'index.html').read_text()
 assert '행사 종료' in html and '선착순 1차 모집 진행 중' not in html
 assert '/overseas/vietnam/?flexible=1#quote' in pages[route].links
 for ld in pages[route].ld:
  if ld.get('@type') in ['Product','Event']:
   assert 'offers' not in ld, 'archived event must not present offers'
assert 'quote' in pages['/overseas/vietnam/'].ids, 'new quote destination must exist'
assert 'noindex' in (ROOT/'saved/index.html').read_text(), 'personal saved page must not be indexed'
if errors: raise SystemExit('\n'.join(sorted(set(errors))))
print(f'PASS: {len(pages)} pages, unique H1/canonical, structured data, local links/anchors/assets, static stats and sitemap')
