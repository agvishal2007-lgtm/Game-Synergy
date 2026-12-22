// The card viewer (picture on one side, the exact card text on the other), the real anime decks, and page sections.
/* ---- Card text: cards/<game>.json holds [[stats], ability, flavor text, extra] for every card on the site ---- */
const CTX={},ADX={};
const getJson=(store,g,dir)=>store[g]||(store[g]=fetch(iv(`${dir}/${g}.json`)).then(r=>{if(!r.ok)throw new Error(dir+' '+r.status);return r.json()}).catch(e=>{delete store[g];throw e}));
const cardText=g=>getJson(CTX,g,'cards');
const UNOT={'Wild Customizable':'The blank card. Before the game, everyone agrees on a rule and writes it on the card in pencil. Play it on anything, pick the next color, then everyone follows the written rule. Newer decks have 3. Its points differ between editions, so check your rule sheet.',Number:'Play it on the same color or the same number. It scores its number when someone else goes out.',Skip:'The next player loses their turn. Worth 20 points.',Reverse:'Play goes the other way. With two players it works like a Skip. Worth 20 points.','Draw Two':'The next player draws 2 cards and loses their turn. Worth 20 points.',Wild:'Play it on anything, then name the next color. Worth 50 points.','Wild Draw Four':'Name the next color. The next player draws 4 and loses their turn. Only allowed when you have no card of the color in play. Worth 50 points.'};
const unoInfo=n=>{if(n.startsWith('Wild'))return[['Wild card',n==='Wild Customizable'?'40 points':'50 points'],UNOT[n],''];const[c,...k]=n.split(' '),v=k.join(' '),num=/^\d$/.test(v);return[[c,num?'Number card':'Action card',num?(v==='1'?'1 point':v+' points'):'20 points'],UNOT[num?'Number':v],'']};
function openCard(name,list,opt){
 const g=(opt&&opt.g)||game,L=(list&&list.length?list:[name]).filter((x,i,a)=>a.indexOf(x)===i);let i=Math.max(0,L.indexOf(name));
 const{box}=openOverlay();box.classList.add('cardv');box.setAttribute('aria-label','Card');
 const art=el('div','cv-art'),txt=el('div','cv-text');txt.setAttribute('aria-live','polite');box.append(art,txt);
 let nav=null;
 if(L.length>1){nav=el('div','cv-nav');const mk=(t,d,lbl)=>{const b=el('button','btn',t);b.type='button';b.setAttribute('aria-label',lbl);b.addEventListener('click',()=>{i=(i+d+L.length)%L.length;show()});return b};
  const c=el('span','muted');nav.append(mk('‹ Previous',-1,'Previous card'),c,mk('Next ›',1,'Next card'));nav.c=c;box.append(nav);
  box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();i=(i+(e.key==='ArrowLeft'?-1:1)+L.length)%L.length;show()}})}
 const load=g==='uno'?Promise.resolve(null):cardText(g);
 function show(){
  const n=L[i],cur=n,meta=opt&&opt.meta&&opt.meta[n];if(nav)nav.c.textContent=(i+1)+' of '+L.length;
  box.scrollTop=0;art.replaceChildren();txt.replaceChildren(el('h2',null,n));
  if(g==='uno')art.innerHTML=unoCard(n);
  const pic=u=>{if(!u||art.querySelector('img'))return;const im=el('img');im.alt='';im.src=u;im.addEventListener('error',()=>{im.remove();art.replaceChildren(el('div','cv-none',n))});art.append(im)};
  if(g!=='uno')pic(shotSrc(g,n));
  load.then(C=>{
   if(L[i]!==cur)return;const c=g==='uno'?unoInfo(n):C[n];
   if(!c){if(!art.firstChild)art.append(el('div','cv-none',n));txt.append(el('p','muted','No text is saved for this card yet.'));return}
   const x=c[3]||{};if(g==='magic')pic(x.u);if(!art.firstChild)art.append(el('div','cv-none',n));
   if(meta&&meta.c)txt.append(el('p','dv-copies','×'+meta.c+' in this deck'));
   if(opt&&opt.anime)txt.append(epBox(meta&&meta.w,opt.ser,g));
   txt.append(statRows(g,c[0]));
   if(meta&&meta.n)txt.append(Object.assign(el('p','cv-short'),{innerHTML:'<b>In short:</b> '}));
   if(meta&&meta.n)txt.lastChild.append(meta.n);
   txt.append(el('h3',null,g==='uno'?'What it does':'Ability'));
   if(c[1]){txt.append(ruleText(c[1],g));const wl=wordList(g,c[1]);if(wl)txt.append(wl)}else txt.append(el('p','muted','No ability. It is all about its stats.'));
   if(c[2]){txt.append(el('h3',null,'Flavor text'),el('p','cv-flavor',c[2]))}
   if(x.an)txt.append(el('p','muted','This card was only in the anime or manga, so there is no real card to buy.'));
   
  }).catch(()=>{if(L[i]===cur)txt.append(el('p','muted','The card text could not load. You may be offline.'))})}
 show()}

