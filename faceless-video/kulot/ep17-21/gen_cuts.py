# Cuts (punchline, batas101, teaser) + cover for eps 17-21 from each episode's timeline.json. Usage: python3 gen.py 17 [18 ...]
import json, os, sys
H = os.path.expanduser('~'); sys.path.insert(0, H + '/eps')
EP = {
 17: dict(p=('Bagong Bise sa Pasko', 'SAAN KAMI BOBOTO?', 'BOBOTO', 'Mabilis ba o tama lang?'), b=('BATAS 101', 'PAANO PINIPILI ANG BISE?', 'BISE'),
          t=('Bakante ang upuan ng Bise...', 'PAMASKONG BUNDLE?', 'BUNDLE'), c=('BAGONG BISE SA PASKO', 'SAAN KAMI BOBOTO?', 'BOBOTO')),
 18: dict(p=('Upuan sa Senado, bakante', 'AKO MUNA PO?', 'MUNA', 'Ayos lang ba ang bakanteng upuan?'), b=('BATAS 101', '24 ANG SENADOR', '24'),
          t=('Kapag naging Bise ang senador...', 'SINO ANG UUPO?', 'UUPO'), c=('UPUANG BAKANTE', 'SINO ANG UUPO?', 'UUPO')),
 19: dict(p=('Walang coding sa Pasko', 'PERO MAY HUKAY!', 'HUKAY', 'Patas ba?'), b=('BATAS 101', 'KAILAN WALANG CODING?', 'CODING'),
          t=('Regalo sa motorista: walang coding...', 'PERO MAY HUKAY!', 'HUKAY'), c=('WALANG CODING...', 'PERO MAY HUKAY!', 'HUKAY')),
 20: dict(p=('Rehistro ng botante', 'BALIK SA 2027!', '2027', 'Rehistrado ka na ba?'), b=('BATAS 101', 'MAGPAREHISTRO NANG MAAGA', 'MAAGA'),
          t=('Magpaparehistro ka?', 'PASKO MUNA!', 'PASKO'), c=('MAGPAPAREHISTRO KA?', 'PASKO MUNA!', 'PASKO')),
 21: dict(p=('Bawal dito, may zone doon', 'ANG LUSIS KO?', 'LUSIS', 'Sa inyo, bawal o may zone?'), b=('BATAS 101', 'SAAN PUWEDE ANG PAPUTOK?', 'PAPUTOK'),
          t=('Bagong Taon na!', 'BAWAL O MAY ZONE?', 'ZONE'), c=('BAGONG TAON NA!', 'BAWAL O MAY ZONE?', 'ZONE')),
}
TPL, CTPL, SL = open(H + '/cuts/cut_tpl.html').read(), open(H + '/cuts/cover_tpl.html').read(), 2.2
def bigline(big, kw): return ' '.join(f'<span class="kw">{w}</span>' if ''.join(c for c in w if c.isalnum()).upper() == kw else f'<span class="w">{w}</span>' for w in big.split(' '))
for n in map(int, sys.argv[1:]):
    m = __import__(f'ep{n}_lines'); keys = [l[0] for l in m.LINES]; slug = m.SLUG
    tl = json.load(open(f'{H}/ep{n}/page/timeline.json')); S, D = tl['START'], tl['DUR']
    mp4 = f'{H}/ep{n}/page/out/balitang_kulot_{slug}.mp4'
    seg = lambda a, b: (round(S[a], 2), round(S[b] + D[b], 2))
    r, l1 = keys.index('r1'), keys.index('l1'); p = l1 - 1; e = EP[n]
    CUTS = {'punchline': dict(clips=[seg(1, 1), seg(p - 1, p)], kick=e['p'][0], big=e['p'][1], kw=e['p'][2], q=e['p'][3], note='Isulat sa komento!'),
            'batas101': dict(clips=[seg(r + 1, r + 1), seg(l1, l1 + 2)], kick=e['b'][0], big=e['b'][1], kw=e['b'][2], q='Alam mo na?', note='I-share sa pamilya.'),
            'teaser': dict(clips=[seg(p - 1, p)], kick=e['t'][0], big=e['t'][1], kw=e['t'][2], q='Panoorin ang buong balita!', note=f'Balitang Kulot #{n}')}
    for name, c in CUTS.items():
        vids, t = [], 0.0
        for i, (a, b) in enumerate(c['clips']):
            d = round(b - a, 2); vids.append(f'<video id="v{i}" class="clip" data-start="{round(t, 2)}" data-duration="{d}" data-media-start="{a}" src="ep.mp4"></video>'); t += d
        h = (TPL.replace('%VIDS%', '\n  '.join(vids)).replace('%D%', str(round(t + SL, 2))).replace('%SEG%', str(round(t, 2))).replace('%SL%', str(SL))
             .replace('%KICK%', c['kick']).replace('%BIG%', bigline(c['big'], c['kw'])).replace('%Q%', c['q']).replace('%NOTE%', c['note']))
        dd = f'{H}/cuts/ep{n}/{name}'; os.makedirs(dd, exist_ok=True)
        if os.path.lexists(f'{dd}/ep.mp4'): os.remove(f'{dd}/ep.mp4')
        os.symlink(mp4, f'{dd}/ep.mp4'); open(f'{dd}/index.html', 'w').write(h); json.dump({'name': f'kulot-{name}'}, open(f'{dd}/hyperframes.json', 'w'))
    dd = f'{H}/cuts/ep{n}/cover'; os.makedirs(dd, exist_ok=True)
    if os.path.lexists(f'{dd}/ep.mp4'): os.remove(f'{dd}/ep.mp4')
    os.symlink(mp4, f'{dd}/ep.mp4')
    open(f'{dd}/index.html', 'w').write(CTPL.replace('%AT%', str(round(S[p] + D[p] * .6, 2))).replace('%L1%', e['c'][0]).replace('%L2%', bigline(e['c'][1], e['c'][2])).replace('%N%', str(n)))
    json.dump({'name': 'kulot-cover'}, open(f'{dd}/hyperframes.json', 'w'))
    print(n, 'cuts ok')
