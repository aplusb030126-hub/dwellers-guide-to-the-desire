"""Drive 06_real/python refine ([검토] drawings) → site data (assets/drive-plans.js, plans.json, process.json, plans/rp-*.jpg).

Used by the hourly scheduled sync. Work dir (default /tmp/rp):
  list.json            real plan folder listing: [{"id","title","size"}...]  (title like [검토] 20261214_0200_08_..._openai_sunburst_20261214_211703_0a9c66.png)
  img/<id>.png         downloaded plan images
  data/society_<batch>.json, data/world_<batch>.json, data/space_<batch>_<NNN>.json
  data/summary_<batch>.json  article summaries → assets/summaries.json (merged by build, or alone by `summaries`)
      society_<batch>.json already carries article_summary (12/05~), so build merges it with no extra download.
      Fallback: Drive folder 1QCkdlNQ3KShcjmgTdPmTjtHPbNygl1Tr holds summary_<batch>.json; fetch each batch in need's batches_needing_summary
      (download_file_content, or read_file_content and save the JSON array to data/summary_<batch>.json).

  python3 tools/realplan_sync.py need     # which real plan ids are not on the site yet, and which batches need text
  python3 tools/realplan_sync.py collect  # copy Drive downloads (/tmp/claude-tool-results/**) into the work dir
  python3 tools/realplan_sync.py build    # add them to the site data (every drawing, same search or not) + merge summaries
  python3 tools/realplan_sync.py summaries  # merge data/summary_*.json into assets/summaries.json only
"""
import json, os, re, sys, glob, shutil, unicodedata
from urllib.parse import urlparse

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = os.environ.get('RP_DIR', '/tmp/rp')
KEYS = ['privacy', 'recognition', 'accumulation', 'belonging', 'security', 'escape']
nfc = lambda s: unicodedata.normalize('NFC', s)
norm = lambda s: re.sub(r'[\s_+·]', '', nfc(s).lower())
batch = lambda p: [m['value'] for m in p['meta'] if m['label'] == 'Batch'][0]


def load_site():
    s = open(R + '/assets/drive-plans.js', encoding='utf-8').read()
    def grab(name):
        k = 'window.%s = ' % name
        if k not in s: return None
        i = s.index(k) + len(k)
        return json.JSONDecoder().raw_decode(s[i:])[0]
    return grab('__extraPlans'), grab('__planAlias') or {}


REFINE = '06_real / python refine'
HIDDEN = json.load(open(R + '/tools/plan_hidden.json', encoding='utf-8'))  # drawings removed on request: never re-added
# "[검토] 20261214_0200_03_선덜랜드_대_노팅엄_포레스트_openai_sunburst_20261214_211703_0a9c66.png"
REV = re.compile(r'^(?:\[검토\]\s*)?(\d{8}_\d{4}_\d{2}_.+?)(?:\s*\(\d+\))?_[a-z0-9]+_[a-z0-9]+_(\d{8}_\d{6})_[0-9a-f]+\.png$', re.I)  # [검토] prefix optional; drop ' (1)' copy suffix


def listing():
    """python refine [검토] drawings only, newest render per batch+number; title normalised to <batch>_<NN>_<search>.png"""
    best = {}
    for f in json.load(open(W + '/list.json', encoding='utf-8')):
        m = REV.match(nfc(f['title']).strip())
        if not m: continue
        g = dict(f, title=m.group(1) + '.png', ver=m.group(2), orig=nfc(f['title']))
        k = g['title'][:16]
        if k in HIDDEN['keys'] or f['id'] in HIDDEN['ids']: continue  # taken off the site on request
        if k not in best or g['ver'] > best[k]['ver']: best[k] = g
    return list(best.values())


def src(p):
    return [m['value'] for m in p['meta'] if m['label'] == 'Source'][0]


def legacy_keys(plans):
    """search+batch already on the site from before python refine — left as they are"""
    return {(batch(p), norm(p['query'])) for p in plans if src(p) != REFINE}


def on_site_ids():
    plans, alias = load_site()
    ids = {p['id'][6:] for p in plans}  # folded (aliased) ids are not on the site: re-added
    return ids, plans


def has_jpg(i):
    return os.path.exists('%s/assets/plans/rp-%s.jpg' % (R, i))


