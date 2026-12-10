// Word-level edit distance with deterministic alignment.
function words(s){return (s.toLowerCase().replace(/[’‘]/g,"'").match(/[a-z0-9]+(?:'[a-z0-9]+)*/g)||[]).slice(0,500)}
function alignWords(a,b){const d=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));for(let i=0;i<=a.length;i++)d[i][0]=i;for(let j=0;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));let i=a.length,j=b.length,out=[];while(i||j){if(i&&j&&d[i][j]===d[i-1][j-1]+(a[i-1]!==b[j-1])){out.push({type:a[i-1]===b[j-1]?'ok':'replace',a:a[--i],b:b[--j]})}else if(i&&d[i][j]===d[i-1][j]+1){out.push({type:'missing',a:a[--i]})}else{out.push({type:'extra',b:b[--j]})}}return {distance:d[a.length][b.length],items:out.reverse()}}
let target='', elapsed=0, began=0, recognition=null, session=0, recording=false;
function chosenTarget(){return lines().map(l=>l[0]).join(' ')}
function refreshTarget(){if(!recording)$('evalTarget').textContent='評価対象：'+chosenTarget()}
refreshTarget();
function evaluate(){const a=words(target),b=words($('transcript').value);$('wordDiff').replaceChildren();if(!a.length||!b.length){$('score').textContent='英文の文字起こしを入力すると一致度を表示できます。';$('advice').textContent='';return}const r=alignWords(a,b),score=Math.max(0,Math.round(100*(1-r.distance/a.length)));const missing=r.items.filter(x=>x.type==='missing'),changed=r.items.filter(x=>x.type==='replace'),extra=r.items.filter(x=>x.type==='extra');$('score').textContent=`内容一致度 ${score}% ｜ 抜け ${missing.length}語・相違 ${changed.length}語・追加 ${extra.length}語`;for(const x of r.items){const span=document.createElement('span');span.style.cssText='display:inline-block;margin:2px;padding:2px 5px;border-radius:5px;'+(x.type==='ok'?'background:#e0f3ed;color:#126b60':x.type==='extra'?'background:#e9edf1;color:#394c60':'background:#fff0e4;color:#963f16');span.textContent=x.type==='ok'?x.a:x.type==='missing'?x.a+'（抜け）':x.type==='extra'?x.b+'（追加）':x.a+' → '+x.b;$('wordDiff').append(span)}const retry=[...missing,...changed].map(x=>x.a).slice(0,8);$('advice').textContent=`発話速度の目安：${Math.round(b.length*60/Math.max(elapsed,.1))} WPM（録音全体・無音を含む）。`+(retry.length?' 次は '+retry.join(', ')+' を含む文をゆっくり聞き直しましょう。':' 内容が一致しています。次はお手本と録音を聞き比べ、リズムや強弱を確認しましょう。')}
$('evaluate').onclick=evaluate;
const android=/Android/i.test(navigator.userAgent);
let lastBlob=null, asrWorker=null, asrJob=0;
function cancelASR(){asrJob++;if(asrWorker)asrWorker.terminate();asrWorker=null;$('retryASR').disabled=false;}
async function transcribeBlob(blob, token){
 if(!blob||token!==session)return;
 cancelASR();const job=asrJob;const current=()=>job===asrJob&&token===session;
 $('retryASR').disabled=true;$('asrStatus').textContent='録音を変換中…';
 let ctx;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;
  ctx=new AC();const decoded=await ctx.decodeAudioData(await blob.arrayBuffer());
  if(decoded.duration>180)throw Error('3分以内の録音でお試しください。');
  const off=new OfflineAudioContext(1,Math.max(1,Math.ceil(decoded.duration*16000)),16000);
  const src=off.createBufferSource();src.buffer=decoded;src.connect(off.destination);src.start();
  const pcm=(await off.startRendering()).getChannelData(0);
  if(!current())return;
  let sum=0;for(const v of pcm)sum+=v*v;if(Math.sqrt(sum/pcm.length)<0.0005)throw Error('音声がほとんど検出されません。');
  const worker=new Worker(URL.createObjectURL(new Blob([`import {pipeline,env} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
  env.allowLocalModels=false;env.backends.onnx.wasm.numThreads=1;
  self.onmessage=async ({data})=>{try{const pipe=await pipeline('automatic-speech-recognition','Xenova/whisper-tiny.en',{device:'wasm',dtype:'q8',progress_callback:p=>{if(p.status==='progress')self.postMessage({progress:p.progress,file:p.file});}});self.postMessage({stage:'recognizing'});const out=await pipe(data,{chunk_length_s:20,stride_length_s:3});self.postMessage({text:out.text});}catch(e){self.postMessage({error:String(e.message||e)})}};`],{type:'text/javascript'})),{type:'module'});
  asrWorker=worker;$('asrStatus').textContent='初回は英語認識モデルを取得します。Wi-Fi推奨。';
  await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('認識処理がタイムアウトしました。')),600000);const finish=(fn,val)=>{clearTimeout(timer);fn(val)};worker.onerror=e=>finish(reject,Error(e.message||'認識モデルを起動できません。'));worker.onmessage=({data:d})=>{if(!current())return;if(d.error)finish(reject,Error(d.error));else if(typeof d.text==='string')finish(resolve,d.text);else if(d.stage)$('asrStatus').textContent='録音を文字起こし中…';else if(Number.isFinite(d.progress))$('asrStatus').textContent='モデル取得中 '+Math.round(d.progress)+'%（ファイル単位）';};worker.postMessage(pcm,[pcm.buffer]);}).then(text=>{if(!current())return;if(!text.trim())throw Error('英文を認識できませんでした。');$('transcript').value=text.trim();evaluate();$('asrStatus').textContent='文字起こし・全文評価が完了しました。必要に応じて英文を修正できます。';});
 }catch(e){if(current())$('asrStatus').textContent='文字起こし失敗：'+e.message+'。再試行または手入力できます。';}
 finally{if(ctx)try{await ctx.close()}catch{}if(current()){asrWorker?.terminate();asrWorker=null;$('retryASR').disabled=false;}}
}
$('retryASR').onclick=()=>transcribeBlob(lastBlob,session);

