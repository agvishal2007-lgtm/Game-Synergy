const app=document.getElementById('app'),nav=document.getElementById('nav');
let cur=ALLC;
const OPTS={size:['large','xl'],space:['compact'],links:['underline'],contrast:['strong'],lines:['roomy','double'],bg:['ink','pine','warm','lavender'],theme:['light','device']};
/* Only known settings with known values are ever kept, whether they come from this device, a backup file, or the online copy. */
function clean(o){const r={};if(!o||typeof o!=='object')return r;
 for(const k in OPTS)if(OPTS[k].includes(o[k]))r[k]=o[k];
 for(const k of['calm','hideSoon','fresh'])if(o[k]===true)r[k]=true;
 if(typeof o.name==='string'&&o.name.trim())r.name=o.name.trim().slice(0,24);
 if(typeof o.start==='string'&&GAMES[o.start])r.start=o.start;
 if(typeof o.accent==='string'&&/^#[0-9a-f]{6}$/i.test(o.accent))r.accent=o.accent.toLowerCase();
 return r}
function prefs(){try{return clean(JSON.parse(localStorage.getItem('gs-prefs')))}catch{return {}}}
const LQ=matchMedia('(prefers-color-scheme: light)');
const effTheme=p=>p.theme==='light'||(p.theme==='device'&&LQ.matches)?'light':'dark';
function applyPrefs(){const p=prefs(),r=document.documentElement,c=r.classList;
 r.dataset.theme=effTheme(p);
 c.toggle('calm',!!p.calm);c.toggle('compact',p.space==='compact');c.toggle('ul',p.links==='underline');c.toggle('hc',p.contrast==='strong');
 c.remove('ts1','ts2','l1','l2');if(p.size==='large')c.add('ts1');if(p.size==='xl')c.add('ts2');if(p.lines==='roomy')c.add('l1');if(p.lines==='double')c.add('l2');
 if(p.bg)r.dataset.bg=p.bg;else delete r.dataset.bg;
 r.style.setProperty('--accent',p.accent||cur)}
const TKEY='gs-prefs-t';
const store=(p,t)=>{try{localStorage.setItem('gs-prefs',JSON.stringify(p));localStorage.setItem(TKEY,String(t))}catch{}};
window.GS_PREFS={get:prefs,apply:applyPrefs,clean,
 stamp:()=>Number(localStorage.getItem(TKEY))||0,
 /* A change made here: remember when, and tell sync. */
 set(patch){store(clean({...prefs(),...patch}),Date.now());applyPrefs();dispatchEvent(new CustomEvent('gs-auth'));dispatchEvent(new CustomEvent('gs-prefs'))},
 /* Put a whole set of settings in place of the current ones (a restored backup). */
 put(o){store(clean(o),Date.now());applyPrefs();dispatchEvent(new CustomEvent('gs-auth'));dispatchEvent(new CustomEvent('gs-prefs'))},
 reset(){store({},Date.now());applyPrefs();dispatchEvent(new CustomEvent('gs-auth'));dispatchEvent(new CustomEvent('gs-prefs'))},
 /* A copy that arrived from another device: keep its time, and do not tell sync to send it back. */
 replace(o,t){store(clean(o),t||0);applyPrefs();dispatchEvent(new CustomEvent('gs-auth'))}};
applyPrefs();

/* Top bar quick buttons: Text size, Less motion and Light/Dark mode, kept in step with Settings. */
{const tt=document.getElementById('tb-text'),tc=document.getElementById('tb-calm'),tm=document.getElementById('tb-theme');
 const paintBar=()=>{const p=prefs();tc.setAttribute('aria-pressed',p.calm?'true':'false');tt.dataset.size=p.size||'';
  const n={large:'Large',xl:'Extra large'}[p.size]||'Normal';tt.title='Text size: '+n+'. Press to change.';tt.setAttribute('aria-label','Text size: '+n+'. Press to change.');
  const light=effTheme(p)==='light',go=light?'Switch to dark mode':'Switch to light mode';tm.title=go;tm.setAttribute('aria-label',go);tm.querySelector('.tb-t').textContent=light?'Dark mode':'Light mode'};
 tt.addEventListener('click',()=>{const o=['','large','xl'];const n=o[(o.indexOf(prefs().size||'')+1)%3];GS_PREFS.set({size:n||undefined})});
 tc.addEventListener('click',()=>GS_PREFS.set({calm:!prefs().calm}));
 tm.addEventListener('click',()=>GS_PREFS.set({theme:effTheme(prefs())==='light'?'':'light'}));
 LQ.addEventListener&&LQ.addEventListener('change',()=>{applyPrefs();paintBar()});
 addEventListener('gs-auth',paintBar);paintBar()}

const setAccent=c=>{cur=c;document.documentElement.style.setProperty('--accent',prefs().accent||c)};
document.getElementById('mark').innerHTML=logoMark();
const stats=k=>{let n=0;const t=GAMES[k].tabs;for(const v of Object.values(t))if(Array.isArray(v))n+=v.length;return[Object.keys(t).length,n]};
let game='',tab,step=0,timer=null;
const stop=()=>{clearInterval(timer);timer=null};
const idx=i=>`style="--i:${Math.min(i,12)}"`;
const TL=['History','Generations'];
const cards=(l,tl)=>`<div class="grid${tl?' timeline':''}">${l.map((x,i)=>`<div class="card${x.x&&x.x.f?' span':''}" ${idx(i)}>${x.g?`<span class="tag${x.g=='Unverified'?' warn':''}">${x.g}</span>`:''}${figure(x.x)}<h3>${x.t}</h3>${x.d?`<p>${x.d}</p>`:''}${x.l?`<ul>${x.l.map(y=>`<li>${y}</li>`).join('')}</ul>`:''}</div>`).join('')}</div>`;
// Game switcher: always visible, highlights where you are
nav.innerHTML=`<a href="#/" data-k="" style="--c:${ALLC}">${gameIcon('all',30)}<span>All games</span></a>`+Object.keys(GAMES).map(k=>`<a href="#/${k}" data-k="${k}" style="--c:${GAMES[k].color}">${gameIcon(k,30)}<span>${GAMES[k].short}</span></a>`).join('');
function setNav(){
 nav.querySelectorAll('a').forEach(a=>{const on=a.dataset.k===game;if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');if(on)a.scrollIntoView({inline:'center',block:'nearest'})});
}
function home(){
 const keys=Object.keys(GAMES);
 setAccent(ALLC);
 app.innerHTML=`<div class="enter"><section class="hero"><p class="eyebrow" id="eyebrow">Fan-made guides</p><h1 class="grad">Every game. Every rule. Every combo.</h1><p class="muted lead">Pick a game and go from never played it to comboing people out.</p></section>
 <h2>Pick your game</h2><div class="grid">${keys.map((k,i)=>{const[s,n]=stats(k);return `<a class="card gcard" href="#/${k}" style="--c:${GAMES[k].color};--i:${i}"><div class="gc-top">${gameIcon(k,56)}<span class="tag live">OPEN</span></div><h3>${GAMES[k].name}</h3><p class="muted">${GAMES[k].blurb}</p><p class="gmeta">${s} sections · ${n} cards</p></a>`}).join('')}
 ${(prefs().hideSoon?[]:SOON).map((n,i)=>`<div class="card dim" style="--i:${keys.length+i}"><div class="gc-top">${gameIcon('soon',44)}<span class="tag">COMING SOON</span></div><h3>${n}</h3></div>`).join('')}</div>
 <h2>I play X, teach me Y</h2><div class="card"><p>If you know Magic, Vanguard in one minute:</p><ol class="steps">
 <li><b>20 life</b> becomes <b>6 damage</b>.</li><li><b>Lands and mana</b> become <b>riding up a grade</b> each turn.</li>
 <li><b>Blocking with creatures</b> becomes <b>guarding with cards from your hand</b>.</li><li><b>The five colors</b> become <b>the six nations</b>.</li>
 <li><b>Combat tricks</b> become <b>trigger checks</b>, except the deck decides.</li></ol><p class="muted">More pairings unlock as games are added.</p></div>
 <h2>What just happened?</h2><div class="card"><span class="tag">COMING SOON</span><p>Type a situation from your game and get the ruling, with the actual rule cited.</p></div></div>`;
 document.title='Game Synergy';greet();
}
function combo(){
 const s=COMBO.steps[step];
 return `<h2>Nasty: the infinite drain</h2><div class="board"><div class="life">Opponent<b data-l="them">${s.them}</b></div>
 <div class="zone">${COMBO.cards.map((n,i)=>`<div class="tc ${s.on==i?'on':''}"><b>${n}</b><br>${i?'When you gain life, opponent loses that much.':'When an opponent loses life, you gain that much.'}</div>`).join('')}</div>
 <div class="life">You<b data-l="me">${s.me}</b></div><p class="say" aria-live="polite">${s.say}</p>
 <div class="row"><button data-a="back">Back</button><button data-a="next">${step==COMBO.steps.length-1?'Again':'Next'}</button><button data-a="play">${timer?'Pause':'Auto play'}</button></div></div>`;
}
// Update the combo in place so the glow and number animations actually play
function paintCombo(){
 const s=COMBO.steps[step],b=app.querySelector('.board');if(!b)return;
 for(const k of['me','them']){const el=b.querySelector(`[data-l=${k}]`);if(el.textContent!=s[k]){el.textContent=s[k];el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}}
 b.querySelectorAll('.tc').forEach((t,i)=>t.classList.toggle('on',s.on==i));
 b.querySelector('.say').textContent=s.say;
 b.querySelector('[data-a=next]').textContent=step==COMBO.steps.length-1?'Again':'Next';
 b.querySelector('[data-a=play]').textContent=timer?'Pause':'Auto play';
}
const search=()=>`<h2>Look up any Magic card</h2><form id="f"><input id="q" placeholder="Try: Lightning Bolt" aria-label="Card name" autocomplete="off"><button>Search</button></form><div id="out"></div>`;
function page(anim,focusKey){
 const g=GAMES[game],t=g.tabs[tab],keep=app.querySelector('.tabs')?.scrollLeft||0;
 setAccent(g.color);const[sec,cnt]=stats(game);
 app.innerHTML=`<div class="${anim?'enter':''}"><div class="ghead"><div class="gicon">${gameIcon(game,84)}</div><div><h1>${g.name}</h1><p class="muted">${g.blurb}</p><div class="chips"><span class="chip">${sec} sections</span><span class="chip">${cnt} cards</span></div></div></div><div class="tabs" role="tablist">${Object.keys(g.tabs).map(k=>`<button data-tab="${k}" aria-pressed="${k==tab}">${tabIcon(k)}<span>${k}</span></button>`).join('')}</div>
 ${t=='combo'?combo():t=='search'?search():cards(t,TL.includes(tab))}</div>`;
 const tabs=app.querySelector('.tabs');tabs.scrollLeft=keep;
 const on=tabs.querySelector('[aria-pressed=true]');if(anim&&on)on.scrollIntoView({inline:'center',block:'nearest'});
 if(focusKey){const el=[...app.querySelectorAll('[data-tab],[data-a]')].find(e=>(e.dataset.tab||e.dataset.a)===focusKey);if(el)el.focus({preventScroll:true})}
 document.title=g.name+' · Game Synergy';
}
function route(){
 stop();step=0;const k=location.hash.slice(2),prev=game;
 if(GAMES[k]){game=k;const keys=Object.keys(GAMES[k].tabs);if(!prev||(prev!==k&&prefs().fresh)||!keys.includes(tab))tab=keys[0];page(true)}
 else if(['account','privacy','terms','settings'].includes(k.split('/')[0])){game='';tab=undefined;app.textContent='';setAccent(ALLC);dispatchEvent(new CustomEvent('gs-page',{detail:k}))}
 else{game='';tab=undefined;home()}
 setNav();scrollTo(0,0);
}
app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.tab){stop();step=0;tab=b.dataset.tab;page(true,tab);return}
 const a=b.dataset.a,n=COMBO.steps.length;if(!a)return;
 if(a=='next'){stop();step=(step+1)%n}
 if(a=='back'){stop();step=Math.max(0,step-1)}
 if(a=='play'){if(timer)stop();else{if(step==n-1)step=0;timer=setInterval(()=>{if(step<n-1)step++;else stop();paintCombo()},1800)}}
 paintCombo();
});
app.addEventListener('keydown',e=>{
 if(!['ArrowRight','ArrowLeft'].includes(e.key)||!e.target.closest('.tabs'))return;
 const bs=[...app.querySelectorAll('.tabs button')],i=bs.indexOf(e.target.closest('button'));if(i<0)return;
 e.preventDefault();bs[(i+(e.key=='ArrowRight'?1:bs.length-1))%bs.length].click();
});
app.addEventListener('submit',async e=>{
 e.preventDefault();const out=document.getElementById('out'),q=document.getElementById('q').value.trim();if(!q)return;
 out.textContent='Searching...';
 try{const r=await fetch('https://api.scryfall.com/cards/named?fuzzy='+encodeURIComponent(q));
  if(!r.ok){out.textContent=r.status==404?"No single card matched that. Try more of the name.":"Card search is busy. Try again in a minute.";return}
  const d=await r.json(),f=d.card_faces?.[0]||d;out.textContent='';
  const w=document.createElement('div');w.className='found';
  const u=(d.image_uris||f.image_uris)?.normal;if(u){const i=new Image();i.src=u;i.alt=d.name;w.append(i)}
  const x=document.createElement('div');x.textContent=[d.name,d.type_line,f.oracle_text].filter(Boolean).join('\n\n');w.append(x);out.append(w);
 }catch{out.textContent="Couldn't reach card search. Check your connection."}
});
function greet(){const e=document.getElementById('eyebrow');if(!e)return;const n=(prefs().name||(window.GS_USER&&window.GS_USER.name)||'').trim().split(' ')[0];e.textContent=n?'Welcome back, '+n:'Fan-made guides'}
addEventListener('gs-auth',greet);
try{if(!location.hash.slice(2)&&prefs().start&&GAMES[prefs().start])location.replace('#/'+prefs().start)}catch{}
addEventListener('hashchange',route);route();
