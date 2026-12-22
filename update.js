// New-version bar. Every live change runs bump.sh, which changes the ?v= number on the scripts in index.html.
// So a newer number on the server than the one this page loaded with means there is an update.
(()=>{
 const num=t=>(t.match(/app\.js\?v=([\w.-]+)/)||[])[1]||'';
 const mine=num(document.documentElement.innerHTML);
 const bar=document.getElementById('update-banner');
 let latest='',later='';
 const go=()=>location.replace(location.pathname+'?u='+encodeURIComponent(latest)+location.hash);
 async function check(asked){
  try{
   const r=await fetch(location.pathname+'?check='+Date.now(),{cache:'no-store'});
   if(!r.ok)throw 0;
   latest=num(await r.text());
   if(!latest||!mine)throw 0;
   if(latest===mine){bar.hidden=true;return 'current'}
   if(asked||latest!==later)bar.hidden=false;
   return 'new';
  }catch(e){return 'error'}
 }
 document.getElementById('update-refresh').addEventListener('click',go);
 document.getElementById('update-later').addEventListener('click',()=>{later=latest;bar.hidden=true});
 // For any "Check for updates" button: the button itself says what happened.
 window.GSCheckUpdates=async btn=>{
  const s=btn.querySelector('span')||btn,was=s.textContent;
  s.textContent='Checking…';
  const res=await check(true);
  s.textContent={current:'You have the latest version',new:'Update found, see the top',error:'Could not check. Try again'}[res];
  setTimeout(()=>{s.textContent=was},4000);
 };
 check();
 setInterval(check,120000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
})();