def cmd_need():
    ids, plans = on_site_ids()
    have_b = {batch(p) for p in plans}
    new = [f for f in listing() if f['id'] not in ids]  # overlaps with older plans: python refine wins (swapped in build)
    nb = sorted(b for b in {f['title'][:13] for f in new}
                if not (os.path.exists('%s/data/society_%s.json' % (W, b)) and os.path.exists('%s/data/world_%s.json' % (W, b))))
    print(json.dumps({'new_images': [[f['id'], f['title']] for f in new if not has_jpg(f['id'])],
                      'new_plans': len(new), 'batches_needing_text': nb,
                      'summary_folder': SUMMARY_FOLDER, 'batches_needing_summary': need_summary(nb + sorted({f['title'][:13] for f in new}))}, ensure_ascii=False, indent=1))


SUMMARY_FOLDER = '1QCkdlNQ3KShcjmgTdPmTjtHPbNygl1Tr'  # Drive: summary_<batch>.json files


def need_summary(extra=()):
    """batches on the site (or about to be) with a plan whose article summary is missing and not downloaded yet"""
    S = json.load(open(R + '/assets/summaries.json', encoding='utf-8'))
    pj = json.load(open(R + '/assets/plans.json', encoding='utf-8'))
    bs = {r['batch'] for r in pj if r['batch'] + '|' + r['keyword'] not in S} | set(extra)
    done = set(S.get('_batches') or [])  # batches whose summary file was already merged (unreadable articles stay empty)
    have = lambda b: any(os.path.exists('%s/data/%s_%s.json' % (W, k, b)) for k in ('summary', 'society'))
    return sorted(b for b in bs if b >= '20261205' and b not in done and not have(b))


