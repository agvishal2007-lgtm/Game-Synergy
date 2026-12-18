/* ---- Who's that character? A picture quiz built from the character profiles ---- */
const qel=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
const QLEVELS=[{id:'easy',n:'Easy',s:20,m:1},{id:'normal',n:'Normal',s:10,m:2},{id:'hard',n:'Hard',s:5,m:3}];
const QMODES=[{id:'zoom',n:'Close-up',d:'Starts zoomed in, then slowly zooms out.'},{id:'blur',n:'Blurry',d:'Starts blurred, then slowly sharpens.'}];
function quizPool(gk){
 const out=[];for(const k in PEOPLE){if(gk&&k!==gk)continue;for(const p of PEOPLE[k].list)if(p.x&&p.x.img&&!p.x.img.includes('#'))out.push({k,p})}return out}
/* Best scores live with the settings, so they sync when signed in. */
const qBestKey=(lv,gk)=>lv+':'+(gk||'all');
const qBest=(lv,gk)=>(GS_PREFS.get().quiz||{})[qBestKey(lv,gk)]||0;
function quizPage(){
 setAccent(ALLC);document.title="Who's that character? · Game Synergy";app.textContent='';
 let gk='',lv='normal',md='zoom';
 const wrap=qel('div','enter quiz');
 wrap.innerHTML=`<section class="hero"><p class="eyebrow">Mini game</p><h1 class="grad">Who's that character?</h1><p class="muted lead">A character is hidden behind a close-up or a blur. Pick the right name before time runs out. Three misses and the run is over.</p></section>`;
 const setup=qel('div','card qsetup');
 const row=(label,items,get,set,icon)=>{const box=qel('div','qrow');box.append(qel('span','ask-l',label));const g=qel('div','ask-g');g.setAttribute('role','group');g.setAttribute('aria-label',label);
  items.forEach(it=>{const b=qel('button');b.type='button';b.setAttribute('aria-pressed',String(get()===it.id));if(icon&&it.id)b.style.setProperty('--c',GAMES[it.id].color);b.innerHTML=(icon?gameIcon(it.id||'all',26):'')+`<span>${it.n}</span>`;
   b.addEventListener('click',()=>{set(it.id);g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));paintBest()});g.append(b)});box.append(g);return box};
 const games=[{id:'',n:'All games'},...Object.keys(PEOPLE).filter(k=>quizPool(k).length>=4).map(k=>({id:k,n:GAMES[k].short||GAMES[k].name}))];
 setup.append(row('Game',games,()=>gk,v=>gk=v,true),row('Level',QLEVELS.map(l=>({id:l.id,n:`${l.n} · ${l.s}s · ×${l.m}`})),()=>lv,v=>lv=v),row('Mode',QMODES,()=>md,v=>md=v));
 const best=qel('p','muted qbest');const paintBest=()=>{best.textContent='Best score for this game and level: '+qBest(lv,gk)};paintBest();
 const onSync=()=>{if(best.isConnected)paintBest();else removeEventListener('gs-auth',onSync)};
 const go=qel('button','primary qgo','Play');go.type='button';
 setup.append(best,go);
 const play=qel('div','qplay');play.hidden=true;
 wrap.append(setup,play,qel('p','muted cr','Pictures are the official character art used on each profile page, from the fan wikis and Scryfall, and belong to their owners. This is a fan-made game.'));
 app.append(wrap);addEventListener('gs-auth',onSync);
 go.addEventListener('click',()=>start());
 let run=null,tick=null;
 const stopT=()=>{clearInterval(tick);tick=null};
 function start(){
  const L=QLEVELS.find(x=>x.id===lv),pool=quizPool(gk);if(pool.length<4)return;
  run={L,pool,left:[],score:0,strikes:0,streak:0,round:0,gk,lv,md};setup.hidden=true;play.hidden=false;next()}
 function pick(){if(!run.left.length)run.left=run.pool.slice().sort(()=>Math.random()-.5);return run.left.pop()}
 function next(){
  stopT();run.round++;const ans=pick(),same=run.pool.filter(x=>x.k===ans.k&&x.p.id!==ans.p.id);
  const others=(same.length>=3?same:run.pool.filter(x=>x.p.id!==ans.p.id)).slice().sort(()=>Math.random()-.5).slice(0,3);
  const opts=[ans,...others].sort(()=>Math.random()-.5);
  play.replaceChildren();
  const head=qel('div','qhead');head.append(qel('span','chip','Round '+run.round),qel('span','chip','Score '+run.score),qel('span','chip qlives','Misses '+run.strikes+' of 3'));
  const box=qel('div','qimg '+run.md);const im=qel('img');im.alt='Mystery character';im.src=ans.p.x.img;if(/-wide\.|art_crop/.test(ans.p.x.img))im.classList.add('wide');
  const ox=20+Math.random()*60,oy=15+Math.random()*45;im.style.transformOrigin=ox+'% '+oy+'%';im.style.transitionDuration=run.L.s+'s';box.append(im);
  const bar=qel('div','qbar');const fill=qel('span');bar.append(fill);fill.style.transitionDuration=run.L.s+'s';
  const st=qel('p','qstatus');st.setAttribute('role','status');st.textContent=`Which ${ans.k==='magic'?'planeswalker':'character'} from ${GAMES[ans.k].short||GAMES[ans.k].name} is this?`;
  const ch=qel('div','qchoices');let done=false,t0=Date.now();
  const finish=(chosen)=>{if(done)return;done=true;stopT();const ok=chosen===ans;const secs=Math.max(0,run.L.s-(Date.now()-t0)/1000);
   box.classList.add('reveal');fill.style.transitionDuration='0s';fill.style.width=getComputedStyle(fill).width;
   ch.querySelectorAll('button').forEach(b=>{b.disabled=true;if(b._o===ans)b.classList.add('right');else if(b._o===chosen)b.classList.add('wrong')});
   if(ok){run.streak++;const pts=Math.round((100+secs*10)*run.L.m);run.score+=pts;st.textContent=`Right! It's ${ans.p.name}. +${pts} points.`}
   else{run.strikes++;run.streak=0;st.textContent=(chosen?'Not quite. ':"Time's up. ")+`It's ${ans.p.name}.`}
   head.querySelector('.qlives').textContent='Misses '+run.strikes+' of 3';head.children[1].textContent='Score '+run.score;
   const ctl=qel('div','qctl');const over=run.strikes>=3;
   const nb=qel('button','primary',over?'See results':'Next character');nb.type='button';nb.addEventListener('click',()=>over?end():next());
   const pl=qel('a','btn','Open '+ans.p.name.split(/[ ,]/)[0]+"'s profile");pl.href='#/'+ans.k+'/c/'+ans.p.id;
   ctl.append(nb,pl);play.append(ctl);nb.focus()};
  opts.forEach(o=>{const b=qel('button','qopt',o.p.name);b.type='button';b._o=o;b.addEventListener('click',()=>finish(o));ch.append(b)});
  play.append(head,box,bar,st,ch);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{box.classList.add('go');fill.style.width='0%'}));
  t0=Date.now();tick=setInterval(()=>{if(!play.isConnected){stopT();return}if(Date.now()-t0>=run.L.s*1000)finish(null)},200)}
 function end(){
  stopT();const prev=qBest(run.lv,run.gk),nb=run.score>prev;if(nb)GS_PREFS.score(qBestKey(run.lv,run.gk),run.score);
  play.replaceChildren();const c=qel('div','card qend');
  c.append(qel('h2',null,nb?'New best score!':'Run over'),qel('p','qfinal',String(run.score)),qel('p','muted',`You named ${run.round-3} of ${run.round} characters. Best for this game and level: ${Math.max(prev,run.score)}.`));
  const ctl=qel('div','qctl');const again=qel('button','primary','Play again');again.type='button';again.addEventListener('click',()=>start());
  const ch=qel('button','btn','Change settings');ch.type='button';ch.addEventListener('click',()=>{play.hidden=true;setup.hidden=false;paintBest()});
  ctl.append(again,ch);c.append(ctl);play.append(c);again.focus()}
}
