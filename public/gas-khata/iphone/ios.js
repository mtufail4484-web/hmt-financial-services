'use strict';
/* Gas Khata on iPhone. The same app as Android (index.html), opened from a Home Screen icon.
   This file stands in for the Android side (window.Android): saving, license check, sharing, backups.
   Records live in IndexedDB, one row per record, so an entry never rewrites the whole data. */
(function(){
const UA = navigator.userAgent;
const IS_IOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
const STANDALONE = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const PREVIEW = !IS_IOS && /[?&]app=1/.test(location.search); // look at the app on a computer or Android phone
const COLS = ['customers','suppliers','cyl','txns','config','parking'];
const app = () => document.getElementById('app');

/* ---------- Database ---------- */
let db = null;
function openDb(){
  return new Promise((ok, no) => {
    const tm = setTimeout(() => no(new Error('open timeout')), 5000);
    const r = indexedDB.open('gaskhata', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('rec'); r.result.createObjectStore('kv'); };
    r.onerror = () => { clearTimeout(tm); no(r.error); };
    r.onsuccess = () => { clearTimeout(tm); db = r.result; db.onclose = () => { db = null; }; db.onversionchange = () => { db.close(); db = null; }; ok(db); };
  });
}
async function openRetry(){ let e; for(let i=0;i<3;i++){ try{ return db || await openDb(); }catch(x){ e = x; await new Promise(r=>setTimeout(r,300)); } } throw e; }
const req = r => new Promise((ok,no)=>{ r.onsuccess=()=>ok(r.result); r.onerror=()=>no(r.error); });

/* Writes wait in a queue and leave it only when the phone confirms them. iPhone can drop the
   database connection while the app is in the background, so a failed write opens it again. */
let queue = [], running = null;
function write(op){ queue.push(op); return flush(); }
function flush(){ return running || (running = drain().finally(()=>{ running = null; })); }
async function drain(){
  let fails = 0;
  while(queue.length){
    const n = queue.length;
    try{
      const d = db || await openDb();
      await new Promise((ok,no)=>{
        const tx = d.transaction(['rec','kv'],'readwrite');
        tx.oncomplete = ok; tx.onabort = tx.onerror = () => no(tx.error || new Error('aborted'));
        for(let i=0;i<n;i++){ const o=queue[i], s=tx.objectStore(o.s);
          if(o.clear) s.clear(); else if(o.del) s.delete(o.k); else s.put(o.v, o.k); }
      });
      queue.splice(0, n); fails = 0; saveWarning(false);
    }catch(e){
      console.error('save', e); try{ db && db.close(); }catch(x){} db = null;
      if(++fails >= 3){ saveWarning(true); return false; }
      await new Promise(r=>setTimeout(r, 200*fails));
    }
  }
  return true;
}
function saveWarning(on){
  let b = document.getElementById('saveWarn');
  if(!on){ if(b) b.remove(); return; }
  if(b) return;
  b = document.createElement('div'); b.id = 'saveWarn';
  b.textContent = window.t ? t('Not saved on this phone! Check free space, keep the app open and tap here.') : 'Not saved';
  b.onclick = () => flush(); document.body.appendChild(b);
}
setInterval(()=>{ if(queue.length) flush(); }, 5000);
document.addEventListener('visibilitychange', ()=>{ if(queue.length) flush(); });

/* ---------- License check (public key only: can check a key, cannot make one) ---------- */
const H = s => BigInt('0x'+s);
const P = H('ffffffff00000001000000000000000000000000ffffffffffffffffffffffff'), N = H('ffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551');
const G = [H('6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'), H('4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')];
const Q = [H('070e014233cd3872942773500f94fb0a57691e2c9e90ab325aea5cf3d6af4463'), H('1ae9a518bdb47b565eddfdd407c1d38fadc3c69c9dc5bc361bfd092a98271dff')];
const Z = BigInt(0), O = BigInt(1), T = BigInt(2), T3 = BigInt(3);
const mod = (a,m) => { a %= m; return a < Z ? a+m : a; };
function inv(a,m){ let [x,y,u,v] = [mod(a,m),m,O,Z]; while(x!==O){ if(x===Z) throw new Error('inv'); const q=y/x; [x,y,u,v]=[y-q*x,x,v-q*u,u]; } return mod(u,m); }
function add(a,b){ if(!a) return b; if(!b) return a; let l;
  if(a[0]===b[0]){ if(a[1]!==b[1] || a[1]===Z) return null; l = mod((T3*a[0]*a[0]-T3)*inv(T*a[1],P),P); }
  else l = mod((b[1]-a[1])*inv(b[0]-a[0],P),P);
  const x = mod(l*l-a[0]-b[0],P); return [x, mod(l*(a[0]-x)-a[1],P)]; }
function mul(k,p){ let r=null; while(k>Z){ if(k&O) r=add(r,p); p=add(p,p); k>>=O; } return r; }
function sha256(bytes){
  const K=[], h=[]; let c=0; const comp={};
  for(let n=2;c<64;n++) if(!comp[n]){ for(let i=n*n;i<320;i+=n) comp[i]=1; if(c<8) h[c]=(Math.pow(n,.5)*4294967296)|0; K[c++]=(Math.pow(n,1/3)*4294967296)|0; }
  const L=bytes.length, m=new Uint8Array(((L+72)>>6)<<6); m.set(bytes); m[L]=128; new DataView(m.buffer).setUint32(m.length-4,L*8);
  const dv=new DataView(m.buffer), w=[], rr=(x,n)=>(x>>>n)|(x<<(32-n));
  for(let o=0;o<m.length;o+=64){ let [a,b,cc,d,e,f,g,q]=h;
    for(let i=0;i<64;i++){
      if(i<16) w[i]=dv.getInt32(o+i*4); else { const x=w[i-15], y=w[i-2]; w[i]=(w[i-16]+(rr(x,7)^rr(x,18)^(x>>>3))+w[i-7]+(rr(y,17)^rr(y,19)^(y>>>10)))|0; }
      const t1=(q+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K[i]+w[i])|0, t2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&b)^(a&cc)^(b&cc)))|0;
      q=g; g=f; f=e; e=(d+t1)|0; d=cc; cc=b; b=a; a=(t1+t2)|0; }
    [a,b,cc,d,e,f,g,q].forEach((v,i)=>h[i]=(h[i]+v)|0); }
  return h.map(v=>(v>>>0).toString(16).padStart(8,'0')).join('');
}
const ABC='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
function checkLicense(code, key){
  try{
    if(typeof key!=='string' || key.length!==103) return false;
    let n=Z; for(const ch of key){ const v=ABC.indexOf(ch); if(v<0) return false; n=(n<<BigInt(5))|BigInt(v); }
    if(n>>BigInt(512)) return false;
    const r=n>>BigInt(256), s=n&((O<<BigInt(256))-O);
    if(r<=Z||r>=N||s<=Z||s>=N) return false;
    const e=H(sha256(new TextEncoder().encode('LPG-LICENSE|2|'+code))), w=inv(s,N);
    const pt=add(mul(mod(e*w,N),G), mul(mod(r*w,N),Q));
    return !!pt && mod(pt[0],N)===r;
  }catch(e){ return false; }
}