/* ---- The real decks from the show ---- */
// Vanguard only: the four cards you ride in order, grade 0 up to grade 3. No other game here has a ride deck.
const rideOf=(g,d)=>g!=='vanguard'?null:d.anime?d.ride:typeof DRIDE!=='undefined'&&DRIDE[d.id]?[...DRIDE[d.id],2]:null;
const RIDEN=['We picked one card per grade from this deck. In the show, the ride changes from fight to fight.','This is the ride deck from the show.','Ride these in order: start on grade 0 and go up one grade each turn.'];
function rideStrip(line){
 const c=line.slice(0,4),w=el('section','ride');w.append(el('h3',null,'Ride line'));const o=el('ol','ride-l');
 c.forEach((n,i)=>{if(!n)return;const li=el('li'),b=el('button','ride-c');b.type='button';b.setAttribute('aria-label','Grade '+i+': '+n+'. Open the card');
  const im=el('img');im.alt='';im.src=vgImg(n);im.addEventListener('error',()=>im.remove());b.append(im,el('b',null,'Grade '+i),el('span',null,n));b.addEventListener('click',()=>openCard(n,c.filter(Boolean),{g:'vanguard'}));li.append(b);o.append(li)});
 w.append(o,el('p','muted',RIDEN[line[4]]));return w}
const adeckBtn=(id,i,season)=>{const[full,ace,c,,,d5]=ADK[game][id][i],n=season&&full.startsWith(season+' · ')?full.slice(season.length+3):full,rl=game==='vanguard'&&ARIDE[id]&&ARIDE[id][i];return `<button type="button" class="deck-btn adk" data-adeck="${id}:${i}"><b>${n}</b><small>${[ace?'Ace: '+ace:'',c+' cards seen',d5?'From '+d5+(d5>1?' episodes':' episode'):''].filter(Boolean).join(' · ')}</small>${rl?`<small class="adk-r">${rl.slice(0,4).filter(Boolean).join(' <i>→</i> ')}</small>`:''}</button>`};
const sKey=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').replace(/s\b/g,'').trim();
// Which of a character's real decks belong to one season tab
function adeckFor(id,season){
 const L=(typeof ADK!=='undefined'&&ADK[game]&&ADK[game][id])||[],out=[];
 L.forEach((d,i)=>{const h=d[0].split(' · ')[0],k=sKey(season);
  if(game==='vanguard'?h===season||(season==='G era'&&/^(G |Z$|Stride)/.test(h))||(season==='Later'&&/^(NEXT|Movie)/.test(h)):k.length>3&&sKey(d[0]).includes(k))out.push(i)});
 return out}
