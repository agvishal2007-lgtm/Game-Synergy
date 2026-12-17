const app=document.getElementById('app');
let game,tab,step=0,timer=null;
const stop=()=>{clearInterval(timer);timer=null};
const cards=l=>`<div class="grid">${l.map(x=>`<div class="card"><h3>${x.t}</h3><p>${x.d}</p></div>`).join('')}</div>`;
function home(){
 const keys=Object.keys(GAMES), opts=keys.map(k=>`<option value="${k}">${GAMES[k].name}</option>`).join('');
 app.innerHTML=`<h1>Every game. Every rule. Every combo.</h1><p class="muted">Pick a game and go from never played it to comboing people out.</p>
 <h2>Pick your game</h2><div class="grid">${keys.map(k=>`<a class="card" href="#/${k}"><span class="tag live">OPEN</span><h3>${GAMES[k].name}</h3><p class="muted">${GAMES[k].blurb}</p></a>`).join('')}
 ${SOON.map(n=>`<div class="card"><span class="tag">COMING SOON</span><h3>${n}</h3></div>`).join('')}</div>
 <h2>I play X, teach me Y</h2><div class="card"><p>If you know Magic, Vanguard in one minute:</p><ol class="steps">
 <li><b>20 life</b> becomes <b>6 damage</b>.</li><li><b>Lands and mana</b> become <b>riding up a grade</b> each turn.</li>
 <li><b>Blocking with creatures</b> becomes <b>guarding with cards from your hand</b>.</li><li><b>The five colors</b> become <b>the six nations</b>.</li>
 <li><b>Combat tricks</b> become <b>trigger checks</b>, except the deck decides.</li></ol><p class="muted">More pairings unlock as games are added.</p></div>
 <h2>What just happened?</h2><div class="card"><span class="tag">COMING SOON</span><p>Type a situation from your game and get the ruling, with the actual rule cited.</p></div>`;
}
function combo(){
 const s=COMBO.steps[step];
 return `<h2>Nasty: the infinite drain</h2><div class="board"><div class="life">Opponent<b>${s.them}</b></div>
 <div class="zone">${COMBO.cards.map((n,i)=>`<div class="tc ${s.on==i?'on':''}"><b>${n}</b><br>${i?'When you gain life, opponent loses that much.':'When an opponent loses life, you gain that much.'}</div>`).join('')}</div>
 <div class="life">You<b>${s.me}</b></div><p class="say" aria-live="polite">${s.say}</p>
 <div class="row"><button data-a="back">Back</button><button data-a="next">${step==COMBO.steps.length-1?'Again':'Next'}</button><button data-a="play">${timer?'Pause':'Auto play'}</button></div></div>`;
}
const search=()=>`<h2>Look up any Magic card</h2><form id="f"><input id="q" placeholder="Try: Lightning Bolt" aria-label="Card name"><button>Search</button></form><div id="out"></div>`;
function page(){
 const g=GAMES[game],t=g.tabs[tab];
 app.innerHTML=`<h1>${g.name}</h1><p class="muted">${g.blurb}</p><div class="tabs">${Object.keys(g.tabs).map(k=>`<button data-tab="${k}" aria-pressed="${k==tab}">${k}</button>`).join('')}</div>
 ${t=='combo'?combo():t=='search'?search():cards(t)}`;
}
function route(){stop();step=0;game=location.hash.slice(2);if(GAMES[game]){tab=Object.keys(GAMES[game].tabs)[0];page()}else home();scrollTo(0,0)}
app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.tab){stop();step=0;tab=b.dataset.tab;page()}
 const a=b.dataset.a,n=COMBO.steps.length;if(!a)return;
 if(a=='next'){stop();step=(step+1)%n}
 if(a=='back'){stop();step=Math.max(0,step-1)}
 if(a=='play'){if(timer)stop();else{if(step==n-1)step=0;timer=setInterval(()=>{if(step<n-1)step++;else stop();page()},1800)}}
 page();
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
addEventListener('hashchange',route);route();
