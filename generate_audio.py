import json, subprocess, tempfile
from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro import KPipeline
root=Path('site/audio'); root.mkdir(parents=True,exist_ok=True)
lessons=json.loads(Path('audio-lessons.json').read_text())
manifest={}
voices=['af_heart','am_michael','bf_emma']
cast={'Miki':'af_heart','Ken':'am_michael','Daniel':'am_adam','Father':'am_michael','Mother':'af_bella','Staff':'af_nicole','Emma':'af_bella','Sophie':'bf_emma'}
cast.update({'Anju':'af_heart','Lumi':'af_nicole','Leo':'am_michael','Iris':'bf_emma','Chloe':'af_bella'})
cast.update({'Takeshi':'am_michael','David':'am_adam','Sarah':'bf_emma'})
pipelines={}
def speak(line,voice):
    lang=voice[0]
    if lang not in pipelines: pipelines[lang]=KPipeline(lang_code=lang)
    segments=[np.asarray(audio,dtype=np.float32) for _,_,audio in pipelines[lang](line,voice=voice) if audio is not None]
    if not segments: raise RuntimeError(line)
    return np.concatenate(segments)
def encode(samples,path):
    with tempfile.TemporaryDirectory() as tmp:
        wav=Path(tmp)/'in.wav'; sf.write(wav,samples,24000)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(wav),'-codec:a','libmp3lame','-b:a','64k',str(path)],check=True)
for lesson in lessons:
    for voice in (['cast'] if lesson.get('series') else voices):
        base=root/lesson['id']/voice; base.mkdir(parents=True,exist_ok=True)
        urls=[]; starts=[]; pieces=[]; pos=0
        for i,(line,_) in enumerate(lesson['lines']):
            speaker=cast[lesson['speakers'][i]] if voice=='cast' else voice
            samples=speak(line,speaker); starts.append(pos/24000)
            file=base/f'{i}.mp3'; encode(samples,file); urls.append('./'+str(file.relative_to('site')))
            part=np.concatenate([samples,np.zeros(8400,dtype=np.float32)]); pieces.append(part); pos+=len(part)
        full=base/'full.mp3'; encode(np.concatenate(pieces),full)
        manifest.setdefault(lesson['id'],{})[voice]={'urls':urls,'starts':starts,'full':'./'+str(full.relative_to('site'))}
(root/'manifest.json').write_text(json.dumps(manifest))

# Shared, compact, on-demand dictionary clips (one file per word and voice).
# Use main character voices rather than rendering every speaker's vocabulary.
import re
word_sets = {'af_heart': set(), 'am_michael': set()}
for lesson in lessons:
    voice = 'am_michael' if lesson.get('series') == 'takeshi' else 'af_heart'
    for line, _ in lesson['lines']:
        word_sets[voice].update(re.findall(r"[a-z0-9]+(?:'[a-z0-9]+)*", line.lower().replace("’", "'").replace("‘", "'")))
for voice, vocabulary in word_sets.items():
    folder = root / 'words' / voice
    folder.mkdir(parents=True, exist_ok=True)
    for word in sorted(vocabulary):
        path = folder / (word.replace("'", "_") + '.mp3')
        if path.exists() and path.stat().st_size > 0:
            continue
        try:
            encode(speak(word + '.', voice), path)
        except Exception as exc:
            path.unlink(missing_ok=True)
            print(f'Word clip unavailable: {voice} {word}: {exc}', flush=True)
    print(f'Word audio: {voice}: {len(vocabulary)} entries', flush=True)
