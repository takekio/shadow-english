// Local learning log. Records from different devices can be merged without duplication.
const StudyLog=(()=>{
 const KEY='shadow-study-v1', DEVICE='shadow-study-device-v1', names={miki:'Miki',anju:'Anju',takeshi:'Takeshi',normal:'通常教材'};
 const colors={miki:'#126b60',anju:'#a24d83',takeshi:'#426baf'};
 let device, db={version:1,devices:{}}, storageOK=true;
 try{device=localStorage.getItem(DEVICE);if(!device){device=globalThis.crypto?.randomUUID?.()||'d-'+Date.now()+'-'+Math.random().toString(36).slice(2);localStorage.setItem(DEVICE,device)}const old=JSON.parse(localStorage.getItem(KEY)||'null');if(old?.version===1&&old.devices)db=old}catch{storageOK=false}
 device ||= 'd-'+Date.now()+'-'+Math.random().toString(36).slice(2);
 function date(t=Date.now()){const d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
 function shift(d,n){const [y,m,a]=d.split('-').map(Number);return date(new Date(y,m-1,a+n,12).getTime())}
 function persist(){try{localStorage.setItem(KEY,JSON.stringify(db));storageOK=true}catch{storageOK=false}}
 function entry(series,id,d){const rows=db.devices[device]??={};return rows[[series,d,id].join('|')]??={seconds:0,complete:false}}
 function add(series,id,seconds,end=Date.now()){if(!Number.isFinite(seconds)||seconds<=0)return;let t=end-seconds*1000;while(t<end){const next=new Date(t);next.setHours(24,0,0,0);const until=Math.min(end,next.getTime());if(until<=t)break;entry(series,id,date(t)).seconds+=(until-t)/1000;t=until}persist()}
 function complete(series,id){entry(series,id,date()).complete=true;persist()}
 function stats(series){const days=new Set(),done=new Set();let seconds=0;
  for(const rows of Object.values(db.devices))for(const [k,v] of Object.entries(rows)){const [s,d,id]=k.split('|');if(s!==series)continue;seconds+=v.seconds;if(v.seconds>=1||v.complete)days.add(d);if(v.complete)done.add(d+'|'+id)}
  let streak=0,d=date();if(!days.has(d))d=shift(d,-1);while(days.has(d)){streak++;d=shift(d,-1)}
  return {seconds,days,done,streak}
 }
 function merge(raw){const parsed=JSON.parse(raw);if(parsed?.version!==1||!parsed.devices||Array.isArray(parsed.devices)||typeof parsed.devices!=='object')throw Error('学習記録ファイルではありません');
  const safe=[];for(const [id,rows] of Object.entries(parsed.devices)){if(!/^(?:[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}|d-[a-zA-Z0-9-]{1,98})$/.test(id)||!rows||typeof rows!=='object'||Array.isArray(rows))throw Error('記録形式が不正です');
   for(const [k,v] of Object.entries(rows)){const [s,d,l,...extra]=k.split('|');if(extra.length||!Object.hasOwn(names,s)||!/^\d{4}-\d{2}-\d{2}$/.test(d)||!l||l.length>100||!v||!Number.isFinite(v.seconds)||v.seconds<0||v.seconds>86400||typeof v.complete!=='boolean')throw Error('記録内容が不正です');safe.push([id,k,v]);if(safe.length>100000)throw Error('記録件数が多すぎます')}}
  for(const [id,k,v] of safe){const rows=db.devices[id]??={};const old=rows[k]??={seconds:0,complete:false};old.seconds=Math.max(old.seconds,v.seconds);old.complete ||= v.complete}persist()
 }
 function format(s){const mins=Math.floor(s/60);return mins>=60?Math.floor(mins/60)+'時間'+mins%60+'分':mins+'分'}
 function render(series,lessonId){const own=stats(series);document.getElementById('days').textContent=own.days.size+'日';document.getElementById('mins').textContent=format(own.seconds);document.getElementById('done').textContent=own.done.has(date()+'|'+lessonId)?'完了 ✓':'未完了';
  const root=document.getElementById('challengeRows'), week=document.getElementById('challengeWeek');root.replaceChildren();week.replaceChildren();
  const people=['miki','anju','takeshi'].map(s=>({s,...stats(s)}));const max=Math.max(1,...people.map(p=>p.seconds));const top=Math.max(...people.map(p=>p.streak));for(const p of people.sort((a,b)=>b.seconds-a.seconds)){const tr=document.createElement('tr');for(const [i,value] of [names[p.s],format(p.seconds),p.streak+'日',p.days.size+'日'].entries()){const td=document.createElement(i===0?'th':'td');td.textContent=value;if(i===0){td.scope='row';td.style.color=colors[p.s]}if(i===2&&p.streak>0&&p.streak===top)td.className='streakLeader';tr.append(td)}root.append(tr);const barRow=document.createElement('tr');const td=document.createElement('td');td.colSpan=4;const track=document.createElement('div'),bar=document.createElement('div');track.className='challengeTrack';bar.style.cssText='background:'+colors[p.s]+';width:'+p.seconds/max*100+'%';track.append(bar);td.append(track);barRow.append(td);root.append(barRow)}
  const dates=Array.from({length:7},(_,i)=>shift(date(),i-6));const hd=document.createElement('tr');hd.append(document.createElement('th'));for(const d of dates){const th=document.createElement('th');th.scope='col';th.textContent=Number(d.slice(5,7))+'/'+Number(d.slice(8));hd.append(th)}week.append(hd);
  for(const s of ['miki','anju','takeshi']){const p=people.find(x=>x.s===s);const tr=document.createElement('tr');const th=document.createElement('th');th.scope='row';th.textContent=names[s];tr.append(th);for(const d of dates){const td=document.createElement('td');const badge=document.createElement('span');badge.className='studyDay';badge.textContent=p.days.has(d)?'✓':'–';badge.title=d+(p.days.has(d)?' 学習あり':' 学習なし');if(p.days.has(d)){badge.style.background=colors[s];badge.style.color='white'}td.append(badge);tr.append(td)}week.append(tr)}
  document.getElementById('studyStorage').textContent=storageOK?'':'端末に保存できません。ブラウザ設定をご確認ください。';
 }
 function exportFile(){const url=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='shadow-study-'+date()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return {date,add,complete,stats,render,merge,exportFile,format};
})();
