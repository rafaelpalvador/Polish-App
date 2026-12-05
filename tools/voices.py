"""Gera os áudios embutidos do app com as vozes Piper polonesas (Gosia e Darkman).
Uso: python tools/voices.py texts.json models_dir cache_dir out_dir
- texts.json: lista [{k: texto, v: "gosia"|"darkman"}] feita por tools/texts.js
- cache_dir: áudios já gerados (reaproveitados entre builds; só o que é novo é gerado)
- out_dir: recebe c/<hash>.ogg e index.js (window.AUDIO_INDEX = {texto: arquivo})
"""
import hashlib, json, os, shutil, subprocess, sys, tempfile, wave
from multiprocessing import Pool

texts_path, models, cache, out = sys.argv[1:5]
MODELS = {'gosia': 'pl_PL-gosia-medium.onnx', 'darkman': 'pl_PL-darkman-medium.onnx'}
_voices = {}


def name(item):
    return item['v'] + '-' + hashlib.sha1(item['k'].encode('utf-8')).hexdigest()[:14] + '.ogg'


def init():
    from piper import PiperVoice
    for v, f in MODELS.items():
        _voices[v] = PiperVoice.load(os.path.join(models, f))


def synth(item):
    dst = os.path.join(cache, name(item))
    if os.path.exists(dst) and os.path.getsize(dst) > 0:
        return None
    voice = _voices[item['v']]
    fd, wav = tempfile.mkstemp(suffix='.wav'); os.close(fd)
    fd2, tmp_ogg = tempfile.mkstemp(suffix='.ogg', dir=cache); os.close(fd2)
    try:
        with wave.open(wav, 'wb') as wf:
            if hasattr(voice, 'synthesize_wav'):
                voice.synthesize_wav(item['k'], wf)
            else:
                voice.synthesize(item['k'], wf)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-c:a', 'libopus', '-b:a', '20k', '-application', 'voip', tmp_ogg], check=True)
        os.replace(tmp_ogg, dst)
        tmp_ogg = None
        return None
    except Exception as e:  # uma frase com problema não derruba o build
        return f"{item['k'][:60]}: {e}"
    finally:
        if os.path.exists(wav):
            os.remove(wav)
        if tmp_ogg and os.path.exists(tmp_ogg):
            os.remove(tmp_ogg)


if __name__ == '__main__':
    with open(texts_path, encoding='utf-8') as f:
        items = json.load(f)
    os.makedirs(cache, exist_ok=True)
    todo = [i for i in items if not (os.path.exists(os.path.join(cache, name(i))) and os.path.getsize(os.path.join(cache, name(i))) > 0)]
    print(f'{len(items)} frases, {len(todo)} novas para gerar', flush=True)
    if todo:
        with Pool(os.cpu_count() or 2, initializer=init) as pool:
            for n, err in enumerate(pool.imap_unordered(synth, todo, chunksize=16), 1):
                if err: print('falhou:', err, flush=True)
                if n % 500 == 0: print(f'  {n}/{len(todo)}', flush=True)
    os.makedirs(os.path.join(out, 'c'), exist_ok=True)
    index, total = {}, 0
    for i in items:
        src = os.path.join(cache, name(i))
        if os.path.exists(src) and os.path.getsize(src) > 0:
            shutil.copyfile(src, os.path.join(out, 'c', name(i)))
            index[i['k']] = 'c/' + name(i); total += os.path.getsize(src)
    with open(os.path.join(out, 'index.js'), 'w', encoding='utf-8') as f:
        f.write('window.AUDIO_INDEX=' + json.dumps(index, ensure_ascii=False, separators=(',', ':')) + ';')
    print(f'{len(index)} áudios no app, {total / 1e6:.1f} MB', flush=True)