const ADNOTE='These are the exact cards each character played. The show never reveals a whole deck, so some lists are short and some are over the usual size.';
async function openAdeck(ref){
 const[id,j]=ref.split(':'),i=+j,g=game,p=PEOPLE[g].list.find(x=>x.id===id),d=ADK[g][id][i];
 try{
  const[A,C]=await Promise.all([getJson(ADX,g,'adecks'),cardText(g)]);
  const groups=A[id][i].map(([n,l])=>[n,l.map(([c,name,w])=>{const s=(C[name]||[[]])[0],f=k=>(s.find(x=>x.startsWith(k))||'').slice(k.length);return[c,name,{...(g==='vanguard'?{g:f('Grade '),p:f('Power ')}:{}),w}]})]);
  openDeck({id:'anime',anime:1,ser:d[4],eps:d[5],name:p.name+': '+d[0],tag:d[1]?'Ace: '+d[1]:'From the show',color:(p.x&&p.x.p&&p.x.p[1])||'',note:ADNOTE,groups,ride:g==='vanguard'?ARIDE[id][i]:null})
 }catch(e){const{box}=openOverlay();box.append(el('h2',null,'This deck could not load'),el('p','muted','You may be offline. Try again in a moment.'))}}
// Decks that no season tab already shows
function adeckRest(id,seasons){
 const L=(typeof ADK!=='undefined'&&ADK[game]&&ADK[game][id])||[];if(!L.length)return'';
 const used=new Set((seasons||[]).flatMap(s=>adeckFor(id,s.n))),r=L.map((_,i)=>i).filter(i=>!used.has(i));if(!r.length)return'';
 const b=r.map(i=>adeckBtn(id,i)),few=b.slice(0,6).join(''),rest=b.slice(6).join('');
 return `<div class="adks">${few}</div>${rest?`<details class="fold"><summary>Show ${b.length-6} more</summary><div class="adks">${rest}</div></details>`:''}`}

/* ---- Page sections: long pages show one part at a time, picked with buttons ---- */
const ONEBY=['Rules','Generations','History','Variants','House Rules','Keywords','Lore','Traps and Gear','Planeswalkers','Matchups','Anime Decks','Decks','Famous Decks','Card types','Colors','Attributes','Worlds','Nations','Gate Cards','Ability Cards'];
const SECM={};
function splitPage(t,l){
 const src=x=>x.g==='Source'||/^(Where|Sources|Symbol sources|Logo sources|About these|Are house rules)/.test(x.t),end=l.filter(src),b=l.filter(x=>!src(x));
 const lessons=b.filter(x=>x.x&&x.x.lv),heads=b.filter(x=>x.x&&x.x.h);
 if(lessons.length>=5)return{top:b.filter(x=>!(x.x&&(x.x.lv||x.x.h))),secs:lessons.map(x=>[x.x.lv+'. '+x.t,[x]]),end,next:1};
 if(heads.length>=2){const top=[],secs=[];b.forEach(x=>{if(x.x&&x.x.h)secs.push([x.t,[x]]);else if(secs.length)secs[secs.length-1][1].push(x);else top.push(x)});return{top,secs,end}}
 if(t==='Clans'){const top=[],m=new Map();b.forEach(x=>{if(!x.g||x.g==='Start here')top.push(x);else{if(!m.has(x.g))m.set(x.g,[]);m.get(x.g).push(x)}});return{top,secs:[...m],end}}
 if(ONEBY.includes(t)&&b.length>=6){const top=b.filter(x=>x.x&&x.x.sec);return{top,secs:b.filter(x=>!top.includes(x)).map(x=>[x.t.replace(/ matchups$/,''),[x]]),end}}
 return null}
