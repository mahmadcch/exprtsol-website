import os,re,json,sys,collections,html,posixpath
root=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else 'dist')
pages=[]
for d,_,fs in os.walk(root):
    for f in fs:
        if f.endswith('.html'):
            pages.append(os.path.join(d,f))
pages.sort()
def url(p):
    r=os.path.relpath(p,root)
    if r=='index.html': return '/'
    if r.endswith('/index.html'): return '/'+r[:-10]
    return '/'+r
urls={url(p):p for p in pages}
tit=collections.defaultdict(list); desc=collections.defaultdict(list); h1s=collections.defaultdict(list)
issues=[]
def strip(s): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',s))).strip()
for p in pages:
    u=url(p); s=open(p,encoding='utf8').read()
    t=re.search(r'<title>(.*?)</title>',s,re.S); t=strip(t.group(1)) if t else ''
    d=re.search(r'<meta name="description" content="(.*?)"',s,re.S); d=html.unescape(d.group(1)) if d else ''
    can=re.search(r'<link rel="canonical" href="(.*?)"',s)
    rob=re.search(r'<meta name="robots" content="(.*?)"',s)
    h1=re.findall(r'<h1[^>]*>(.*?)</h1>',s,re.S)
    heads=[(int(m.group(1)),strip(m.group(2))) for m in re.finditer(r'<h([1-6])[^>]*>(.*?)</h\1>',s,re.S)]
    imgs=re.findall(r'<img\b[^>]*>',s)
    noalt=[i for i in imgs if 'alt=' not in i]
    ld=re.findall(r'<script type="application/ld\+json">(.*?)</script>',s,re.S)
    bad=0; types=[]
    for j in ld:
        try:
            o=json.loads(j); 
            g=o.get('@graph',[o]) if isinstance(o,dict) else o
            types+= [x.get('@type') for x in g]
        except Exception as e: bad+=1
    og=bool(re.search(r'property="og:title"',s)); tw=bool(re.search(r'name="twitter:card"',s))
    lang=re.search(r'<html[^>]*lang="([^"]+)"',s)
    vp='name="viewport"' in s
    words=len(strip(re.sub(r'<(script|style)[^>]*>.*?</\1>','',s,flags=re.S)).split())
    tit[t].append(u); desc[d].append(u); h1s[strip(h1[0]) if h1 else ''].append(u)
    skips=[]
    prev=0
    for lv,_ in heads:
        if prev and lv>prev+1: skips.append((prev,lv))
        prev=lv
    row=dict(u=u,t=len(t),d=len(d),can=can.group(1) if can else None,rob=rob.group(1) if rob else None,h1=len(h1),skips=skips[:3],noalt=len(noalt),ldbad=bad,types=types,og=og,tw=tw,lang=lang.group(1) if lang else None,vp=vp,words=words,imgs=len(imgs))
    issues.append(row)
for r in issues:
    flags=[]
    if not (30<=r['t']<=62): flags.append(f"title{r['t']}")
    if not (110<=r['d']<=165): flags.append(f"desc{r['d']}")
    if not r['can']: flags.append('nocanon')
    elif r['can'].rstrip('/')!=('https://exprtsol.com'+r['u']).rstrip('/'): flags.append('canon-mismatch:'+r['can'])
    if r['h1']!=1: flags.append(f"h1={r['h1']}")
    if r['skips']: flags.append(f"hskip{r['skips']}")
    if r['noalt']: flags.append(f"noalt{r['noalt']}")
    if r['ldbad']: flags.append('badjsonld')
    if not r['og'] or not r['tw']: flags.append('og/tw')
    if r['lang']!='en': flags.append('lang')
    if r['words']<400 and r['u'] not in ('/404.html','/thank-you.html'): flags.append(f"thin{r['words']}")
    print(r['u'].ljust(48),'t',r['t'],'d',r['d'],'w',r['words'],r['rob'] or '',','.join(map(str,r['types'])) ,'|',' '.join(flags))
print('\nDUP titles',{k:v for k,v in tit.items() if len(v)>1})
print('DUP desc',{k[:50]:v for k,v in desc.items() if len(v)>1})
print('DUP h1',{k:v for k,v in h1s.items() if len(v)>1})
# links
broken=collections.defaultdict(set)
inl=collections.Counter()
for p in pages:
    s=open(p,encoding='utf8').read(); u0=url(p)
    for h in re.findall(r'href="([^"#]*)(#[^"]*)?"',s):
        href=h[0].split('?')[0]
        if href=='' : continue
        if not href or href.startswith(('http','mailto:','tel:','data:','javascript')): continue
        base=u0 if u0.endswith('/') else os.path.dirname(u0)+'/'
        t=posixpath.normpath(posixpath.join(base,href)) if not href.startswith('/') else href
        if href.endswith('/') and not t.endswith('/'): t+='/'
        cand=[t,t+'/' if not t.endswith('/') else t]
        ok=any(c in urls for c in cand) or os.path.exists(root+t.rstrip('/')) 
        if not ok: broken[u0].add(href)
        else: inl[t if t in urls else t+'/']+=1
print('\nBROKEN',dict(broken))
sm=open(root+'/sitemap.xml').read(); smu=re.findall(r'<loc>https://exprtsol.com(.*?)</loc>',sm)
print('sitemap',len(smu),'pages',len(urls))
print('in pages not sitemap',[u for u in urls if u not in smu and u not in('/404.html','/thank-you.html')])
print('in sitemap not pages',[u for u in smu if u not in urls])
print('orphans',[u for u in urls if u not in('/','/404.html','/thank-you.html') and inl[u]==0])
print(open(root+'/robots.txt').read())
PROBLEMS=[r['u'] for r in issues if (not (30<=r['t']<=62) and r['u'] not in('/404.html','/thank-you.html')) or r['h1']!=1 and r['u']!='/thank-you.html' or r['ldbad'] or (not r['can'] and r['u'] not in('/404.html','/thank-you.html'))]
print('\nSUMMARY pages',len(pages),'problems',len(PROBLEMS),'broken',sum(len(v) for v in broken.values()),'dup_titles',sum(1 for v in tit.values() if len(v)>1))
sys.exit(1 if PROBLEMS or broken or any(len(v)>1 for v in tit.values()) else 0)
