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
$('androidNote').hidden=!android;
function unlock(){recording=false;$('record').disabled=false;$('stopRecord').disabled=true;refreshTarget()}
function micError(e){return ({NotAllowedError:'マイクの使用が拒否されました。Chromeのサイト設定とAndroidのアプリ権限を確認してください。',NotFoundError:'マイクが見つかりません。',NotReadableError:'マイクを利用できません。他の録音・通話アプリを終了してください。',AbortError:'マイクの起動が中断されました。',SecurityError:'マイクの使用がセキュリティ設定で禁止されています。',NotSupportedError:'このブラウザは録音形式に対応していません。'})[e?.name]||'録音できませんでした：'+(e?.name||'不明なエラー')+' '+(e?.message||'')}
function makeRecorder(input){for(const mimeType of ['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus']){try{if(MediaRecorder.isTypeSupported?.(mimeType))return new MediaRecorder(input,{mimeType})}catch{}}return new MediaRecorder(input)}
$('record').onclick=async()=>{
 if(recording)return;stop();const token=++session;try{recognition?.abort()}catch{}recognition=null;target=chosenTarget();if(!target)return;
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
   $('recStatus').textContent='録音完了。'+(android?'録音を聞いて英文を入力してください。':recognitionError||'文字起こしを確認してください。');
   unlock();evaluate();try{analyzeRecording(blob,meta)}catch(e){$('acousticStats').textContent='音声解析を開始できませんでした。'}
  };
  recorder.start(250);began=performance.now();$('stopRecord').disabled=false;$('recStatus').textContent=android?'録音中…（録音優先・自動認識なし）':'録音中…';
  $('stopRecord').onclick=()=>{if(recorder.state!=='recording')return;$('stopRecord').disabled=true;stopTime=performance.now();try{recognition?.stop()}catch{}try{recorder.stop()}catch(e){fail(e)}};
  if(!android&&$('recognize').checked){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){recognitionError='自動認識非対応。英文を入力してください。';$('recStatus').textContent='録音中（自動認識非対応）';return}
   try{const r=new R();recognition=r;r.lang='en-US';r.continuous=true;r.interimResults=false;r.onresult=e=>{if(token!==session||failed)return;$('transcript').value=Array.from(e.results).filter(x=>x.isFinal).map(x=>x[0].transcript).join(' ');if(!recording)evaluate()};r.onerror=()=>{if(token!==session||failed)return;recognitionError='自動認識に失敗しました。英文を手入力できます。';$('recStatus').textContent=(recording?'録音中。':'録音完了。')+recognitionError};r.start()}catch{recognitionError='自動認識を開始できませんでした。';$('recStatus').textContent='録音中。'+recognitionError}
  }
 }catch(e){fail(e)}
};
window.addEventListener('pagehide',()=>{try{recognition?.abort()}catch{}try{if(rec?.state==='recording')rec.stop()}catch{}stream?.getTracks().forEach(t=>t.stop())});