/* ---------- Sharing (iPhone share sheet) ---------- */
const bytesOf = b64 => { const b=atob(b64), u=new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; };
function download(f){ const a=document.createElement('a'); a.href=URL.createObjectURL(f); a.download=f.name; document.body.appendChild(a); a.click(); a.remove(); return true; }
async function shareOne(file, again){
  if(!navigator.canShare || !navigator.canShare({files:[file]})) return IS_IOS ? (toast(t('Update this iPhone to share files')), false) : download(file);
  try{ await navigator.share({files:[file]}); return true; }
  catch(e){
    if(e && e.name==='NotAllowedError' && !again) return new Promise(ok=>{ // iPhone wants a fresh tap
      const m=modal('<p style="margin-top:0" class="center">'+t('The file is ready')+'</p><div class="btns"><button class="btn sec" data-x>'+t('Cancel')+'</button><button class="btn ok" data-ok>📤 '+t('Send')+'</button></div>');
      m.querySelector('[data-x]').onclick=()=>{ m.remove(); ok(false); };
      m.querySelector('[data-ok]').onclick=()=>{ m.remove(); ok(shareOne(file,true)); }; });
    if(!e || e.name!=='AbortError') toast(t('Could not share the file'));
    return false;
  }
}
async function pack(text){
  if(typeof CompressionStream==='undefined') return text;
  try{ return new Uint8Array(await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); }catch(e){ return text; }
}
async function unpack(v){
  if(typeof v==='string') return v;
  return new Response(new Blob([v]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
}
// keep the newest 10 days and the newest copy of each of the last 6 months
function oldBackups(names){ const s=[...names].sort().reverse(), keep=new Set(s.slice(0,10)), mon=new Set();
  s.forEach(n=>{ const m=n.slice(8,15); if(!mon.has(m) && mon.size<6){ mon.add(m); keep.add(n); } }); return s.filter(n=>!keep.has(n)); }

/* ---------- The bridge the app talks to ---------- */
function bridge(first){
  let data = first.data, local = first.local, names = first.backups;
  const id = first.id;
  return {
    ios: true,
    loadData(){ const s=data; data=''; return s; },
    loadJournal(){ return ''; },
    saveRecord(line){ const o=JSON.parse(line); write({s:'rec', k:o.c+'|'+o.r.id, v:{c:o.c, r:o.r}}); },
    saveData(s){ const d=JSON.parse(s); COLS.forEach(c=>(d[c]||[]).forEach(r=>{ if(r&&r.id) queue.push({s:'rec', k:c+'|'+r.id, v:{c, r}}); })); flush(); },
    resetData(){ queue=queue.filter(o=>o.s!=='rec'); write({s:'rec', clear:true}); },
    loadLocal(){ return local; },
    saveLocal(s){ local=s; try{ localStorage.setItem('gk_local', s); }catch(e){} write({s:'kv', k:'local', v:s}); },
    flush,
    getDeviceId(){ return id; },
    checkLicense,
    getIp(){ return ''; },
    openUrl(url){
      const m = /^https:\/\/wa\.me\/(\d*)\?text=(.*)$/.exec(url);
      if(m && IS_IOS) location.href='whatsapp://send?'+(m[1]?'phone='+m[1]+'&':'')+'text='+m[2];
      else window.open(url,'_blank');
    },
    shareText(text){ if(navigator.share) navigator.share({text}).catch(()=>{}); else { navigator.clipboard && navigator.clipboard.writeText(text); toast(t('Copied')); } },
    shareBase64(name, mime, b64){ return shareOne(new File([bytesOf(b64)], name, {type:mime})); },
    // iPhone does not let a page choose the WhatsApp chat for a picture: the user picks it in the share sheet
    whatsappFile(phone, name, mime, b64){ return shareOne(new File([bytesOf(b64)], name, {type:mime})); },
    shareFile(name, text){ return shareOne(new File([text], name, {type:'application/json'})); },
    autoBackup(name, text){
      pack(text).then(v=>{ write({s:'kv', k:'bk|'+name, v}); if(!names.includes(name)) names.push(name);
        oldBackups(names).forEach(n=>{ write({s:'kv', k:'bk|'+n, del:true}); names=names.filter(x=>x!==n); }); });
      return 'app';
    },
    listBackups(){ return JSON.stringify([...names].sort().reverse()); },
    async readBackup(name){ await flush(); const d=await openRetry(); return unpack(await req(d.transaction('kv').objectStore('kv').get('bk|'+name))); }
  };
}
async function start(){
  const d = await openRetry(), tx = d.transaction(['rec','kv']);
  const [recs, dbLocal, dbId, keys] = await Promise.all([ req(tx.objectStore('rec').getAll()), req(tx.objectStore('kv').get('local')), req(tx.objectStore('kv').get('id')), req(tx.objectStore('kv').getAllKeys()) ]);
  const out={}; COLS.forEach(c=>out[c]=[]); recs.forEach(x=>out[x.c]&&out[x.c].push(x.r));
  COLS.forEach(c=>out[c].sort((a,b)=>(a.createdAt||0)-(b.createdAt||0)));
  let ls=null, lid=null; try{ ls=localStorage.getItem('gk_local'); lid=localStorage.getItem('gk_id'); }catch(e){}
  let id = dbId || lid;
  if(!id) id = 'ios-'+[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join('');
  if(id!==dbId) await write({s:'kv', k:'id', v:id});
  if(id!==lid) try{ localStorage.setItem('gk_id', id); }catch(e){}
  window.Android = bridge({ data:recs.length?JSON.stringify(out):'', local:dbLocal||ls||'', id, backups:keys.filter(k=>k.startsWith('bk|')).map(k=>k.slice(3)) });
  if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{});
  const s=document.createElement('script'); s.src='app.js'; s.onerror=()=>fail('app.js'); document.body.appendChild(s);
}
function fail(e){ console.error(e);
  app().innerHTML='<div class="setup"><div class="card center"><div class="logo">⚠️</div><h2>ایپ نہیں کھل سکی</h2><p>ایپ بند کر کے دوبارہ کھولیں۔ آپ کا حساب فون میں محفوظ ہے، ایپ کو ڈیلیٹ نہ کریں۔</p><div class="btns"><button class="btn block" onclick="location.reload()">دوبارہ کھولیں</button></div></div></div>'; }

/* ---------- Page shown in the browser: how to put the app on the Home Screen ----------
   iPhone keeps a separate storage for the Home Screen app, so work must never start in Safari. */
function guide(){
  const other = /CriOS|FxiOS|EdgiOS|OPT\/|GSA|FBAN|FBAV|Instagram|WhatsApp/.test(UA);
  const step=(n,t,b)=>'<div class="gst"><i>'+n+'</i><div><div class="gt">'+t+'</div>'+(b||'')+'</div></div>';
  const key=s=>'<div class="gkey" dir="ltr">'+s+'</div>';
  const share='<svg width="18" height="22" viewBox="0 0 18 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14V2M5 5.5 9 1.8l4 3.7M5.5 9H2v11h14V9h-3.5"/></svg>';
  let b;
  if(IS_IOS) b=(other?'<div class="warnbox">یہ صفحہ سفاری میں کھولیں۔ لنک کاپی کر کے سفاری میں لگائیں۔'+key('Safari')+'<div class="btns"><button class="btn sec" id="gCopy">لنک کاپی کریں</button></div></div>':'')+
    step('۱','نیچے تین نقطوں والا بٹن دبائیں، پھر یہ چنیں:',key(share+' Share')+'<div class="hint">پرانے آئی فون میں یہ نشان سیدھا نیچے نظر آتا ہے۔</div>')+
    step('۲','فہرست میں نیچے جا کر یہ دبائیں:',key('＋ Add to Home Screen'))+
    step('۳','یہ بٹن آن رکھیں، پھر اوپر سے شامل کر دیں:',key('Open as Web App')+key('Add'))+
    step('۴','اب ہوم سکرین سے گیس کھاتہ کھولیں۔','<div class="hint">پہلی بار انٹرنیٹ آن رکھیں۔ اس کے بعد ایپ بغیر انٹرنیٹ چلے گی۔</div>');
  else if(/Android/.test(UA)) b='<p class="center">یہ آئی فون والی ایپ ہے۔ آپ کے فون کے لیے اینڈرائیڈ ایپ یہاں سے لیں۔</p><div class="btns"><a class="btn block" style="text-decoration:none" href="/gas-khata">اینڈرائیڈ ایپ</a></div>';
  else b='<p class="center">یہ لنک اپنے آئی فون پر سفاری میں کھولیں۔</p>'+key(location.host+location.pathname);
  app().innerHTML='<div class="setup guide"><div class="card"><img src="icon-192.png" width="72" height="72" alt="" style="display:block;margin:0 auto;border-radius:16px"><h1>گیس کھاتہ</h1>'+(IS_IOS?'<p class="center mut">آئی فون پر لگانے کا طریقہ</p>':'')+b+'</div><div class="maker">Made by <b>HMT Financial Services</b><br><span dir="ltr">0342-2981356</span></div></div>';
  const c=document.getElementById('gCopy'); if(c) c.onclick=()=>navigator.clipboard.writeText(location.origin+location.pathname).then(()=>{ c.textContent='✓ کاپی ہو گیا'; });
}

if((IS_IOS && STANDALONE) || PREVIEW) start().catch(fail); else guide();

if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>r.active && r.active.postMessage('keep')).catch(e=>console.error(e));
})();