$('androidNote').hidden=!android;
function unlock(){recording=false;$('record').disabled=false;$('stopRecord').disabled=true;refreshTarget()}
function micError(e){return ({NotAllowedError:'マイクの使用が拒否されました。Chromeのサイト設定とAndroidのアプリ権限を確認してください。',NotFoundError:'マイクが見つかりません。',NotReadableError:'マイクを利用できません。他の録音・通話アプリを終了してください。',AbortError:'マイクの起動が中断されました。',SecurityError:'マイクの使用がセキュリティ設定で禁止されています。',NotSupportedError:'このブラウザは録音形式に対応していません。'})[e?.name]||'録音できませんでした：'+(e?.name||'不明なエラー')+' '+(e?.message||'')}
function makeRecorder(input){for(const mimeType of ['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus']){try{if(MediaRecorder.isTypeSupported?.(mimeType))return new MediaRecorder(input,{mimeType})}catch{}}return new MediaRecorder(input)}
$('record').onclick=async()=>{
 if(recording)return;cancelASR();lastBlob=null;$('asrStatus').textContent='';stop();const token=++session;try{recognition?.abort()}catch{}recognition=null;target=chosenTarget();if(!target)return;
 const meta={lesson:lesson.id,title:lesson.title,url:lesson.kind==='ai'&&ready()?prepared.full:null};
 analysisToken++;acousticResult=null;$('saveAttempt').disabled=true;$('record').disabled=true;recording=true;$('feedback').hidden=true;$('transcript').value='';$('score').textContent='';$('advice').textContent='';$('wordDiff').replaceChildren();$('recorded').pause();$('recorded').hidden=true;$('recStatus').textContent='マイクを準備しています…';
 let input, recorder, parts=[],failed=false,stopTime=0,recognitionError='';
 const fail=e=>{if(token!==session||failed)return;failed=true;try{recognition?.abort()}catch{}try{if(recorder?.state==='recording')recorder.stop()}catch{}input?.getTracks().forEach(t=>t.stop());unlock();$('recStatus').textContent=micError(e)};
 try{
  if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)throw new Error('HTTPSのChromeまたはSafariで開いてください。');
  if(typeof MediaRecorder==='undefined')throw new Error('このブラウザは録音に対応していません。');
  input=await navigator.mediaDevices.getUserMedia({audio:true});stream=input;recorder=makeRecorder(input);rec=recorder;
  recorder.ondataavailable=e=>{if(e.data?.size)parts.push(e.data)};
  recorder.onerror=e=>fail(e.error||e);
  recorder.onstop=()=>{
   input.getTracks().forEach(t=>t.stop());if(failed||token!==session)return;
   elapsed=Math.max(.1,((stopTime||performance.now())-began)/1000);
   const blob=new Blob(parts,{type:recorder.mimeType||parts[0]?.type||''});
   if(!blob.size){fail(new Error('録音データが空です。マイク設定を確認し、もう一度録音してください。'));return}
   if(recURL)URL.revokeObjectURL(recURL);recURL=URL.createObjectURL(blob);
   $('recorded').src=recURL;$('recorded').hidden=false;$('feedback').hidden=false;
   $('feedbackStats').textContent=`録音時間 ${elapsed.toFixed(1)}秒 ｜ 評価対象：${target}`;
   lastBlob=blob;$('recStatus').textContent='録音完了。';
   unlock();evaluate();if($('recognize').checked)transcribeBlob(blob,token);try{analyzeRecording(blob,meta)}catch(e){$('acousticStats').textContent='音声解析を開始できませんでした。'}
  };
  recorder.start(250);began=performance.now();$('stopRecord').disabled=false;$('recStatus').textContent='録音中…（終了後に文字起こし）';
  $('stopRecord').onclick=()=>{if(recorder.state!=='recording')return;$('stopRecord').disabled=true;stopTime=performance.now();try{recognition?.stop()}catch{}try{recorder.stop()}catch(e){fail(e)}};

 }catch(e){fail(e)}
};
window.addEventListener('pagehide',()=>{cancelASR();try{recognition?.abort()}catch{}try{if(rec?.state==='recording')rec.stop()}catch{}stream?.getTracks().forEach(t=>t.stop())});
