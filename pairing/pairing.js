(function(root){
  'use strict';
  const encoder=new TextEncoder(),decoder=new TextDecoder();
  const purposes=['AIS_KEY','DAY_BACKGROUND','NIGHT_BACKGROUND','VESSEL_PHOTO'];
  function decode64(value){const s=value.replace(/-/g,'+').replace(/_/g,'/');return Uint8Array.from(atob(s+'='.repeat((4-s.length%4)%4)),c=>c.charCodeAt(0));}
  function info(id,purpose,direction){return encoder.encode(`shipwindow-transfer-v1|${id}|${purpose}|${direction}`);}
  async function key(secret,id,purpose,direction){
    const h=await crypto.subtle.importKey('raw',secret,{name:'HMAC',hash:'SHA-256'},false,['sign']);
    const derived=await crypto.subtle.sign('HMAC',h,info(id,purpose,direction));
    return crypto.subtle.importKey('raw',derived,{name:'AES-GCM'},false,['encrypt','decrypt']);
  }
  async function seal(secret,id,purpose,direction,plain,nonce){
    const iv=nonce||crypto.getRandomValues(new Uint8Array(12));
    const cipher=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:info(id,purpose,direction),tagLength:128},await key(secret,id,purpose,direction),plain));
    const out=new Uint8Array(iv.length+cipher.length);out.set(iv);out.set(cipher,iv.length);return out;
  }
  async function open(secret,id,purpose,direction,envelope){
    if(envelope.length<28)throw Error('Invalid encrypted response');
    return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:envelope.slice(0,12),additionalData:info(id,purpose,direction),tagLength:128},await key(secret,id,purpose,direction),envelope.slice(12)));
  }
  function parse(hash){
    const p=new URLSearchParams(hash.replace(/^#/,''));const host=p.get('h')||'',port=Number(p.get('p')),id=p.get('i')||'',purpose=p.get('u')||'',secret=decode64(p.get('s')||'');
    const parts=host.split('.').map(Number);
    const local=parts.length===4 && parts.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=255&&String(n)===host.split('.')[i]) && (parts[0]===10 || (parts[0]===172&&parts[1]>=16&&parts[1]<=31) || (parts[0]===192&&parts[1]===168));
    if(!local || !Number.isInteger(port) || port<1024 || port>65535 || !/^[A-Za-z0-9_-]{22}$/.test(id) || !purposes.includes(purpose) || secret.length!==32)throw Error('Invalid setup code');
    return {host,port,id,purpose,secret};
  }
  const api={decode64,info,key,seal,open,parse};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(typeof document==='undefined')return;
  const $=id=>document.getElementById(id),status=$('status'),send=$('send'),cancel=$('cancel');
  let session=null,base='',busy=false,activeController=null,generation=0;
  async function localFetch(path,options={}){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);activeController=controller;
    try{return await fetch(base+path,{...options,mode:'cors',cache:'no-store',redirect:'error',targetAddressSpace:'local',signal:controller.signal});}finally{clearTimeout(timer);if(activeController===controller)activeController=null;}
  }
  async function initialise(){
    const start=generation;
    try {
      if(!window.isSecureContext || !crypto.subtle)throw Error('A secure browser is required');
      const fragment=location.hash;history.replaceState(null,'',location.pathname);session=parse(fragment);const current=session,attempt=generation;base=`http://${session.host}:${session.port}`;
      status.textContent='Connecting to your ShipWindow device… Allow local-network access if your browser asks.';
      const response=await localFetch('/hello');if(!response.ok)throw Error('Device unavailable');
      const metadata=JSON.parse(decoder.decode(await open(current.secret,current.id,current.purpose,'server',new Uint8Array(await response.arrayBuffer()))));
      if(generation!==attempt || session!==current)return;
      if(metadata.purpose!==current.purpose)throw Error('Setup purpose did not match');
      if(current.purpose==='AIS_KEY')$('keySection').hidden=false;
      else {$('photoSection').hidden=false;$('target').textContent=metadata.target || (current.purpose==='DAY_BACKGROUND'?'Daytime background photograph':current.purpose==='NIGHT_BACKGROUND'?'Nighttime background photograph':'Vessel photograph');}
      status.textContent='Secure session ready. Confirm the target on your ShipWindow device before sending.';send.disabled=false;
    } catch(_) {if(generation===start){if(session)session.secret.fill(0);session=null;status.textContent='Could not connect securely. Check that both devices share a network, allow local-network access, and create a new code if needed. Guest Wi-Fi may block connections.';}}
  }
  $('show').addEventListener('change',()=>{$('key').type=$('show').checked?'text':'password';});
  cancel.addEventListener('click',()=>{generation++;if(activeController)activeController.abort();if(session)session.secret.fill(0);session=null;$('key').value='';send.disabled=true;status.textContent='Cancelled on this phone. Cancel the code on your ShipWindow device as well.';});
  send.addEventListener('click',async()=>{
    if(!session || busy)return;
    let plain=null;
    try {
      const current=session,attempt=generation;
      if(current.purpose==='AIS_KEY') {const value=$('key').value.trim();if(!value.startsWith('ak1')||/\s/.test(value)||value.length<8||value.length>4096)throw Error('Copy the Token beginning with ak1 from Your station. A station ID, MQTT address or command is not the token.');plain=encoder.encode(value);}
      else {const file=$('photo').files[0];if(!file || file.size===0 || file.size>10*1024*1024)throw Error('Choose an image up to 10 MB.');plain=new Uint8Array(await file.arrayBuffer());}
      if(generation!==attempt || session!==current){plain.fill(0);return;}
      busy=true;send.disabled=true;status.textContent='Encrypting and sending…';
      const body=await seal(current.secret,current.id,current.purpose,'client',plain);plain.fill(0);
      if(generation!==attempt || session!==current)return;
      const response=await localFetch('/submit',{method:'POST',headers:{'Content-Type':'application/octet-stream'},body});
      if(!response.ok)throw Error('The device could not accept the transfer.');
      if(generation!==attempt || session!==current)return;
      current.secret.fill(0);session=null;$('key').value='';status.textContent='Sent securely. Continue on your ShipWindow device.';
    } catch(error) {if(session){status.textContent=error.message||'Transfer failed. Create a new code and try again.';send.disabled=false;}}
    finally {if(plain)plain.fill(0);busy=false;}
  });
  initialise();
})(globalThis);

