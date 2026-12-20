// Only a single short audio clip is loaded at a time. Browser TTS is a fallback.
let wordAudio=null, wordSerial=0, wordContext=null, selectedWord='';
let wordRate=1;
function stopWordAudio(){wordSerial++;if(wordAudio){wordAudio.pause();wordAudio.removeAttribute('src');wordAudio.load();wordAudio=null}if(window.speechSynthesis)window.speechSynthesis.cancel()}
function wordStatus(s){$('wordAudioStatus').textContent=s}
function captureWordContext(){wordContext={series:lesson.series||'normal',kind:lesson.kind,voice:lesson.series==='takeshi'?'am_michael':'af_heart',lines:lines().map(l=>l[0]),urls:ready()?prepared.urls.slice():[]};selectedWord='';$('wordAudioPanel').hidden=true;stopWordAudio()}
function speakFallback(word,token){if(token!==wordSerial)return;if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined'){wordStatus('この端末では単語音声を利用できません。');return}
 const u=new SpeechSynthesisUtterance(word);u.lang='en-US';u.rate=wordRate;const voice=speechSynthesis.getVoices().find(v=>v.lang==='en-US'&&v.localService);if(voice)u.voice=voice;u.onerror=()=>{if(token===wordSerial)wordStatus('読み上げできません。端末の音声設定をご確認ください。')};u.onend=()=>{if(token===wordSerial)wordStatus('端末音声で再生しました')};wordStatus('端末の英語音声で再生');speechSynthesis.speak(u)
}
function prepareWordPlayback(){if(typeof recording!=='undefined'&&recording){wordStatus('録音停止後に再生してください。');return false}if(typeof nativeActive!=='undefined'&&nativeActive){wordStatus('音声認識を終了してから再生してください。');return false}stop();$('recorded').pause();stopWordAudio();if(typeof playbackRouteReady==='function')return playbackRouteReady();return true}
function playWord(word){if(!word||!wordContext||!prepareWordPlayback())return;selectedWord=word;$('wordAudioPanel').hidden=false;$('selectedWord').textContent=word;const i=wordContext.lines.findIndex(l=>words(l).includes(word));$('wordSentence').textContent=i<0?'':wordContext.lines[i];$('playWordSentence').disabled=i<0;const token=wordSerial;if(i<0||wordContext.kind!=='ai'){speakFallback(word,token);return}
 const a=new Audio('./audio/words/'+wordContext.voice+'/'+word.replace(/'/g,'_')+'.mp3');wordAudio=a;a.preload='none';a.playbackRate=wordRate;wordStatus('単語音声を再生');let failed=false;const fallback=()=>{if(failed||wordSerial!==token)return;failed=true;a.pause();speakFallback(word,token)};a.onerror=fallback;a.play().catch(fallback);a.onended=()=>{if(token===wordSerial)wordStatus('再生完了')}
}
function playWordSentence(){if(!selectedWord||!wordContext||!prepareWordPlayback())return;const i=wordContext.lines.findIndex(l=>words(l).includes(selectedWord));if(i<0)return;const token=wordSerial;const sentence=wordContext.lines[i];if(!wordContext.urls[i]){speakFallback(sentence,token);return}const a=new Audio(wordContext.urls[i]);wordAudio=a;a.preload='none';a.playbackRate=wordRate;wordStatus('お手本の文を再生');let failed=false;const fallback=()=>{if(failed||token!==wordSerial)return;failed=true;a.pause();speakFallback(sentence,token)};a.onerror=fallback;a.play().catch(fallback);a.onended=()=>{if(token===wordSerial)wordStatus('再生完了')}
}
$('wordSpeed').onchange=()=>{wordRate=Number($('wordSpeed').value);if(selectedWord)playWord(selectedWord)};
$('replayWord').onclick=()=>playWord(selectedWord);
$('playWordSentence').onclick=playWordSentence;
$('recorded').addEventListener('play',stopWordAudio);
window.addEventListener('pagehide',stopWordAudio);