def merge_summaries():
    """data/summary_<batch>.json ([{id, keyword, article_summary, status}]) → assets/summaries.json ('<batch>|<keyword>': text)"""
    p = R + '/assets/summaries.json'
    S = json.load(open(p, encoding='utf-8')); n = 0
    # society_<batch>.json (already downloaded for the text) carries article_summary since 12/05; summary_<batch>.json is the fallback
    for f in sorted(glob.glob(W + '/data/summary_*.json')) + sorted(glob.glob(W + '/data/society_*.json')):
        try: d = json.load(open(f, encoding='utf-8'))
        except Exception: continue
        for x in d if isinstance(d, list) else []:
            t = ' '.join(str(x.get('article_summary') or '').replace('\\n', '\n').split())
            if not t or not x.get('id') or not x.get('keyword'): continue
            k = x['id'][:13] + '|' + nfc(x['keyword'])
            if S.get(k) != t: S[k] = t; n += 1
        b = re.search(r'(\d{8}_\d{4})', os.path.basename(f)).group(1)
        if not any('article_summary' in x for x in d if isinstance(x, dict)): continue
        if b not in S.setdefault('_batches', []): S['_batches'].append(b); S['_batches'].sort(); n += 0.001
    if n: json.dump(S, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    return int(n)


def cmd_collect():
    os.makedirs(W + '/img', exist_ok=True); os.makedirs(W + '/data', exist_ok=True)
    by_size = {int(f['size']): f for f in listing() if f.get('size')}
    n = 0
    found = glob.glob('/tmp/claude-tool-results/**/*', recursive=True)
    found += glob.glob(os.path.expanduser('~/.claude/projects/**/tool-results/**/*'), recursive=True)  # where Drive downloads land now
    for f in found:
        if not os.path.isfile(f): continue
        if f.endswith('.png') and os.path.getsize(f) in by_size:
            shutil.copy(f, '%s/img/%s.png' % (W, by_size[os.path.getsize(f)]['id'])); n += 1
        elif f.endswith('.json') and 'blob' in f:
            try: d = json.load(open(f, encoding='utf-8'))
            except Exception: continue
            if isinstance(d, list) and d and isinstance(d[0], dict) and 'search_reason' in d[0]:
                name = 'society_' + d[0]['id'][:13]
            elif isinstance(d, dict) and d.get('agent') == '02_world' and d.get('batch_id'):
                name = 'world_' + d['batch_id']
            elif isinstance(d, list) and d and isinstance(d[0], dict) and 'article_summary' in d[0]:
                name = 'summary_' + d[0]['id'][:13]
            elif isinstance(d, dict) and d.get('agent') == '03_space' and d.get('spaces'):
                if len(d['spaces']) > 1:  # older batches keep every space in one file: split it
                    for sp in d['spaces']:
                        json.dump(dict(d, spaces=[sp]), open('%s/data/space_%s.json' % (W, sp['source_id']), 'w', encoding='utf-8'), ensure_ascii=False)
                    n += 1; continue
                name = 'space_' + d['spaces'][0]['source_id']
            else: continue
            shutil.copy(f, '%s/data/%s.json' % (W, name)); n += 1
    print('collected', n)


def to_jpg(src, dst):
    from PIL import Image
    Image.open(src).convert('RGB').resize((1100, 1100), Image.LANCZOS).save(dst, quality=86)


def cmd_build():
    plans, alias = load_site()
    pj = json.load(open(R + '/assets/plans.json', encoding='utf-8'))
    P = json.load(open(R + '/assets/process.json', encoding='utf-8'))
    ids, _ = on_site_ids()
    press = {}
    for v in P.values():
        for pr, u in (v.get('s1', {}).get('sources') or []):
            press.setdefault(urlparse(u).netloc.replace('www.', ''), pr)
    pjk = {r['driveId']: r for r in pj}
    byk = {(batch(p), norm(p['query'])): p for p in plans}
    added, swapped, skipped = [], 0, []
    for f in sorted(listing(), key=lambda f: f['title']):
        if f['id'] in ids: continue
        png = '%s/img/%s.png' % (W, f['id'])
        if not os.path.exists(png) and not has_jpg(f['id']): skipped.append(f['orig'] + ' (no image)'); continue
        t = f['title'][:-4]; b = t[:13]; nn = int(t[14:16]); sid = '%s_%03d' % (b, nn)
        out = 'assets/plans/rp-%s.jpg' % f['id']
        p = byk.get((b, norm(t[17:])))
        if p:  # newer python refine render of a search already on the site → swap the drawing
            prev = R + '/' + p['image'][2:]
            if os.path.exists(png): to_jpg(png, R + '/' + out)
            p['image'] = './' + out
            if os.path.basename(prev).startswith('rp-') and os.path.exists(prev) and prev != R + '/' + out: os.remove(prev)
            if p['id'][6:] in pjk: pjk[p['id'][6:]]['image'] = './' + out
            for m in p['meta']:
                if m['label'] == 'Source': m['value'] = REFINE  # older plan of the same search → python refine drawing wins
            oid = p['id'][6:]
            if oid != f['id']:  # take the refine id so the next run sees it on the site; old id → alias
                alias[oid] = f['id']; p['id'] = 'drive-' + f['id']
                if oid in pjk: r = pjk.pop(oid); r['driveId'] = f['id']; pjk[f['id']] = r
            swapped += 1; continue
        try:
            soc = {x['id']: x for x in json.load(open('%s/data/society_%s.json' % (W, b), encoding='utf-8'))}[sid]
            w = {x['source_id']: x for x in json.load(open('%s/data/world_%s.json' % (W, b), encoding='utf-8'))['worlds']}[sid]
            sp = json.load(open('%s/data/space_%s.json' % (W, sid), encoding='utf-8'))['spaces'][0]
        except Exception as e:
            skipped.append('%s (text missing: %s)' % (f['orig'], e)); continue
        if os.path.exists(png): to_jpg(png, R + '/' + out)
        q = soc['keyword']
        dom = lambda u: urlparse(u).netloc.replace('www.', '')
        srcs = [[press.get(dom(u), dom(u)), u] for u in soc.get('sources', [])]
        conds = w.get('conditions', []); fm = sp.get('form', {})
        s1 = {'keyword': q, 'reason': soc.get('search_reason', ''), 'desire': soc.get('social_desire', ''),
              'note': soc.get('desire_note', ''), 'src': 'aplusb030126 · 01_society/history/society_%s.json' % b, 'sources': srcs}
        P[sid] = {'s1': s1,
                  's2': {'title': w['title'], 'year': w.get('year'), 'core': w.get('premise', ''), 'resident': sp.get('household', ''),
                         'scenario': w.get('scenario', []), 'good_home': w.get('tension', ''),
                         'living': [[c['category'], c.get('before', ''), c['after']] for c in conds], 'absurd': w.get('absurd', []),
                         'src': 'yunseo031214 · 02_world/world_%s.json' % b},
                  's3': {'title': sp['title'], 'household': sp.get('household', ''), 'concept': sp.get('concept', ''),
                         'glance': fm.get('glance', ''), 'outline': fm.get('outline', ''), 'ops': fm.get('ops', []),
                         'order': fm.get('order', ''), 'why': fm.get('why', ''),
                         'near': [[x['a'], x['b'], x['why']] for x in sp.get('near', [])],
                         'far': [[x['a'], x['b'], x['why']] for x in sp.get('far', [])],
                         'absurd': [[x['point'], x['space']] for x in sp.get('absurd', [])],
                         'lexicon': [[x['ko'], x['en'], x['desc']] for x in sp.get('lexicon', [])]}}
        at = '%s.%s.%s %s:%s' % (b[:4], b[4:6], b[6:8], b[9:11], b[11:13])
        news = {'reason': s1['reason'], 'note': s1['note'], 'desire': s1['desire'],
                'sources': [{'url': u, 'press': pr, 'title': ''} for pr, u in srcs]}
        e = {'id': 'drive-' + f['id'], 'no': '', 'title': sp['title'], 'group': '', 'desire': s1['desire'],
             'condition': '검색어 「%s」에서 나온 세계 「%s」.' % (q, w['title']),
             'summary': conds[0]['after'] if conds else '', 'scenario': ['%s · %s' % (c['category'], c['after']) for c in conds],
             'meta': [{'label': 'Search', 'value': q}, {'label': 'World', 'value': w['title']},
                      {'label': 'Batch', 'value': b}, {'label': 'Source', 'value': REFINE}],
             'image': './' + out, 'query': q, 'news': news, 'at': at, 'band': 5, 'live': True}
        added.append(e); byk[(b, norm(q))] = e
        pjk[f['id']] = {'driveId': f['id'], 'batch': b, 'n': 10, 'title': sp['title'], 'keyword': q, 'world': w['title'],
                        'desire': s1['desire'], 'concept': sp.get('concept', ''), 'household': sp.get('household', ''), 'at': at,
                        'image': './' + out, 'world_b': [[c['category'], c['after']] for c in conds], 'world_b_src': '02', 'news': news}
    allp = plans + added
    allp.sort(key=lambda p: (p['at'], int(p['no'] or 9999)))
    for j, p in enumerate(allp):
        p['no'] = '%03d' % (j + 1); p['group'] = KEYS[j % 6]
    bs = sorted({batch(p) for p in allp}, reverse=True)
    for p in allp: p['band'] = min(bs.index(batch(p)), 5)
    kept = allp  # every drawing stays, even with the same search (the worlds differ)
    keptids = {p['id'][6:] for p in kept}
    new_alias = {}  # old folds: keep only for ids that are still not on the site
    for old, tgt in alias.items():
        while tgt in alias and tgt not in keptids and alias[tgt] != tgt: tgt = alias[tgt]
        if old not in keptids and old != tgt: new_alias[old] = tgt
    js = ('/* AUTO-GENERATED from Google Drive 사방팔방/04_plan + 06_real/real plan + 06_real/python refine — do not edit by hand. */\n'
          'window.__extraPlans = %s;\nwindow.__planSync = %s;\n'
          '/* plans folded into the newest same-day plan of the same search: old id → kept id */\n'
          'window.__planAlias = %s;\nwindow.__drivePlans = window.__extraPlans;\n') % (
        json.dumps(kept, ensure_ascii=False),
        json.dumps({'count': len(kept), 'batches': sorted({batch(p) for p in kept}, reverse=True)}),
        json.dumps(new_alias))
    open(R + '/assets/drive-plans.js', 'w', encoding='utf-8').write(js)
    open(R + '/assets/plans.json', 'w', encoding='utf-8').write(
        json.dumps([r for r in pjk.values() if r['driveId'] in keptids], ensure_ascii=False))
    open(R + '/assets/process.json', 'w', encoding='utf-8').write(json.dumps(P, ensure_ascii=False, separators=(',', ':')))
    print(json.dumps({'added': len(added), 'swapped': swapped, 'skipped': skipped, 'total': len(kept), 'summaries': merge_summaries(),
                      'latest': max(p['at'] for p in kept)}, ensure_ascii=False))


if __name__ == '__main__':
    {'need': cmd_need, 'collect': cmd_collect, 'build': cmd_build,
     'summaries': lambda: print('summaries merged', merge_summaries())}[sys.argv[1]]()
