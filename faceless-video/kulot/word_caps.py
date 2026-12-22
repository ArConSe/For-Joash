# Caption timing from the actual voice: faster-whisper word timestamps on the exact audio that goes in the
# mix (same silence trim + speed-up as lib.Audio.voice), aligned to the script words. Each caption chunk
# starts on its first word and stays until the next chunk (or its last word + 0.3 s).
# install(): patches lib.Audio.voice and reel.caption_track so episode code needs no changes.
import difflib, os, re, subprocess, tempfile
import lib, reel

_model = None
_placed = {}   # round(start, 3) -> (path, tempo)

def _norm(w): return re.sub(r"[^a-z0-9]", '', w.lower())

def _words(path, tempo, text=None):
    global _model
    if _model is None:
        from faster_whisper import WhisperModel
        _model = WhisperModel(os.environ.get('WHISPER', 'small'), device='cpu', compute_type='int8')
    af = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    if tempo > 1.0001: af += ',atempo=%.3f' % tempo
    with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', path, '-af', af, '-ac', '1', '-ar', '16000', tmp.name])
        segs, _ = _model.transcribe(tmp.name, language='tl', word_timestamps=True, beam_size=5, initial_prompt=text)
        return [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]

def align(text, start, dur, path, tempo):
    """Script words -> (t0, t1) each, from whisper words (matched by spelling, gaps interpolated)."""
    sw = text.split(); hw = _words(path, tempo, text)
    a, b = [_norm(w) for w in sw], [_norm(w[0]) for w in hw]
    tt = [None] * len(sw)
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for i in range(blk.size): tt[blk.a + i] = (hw[blk.b + i][1], hw[blk.b + i][2])
    known = [(i, x) for i, x in enumerate(tt) if x]
    if not known: known = [(0, (0.0, 0.0)), (len(sw) - 1, (dur, dur))]
    if known[0][0] != 0: known.insert(0, (0, (0.0, 0.05)))
    if known[-1][0] != len(sw) - 1: known.append((len(sw) - 1, (dur - .05, dur)))
    for i, x in known: tt[i] = x
    for (i0, x0), (i1, x1) in zip(known, known[1:]):
        for i in range(i0 + 1, i1):
            f = (i - i0) / (i1 - i0); t = x0[1] + (x1[0] - x0[1]) * f; tt[i] = (t, t + .05)
    return [(start + x0, start + x1) for x0, x1 in tt], sum(1 for x in known), len(sw)

def chunks(words, max_words=4, max_chars=24):
    out, cur = [], []
    for i, w in enumerate(words):
        if cur and (len(cur) >= max_words or len(' '.join(words[j] for j in cur + [i])) > max_chars):
            out.append(cur); cur = []
        cur.append(i)
        if w.endswith(('.', '!', '?', ':')) or (w.endswith(',') and len(cur) >= 2): out.append(cur); cur = []
    if cur: out.append(cur)
    return out

def install():
    orig_voice, orig_track = lib.Audio.voice, reel.caption_track
    def voice(self, path, start, gain=1.0, max_dur=None, who=None):
        ln, tempo = orig_voice(self, path, start, gain, max_dur, who)
        _placed[round(start, 3)] = (path, tempo, ln)
        return ln, tempo
    def track(text, start, dur, who=None, **kw):
        hit = _placed.get(round(start, 3))
        if not hit or os.environ.get('WORDCAPS') == '0': return orig_track(text, start, dur, who, **kw)
        path, tempo, ln = hit
        times, nk, nw = align(text, start, ln, path, tempo)
        words = text.split(); ch = chunks(words)
        for n, idx in enumerate(ch):
            t0 = times[idx[0]][0]
            t1 = times[ch[n + 1][0]][0] if n + 1 < len(ch) else times[idx[-1]][1] + 0.3
            reel.CAPS.append((t0, max(t1, t0 + 0.3), ' '.join(words[i] for i in idx)))
        print('  captions from speech: %d/%d words matched (%s)' % (nk, nw, os.path.basename(path)))
    lib.Audio.voice = voice; reel.caption_track = track
    import sys
    for m in list(sys.modules.values()):  # modules that did `from reel import *` / `from lib import *`
        if m is None or m in (lib, reel): continue
        if getattr(m, 'caption_track', None) is orig_track: m.caption_track = track
