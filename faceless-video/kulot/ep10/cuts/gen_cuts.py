# Short cuts from a finished 90 s episode (HyperFrames). Usage: python3 gen_cuts.py <timeline.json> <episode.mp4> <outdir>
# Each cut = hook card (2 s) over the first clip, the clips back to back, then an end slate with the question + SATIRE.
import json, os, sys
tl, mp4, out = json.load(open(sys.argv[1])), os.path.abspath(sys.argv[2]), sys.argv[3]
S, D = tl['START'], tl['DUR']
seg = lambda a, b: (round(S[a], 2), round(S[b] + D[b], 2))     # beats a..b inclusive
CUTS = {
 'punchline': dict(clips=[seg(1, 1), seg(3, 4), seg(8, 9)], kick='Tulong-medikal sa 2027 budget', big='PIPILA ULIT PO BA KAMI?', kw='PIPILA',
                   q='Tulong ba o karapatan?', note='Isulat sa komento!'),
 'batas101': dict(clips=[seg(6, 6), seg(10, 12)], kick='BATAS 101', big='KARAPATAN MO ANG KALUSUGAN', kw='KARAPATAN',
                  q='Alam mo na ang karapatan mo?', note='I-share sa pamilya.'),
 'teaser': dict(clips=[seg(8, 9)], kick='Doble ang pondo sa tulong-medikal...', big='PERO PILA PA RIN?', kw='PILA',
                q='Panoorin ang buong balita!', note='Balitang Kulot #10'),
}
SL = 2.2
def bigline(big, kw):
    return ' '.join(f'<span class="kw">{w}</span>' if ''.join(c for c in w if c.isalnum()).upper() == kw else f'<span class="w">{w}</span>' for w in big.split(' '))
TPL = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'cuts', 'cut_tpl.html')).read()
for name, c in CUTS.items():
    vids, t = [], 0.0
    for i, (a, b) in enumerate(c['clips']):
        d = round(b - a, 2)
        vids.append(f'<video id="v{i}" class="clip" data-start="{round(t, 2)}" data-duration="{d}" data-media-start="{a}" src="ep.mp4"></video>')
        t += d
    T = round(t + SL, 2)
    h = (TPL.replace('%VIDS%', '\n  '.join(vids)).replace('%D%', str(T)).replace('%SEG%', str(round(t, 2))).replace('%SL%', str(SL))
         .replace('%KICK%', c['kick']).replace('%BIG%', bigline(c['big'], c['kw'])).replace('%Q%', c['q']).replace('%NOTE%', c['note']))
    d = os.path.join(out, name); os.makedirs(d, exist_ok=True)
    if not os.path.exists(f'{d}/ep.mp4'): os.symlink(mp4, f'{d}/ep.mp4')
    open(f'{d}/index.html', 'w').write(h); json.dump({'name': f'kulot-{name}'}, open(f'{d}/hyperframes.json', 'w'))
    print(name, 'length %.1f s' % T, c['clips'])
