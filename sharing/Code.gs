// Deploy as a Google Apps Script web app (execute as owner).
// The data file remains private in the owner's Google Drive.
function setup() {
  const props=PropertiesService.getScriptProperties();
  let key=props.getProperty('FAMILY_KEY'), fileId=props.getProperty('DATA_FILE');
  if(!fileId){const file=DriveApp.createFile('Shadow English - family study records.json',JSON.stringify({version:1,devices:{}}),MimeType.PLAIN_TEXT);fileId=file.getId();props.setProperty('DATA_FILE',fileId);}
  if(!key){key=(Utilities.getUuid()+Utilities.getUuid()).replace(/-/g,'').toLowerCase();props.setProperty('FAMILY_KEY',key);}
  console.log('Family key: '+key); console.log('Private data file: https://drive.google.com/open?id='+fileId);
}
function rotateFamilyKey(){
  const key=(Utilities.getUuid()+Utilities.getUuid()).replace(/-/g,'').toLowerCase();
  PropertiesService.getScriptProperties().setProperty('FAMILY_KEY',key);
  console.log('New family key: '+key);
}
function json(body){return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);}
function doGet(){return json({ok:false,error:'POST required'});}
function doPost(e){
  let lock;
  try{
    const raw=e&&e.postData&&e.postData.contents;
    if(!raw||raw.length>2000000)return json({ok:false,error:'invalid request'});
    const request=JSON.parse(raw),props=PropertiesService.getScriptProperties(),key=props.getProperty('FAMILY_KEY');
    if(!key||typeof request.key!=='string'||request.key!==key)return json({ok:false,error:'unauthorized'});
    const incoming=validate(request.records);
    lock=LockService.getScriptLock();if(!lock.tryLock(10000))return json({ok:false,error:'busy'});
    const file=DriveApp.getFileById(props.getProperty('DATA_FILE'));
    const stored=validate(JSON.parse(file.getBlob().getDataAsString('UTF-8')));
    let changed=false;
    for(const id of Object.keys(incoming.devices))for(const k of Object.keys(incoming.devices[id])){
      const rows=stored.devices[id]||(stored.devices[id]={}),v=incoming.devices[id][k],old=rows[k]||{seconds:0,complete:false};
      const next={seconds:Math.max(old.seconds,v.seconds),complete:old.complete||v.complete};
      if(!rows[k]||next.seconds!==old.seconds||next.complete!==old.complete){rows[k]=next;changed=true;}
    }
    const serialized=JSON.stringify(stored);
    if(serialized.length>1900000)return json({ok:false,error:'capacity'});
    if(changed)file.setContent(serialized);
    return json({ok:true,records:stored});
  }catch(err){return json({ok:false,error:'invalid or unavailable'});}
  finally{if(lock&&lock.hasLock())lock.releaseLock();}
}
function validate(input){
  if(!input||input.version!==1||!input.devices||typeof input.devices!=='object'||Array.isArray(input.devices))throw Error('format');
  const out={version:1,devices:{}};let count=0;
  for(const id of Object.keys(input.devices)){
    if(!/^(?:[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}|d-[a-zA-Z0-9-]{1,98})$/.test(id))throw Error('device');
    const rows=input.devices[id];if(!rows||typeof rows!=='object'||Array.isArray(rows))throw Error('rows');
    for(const k of Object.keys(rows)){
      const parts=k.split('|'),v=rows[k];
      if(parts.length!==3||!['miki','anju','takeshi'].includes(parts[0])||!/^\d{4}-\d{2}-\d{2}$/.test(parts[1])||!parts[2]||parts[2].length>100||!v||typeof v.seconds!=='number'||!Number.isFinite(v.seconds)||v.seconds<0||v.seconds>86400||typeof v.complete!=='boolean')throw Error('record');
      if(++count>100000)throw Error('capacity');
      (out.devices[id]||(out.devices[id]={}))[k]={seconds:v.seconds,complete:v.complete};
    }
  }
  return out;
}