function sectioned(t,l,tl){
 const s=tl?null:splitPage(t,l);if(!s)return cards(l,tl);
 const k=game+'/'+t;let j=SECM[k]||0;
 if(pendingCard){const f=s.secs.findIndex(x=>x[1].some(c=>strip(c.t)===pendingCard));if(f>-1)j=f;pendingCard=null}
 if(j>=s.secs.length)j=0;
 const lbl=t==='Learn'?'Pick a lesson':'Pick one to read';
 return `${s.top.length?cards(s.top):''}<div class="psecs" data-k="${k}"><p class="psec-h" id="psec-h">${lbl}</p>${picker(s.secs.map(([n],i)=>`<button type="button" class="stab" data-ps="${i}" aria-pressed="${i===j}">${n}</button>`),j,s.secs[j][0],'psec-b','role="group" aria-labelledby="psec-h"')}${s.secs.map(([n,c],i)=>`<div class="psx" data-sx="${i}"${i===j?'':' hidden'}>${cards(c)}${s.next?`<div class="psec-n">${i?`<button type="button" class="btn" data-ps="${i-1}">‹ ${s.secs[i-1][0]}</button>`:'<span></span>'}${i<s.secs.length-1?`<button type="button" class="primary" data-ps="${i+1}">Next: ${s.secs[i+1][0].replace(/^\d+\. /,'')} ›</button>`:''}</div>`:''}</div>`).join('')}</div>${s.end.length?`<details class="fold src"><summary>Sources</summary>${cards(s.end)}</details>`:''}`}
let pendingCard=null;
// One picker for any long row of choices: tiles on wide screens; on phones, a stepper that opens a list.
function picker(btns,j,label,cls,attrs){
 const many=btns.length>2,n=btns.length;
 return `<div class="pick${many?' many':''}">${many?`<div class="pick-bar"><button type="button" class="pick-step" data-step="-1" aria-label="Previous choice">\u2039</button><button type="button" class="pick-now" aria-expanded="false"><span>${label}</span><small>${j+1} of ${n}</small></button><button type="button" class="pick-step" data-step="1" aria-label="Next choice">\u203a</button></div>`:''}<div class="pick-list ${cls}" ${attrs}>${btns.join('')}</div></div>`}
function paintPick(b){
 const w=b.closest('.pick'),now=w&&w.querySelector('.pick-now');if(!now)return;
 const L=[...w.querySelector('.pick-list').children],i=L.indexOf(b);
 now.querySelector('span').textContent=b.textContent;now.querySelector('small').textContent=(i+1)+' of '+L.length;
 w.classList.remove('open');now.setAttribute('aria-expanded','false')}
function pickSection(b){
 const w=b.closest('.psecs'),j=b.dataset.ps;SECM[w.dataset.k]=+j;
 w.querySelectorAll('.psec-b .stab').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.ps===j)));
 const cur=w.querySelector(`.psec-b [data-ps="${j}"]`);paintPick(cur);
 w.querySelectorAll('.psx').forEach(x=>{x.hidden=x.dataset.sx!==j;if(x.hidden)x.querySelectorAll('iframe').forEach(f=>{const s=f.src;f.src='about:blank';f.src=s.replace('autoplay=1','autoplay=0')})});
 if(!b.classList.contains('stab')){const now=w.querySelector('.pick-now'),t=now&&now.offsetParent?now:cur;t.focus({preventScroll:true});w.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}}
// A card split into small parts (the first-deck guides)
const secCard=x=>`${picker(x.sec.map((s,j)=>`<button type="button" role="tab" class="stab" data-st="${j}" aria-selected="${j==0}">${s[0]}</button>`),0,x.sec[0][0],'gsec','role="tablist"')}${x.sec.map((s,j)=>`<div class="spanel" role="tabpanel" data-sp="${j}"${j?' hidden':''}><p>${s[1]}</p><p>${s[2]}</p>${s[3].length?shotRow(s[3]):''}${s[4].length?`<div class="pdecks">${s[4].map(id=>{const d=(DECKS[game]||[]).find(z=>z.id===id);return d?`<button type="button" class="deck-btn" data-deck="${id}">See the ${d.name} deck ›</button>`:''}).join('')}</div>`:''}</div>`).join('')}${x.tip2?`<p class="tipline"><b>Then:</b> ${x.tip2}</p>`:''}`;
