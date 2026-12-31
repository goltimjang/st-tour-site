"""Check import coverage, source price/image lineage, and generated product destinations."""
from html import unescape
from pathlib import Path
import json,re
ROOT=Path(__file__).resolve().parents[1]
raw=json.loads((ROOT/'data/imports/hanatour-golf-2026-09-29.json').read_text())
products=json.loads((ROOT/'src/data/hanatour-products.json').read_text())
curation=json.loads((ROOT/'data/imports/hanatour-photo-curation-2026-09-30.json').read_text())
rejected=set(json.loads((ROOT/'data/imports/hanatour-photo-review-2026-09-30.json').read_text())['removed'])
copy=json.loads((ROOT/'src/data/product-copy.json').read_text())
assert set(copy)=={p['slug'] for p in products}, 'Review detail copy after changing catalog'
assert len(products)==76
assert len({p['slug'] for p in products})==len(products)
assert len({p['title'] for p in products})==len(products)
assert len({p['detailSourceUrl'] for p in products})==len(products), 'Each product must have its own audited itinerary'
assert len({p['sourceImage'] for p in products}) > 65
covered={(p['sourceCard'],p['sourceDetail']) for p in products}
skipped={(1,0),(16,0),(48,2)} # Identical products: general St Andrews, Castlex, Athitaya.
assert covered|skipped == {(i,j) for i,c in enumerate(raw) for j,_ in enumerate(c['details'])}
assert [i for i,c in enumerate(raw) if not c['details']]==[52,68]
for p in products:
 d=raw[p['sourceCard']]['details'][p['sourceDetail']]
 assert p['sourcePriceFrom']==int(re.sub(r'[^0-9]','',d['price'])),p['slug']
 assert p['priceBasis']=='land-only'
 if p['sourceCard'] in [40,42,44,45]:
  assert p['priceFrom']==p['sourcePriceFrom']
  assert p['price']==f"{p['priceFrom']:,}원~"
 else:
  assert 'priceFrom' not in p and p['price']=='견적 문의'
 assert not any(re.search('항공|유류|공항세',x) for x in p['includes'])
 assert '왕복 항공권' in p['excludes'][0]
 for image in p.get('gallery',[]): assert (ROOT/'public'/image.lstrip('/')).is_file()
 assert p.get('itinerary') and (p.get('gallery') or p.get('photoPending')) and p.get('includes'),p['slug']
 if p.get('itinerary'):
  detail=json.loads((ROOT/'data/imports/hanatour-details-2026-09-30'/f"{p['slug']}.json").read_text())
  assert detail['url']==p['detailSourceUrl']
  assert p['detailBasis'] in detail['text'][:800], 'Wrong departure page captured'
  assert len(p['itinerary'])==len(detail['days'])
  entry=copy[p['slug']]
  assert len(entry['days'])==len(p['itinerary']) and all(entry['days']),p['slug']
  page=(ROOT/'out/products'/p['slug']/'index.html').read_text()
  body=unescape(re.sub('<[^>]+>', '', page.split('<main',1)[1].split('</main>',1)[0]))
  assert entry['intro'].strip() and entry['intro'] in body,p['slug']
  assert all(title in body for title in entry['days']),p['slug']
  assert p['duration']==f"{len(detail['days'])}일" and p['title'].endswith(p['duration'])
  if p['slug']=='hana-7a3c79d27d22':
   assert p['detailBasis']=='AAG2012611017C6' and p['detailCheckedAt']=='2026-12-31'
   days=p['itinerary']
   assert [i for i,d in enumerate(days,1) if '36홀 라운드' in d['plan']]==[2,3,4]
   assert '공항으로 이동' not in days[3]['plan']
   assert '인천' not in days[4]['plan'] and '예정 골프장' not in days[4]['plan']
   assert all('조식 불포함' in d['plan'] for d in days[4:])
   assert all(t in body for t in ('6일차 · 11월 6일','7C2504','01:00 방콕','08:25 인천공항','항공권은 별도'))
   assert '중복 기재' not in body and '전일정 조/중/석식' not in body and '전 일정 조/중/석식' not in body
  else:
   assert p['detailCheckedAt']=='2026-09-30'
  reviewed=curation[p['slug']]
  assert reviewed['sourceUrl']==detail['url']
  prefix=['/images/product-photo-pending.svg'] if p.get('photoPending') else []
  assert p['gallery']==prefix+[x['path'] for x in reviewed['photos']]
  assert p['gallerySubjects']==(['pending'] if prefix else [])+[x['subject'] for x in reviewed['photos']]
  assert len(p['gallery'])==len(p['galleryCaptions'])==len(p['gallerySubjects'])
  assert len(p['gallery'])==len(set(p['gallery']))
  if p.get('photoPending'):
   assert p['gallery'][0]==p['thumb']=='/images/product-photo-pending.svg'
   assert any(x in ('hotel','facility') for x in p['gallerySubjects'][1:]), 'Pending course must not hide verified lodging'
  else:
   assert p['thumb']==p['gallery'][0] and reviewed['photos'][0]['subject'] in ('course','clubhouse')
  assert all(x['subject'] in ('course','clubhouse','hotel','facility') for x in reviewed['photos'])
  if any(x['subject'] in ('hotel','facility') for x in reviewed['photos']):
   assert p['gallerySubjects'][1] in ('hotel','facility'), 'Lodging should follow the primary course photo'
  assert not rejected.intersection(p['gallery'])
  for photo in reviewed['photos']:
   assert any(c['title']==photo['facility'] and photo['src'] in [im['src'] for im in c['images']] for day in detail['days'] for c in day['cards']), 'Photo belongs to another facility or product'
   assert not re.search('입국|미팅|출국|지도|선택관광',photo['facility']), 'Irrelevant gallery card'
  if '현지합류(불가)' in detail['text']: assert '현지 합류 불가' in p.get('quoteNotice','')
 assert p['sourceImage']==d['image']
 assert (ROOT/'public'/p['thumb'].lstrip('/')).is_file()
 assert p['quoteUrl']==f"/products/{p['slug']}/#quote"
 text=' '.join([p['title'],p['summary'],*p['body']])
 assert not re.search(r'원가|대행비|까놓고|거품|—|최저가보장|최저가 보장|판매 1위',text)
 html=(ROOT/'out/products'/p['slug']/'index.html').read_text()
 assert 'id="quote"' in html and p['title'] in html
 assert 'TouristTrip' in html
 assert '1899-7972' not in html and '나침반여행사' not in html
 # Mixed airfare/transfer paragraphs must retain their land transport information.
 if p['sourceCard']==15 and p['sourceDetail'] in (0,2): assert any('송영차량' in x for x in p['includes'])
 if p['sourceCard']==53: assert all('옌바이' not in x and '르블랑' not in x for x in p['galleryCaptions'])
# Generated destination concepts must never be reused as product facility evidence.
assert all('/images/destinations/' not in p['thumb'] for p in products)
identities={}
for p in products:
 for photo in curation[p['slug']]['photos']:
  identity=(p['country'],photo['facility'])
  assert identities.setdefault(photo['src'],identity)==identity, 'Photo reused for a different facility'
  assert photo['sourceWidth']>0 and re.sub(r'/resize/\d+_\d+/', '/resize/0_0/', photo['originalUrl'])==re.sub(r'/resize/\d+_\d+/', '/resize/0_0/', photo['src'])
assert sum(bool(p.get('photoPending')) for p in products)==3
assert sum(any(s in ('hotel','facility') for s in p['gallerySubjects']) for p in products)==72, 'Do not remove verified lodging from galleries'
print('PASS: 76 live-source snapshots, matching duration, facility-bound photos, land-join caveats, mixed inclusion parsing, static quote routes and price safety')
