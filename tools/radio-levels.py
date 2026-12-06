"""Calcula o envelope de energia (4 bandas, 20 fps) de uma prévia de rádio e grava em
assets/js/radio-levels.js, que o visualizador do rádio usa no lugar do Web Audio
(os MP3 vêm do site da Rockstar, sem CORS).

Uso:  python3 tools/radio-levels.py <chave-da-estação> <arquivo.mp3>
      python3 tools/radio-levels.py --check <chave> <arquivo.mp3>   (compara com o salvo)
Precisa de ffmpeg e numpy.
"""
import json
import os
import subprocess
import sys

import numpy as np

FPS = 20
RATE = 22050
BANDS = [(20, 150), (150, 600), (600, 2500), (2500, 10000)]  # graves, médios-graves, médios, agudos
ALPH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'  # o mesmo de radio.js
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'js', 'radio-levels.js')
HEAD = ('/* Envelopes de energia (4 bandas, 20 fps) pré-calculados a partir das prévias oficiais.\n'
        '   Permitem um visualizador que reage ao áudio real sem precisar de CORS. */\n')


def levels(mp3):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', str(RATE), '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768
    hop = RATE // FPS
    n = len(x) // hop
    win = np.hanning(hop * 2)
    freqs = np.fft.rfftfreq(hop * 2, 1 / RATE)
    x = np.pad(x, (0, hop * 2))
    spec = np.abs(np.fft.rfft(np.stack([x[i * hop:i * hop + hop * 2] * win for i in range(n)]), axis=1))
    out = []
    for lo, hi in BANDS:
        e = np.sqrt((spec[:, (freqs >= lo) & (freqs < hi)] ** 2).sum(axis=1))  # RMS da banda
        # teto no percentil 99: é a escala que mais se aproxima dos envelopes já gravados
        v = np.clip(e / max(np.percentile(e, 99), 1e-9), 0, 1)
        out.append(''.join(ALPH[int(round(t * 63))] for t in v))
    return {'fps': float(FPS), 'bands': out}


def load():
    s = open(OUT).read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


if __name__ == '__main__':
    check = sys.argv[1] == '--check'
    key, mp3 = sys.argv[2:4] if check else sys.argv[1:3]
    new = levels(mp3)
    if check:
        old = load()[key]
        for i, (a, b) in enumerate(zip(old['bands'], new['bands'])):
            m = min(len(a), len(b))
            va = np.array([ALPH.index(c) for c in a[:m]]); vb = np.array([ALPH.index(c) for c in b[:m]])
            print(f'banda {i}: correlação {np.corrcoef(va, vb)[0, 1]:.2f}, média salva {va.mean():.1f} nova {vb.mean():.1f}, quadros {len(a)}/{len(b)}')
        sys.exit()
    data = load()
    data[key] = new
    open(OUT, 'w').write(HEAD + 'window.VI_LEVELS = ' + json.dumps(data, separators=(',', ':')) + ';\n')
    assert len(set(len(b) for b in new['bands'])) == 1
    print(key, len(new['bands'][0]), 'quadros gravados')
