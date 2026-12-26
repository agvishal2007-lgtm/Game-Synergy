/* Sections that only held a card or two are shown inside the section they belong to, so every button opens something worth opening. */
const TMERGE={
 magic:[['Board','Rules'],['The Stack','Rules'],['Legendary Moments','Lore']],
 vanguard:[['Board','Rules'],['The Stack','Rules'],['Top Deck','Decks']],
 uno:[['Colors','Card types'],['The Stack','House Rules']],
 yugioh:[['Field','Rules'],['The Stack','Rules'],['Legendary Moments','Lore']],
 bakugan:[['Board','Rules'],['Legendary Moments','Lore']],
 buddyfight:[['Board','Rules'],['Legendary Moments','Lore']]};
for(const k in TMERGE)for(const[from,to]of TMERGE[k]){const T=GAMES[k].tabs,a=T[from],b=T[to];if(!Array.isArray(a)||!Array.isArray(b))continue;
 const src=b.findIndex(c=>/^(Where|Sources|Symbol sources|Logo sources|Are house rules|About these|Find y)/.test(c.t)&&b.indexOf(c)>0),at=/^(Board|Field|Colors|Top Deck)$/.test(from)?0:src<0?b.length:src;
 b.splice(at,0,...a);delete T[from]}
const app=document.getElementById('app'),nav=document.getElementById('nav');
let cur=ALLC;
const OPTS={size:['large','xl'],space:['compact'],links:['underline'],contrast:['strong'],lines:['roomy','double'],bg:['ink','pine','warm','lavender'],theme:['light','device','sun'],halign:['left','right'],balign:['left','right'],width:['focused'],font:['serif','system']};
/* Only known settings with known values are ever kept, whether they come from this device, a backup file, or the online copy. */
function clean(o){const r={};if(!o||typeof o!=='object')return r;
 for(const k in OPTS)if(OPTS[k].includes(o[k]))r[k]=o[k];
 for(const k of['calm','hideSoon','fresh'])if(o[k]===true)r[k]=true;
 if(Array.isArray(o.fav)){const f=[...new Set(o.fav.filter(x=>typeof x==='string'&&/^[cd]:[a-z]+:[a-z0-9-]{1,60}$/.test(x)))].slice(0,200);if(f.length)r.fav=f}
 if(o.quiz&&typeof o.quiz==='object'){const q={};for(const k in o.quiz){const [lv,g,x]=k.split(':'),n=o.quiz[k];if(x===undefined&&['easy','normal','hard'].includes(lv)&&(g==='all'||Object.hasOwn(GAMES,g))&&Number.isInteger(n)&&n>0&&n<1e7)q[k]=n}if(Object.keys(q).length)r.quiz=q}
 /* Finished Academy lessons, "<game>:<number>". */
 if(o.acad&&typeof o.acad==='object'){const a={};for(const k in o.acad){const [g,i,x]=k.split(':');if(x===undefined&&Object.hasOwn(GAMES,g)&&/^\d{1,2}$/.test(i||'')&&o.acad[k]===1)a[k]=1}if(Object.keys(a).length)r.acad=a}
 if(o.ver&&typeof o.ver==='object'){if(o.ver.vanguard==='Original')o.ver.vanguard='Season 1';const v={};for(const k in o.ver)if(Object.hasOwn(VERS,k)&&VERS[k].list.some(x=>x[0]===o.ver[k]))v[k]=o.ver[k];if(Object.keys(v).length)r.ver=v}
 if(typeof o.city==='string'&&PLACES.some(x=>x.name===o.city))r.city=o.city;
 if(typeof o.name==='string'&&o.name.trim())r.name=o.name.trim().slice(0,24);
 if(typeof o.start==='string'&&GAMES[o.start])r.start=o.start;
 if(typeof o.accent==='string'&&/^#[0-9a-f]{6}$/i.test(o.accent))r.accent=o.accent.toLowerCase();
 return r}
function prefs(){try{return clean(JSON.parse(localStorage.getItem('gs-prefs')))}catch{return {}}}
const LQ=matchMedia('(prefers-color-scheme: light)');
const effTheme=p=>p.theme==='light'||(p.theme==='device'&&LQ.matches)||(p.theme==='sun'&&sunIsUp(p.city))?'light':'dark';
// Sunrise/Sunset changes by itself while the site is open.
setInterval(()=>{if(prefs().theme==='sun')applyPrefs()},60000);
function applyPrefs(){const p=prefs(),r=document.documentElement,c=r.classList;
 r.dataset.theme=effTheme(p);
 c.toggle('calm',!!p.calm);c.toggle('compact',p.space==='compact');c.toggle('ul',p.links==='underline');c.toggle('hc',p.contrast==='strong');
 c.remove('ts1','ts2','l1','l2');if(p.size==='large')c.add('ts1');if(p.size==='xl')c.add('ts2');if(p.lines==='roomy')c.add('l1');if(p.lines==='double')c.add('l2');
 if(p.bg)r.dataset.bg=p.bg;else delete r.dataset.bg;
 ['halign','balign','width','font'].forEach(k=>{if(p[k])r.dataset[k]=p[k];else delete r.dataset[k]});
 r.style.setProperty('--accent',p.accent||cur)}
/* Favorites: "c:<game>:<id>" for a character, "d:<game>:<id>" for a deck. Saved with the other settings, so they sync when signed in. */
const favs=()=>prefs().fav||[];
const isFav=k=>favs().includes(k);
function toggleFav(k){const f=favs(),on=!f.includes(k);GS_PREFS.set({fav:on?[...f,k]:f.filter(x=>x!==k)});return on}
const favBtn=(k,label)=>{const on=isFav(k);return `<button type="button" class="btn fav" data-fav="${k}" aria-pressed="${on}" aria-label="${on?'Remove':'Add'} ${label} ${on?'from':'to'} favorites"><span aria-hidden="true">${on?'\u2605':'\u2606'}</span> ${on?'Favorite':'Add to favorites'}</button>`};
function paintFav(b){const on=isFav(b.dataset.fav),lbl=(b.getAttribute('aria-label')||'').replace(/^(Add|Remove) /,'').replace(/ (to|from) favorites$/,'');b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Remove ':'Add ')+lbl+(on?' from':' to')+' favorites');b.innerHTML=`<span aria-hidden="true">${on?'\u2605':'\u2606'}</span> ${on?'Favorite':'Add to favorites'}`}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-fav]');if(!b)return;e.preventDefault();toggleFav(b.dataset.fav);paintFav(b)});
const TKEY='gs-prefs-t';
const store=(p,t)=>{try{localStorage.setItem('gs-prefs',JSON.stringify(p));localStorage.setItem(TKEY,String(t))}catch{}};
/* Best quiz scores, "<level>:<game>": the higher score always wins, on this device and online. */
const topQuiz=(a={},b={})=>{const r={...a};for(const k in b)r[k]=Math.max(r[k]||0,b[k]);return r};
/* Scores saved before they could sync move in with the settings. */
try{const q={};for(const k of Object.keys(localStorage))if(k.startsWith('gs-quiz-best:'))q[k.slice(13)]=Number(localStorage.getItem(k));
 if(Object.keys(q).length){const p=prefs();store(clean({...p,quiz:topQuiz(p.quiz,clean({quiz:q}).quiz)}),Number(localStorage.getItem(TKEY))||0);if(localStorage.getItem('gs-prefs'))for(const k in q)localStorage.removeItem('gs-quiz-best:'+k)}}catch{}
/* Academy progress saved before it could sync moves in with the settings. */
try{const a=JSON.parse(localStorage.getItem('gs-academy'));if(a){const p=prefs();store(clean({...p,acad:topQuiz(p.acad,clean({acad:a}).acad)}),Number(localStorage.getItem(TKEY))||0);if(localStorage.getItem('gs-prefs'))localStorage.removeItem('gs-academy')}}catch{}
/* What is only ever added to: best scores and finished lessons. */
const kept=(a,b)=>({quiz:topQuiz(a.quiz,b.quiz),acad:topQuiz(a.acad,b.acad)});
window.GS_PREFS={get:prefs,apply:applyPrefs,clean,
 stamp:()=>Number(localStorage.getItem(TKEY))||0,
 /* A change made here: remember when, and tell sync. */
 set(patch){store(clean({...prefs(),...patch}),Date.now());applyPrefs();dispatchEvent(new CustomEvent('gs-auth'));dispatchEvent(new CustomEvent('gs-prefs'))},
 /* Put a whole set of settings in place of the current ones (a restored backup). */
 put(o){const c=clean(o);store(clean({...c,...kept(prefs(),c)}),Date.now());applyPrefs();dispatchEvent(new CustomEvent('gs-auth'));dispatchEvent(new CustomEvent('gs-prefs'))},
 reset(){store(clean({quiz:prefs().quiz,acad:prefs().acad}),Date.now());applyPrefs();dispatchEvent(new CustomEvent('gs-auth'));dispatchEvent(new CustomEvent('gs-prefs'))},
 /* A new best score. The time stays the same, so a score alone never makes this device's settings look newer. */
 score(k,n){const p=prefs();store(clean({...p,quiz:topQuiz(p.quiz,{[k]:n})}),GS_PREFS.stamp());dispatchEvent(new CustomEvent('gs-prefs'))},
 /* An Academy lesson finished here. Like a score, it does not make this device's settings look newer. */
 learned(id){const p=prefs();store(clean({...p,acad:{...p.acad,[id]:1}}),GS_PREFS.stamp());dispatchEvent(new CustomEvent('gs-prefs'))},
 /* Take in the online copy: its settings if they are newer, and the higher of every score. Says what changed here, and whether a score here beats the one online. */
 merge(o,t){const on=clean(o),p=prefs(),newer=t>GS_PREFS.stamp(),both=kept(p,on);
  const more=(x,y)=>Object.keys(x).some(k=>x[k]>((y||{})[k]||0));
  const ahead=more(both.quiz,on.quiz)||more(both.acad,on.acad),up=more(both.quiz,p.quiz)||more(both.acad,p.acad);
  if(newer)GS_PREFS.replace({...on,...both},t);else if(up){store(clean({...p,...both}),GS_PREFS.stamp());dispatchEvent(new CustomEvent('gs-auth'))}
  return {ahead,changed:newer||up}},
 /* A copy that arrived from another device: keep its time, and do not tell sync to send it back. */
 replace(o,t){store(clean(o),t||0);applyPrefs();dispatchEvent(new CustomEvent('gs-auth'))}};
applyPrefs();

/* Top bar: the Light/Dark button, kept in step with Settings. */
{const tm=document.getElementById('tb-theme');
 const paintBar=()=>{const light=effTheme(prefs())==='light',go=light?'Switch to dark mode':'Switch to light mode';
  tm.title=go;tm.setAttribute('aria-label',go);tm.querySelector('.tb-t').textContent=light?'Dark mode':'Light mode'};
 tm.addEventListener('click',()=>GS_PREFS.set({theme:effTheme(prefs())==='light'?'':'light'}));
 LQ.addEventListener&&LQ.addEventListener('change',()=>{applyPrefs();paintBar()});
 addEventListener('gs-auth',paintBar);paintBar()}

const setAccent=c=>{cur=c;document.documentElement.style.setProperty('--accent',prefs().accent||c)};
document.getElementById('mark').innerHTML=logoMark();
const stats=k=>{let n=0;const t=GAMES[k].tabs;for(const v of Object.values(t))if(Array.isArray(v))n+=v.length;else if(v==='people'&&typeof PEOPLE!=='undefined'&&PEOPLE[k]){const P=PEOPLE[k];n+=P.list.length+P.intro.length+P.notes.length}return[Object.keys(t).length,n]};
let game='',tab,step=0,timer=null,pendingTab=null;
const stop=()=>{clearInterval(timer);timer=null};
const idx=i=>`style="--i:${Math.min(i,12)}"`;
const TL=['History','Generations'];
const deckFor=t=>{const L=(typeof DECKS!=='undefined'&&DECKS[game])||[];return L.find(d=>(d.from===t&&d.tab===tab)||(d.also||[]).includes(t))};
/* ---- Extras a card can carry: pictures of real cards, what you pay and get back, steps, a tip, videos and guides ---- */
const slug=n=>String(n).toLowerCase().replace(/\u2019/g,"'").replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const CDIR={vanguard:['vg','webp'],yugioh:['ygo','webp'],buddyfight:['bf','webp'],bakugan:['bk','webp'],onepiece:['op','png']};
const shotSrc=(g,n)=>g==='yugioh'&&typeof RUSHIMG!=='undefined'&&RUSHIMG[n]?`https://static.wikia.nocookie.net/yugioh/images/${RUSHIMG[n]}/revision/latest/scale-to-width-down/400?cb=gs`:CDIR[g]?iv(`images/${CDIR[g][0]}/${slug(n)}.${CDIR[g][1]}`):g==='magic'?(typeof MTGIMG!=='undefined'&&MTGIMG[n])||`https://api.scryfall.com/cards/named?exact=${encodeURIComponent(n)}&format=image&version=normal`:'';
/* Uno cards are drawn here. Names: "Red 7", "Blue Skip", "Green Reverse", "Yellow Draw Two", "Wild", "Wild Draw Four". */
const UNOC={Red:'#e5383b',Blue:'#2563eb',Green:'#2f9e44',Yellow:'#f2b705'};
const unoRev=(x,y,z,f)=>`<g transform="translate(${x} ${y}) rotate(45) scale(${z})" fill="${f}">${[0,180].map(r=>`<path transform="rotate(${r})" d="M-12-23L-1-9H-7V2Q-7 8-1 8V18Q-17 18-17 2V-9H-23Z"/>`).join('')}</g>`;
const unoSkip=(x,y,r,c)=>`<g fill="none" stroke="${c}" stroke-width="${r*.34}"><circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x-r*.7} ${y+r*.7}L${x+r*.7} ${y-r*.7}"/></g>`;
const unoMini=(x,y,f)=>`<rect x="${x-8}" y="${y-12}" width="16" height="24" rx="3" fill="${f}" stroke="#fff" stroke-width="2" transform="rotate(15 ${x} ${y})"/><rect x="${x-9}" y="${y-13}" width="18" height="26" rx="4" fill="none" stroke="#15171f" stroke-width=".8" transform="rotate(15 ${x} ${y})"/>`;
// Symbols for the other versions' cards, drawn on a 80x120 card around (40,60)
function unoSym(s,c){
 const t=(v,z,y=60)=>`<text x="40" y="${y+z*.35}" text-anchor="middle" font-size="${z}" font-weight="900" fill="${c}">${v}</text>`;
 const p=(d,fill=c,more='')=>`<path d="${d}" fill="${fill}" ${more}/>`, line=d=>p(d,'none',`stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`);
 const card=(x,y)=>unoMini(x,y,c), dot=(x,y,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const person=(x,y)=>dot(x,y-9)+p(`M${x-9} ${y+9}q0-13 9-13t9 13z`);
 const G={
  skip:()=>unoSkip(40,60,15,c), rev:()=>unoRev(40,60,.9,c), skipall:()=>unoSkip(34,50,10,c)+unoSkip(46,70,10,c),
  flip:()=>line('M27 54a14 14 0 0 1 25-3M53 66a14 14 0 0 1-25 3')+p('M55 44v13H43z')+p('M25 76V63h12z'),
  'color?':()=>Object.values(UNOC).map((f,i)=>`<rect x="${i%2?41:25}" y="${i>1?58:40}" width="14" height="16" rx="3" fill="${f}"/>`).join('')+t('?',20,88),
  'rev+4':()=>unoRev(40,47,.55,c)+t('+4',20,76), 'ALL+2':()=>t('ALL',17,50)+t('+2',22,72), 'team+2':()=>person(31,50)+person(50,50)+t('+2',20,76),
  '+2name':()=>t('+2',22,48)+line('M28 72h24'), '+4name':()=>t('+4',22,48)+line('M28 72h24'),
  team:()=>person(31,60)+person(50,60), target:()=>line('M40 40v10M40 70v10M20 60h10M50 60h10')+`<circle cx="40" cy="60" r="13" fill="none" stroke="${c}" stroke-width="4"/>`+dot(40,60,4),
  swap:()=>line('M26 52h26m-7-8 8 8-8 8M54 70H28m7-8-8 8 8 8'), spin:()=>`<circle cx="40" cy="60" r="18" fill="none" stroke="${c}" stroke-width="4"/>`+line('M40 42v36M22 60h36M27 47l26 26M53 47 27 73'),
  drop:()=>p('M40 38q17 22 17 31a17 17 0 0 1-34 0q0-9 17-31z'), gift:()=>line('M25 57h30v24H25zM22 50h36v7H22zM40 50v31M40 50c-14-2-10-14 0 0 10-14 14-2 0 0'),
  burst:()=>p('M40 36l6 15 15-6-7 14 14 8-16 4 3 16-13-10-9 13-2-16-16 1 12-11-10-12 16 3z'),
  two:()=>card(46,54)+card(33,68), tower:()=>p('M30 80V46h5v-6h4v6h2v-6h4v6h5v34z'), hand:()=>p('M29 62V46a3 3 0 0 1 6 0v11V41a3 3 0 0 1 6 0v16-14a3 3 0 0 1 6 0v17-9a3 3 0 0 1 6 0v19q0 14-12 14-10 0-18-16a3 3 0 0 1 5-3z'),
  lines:()=>[46,56,66,76].map(y=>line(`M29 ${y}h22`)).join(''), pass:()=>line('M40 56V40m-7 7 7-7 7 7')+card(40,72),
  crown:()=>p('M22 74l-2-29 12 11 8-18 8 18 12-11-2 29zM22 77h36v6H22z'), jester:()=>p('M24 74q-6-24-6-26 14 2 16 14 2-20 6-24 4 4 6 24 2-12 16-14 0 2-6 26z')+dot(18,46,4)+dot(40,36,4)+dot(62,46,4)+p('M24 77h32v6H24z'),
  point:()=>line('M24 62h24m-9-9 10 9-10 9')+dot(58,62,5), pile:()=>card(46,50)+card(40,60)+card(33,70), link:()=>`<g fill="none" stroke="${c}" stroke-width="5" transform="rotate(-35 40 60)"><rect x="18" y="52" width="26" height="16" rx="8"/><rect x="36" y="52" width="26" height="16" rx="8"/></g>`,
  tally:()=>line('M31 45v30M40 45v30M49 45v30'), name:()=>line('M28 68h24')+t('abc',13,52), skipto:()=>line('M26 64c4-28 26-28 29-2m-9-6 9 7 6-10')+line('M28 80h24'),
  shield:()=>p('M40 38l18 6v16q-3 17-18 24-15-7-18-24V44z'), mark:()=>line('M31 45v30M41 45v30')+t('+',26,60).replace('x="40"','x="55"'),
  pen:()=>p('M27 73l3-10 22-22 7 7-22 22z')+line('M27 82h26'), star:()=>p('M40 38l6 15 16 1-12 10 4 16-14-9-14 9 4-16-12-10 16-1z'),
  recover:()=>G.flip()+t('1',16), recover3:()=>G.flip()+t('3',16), heart:()=>p('M40 80C16 63 20 42 32 42q6 0 8 7 2-7 8-7c12 0 16 21-8 38z'),
  pass8:()=>t('8',36,54)+line('M27 80h26m-7-6 7 6-7 6')};
 return G[s]?G[s]():t(s,s.length>4?13:s.length>2?17:s.length>1?26:38);
}
const UNOX={Pink:'#d6336c',Teal:'#0f8b8d',Purple:'#7048e8'};
function unoCard(n){const V=typeof UNOV!=='undefined'&&UNOV[n];if(V)return unoFace(V[0],V[1]);const[c,...k]=n.split(' '),w=c==='Wild',bl=k[0]==='Customizable',v=w?(k[0]==='Draw'?'+4':''):k.join(' ')==='Draw Two'?'+2':k[0],q=Object.values(UNOC),col=w?'#15171f':UNOC[c];
 const wheel=`<g transform="rotate(20 40 60)">${[['M40 60V18A24 42 0 0 1 64 60Z',0],['M40 60H64A24 42 0 0 1 40 102Z',1],['M40 60V102A24 42 0 0 1 16 60Z',2],['M40 60H16A24 42 0 0 1 40 18Z',3]].map(([d,i])=>`<path d="${d}" fill="${q[i]}"/>`).join('')}</g>`;
 const oval='<ellipse cx="40" cy="60" rx="24" ry="42" fill="#fff" transform="rotate(20 40 60)"/>';
 const num=(x,y,size,fill,more='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${fill}" ${more}>${v}</text>${v==='6'||v==='9'?`<rect x="${x-size*.25}" y="${y+size*.08}" width="${size*.5}" height="${size*.09}" fill="${fill}"/>`:''}`;
 const mid=bl?oval+[44,54,64,74].map(y=>`<path d="M27 ${y}h26" stroke="#9aa0ad" stroke-width="2"/>`).join(''):w?(v?oval+unoMini(45,43,q[1])+unoMini(31,57,q[0])+unoMini(49,63,q[2])+unoMini(35,77,q[3]):wheel)
  :oval+(v==='Reverse'?unoRev(40,60,.9,col):v==='Skip'?unoSkip(40,60,15,col):v==='+2'?unoMini(45,52,col)+unoMini(35,68,col):num(40,75,42,col));
 const corner=v==='Reverse'?unoRev(14,17,.27,'#fff'):v==='Skip'?unoSkip(14,16,5,'#fff'):v?num(v.length>1?17:14,21,14,'#fff'):w?'<g transform="translate(14 17) scale(.18) translate(-40 -60)">'+wheel+'</g>':'';
 return `<svg class="ucard" viewBox="0 0 80 120" aria-hidden="true"><rect width="80" height="120" rx="10" fill="#fff"/><rect x="5" y="5" width="70" height="110" rx="7" fill="${col}"/>${mid}${corner}<g transform="rotate(180 40 60)">${corner}</g></svg>`}
function unoFace(c,s){
 const w=c==='Wild',col=w?'#15171f':UNOC[c]||UNOX[c],ink=w?'#15171f':col;
 const oval='<ellipse cx="40" cy="60" rx="27" ry="44" fill="#fff" transform="rotate(20 40 60)"/>';
 const corner=w?Object.values(UNOC).map((f,i)=>`<rect x="${9+i%2*7}" y="${9+(i>1)*7}" width="6" height="6" rx="1.5" fill="${f}"/>`).join(''):`<g transform="translate(14 16) scale(.28) translate(-40 -60)">${unoSym(s,'#fff')}</g>`;
 return `<svg class="ucard" viewBox="0 0 80 120" aria-hidden="true"><rect width="80" height="120" rx="10" fill="#fff"/><rect x="5" y="5" width="70" height="110" rx="7" fill="${col}"/>${oval}${unoSym(s,ink)}${corner}<g transform="rotate(180 40 60)">${corner}</g></svg>`}
const shotRow=n=>`<div class="shots">${n.map(y=>{const[name,cap]=Array.isArray(y)?y:[y,''],src=shotSrc(game,name),in_=`${game==='uno'?unoCard(name):`<img loading="lazy" alt="" src="${src}" onerror="this.closest('.shot').classList.add('nopic')">`}<span>${game==='uno'?name.split(' · ')[0]:name}</span>${cap?`<small>${cap}</small>`:''}`;
 return `<button type="button" class="shot" data-shot="${name.replace(/"/g,'&quot;')}" aria-label="See ${name.replace(/"/g,'&quot;')} and read what it does">${in_}</button>`}).join('')}</div>`;
const vidBox=v=>`<figure class="vid"><button type="button" class="vplay" data-vid="${v[0]}" data-vt="${v[1].replace(/"/g,'&quot;')}" aria-label="Play video: ${v[1].replace(/"/g,'&quot;')}"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v[0]}/mqdefault.jpg" onerror="this.remove()"><i aria-hidden="true"></i></button><figcaption><b>${v[1]}</b><small>${v[2]}</small></figcaption></figure>`;
// Guide links open in a new tab, but YouTube ones play on the page like the other videos
const ytId=u=>(u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/)||[])[1];
const guides=go=>{const links=go.filter(([,u])=>!ytId(u)),vids=go.filter(([,u])=>ytId(u));
 return (links.length?`<div class="guides">${links.map(([t,u,w])=>`<a href="${u}" target="_blank" rel="noopener noreferrer"><b>${t}</b><small>${w}</small></a>`).join('')}</div>`:'')+(vids.length?`<div class="vids">${vids.map(([t,u,w])=>vidBox([ytId(u),t,w])).join('')}</div>`:'')};
/* Vanguard card symbols: each one zoomed in from a real card. Regions are [left, top, width, height] in % of the card. */
const TRG=[71,0,29,17],SKL=[2,9.5,16,8.5];
const VO=['Season 1','Asia Circuit','Link Joker','Legion Mate'];
const VG=['G','G: GIRS Crisis','G: Stride Gate','G: NEXT','G: Z'];
const VSYM=[
 ['Grades',[
  ['Grade 0','Your starting vanguard is one of these, and most triggers are grade 0 too.','Barcgal',[0,0,19,11]],
  ['Grade 1','Sits in the back row and boosts. Most perfect guards are grade 1.','Little Sage, Marron',[0,0,19,11]],
  ['Grade 2','Your early attackers. They can intercept from the front row.','Blaster Blade',[0,0,19,11]],
  ['Grade 3','Your big units. As your vanguard, one makes two drive checks.','King of Knights, Alfred',[0,0,19,11]]]],
 ['Special cards',[
  ['Sentinel (perfect guard)','Guard with it from your hand to stop an attack from hitting, usually by also discarding a card. Four at most in a deck.','Flash Shield, Iseult',[6,68,88,19]]]],
 ['Numbers around the card',[
  ['Grade','Top left, 0 to 3 (G units are 4). You can only call a rear-guard whose grade is no higher than your vanguard’s.','Blaster Blade',[0,0,19,11]],
  ['Shield','Left edge. The power this card adds when you throw it from your hand to guard. Grade 3s have none.','Blaster Blade',[0,24,11,25]],
  ['Power','Bottom left. How hard it attacks and how hard it is to hit.','Blaster Blade',[8,89,30,9]],
  ['Critical','Bottom middle. The damage it deals when it hits your vanguard.','Blaster Blade',[36,89,20,10]]]],
 ['Skill symbols, under the grade',[
  ['Boost','Grades 0 and 1. From the back row, rest it to add its power to the unit in front.','Wingal',SKL],
  ['Intercept','Grade 2. A front row rear-guard that is not being attacked can jump in to guard.','Blaster Blade',SKL],
  ['Twin Drive','Grade 3. Your vanguard makes two drive checks when it attacks.','King of Knights, Alfred',SKL],
  ['Triple Drive','G units and some newer grade 4s. Three drive checks.','Interdimensional Dragon, Chronoscommand Dragon',SKL,[...VG,'2018 reboot','overDress','will+Dress','DivineZ']]]],
 ['Ability types, in the text box',[
  ['AUTO','Happens by itself when its moment comes, such as when the unit is placed, attacks or hits. If it has a cost, you can choose not to pay, and then nothing happens.','Blaster Blade',[1.2,62.5,97.4,22]],
  ['ACT','You choose when to use it: in your own main phase, by paying its cost. You can use it again while you can still pay, unless it says 1/Turn.','Margal',[1.2,73.4,97.4,10.6]],
  ['CONT','Always on. There is nothing to activate and nothing to pay: it works while the card is in the place it names, such as (VC).','King of Knights, Alfred',[1.2,62.5,97.4,22]],
  ['Once per turn (1/Turn)','A limit, not a type of its own. You can use that ability only one time each turn, even if you could pay again.','Enigman Night Sky',[1.2,73.4,97.4,10.6]]]],
 ['Triggers, top right',[
  ['Critical trigger','Power up, and one of your units deals 1 more damage this turn.','Bringer of Good Luck, Epona',TRG],
  ['Draw trigger','Power up, and you draw a card.','Margal',TRG],
  ['Heal trigger','Power up, and heal 1 damage if you have at least as much damage as your opponent. Four at most in a deck.','Yggdrasil Maiden, Elaine',TRG],
  ['Stand trigger (older sets only)','Power up, and stand one of your rear-guards again. Gone from the 2018 reboot onward, so overDress, will+Dress and Divinez do not have it.','Flogal',TRG,[...VO,...VG]],
  ['Front trigger (V Series onwards)','Your whole front row gets the power. It replaced Stand.','Aurora Battle Princess, Fronte Rose',TRG,['2018 reboot','overDress','will+Dress','DivineZ']],
  ['Over trigger (overDress onwards)','Remove it from the game, draw a card and give a unit +100 Million. On a drive check you also get the card\'s extra effect. One per deck.','Light Dragon Deity of Honors, Amartinoa',TRG,['overDress','will+Dress','DivineZ']]]]];
/* Yu-Gi-Oh! card symbols. */
const STI=[81,13,13,7.5];
const YSYM=[
 ['Monsters',[
  ['Attribute','Top right. Dark, Light, Earth, Water, Fire, Wind or Divine.','Dark Magician',[83,4,15,10]],
  ['Level stars','Read from the right. Levels 5 and 6 need one Tribute, 7 and up need two.','Dark Magician',[33,13,62,6]],
  ['Rank stars','Black Xyz cards read from the left. A Rank is not a Level.','Number 39: Utopia',[5,13,42,6],['ZEXAL','ARC-V','VRAINS']],
  ['ATK and DEF','Bottom right. Attack and defense points.','Dark Magician',[50,90,47,5.5]],
  ['Monster type','Above the text. Spellcaster, Dragon and so on, plus Normal, Effect or the summon kind.','Dark Magician',[5,74,52,4.5]],
  ['Pendulum Scales','The blue and red numbers. They set which Levels you can Pendulum Summon.','Odd-Eyes Pendulum Dragon',[1,62,18,14],['ARC-V','VRAINS']],
  ['Link Arrows','The lit red arrows around the art. They point at the zones this card powers or opens.','Decode Talker',[2,14,96,64],['VRAINS']],
  ['Link Rating','Link monsters have no DEF. This number is how many materials it is worth.','Decode Talker',[62,90,35,5.5],['VRAINS']]]],
 ['Spell and Trap icons',[
  ['Quick-Play Spell','Lightning. You can use it in the Battle Phase, or set it and use it on their turn.','Mystical Space Typhoon',STI],
  ['Ritual Spell','Flame. It Ritual Summons a blue monster.','Black Magic Ritual',STI],
  ['Equip Spell','Plus sign. It attaches to one monster.','Axe of Despair',STI],
  ['Field Spell','Compass. It goes in the Field Zone and stays.','Skyscraper',STI],
  ['Continuous','Infinity sign. It stays on the field and keeps working.','Call of the Haunted',STI],
  ['Counter Trap','Bent arrow. The fastest card: only another Counter Trap can answer it.','Solemn Judgment',STI]]],
 ['Effect types, in the text box',[
  ['Trigger effect','Starts with \u201cWhen\u201d or \u201cIf\u201d. It activates when that moment happens, such as being summoned or sent to the Graveyard.','King\'s Knight',[7,76,86,16]],
  ['Ignition effect','You choose to use it, in your own Main Phase. It usually reads \u201cYou can\u201d with no \u201cWhen\u201d or \u201cIf\u201d in front.','Thunder Dragon',[7,76,86,16]],
  ['Quick Effect','You can use it on either player\'s turn, even to answer something your opponent is doing.','Kuriboh',[7,76,86,16]],
  ['Continuous effect','Always on while the card is face up. There is nothing to activate.','Magician\'s Valkyria',[7,76,86,16]],
  ['FLIP effect','Activates when the face-down monster is turned face up.','Magician of Faith',[7,76,86,16]],
  ['Once per turn','A limit, not a type of its own: that effect can be used only one time each turn.','Catapult Turtle',[7,76,86,16]]]]];
/* Buddyfight and Magic card symbols. */
const BSYM=[
 ['Numbers on the card',[
  ['Size','Top left. The sizes of your monsters on the field can add up to 3 at most.','Awakened Deity Dragon, Gargazelle',[8.5,6.2,7.5,5]],
  ['Card type','Under the size: monster, spell, item, Impact or flag.','Deity Dragon Beamblade, Garknight Dagger',[6.5,8.5,12,4]],
  ['Defense','Blue, on the left. What an attack must reach to destroy it.','Awakened Deity Dragon, Gargazelle',[4,23,9,16]],
  ['Critical','The middle number on the left. The damage it deals.','Deity Dragon Beamblade, Garknight Dagger',[4,32.5,9,6]],
  ['Power','Red, on the left. What it attacks with.','Deity Dragon Beamblade, Garknight Dagger',[3.5,38,9,12]]]],
 ['Labels at the bottom',[
  ['Attribute','The tribe or kind. Many cards only work with a certain attribute.','Deity Dragon Beamblade, Garknight Dagger',[2,83,38,6]],
  ['World','Which Flag can use the card.','Deity Dragon Beamblade, Garknight Dagger',[2,89,32,6]]]],
 ['Ability types, in the text box',[
  ['When it enters','Happens by itself as the card arrives on the field.','Awakened Deity Dragon, Gargazelle',[14,64,80,20]],
  ['[Act]','You choose when to use it, paying any cost the card asks for.','Army Rifle, Line Thunder',[14,64,80,20]],
  ['[Counter]','You can use it at times you normally could not, such as during your opponent\'s attack.','Art of Body Replacement',[14,64,80,20]],
  ['Continuous','No label to activate: it stays on while the card is on the field.','Rumbling Thunderaxe, Agito',[14,64,80,20]],
  ['[Once per turn]','A limit: you can use it only one time each turn.','Boost On!',[14,64,80,20]]]]];
const mc=(n,set)=>'https://api.scryfall.com/cards/named?exact='+encodeURIComponent(n)+'&set='+set+'&format=image&version=normal';
const JACE=mc('Jace Beleren','m11'),ELF=mc('Llanowar Elves','m19');
const MSYM=[
 ['Around the card',[
  ['Mana cost','Top right. A number can be paid with any color; each symbol needs that color.',JACE,[74,4.5,21,6]],
  ['Type line','In the middle. It tells you what the card is and when you can cast it.',ELF,[6,56.5,60,5]],
  ['Set symbol','Right of the type line. It shows the set, and its color the rarity.',ELF,[83,56,13,6]],
  ['Power and toughness','Bottom right of a creature: damage it deals, then damage it can take. A 2/1 deals 2 and is destroyed by 1.',ELF,[77,89,19,7]]]],
 ['Symbols in the text',[
  ['Tap','The turned arrow. Turn the card sideways to pay.',ELF,[6,69,9,5.5]],
  ['Loyalty abilities','Planeswalkers add or remove loyalty to use one, once a turn.',JACE,[4,65.5,13,22]],
  ['Starting loyalty','Bottom right of a planeswalker. Attacks and damage lower it.',JACE,[80,89.5,17,7]]]],
 ['Ability types, in the text box',[
  ['Activated ability','Written as cost, a colon, then the effect. You choose when to pay and use it.',ELF,[7,63,86,24]],
  ['Triggered ability','Starts with \u201cWhen\u201d, \u201cWhenever\u201d or \u201cAt\u201d. It happens by itself at that moment.',mc('Soul Warden','m10'),[7,63,86,24]],
  ['Static ability','Always on while the card is on the battlefield, such as Flying.',mc('Serra Angel','dom'),[7,63,86,24]]]]];
const RATIO={magic:.718,buddyfight:.714};
const vgIntro=()=>'A deck has 16 triggers. A trigger gives '+(!ver?'+5000 power on older cards and +10000 from the 2018 reboot onward':VO.includes(ver)||VG.includes(ver)?'+5000 power':'+10000 power')+'.';
const ygIntro=()=>{const at=VERS.yugioh.list.findIndex(x=>x[0]===ver),from=n=>!ver||at>=n;return 'Card colors: yellow Normal, orange Effect, blue Ritual, purple Fusion, '+(from(2)?'white Synchro, ':'')+(from(3)?'black Xyz, ':'')+(from(5)?'dark blue Link, ':'')+'green Spell, pink Trap.'};
const SYMS={vanguard:[vgIntro,VSYM],yugioh:[ygIntro,YSYM],
 buddyfight:[()=>'The numbers run down the left edge of the card.',BSYM],
 magic:[()=>'Mana colors: sun is white, drop is blue, skull is black, flame is red, tree is green.',MSYM]};
/* A row or video with no version list belongs to every version. */
/* Later Divinez seasons share what is tagged for Divinez. */
const dz=(L,v)=>L.includes(v)||(/^DivineZ /.test(v)&&L.includes('DivineZ'));
const verOK=L=>!ver||!L||dz(L,ver);
const symbolHTML=()=>!SYMS[game]?'':`<div class="vsym"><p class="muted">${SYMS[game][0]()}</p>${SYMS[game][1].map(([h,L])=>[h,L.filter(r=>verOK(r[4]))]).filter(x=>x[1].length).map(([h,L],i)=>dd(h,L.length,`<div class="vsym-list">${L.map(([n,t,c,[x,y,w,h]])=>{const src=c.startsWith('http')?c:shotSrc(game,c);if(game==='vanguard'&&x===TRG[0]&&y===TRG[1])return `<div class="vsym-row trg" data-tut-one="${n}" role="button" tabindex="0"><span class="vsym-card"><img loading="lazy" alt="" src="${src}"><i style="left:72%;top:.5%;width:27%;aspect-ratio:1"></i></span><p><b>${n}</b>${t}</p></div>`;return `<div class="vsym-row${w>60&&h<30?' wide':''}" data-tut-one="${n}" role="button" tabindex="0"><span class="vsym-card"><img loading="lazy" alt="" src="${src}"><i style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></i></span><span class="vsym-zoom" style="aspect-ratio:${w*(RATIO[game]||.69)}/${h};background-image:url('${src}');background-size:${10000/w}% auto;background-position:${x/(100-w)*100}% ${y/(100-h)*100}%"></span><p><b>${n}</b>${t}</p></div>`}).join('')}</div>`,!i).replace(/(\d+) cards?\b/,'$1 symbols')).join('')}</div>`;
/* The walkthrough: one part of a card at a time. The ringed part has to be tapped before Next opens. */
let tut=null;
const tutRows=()=>SYMS[game][1].flatMap(([h,L])=>L.filter(r=>verOK(r[4])).map(r=>[h,...r]));
function tutDraw(){
  const {rows,i,seen}=tut,[h,n,t,c,spot]=rows[i],src=c.startsWith('http')?c:shotSrc(game,c),done=seen.has(i);
  const trg=game==='vanguard'&&spot[0]===TRG[0]&&spot[1]===TRG[1];
  const [x,y,w,ht]=trg?[72,.5,27,0]:spot;
  tut.el.innerHTML=`<div class="tut-box" role="dialog" aria-modal="true" aria-label="Card walkthrough">
    <div class="tut-top"><span>${h}${rows.length>1?` · ${i+1} of ${rows.length}`:''}</span><button type="button" data-tut-close aria-label="Close the walkthrough">×</button></div>
    <div class="tut-bar"><i style="width:${(i+1)/rows.length*100}%"></i></div>
    <span class="tut-card"><img alt="" src="${src}"><button type="button" class="tut-spot${done?' done':''}${trg?' round':''}" data-tut-spot aria-label="${n}" style="left:${x}%;top:${y}%;width:${w}%;${trg?'aspect-ratio:1':`height:${ht}%`}"></button></span>
    <div class="tut-say" aria-live="polite">${done?`<b>${n}</b><p>${t}</p>`:`<b>Find the ${n}</b><p>Tap it on the card to see what it means.</p>`}</div>
    <div class="tut-nav"><button type="button" data-tut-go="-1"${i?'':' disabled'}>Back</button><button type="button" class="tut-next" data-tut-go="1"${done?'':' disabled'}>${rows.length===1?'Done':i===rows.length-1?'Finish':'Next'}</button></div>
  </div>`;
}
const tutClose=()=>{if(!tut)return;tut.el.remove();tut=null;document.body.style.overflow=''};
const tutOpen=rows=>{tutClose();if(!rows.length)return;const el=document.createElement('div');el.className='tut';document.body.appendChild(el);document.body.style.overflow='hidden';tut={el,rows,i:0,seen:new Set()};tutDraw()};
document.addEventListener('click',e=>{
  if(e.target.closest('[data-tut]'))return tutOpen(tutRows());
  const one=e.target.closest('[data-tut-one]');if(one)return tutOpen(tutRows().filter(r=>r[1]===one.dataset.tutOne));
  if(!tut)return;
  if(e.target.closest('[data-tut-close]'))return tutClose();
  if(e.target.closest('[data-tut-spot]')){tut.seen.add(tut.i);return tutDraw()}
  // Nothing is drawn on the card, so a miss says so in words.
  const miss=e.target.closest('.tut-card');if(miss&&!tut.seen.has(tut.i)){const say=miss.closest('.tut-card').parentElement.querySelector('.tut-say p');if(say)say.textContent='Not quite there. Try another spot on the card.';return}
  const go=e.target.closest('[data-tut-go]');if(!go)return;
  const next=tut.i+Number(go.dataset.tutGo);if(next>=tut.rows.length)return tutClose();tut.i=Math.max(0,next);tutDraw();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')return tutClose();if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('[data-tut-one]')){e.preventDefault();e.target.click()}});
window.addEventListener('hashchange',tutClose);
/* How Vanguard's eras play differently, with the official video where one exists. */
const VERA=[
 ['Original (2011 to 2014)',['Start on a grade 0 and ride up one grade a turn from your hand.','Triggers are Critical, Draw, Stand and Heal, and give +5000.'],['b6AcCpDUfzc','How to play, original series','Official CARDFIGHT!! VANGUARD channel, 11 minutes, 2012'],VO],
 ['G (2014 to 2018)',['Everything from the original, plus Stride: put a big G unit on your vanguard for a turn.','Triggers are still Critical, Draw, Stand and Heal, at +5000.'],null,VG],
 ['V series, the 2018 reboot',['Imaginary Gifts: Force, Accel and Protect.','Front triggers replace Stand, and triggers give +10000.'],null,['2018 reboot']],
 ['overDress and will+Dress (2021 to 2023)',['A ride deck: a separate set of cards, so you never miss a grade.','Triggers are Critical, Draw, Front, Heal and one Over trigger.','Persona Ride powers up your whole front row.'],['mMjVHYI-u-0','Master the basics, D Series','Official CARDFIGHT!! VANGUARD channel, 10 minutes, 2021'],['overDress','will+Dress']],
 ['Divinez (2024 onwards)',['The same D Series rules: ride deck, Front and Over triggers, no Stand.','Energy: a new resource you build up and spend, using an Energy Generator.','Some cards have a Divine Skill, which limits how often you can use it in a fight.'],['RJ0mFLydgVQ','How to play with Start Up Trial Decks','Official CARDFIGHT!! VANGUARD channel, 20 minutes, 2024'],['DivineZ']]];
/* Each Yu-Gi-Oh! series brings its own kind of summon; the videos are the official ones. */
const yv=(id,t)=>[id,t,'Official Yu-Gi-Oh! channel'];
const YERA=[
 ['Duel Monsters',['Normal and Tribute Summons, Fusion and Ritual.','The early anime bends the real rules, so play by today\'s card text.'],yv('rq9BAKj1NXI','Ritual Summoning'),['Duel Monsters']],
 ['GX',['Fusion takes center stage with the Elemental HEROes.'],yv('_ahK0J-8GgE','Fusion Summoning'),['GX']],
 ['5D\'s',['Synchro: a Tuner plus other monsters, adding up their Levels.'],yv('bza3jQSmFIs','Synchro Summoning'),['5D\'s']],
 ['ZEXAL',['Xyz: stack monsters of the same Level.'],yv('vyHOcLUmjec','Xyz Summoning'),['ZEXAL']],
 ['ARC-V',['Pendulum: two Scales let you summon several monsters at once.'],yv('XJMksrxiX98','Pendulum Summoning'),['ARC-V']],
 ['VRAINS',['Link: use monsters as material for a monster with arrows.'],yv('3ZYCcfOelYo','Link Summoning'),['VRAINS']],
 ['SEVENS and GO RUSH',['These use Rush Duels, a different game with its own cards.','You draw until you have 5 cards and can Normal Summon as often as you like.','There are three monster zones and three Spell and Trap zones.'],null,['SEVENS']]];
const ERAS={vanguard:VERA,yugioh:YERA};
/* What happens in each season: story, villains and what they want, core ideas, ending. */
const SGUIDE={vanguard:[["Season 1", "Season 1 (2011)", [["Story", "Aichi Sendou is a quiet boy who treasures one card, Blaster Blade, a gift from Toshiki Kai. Finding Kai again pulls Aichi into Card Capital, into Team Q4 with Kai, Misaki and Kamui, and on to the National Championship."], ["Villain and goal", "Ren Suzugamori leads Team AL4 and the Foo Fighters. Ren is hooked on PSYqualia, a power that lets a fighter hear the units, and runs the teams on the idea that strength is everything."], ["Core ideas", "Imagine yourself on planet Cray and fight as the vanguard. Friendship and growing confidence matter as much as winning. PSYqualia shows what happens when winning takes over."], ["How it ends", "Aichi and Q4 take on AL4 at Nationals, and Aichi breaks the hold PSYqualia has on Ren."]]], ["Asia Circuit", "Season 2 (2012)", [["Story", "The VF Circuit sends Aichi, Kai, Misaki, Kamui and Ren to Singapore, Seoul, Hong Kong and Japan. Aichi loses his Royal Paladins and gets Gold Paladin; Kai gets Narukami in place of Kagero."], ["Rivals and goals", "Leon Soryu of Aqua Force will make any enemy to bring his clan back. Takuto Tatsunagi, the boy who speaks with the winner of each stop, sits at the centre of the new clans."], ["Core ideas", "Losing the deck you love means earning trust in a new one. Clans are living nations, not just card types."]]], ["Link Joker", "Season 3 (2013)", [["Story", "Aichi starts high school at Miyaji Academy and builds a Vanguard club with Naoki, Shingo, Misaki and Kourin while the student council tries to shut it down. Then Link Joker arrives."], ["Villain and goal", "Void, the force behind Link Joker, wants to take over Earth and Cray. It acts through Takuto and turns fighters into Reversed, Kai among them."], ["Core ideas", "Lock turns a rear-guard face down so it cannot act. Being Reversed preys on doubt and pride; friends pull each other back."], ["How it ends", "Aichi defeats the Reversed Takuto. The seed of Void passes into Aichi, which sets up Legion Mate."]]], ["Legion Mate", "Season 4 (2014)", [["Story", "Aichi has vanished and nearly everyone has forgotten him. Kai follows the one clue left, Blaster Blade and a Royal Paladin deck."], ["Villains and goals", "The Quatre Knights (Gaillard, Neve, Rati and Serra) guard the seals around Aichi and order Kai to stop searching. Gaillard blames Kai for the Link Joker invasion. Serra manipulates the other knights."], ["Core ideas", "Legion pairs a vanguard with its mate to attack together. Carrying a burden alone is weighed against sharing it."], ["How it ends", "The four seals are broken, the Sanctuary falls and Aichi comes home."]]], ["G", "G (2014 to 2015)", [["Story", "Chrono Shindou is bored and alone until a Gear Chronicle deck turns up in a school locker. Card Capital 2, Kamui and new friends Shion and Tokoha lead to Team TRY3."], ["Villains and goals", "Yuichirou Kanzaki runs the United Sanctuary branch and puts victory above everything. Once beaten by a \"miracle\" unit, Kanzaki wants that strength and trains fighters until winning is all they care about. Team Demise is the result."], ["Core ideas", "Stride sends a G unit onto the vanguard from the G zone. Family shadows matter: Tokoha fights to step out of a brother's, and Chrono learns about a father who disappeared."]]], ["G: GIRS Crisis", "GIRS Crisis (2015 to 2016)", [["Story", "The G Quest opens. Winning all six branch quests earns the title Generation Master. TRY3 chases it while older legends return."], ["Villains and goals", "Ryuzu Myoujin's plan moves in the background, with Shouma Shinonome and a masked player called Ace, who is Am Chouno. Am works for the Company to bring comatose parents back."], ["Core ideas", "Ibuki builds Plan G to answer the threat, with Chrono meant to grow strong enough to stop Ryuzu. Loyalty to family can pull a good person to the wrong side."]]], ["G: Stride Gate", "Stride Gate (2016 to 2017)", [["Story", "Plan G finds Ryuzu's headquarters. TRY3, Taiyou, Kamui, Ibuki, Am and Luna move against the Company."], ["Villains and goals", "Ryuzu wants the 12 Zodiac Time Beasts to open the Stride Gate and build a world ruled by logic and reason, ending the cruelty Ryuzu blames on human nature. The price is Cray. Shouma, Hiroki, Sousuke, Handa and Satoru fight for the Company."], ["Core ideas", "A perfect future chosen for everyone against an unfixed one people choose for themselves. Luna is used as the Peacemaker and Am has to win her back."], ["How it ends", "Am frees Luna, and Ryuzu's plan for the Stride Gate is stopped."]]], ["G: NEXT", "NEXT (2016 to 2017)", [["Story", "TRY3 splits up for high school. Chrono forms a new team with Taiyou and Kazuma, Shion teams with Henri and Rin, and Tokoha with Satoru and Kumi for the U20 championship."], ["Opponents", "Kazumi Onimaru, Saori Fuchidaka, Verno Fahrenheart and Noa Hoshizaki."], ["Core ideas", "Old teammates become rivals. Each of the three has to lead rather than follow."]]], ["G: Z", "Z (2017 to 2018)", [["Story", "Six Apostles from Cray arrive on Earth carrying the six Zeroth Dragons."], ["Villains and goals", "The Apostles want to revive Gyze, the Dragon Deity of Destruction who once tried to destroy Cray. Gyze takes over Kazuma as a host."], ["Core ideas", "Saving a friend who has become the enemy. The last stand of the original story."], ["How it ends", "TRY3 defeats Gyze and frees Kazuma."]]], ["2018 reboot", "Reboot (2018 to 2020)", [["Story", "Aichi's story starts again from the card he was given as a child. Later parts follow the Vanguard Koshien, where missing memories of a fight to protect Cray from Brandt have to be won back. A Shinemon arc shows Card Capital ten years earlier."], ["Core ideas", "Imaginary Gifts (Force, Accel and Protect) shape each clan, and the old friendships are told a new way."]]], ["overDress", "overDress (2021)", [["Story", "In Kanazawa, Yu-yu Kondo cannot say no to anyone. Megumi brings Yu-yu to the Night Amusement Park, where Team Blackout fights for team flags."], ["Rivals", "Danji leads Blackout. Tohya Ebata challenges them, and Mirei Minae's Team Daybreak stands on the other side."], ["Core ideas", "Flag fights put what a team stands for on the line. Yu-yu learns to choose for himself. Ride decks and Persona Ride replace luck at the start of a game."]]], ["will+Dress", "will+Dress (2022 to 2023)", [["Story", "Four months after the battle at Nagoya Castle, a Deluxe tournament sets out to find the strongest fighter."], ["Rivals", "Official Front Fighters meet hidden Counter Fighters such as Blackout, with Raika, Michiru and Urara joining in."], ["Core ideas", "The two sides of Vanguard, public and underground, finally share one stage."]]], ["DivineZ", "Divinez (2024 onward)", [["Story", "Six cards called the Six Desires can change fate. Akina Myodo enters the Fated Clash to win a wish for Hikari, a frail younger sister. Season 2 follows with the Destined Showdown."], ["The one behind it", "Gabwelius gathers the card owners and wants to replace reality with Fantasma, a world where wishes come true."], ["Core ideas", "What a wish is worth, and fate against destiny."]]]]};
const guideHTML=()=>{const L=(SGUIDE[game]||[]).filter(e=>!ver||e[0]===ver);return !L.length?'':`<div class="veras"><h4>What happens in each season</h4>${L.map(([,n,P],i)=>`<details class="dd"${ver&&!i?' open':''}><summary><span>${n}</span></summary><ul>${P.map(([h,t])=>`<li><b>${h}:</b> ${t}</li>`).join('')}</ul></details>`).join('')}</div>`};
const erasHTML=()=>!ERAS[game]?'':`<div class="veras"><h4>How the eras play differently</h4>${ERAS[game].filter(e=>verOK(e[3])).map(([n,L,v],i)=>`<details class="dd"${i?'':' open'}><summary><span>${n}</span><small>${v?'video':'rules'}</small></summary><ul>${L.map(y=>`<li>${y}</li>`).join('')}</ul>${v?`<div class="vids n1">${vidBox(v)}</div>`:''}</details>`).join('')}</div>`;
/* Videos that belong to some versions only. */
const DV=['overDress','will+Dress','DivineZ'],BKOLD=['Battle Brawlers','New Vestroia','Gundalian Invaders','Mechtanium Surge'],BKNEW=['Battle Planet','Armored Alliance','Geogan Rising','Evolutions','Legends'];
const VIDV={'RJ0mFLydgVQ':DV,'vscQcyMd2sQ':DV,'b6AcCpDUfzc':VO,
 'bza3jQSmFIs':["5D's",'ZEXAL','ARC-V','VRAINS'],'vyHOcLUmjec':['ZEXAL','ARC-V','VRAINS'],'XJMksrxiX98':['ARC-V','VRAINS'],'3ZYCcfOelYo':['VRAINS'],
 'UP0n_kzPkO4':BKOLD,'BK76MjCCuSI':BKOLD,'4ZAtYePmL-E':BKNEW,'3pz_yPDMFk8':BKNEW,'6UIdixdwig8':BKNEW,'9Yl3U5DNsro':BKNEW};
const vids=L=>(L||[]).filter(v=>verOK(VIDV[v[0]]));
const more=x=>!x?'':`${x.mem?memHTML(x.mem):''}${x.eras?erasHTML():''}${x.sym?symbolHTML():''}${x.pv&&x.pv!==ver?`<p class="pvb"><button type="button" class="btn" data-ver="${x.pv}">${x.pv==='Classic'?'Go to Classic Uno':'See its rules and cards'} &rsaquo;</button></p>`:''}${x.cs?shotRow(x.cs):''}${x.pay||x.back?`<div class="payback">${x.pay?`<div class="pay"><b>You pay</b><span>${x.pay}</span></div>`:''}${x.back?`<div class="back"><b>You get back</b><span>${x.back}</span></div>`:''}</div>`:''}${x.st?`<ol class="steps">${x.st.map(y=>`<li>${y}</li>`).join('')}</ol>`:''}${x.why?`<p class="why"><b>Why it works:</b> ${x.why}</p>`:''}${x.tip?`<p class="tipline"><b>Watch out:</b> ${x.tip}</p>`:''}${vids(x.v).length?`<div class="vids n${Math.min(vids(x.v).length,3)}">${vids(x.v).map(vidBox).join('')}</div>`:''}${x.go?guides(x.go):''}`;
const showShot=b=>openCard(b.dataset.shot,[...b.closest('.shots,.ptiles').querySelectorAll('[data-shot]')].map(x=>x.dataset.shot));
function playVid(b){const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.vid+'?autoplay=1&rel=0&playsinline=1';f.title=b.dataset.vt;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';b.replaceWith(f);f.focus()}
const charId=n=>{const P=typeof PEOPLE!=='undefined'&&PEOPLE[game],q=P&&P.list.find(x=>x.name===n);return q&&typeof ADK!=='undefined'&&ADK[game]&&ADK[game][q.id]?q.id:''};
// Turns "<b>Label:</b> text" lines into short sections, so a write-up is never one long block.
const parts=l=>{
 const p=l.map(y=>{const m=String(y).match(/^<b>([^<]+?):?<\/b>:?\s*([\s\S]*)$/);return m?[m[1],m[2]]:null});
 const plain=l=>`<ul>${l.map(y=>`<li>${y}</li>`).join('')}</ul>`;
 if(p.filter(Boolean).length<2)return plain(l);
 const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
 const box=([k,v],c)=>`<div class="kv${c?' '+c:''}"><h4>${k}</h4><p>${cap(v)}</p></div>`;
 const good=p.find(a=>a&&a[0]==='Good at'),bad=p.find(a=>a&&a[0]==='Watch out for');
 const rest=l.filter((y,i)=>!p[i]||(p[i]!==good&&p[i]!==bad));
 const body=rest.map(y=>{const a=p[l.indexOf(y)];return a?box(a):`<p>${y}</p>`}).join('');
 if(!good&&!bad)return `<div class="kvs">${body}</div>`;
 // A deck: strengths and weaknesses first, the turn-by-turn plan one tap away.
 return `<div class="pros">${good?box(good,'good'):''}${bad?box(bad,'bad'):''}</div>${rest.length?`<details class="plan"><summary>How to play it</summary><div class="kvs">${body}</div></details>`:''}`};
const cards=(l,tl)=>`<div class="grid${tl?' timeline':''}">${l.map((x,i)=>x.x&&x.x.h?`<div class="ghd"><h2>${x.t}</h2>${x.d?`<p class="muted">${x.d}</p>`:''}</div>`:`<div class="card${x.x&&(x.x.f||x.x.w)?' span':''}${x.x&&x.x.lv?' lesson':''}${x.s?' person':''}" ${idx(i)}>${x.g?`<span class="tag${x.g=='Unverified'?' warn':''}">${x.g}</span>`:''}${figure(x.x)}${x.x&&x.x.tag?`<span class="tag">${x.x.tag}</span>`:''}<h3>${x.x&&x.x.lv?`<span class="lnum">${x.x.lv}</span>`:''}${x.t}</h3>${deckFor(x.t)&&!x.s?`${dbBtn(deckFor(x.t))}`:''}${x.d?`<p>${x.d}</p>`:''}${x.l?parts(x.l):''}${more(x.x)}${x.x&&x.x.sec?secCard(x.x):''}${x.s?seasons(x.s,charId(x.t)):''}${x.s&&charId(x.t)?(h=>h?h:'')(adeckRest(charId(x.t),x.s)):''}</div>`).join('')}</div>`;
const sdecks=p=>{const L=(typeof DECKS!=='undefined'&&DECKS[game])||[],out=[],d=p.k&&deckFor(p.k);if(d)out.push(d);(p.x||[]).forEach(id=>{const e=L.find(z=>z.id===id);if(e&&!out.includes(e))out.push(e)});return out.filter(d=>vdeck(d.id))};
// The buddy's own page, whether it is listed under its full name or its short one. Only monster pages count.
const budPage=n=>{const A=PEOPLE.buddyfight.list.filter(p=>p.partnerOf||p.role==='Buddy'||['batzz','jack','garga','asmodai','azi'].includes(p.id));return A.find(p=>p.name===n)||A.find(p=>p.name.endsWith(', '+n))||A.find(p=>n.endsWith(', '+p.name))};
/* Partner tiles, the same in every game: a picture, the name, and a short line. A tile with a page to open is a link. */
const ptile=({href,img,name,cap,card,bk})=>{const open=!href&&(card||!!bk),t=href?'a':open?'button':'div',i=(name.match(/[\p{L}\p{N}]/u)||['?'])[0];
 return `<${t} class="ptile"${href?` href="${href}"`:''}${!open?'':bk?` type="button" data-bk="${bk}" data-name="${name.replace(/"/g,'&quot;')}"`:` type="button" data-shot="${name.replace(/"/g,'&quot;')}" aria-label="Open the card ${name.replace(/"/g,'&quot;')}"`}><span class="art${card||/images\/bf\//.test(img||'')?' card-art':''}" data-i="${i}">${img?`<img src="${img}" alt="" loading="lazy" onerror="this.parentNode.textContent=this.parentNode.dataset.i">`:i}</span><span class="txt">${cap?`<small>${cap}</small>`:''}<b>${name}</b></span></${t}>`};
const ptiles=L=>`<div class="ptiles">${L.map(ptile).join('')}</div>`;
/* A Bakugan partner: a full profile page when there is one, otherwise a small card with what the site knows about it. */
const BKPAGE={'Drago (Dragonoid)':'drago',Preyas:'preyas','Minx Elfin':'elfin',Wavern:'wavern',Helios:'helios'};
const bkTile=(n,p)=>{const img=iv('images/bk/partner-'+slug(n)+'.webp');
 if(BKPAGE[n])return{name:n,img,href:'#/bakugan/c/'+BKPAGE[n],cap:''};
 return{name:n,img,bk:p.id,cap:''}};
function openBakugan(name,ownerId){
 const p=PEOPLE.bakugan.list.find(x=>x.id===ownerId);if(!p)return;
 // Only sentences from this brawler's own page, so two Bakugan with the same name are never mixed up.
 const short=name.replace(/\s*\(.*\)/,''),found=new Set();
 (function walk(v){if(typeof v==='string'){v.replace(/<[^>]+>/g,'').split(/(?<=[.!?])\s+/).forEach(t=>{if(t.includes(short)&&t.length>short.length+25)found.add(t.trim())})}
  else if(v&&typeof v==='object')Object.values(v).forEach(walk)})([p.x,p.seasons]);
 const{box}=openOverlay();box.classList.add('bkpop');box.setAttribute('aria-label',name);
 const im=el('img');im.alt=name;im.src=iv('images/bk/partner-'+slug(name)+'.webp');im.addEventListener('error',()=>im.remove());
 const who=el('a','btn','Partner of '+p.name+' ›');who.href='#/bakugan/c/'+p.id;who.addEventListener('click',()=>box.querySelector('.x').click());
 box.append(el('h2','',name),im);
 if(p.sub)box.append(el('p','muted',p.sub+' brawler'+(p.team?' · '+p.team:'')));
 if(BKINFO[name])box.append(el('p','',BKINFO[name]));else [...found].slice(0,5).forEach(t=>box.append(el('p','',t)));
 const others=(p.partner||[]).filter(n=>n!==name);
 if(others.length)box.append(el('p','muted','Also with '+p.name+': '+others.join(', ')+'.'));
 box.append(who);box.querySelector('.x').focus()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bk]');if(b)openBakugan(b.dataset.name,b.dataset.bk)});
const dd=(label,n,body,open)=>`<details class="dd"${open?' open':''}><summary><span>${label}</span><small>${n} card${n>1?'s':''}</small></summary>${body}</details>`;
const avuHTML=p=>{const L=VAVU[p.name].filter(x=>!ver||(x[0]==='Movie: Neon Messiah'?'Link Joker':VO.includes(x[0])||VG.includes(x[0])?x[0]:x[1])===ver);return L.length?`<section class="card psec"><h2>Avatar units</h2>${ver?shotRow([...new Set(L.flatMap(x=>x[2]))]):L.map(([lab,,u],i)=>dd(lab,u.length,shotRow(u),!i)).join('')}</section>`:''};
/* A one-season profile needs no season buttons, season labels, card counts or notes about where lists are. */
function oneSeason(pr){
 pr.querySelectorAll('.pick:has(.stabs)').forEach(x=>x.remove());pr.querySelectorAll('.spanel').forEach(x=>x.hidden=false);
 pr.querySelectorAll('.dbox-name').forEach(n=>{const b=n.querySelector('b'),e=[...n.querySelectorAll('em')];e.filter(x=>/cards (shown|in the list)/.test(x.textContent)).forEach(x=>x.remove());
  const clan=e.find(x=>/^Clan: /.test(x.textContent));if(b&&clan&&/^Season: /.test(b.textContent)){b.textContent=clan.textContent.slice(6);clan.remove()}});
 pr.querySelectorAll('section.psec').forEach(c=>{const h=c.querySelector('h2');if(!h)return;if(/Deck\(s\)$/.test(h.textContent))c.querySelector('p.muted')?.remove()})}
/* Villain or ally depends on the series: read it from each series' cast list. */
const VILX={'vanguard:ibuki':{'Link Joker':true,'2018 reboot':true,G:false,'G: GIRS Crisis':false,'G: Stride Gate':false,'G: NEXT':false,'G: Z':false}};
const eraVil=p=>{const m={};for(const x of (PGEN[game]||{list:[]}).list){const v=sver(x.n);for(const[n,L]of x.g)if(v&&L.includes(p.id))m[v]=!!m[v]||/villain/i.test(n)}return Object.assign(m,VILX[game+':'+p.id])};
const roleChips=p=>{const m=eraVil(p),a=Object.keys(m).filter(k=>m[k]),b=Object.keys(m).filter(k=>!m[k]),ally=p.role&&p.role!=='Villain'?p.role:'Ally';
 if(!a.length||!b.length)return[MVIL.includes(p.name)?'Villain':'',p.role];if(ver&&ver in m)return[m[ver]?'Villain':ally];return['Villain in '+a.join(', '),ally+' in '+b.join(', ')]};
function foldProfile(){const pr=app.querySelector('.profile'),pid=location.hash.split('/c/')[1];if(pr&&pr.classList.contains('oneseason'))oneSeason(pr);if(pr&&pid&&typeof boxColor==='function')pr.style.setProperty('--team',noGold(boxColor(pid,((typeof ADK!=='undefined'&&ADK[game]&&ADK[game][pid]||[])[0]||[''])[0])));app.querySelectorAll('.profile section.psec,.profile .prelg').forEach((s,i)=>{const h=s.querySelector(':scope>h2,:scope>h3');if(!h||s.querySelector(':scope>details.fold'))return;const d=document.createElement('details'),m=document.createElement('summary');d.className='fold';d.open=i<1||/Avatar|Decks through/.test(h.textContent);m.append(h);d.append(m,...s.childNodes);s.append(d)})}
const buds=L=>ptiles(L.map(([n,t])=>{const pg=budPage(n),own=pg&&!BIMG[n]&&pg.x&&pg.x.img;
 return {name:n,cap:t,href:pg&&`#/buddyfight/c/${pg.id}`,img:own||(BIMG[n]?iv('images/char/'+BIMG[n]+'.webp'):iv('images/bf/'+slug(n)+'.webp'))}}));
// An "Avatar:" line is skipped when the card already shows in the avatar units above.
const shownAvatar=y=>game==='vanguard'&&/^<b>Avatars?:<\/b>/.test(y)&&Object.values(VAVU).some(L=>L.some(x=>x[2].some(u=>y.includes(u))));
/* How a deck grew: the new cards in the order they show up on screen. */
const devoHTML=(cid,n)=>{const L=(typeof DEVO!=='undefined'&&DEVO[game+':'+cid]||{})[n];return L?`<div class="devo"><h4>How the deck grew</h4><p class="muted">${L.note}</p>${L.stages.map(([lab,why,u],i)=>dd(lab,u.length,`<p>${why}</p>${shotRow(u)}`,!i)).join('')}</div>`:''};
const seasons=(s,cid)=>`${picker(s.map((p,j)=>`<button type="button" role="tab" class="stab" data-st="${j}" aria-selected="${j==0}">${p.n==='Neon Messiah'?'Movie: Neon Messiah':p.n}</button>`),0,s[0].n==='Neon Messiah'?'Movie: Neon Messiah':s[0].n,'stabs','role="tablist"')}${s.map((p,j)=>`<div class="spanel" role="tabpanel" data-sp="${j}"${j?' hidden':''}>${p.t?`<p>${p.t}</p>`:''}${p.b?buds(p.b.map(n=>[n,'Buddy in '+p.n])):''}${(L=>L.length?`<ul>${L.map(y=>`<li>${y}</li>`).join('')}</ul>`:'')((p.l||[]).filter(y=>!(p.b&&y.startsWith('<b>Buddy:</b>'))&&!shownAvatar(y)))}${cid?devoHTML(cid,p.n):''}${(()=>{const R=cid&&!/^(SEVENS|GO RUSH)/.test(p.n)?adeckFor(cid,p.n):[];if(R.length){const b=R.map(i=>adeckBtn(cid,i,p.n));return `<div class="adks">${b.slice(0,6).join('')}</div>${b.length>6?`<details class="fold"><summary>Show ${b.length-6} more</summary><div class="adks">${b.slice(6).join('')}</div></details>`:''}`}const L=sdecks(p);return L.length?`<div class="adks">${L.map(dbBtn).join('')}</div>`:''})()}</div>`).join('')}`;
// Game switcher: always visible, highlights where you are
nav.innerHTML=`<a href="#/" data-k="" style="--c:${ALLC}">${gameIcon('all',30)}<span>All games</span></a>`+Object.keys(GAMES).map(k=>`<a href="#/${k}" data-k="${k}" style="--c:${GAMES[k].color}">${gameIcon(k,30)}<span>${GAMES[k].short}</span></a>`).join('');
function setNav(){
 // The home page already has "Pick your game", so the switcher only shows elsewhere.
 nav.parentElement.hidden=!game&&!!app.querySelector('#greet');
 nav.querySelectorAll('a').forEach(a=>{const on=a.dataset.k===game;if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');if(on)a.scrollIntoView({inline:'center',block:'nearest'})});
}
function favHome(){
 const f=favs();if(!f.length)return '';
 const items=f.map(k=>{const[t,g,id]=k.split(':');if(!GAMES[g])return '';
  if(t==='c'){const p=(typeof PEOPLE!=='undefined'&&PEOPLE[g]&&PEOPLE[g].list.find(x=>x.id===id));return p?`<a class="favitem" href="#/${g}/c/${id}" style="--c:${GAMES[g].color}"><span class="pimg sm">${pthumb(p)}</span><span><b>${p.name}</b><small>${GAMES[g].short||GAMES[g].name} · Character</small></span></a>`:''}
  const d=(typeof DECKS!=='undefined'&&DECKS[g]||[]).find(x=>x.id===id);return d?`<a class="favitem" href="#/${g}/d/${id}" style="--c:${GAMES[g].color}"><span class="favd" aria-hidden="true">\u2605</span><span><b>${d.name}</b><small>${GAMES[g].short||GAMES[g].name} · Deck</small></span></a>`:''}).filter(Boolean);
 return items.length?`<h2>Your favorites</h2><div class="favs">${items.join('')}</div>`:''}
function home(){
 const keys=Object.keys(GAMES);
 setAccent(ALLC);
 app.innerHTML=`<div class="enter"><section class="hero"><div class="greet" id="greet"></div><h1 class="grad">Learn the rules. Find your style. Play your way.</h1><p class="muted lead">Pick a game and go from never having played it to playing it your way.</p></section>
 <button type="button" class="slant home-coach" onclick="location.hash='#/ask'">All Game Coaches</button>
 <h2>Pick your game</h2><div class="grid">${keys.map((k,i)=>{const[s,n]=stats(k);return `<a class="card gcard" href="#/${k}" style="--c:${GAMES[k].color};--i:${i}"><div class="gc-top">${gameIcon(k,56)}<span class="tag live">OPEN</span></div><h3>${GAMES[k].name}</h3><p class="muted">${GAMES[k].blurb}</p><p class="gmeta">${s} sections · ${n} cards</p></a>`}).join('')}
 ${(prefs().hideSoon?[]:SOON).map((n,i)=>`<div class="card dim" style="--i:${keys.length+i}"><div class="gc-top">${gameIcon('soon',44)}<span class="tag">COMING SOON</span></div><h3>${n}</h3></div>`).join('')}</div>
 <h2>Which one are you?</h2><div class="card"><span class="tag live">NEW</span><p class="muted">A few quick questions, then your match, a runner-up and where to start.</p><div class="cq-act">${Object.entries(FQ).map(([k,q])=>`<a class="btn" href="#/${k}">${q.card}</a>`).join('')}</div></div>
 ${favHome()}
 <h2>Quick tips</h2><div class="card"><ul class="tips"><li><b>New to a game?</b> Open it and read <b>Learn</b> first, then <b>Rules</b>. Each level takes about a minute.</li><li><b>Looking for something?</b> Press <kbd>/</kbd> to search the games, rules, decks and more.</li><li><b>Testing a deck?</b> Open a deck in the Deck Vault and press <b>Test hand</b> to see what an opening hand feels like.</li><li><b>Stuck in a game?</b> Press <b>All Game Coaches</b> and pick your game.</li><li><b>Playing on more than one device?</b> Sign in and your settings follow you. You never need an account to learn.</li></ul></div>
 <h2>Guess the Character</h2><a class="card ask-card" href="#/quiz"><span class="tag live">NEW</span><h3>Name the character from a close-up</h3><p class="muted">A quick picture quiz with characters from every game. Three levels, a timer and a best score.</p></a>
 <h2>Battle calculator</h2><a class="card ask-card" href="#/calc"><span class="tag live">NEW</span><h3>Who wins this fight?</h3><p class="muted">Type in power, ATK, G-Power or cards left, and see who wins and by how much. Works for every game, including Uno scoring.</p></a></div>`;
 document.title='Game Synergy';greet();
}
function combo(){
 const s=COMBO.steps[step];
 return `<h2>Infinite combo walkthrough</h2><div class="board"><div class="life">Opponent<b data-l="them">${s.them}</b></div>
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
/* ---- Version picker (versions.js): `ver` is the version picked for the open game, or '' for all of them ---- */
let ver='';
const syncVer=()=>{ver=(prefs().ver||{})[game]||''};
const inV=tags=>!ver||!tags||tags[0]==='*'||dz(tags,ver);
const vtag=x=>(x.x&&x.x.vk)||VERS[game].cards[x.t]||VERS[game].def;
const vdeck=id=>!ver||inV(VERS[game].decks[id]);
/* One tab's cards for the picked version: tagged cards from other versions go, and so does a heading left with nothing under it. */
function vcards(l,tn){
 if(!ver||!Array.isArray(l))return l;
 const X=((VERS[game].extra||{})[ver]||{})[tn]||[];
 const T=VERS[game].cards,D=VERS[game].decks,world=id=>((DECKS[game]||[]).find(d=>d.id===id)||{}).tag;
 return [...X,...l.filter(x=>inV(vtag(x)))].filter((x,i,a)=>!(x.x&&x.x.h)||(a[i+1]&&!(a[i+1].x&&a[i+1].x.h)))
  .map(x=>x.x&&x.x.sec?{...x,x:{...x.x,sec:x.x.sec.filter(s=>!s[4].length||s[4].some(id=>inV(T[world(id)]))).map(s=>[...s.slice(0,4),s[4].filter(vdeck),...s.slice(5)])}}:x)}
/* The sections to list in the menu: a game can hide the ones with nothing for the picked version. */
const vtabs=k=>{const T=GAMES[k].tabs,all=Object.keys(T);return k===game&&ver&&VERS[k].hideEmpty?all.filter(t=>(t!==VERS[k].dup||ver===VERS[k].def[0])&&(!Array.isArray(T[t])||(t==='Decks'&&showDecks())||vcards(T[t],t).some(x=>x.g!=='Source'))):all};
const vgone=(tn,l)=>ver&&!(((VERS[game].extra||{})[ver]||{})[tn]||[]).length&&!VERS[game].mixed.includes(tn)&&!(tn==='Decks'&&showDecks())&&l.some(x=>VERS[game].cards[x.t])&&!l.some(x=>VERS[game].cards[x.t]&&inV(VERS[game].cards[x.t]));
/* The version a series belongs to. Most games use one name for both; Vanguard groups several series into one version. */
const sver=(n,id)=>{const V=VERS[game]||{};if(V.home&&id)return (PGEN[game].list.find(x=>x.g.some(g=>g[1].includes(id)))||{}).n||'';return V.eras?(n==='Later'&&V.later[id])||Object.keys(V.eras).find(k=>V.eras[k].includes(n))||'':n};
const pgens=p=>[...new Set(PGEN[game].list.filter(x=>x.g.some(g=>g[1].includes(p.id))).map(x=>sver(x.n)))];
/* A character's buddies in the picked version. One with no season on record is always kept. */
const vbuds=p=>{const B=game==='buddyfight'&&BUDS[p.name];if(!ver||!B||!Object.keys(B).length)return p.partner;return p.partner.filter(n=>(B[ver]||[]).includes(n))};
const NOTIN={'vanguard:ibuki':['Season 1','Asia Circuit','Legion Mate']};
const inVer=p=>{if(ver&&(NOTIN[game+':'+p.id]||[]).includes(ver))return false;const rb=ver&&VERS[game].series;if(rb&&rb.includes(ver)&&(p.seasons||[]).some(s=>rb.includes(s.n)))return p.seasons.some(s=>s.n===ver)||((ADK[game]||{})[p.id]||[]).some((_,i)=>isV(adver(p.id,i),ver))||(typeof ABK!=='undefined'&&(ABK[p.id]||[]).some(([n])=>sver(n)===ver));if(!ver||pgens(p).includes(ver))return true;if((p.seasons||[]).some(s=>((VERS[game].span||{})[s.n]||(VERS[game].span?[sver(s.n)]:[])).includes(ver)))return true;if(VERS[game].eras)return ((ADK[game]||{})[p.id]||[]).some((_,i)=>isV(adver(p.id,i),ver));const o=game==='buddyfight'&&PEOPLE[game].list.filter(q=>q.partner.some(n=>budPage(n)===p));return !!o&&o.some(q=>pgens(q).includes(ver)&&vbuds(q).some(n=>budPage(n)===p))};
/* The version a deck from the show belongs to: its own label, then versions.js, then the only version its owner is in. */
const isV=(d,v)=>Array.isArray(d)?d.includes(v):d===v;
function adver(id,i){if(VERS[game].eras){const d=VERS[game].adecks[id+':'+i];if(d==='G*'){const a=pgens({id}).filter(n=>VG.includes(n));return a.length?a:VG}if(d==='O*'){const a=pgens({id}).filter(n=>VO.includes(n));return a.length?a:VO}return d||VERS[game].label(ADK[game][id][i][0].split(' \u00b7 ')[0],id)}const h=ADK[game][id][i][0].split(' \u00b7 ')[0],V=VERS[game],g=pgens({id});return V.list.some(x=>x[0]===h)?h:V.adecks[id+':'+i]||(ADK[game][id][i][0].includes(' \u00b7 ')||g.length!==1?'':g[0])}
/* With one season picked, a profile shows that season's decks. A deck tagged to several seasons, such as a movie deck,
   only stands in when the character has nothing of that season's own. */
function seasonOnly(id){const own=(ADK[game][id]||[]).some((_,i)=>{const d=adver(id,i);return !Array.isArray(d)&&d===ver});
 return i=>{const d=adver(id,i);return Array.isArray(d)?!own&&d.includes(ver):d===ver}}
/* A character's Bakugan in the picked series. A group whose label names no series is always kept. */
const bkOf=id=>(ABK[id]||[]).filter(([n])=>!ver||!sver(n)||sver(n)===ver);
/* A combo belongs to a deck when the deck holds every card it uses. */
const comboIn=(x,names)=>{const c=(x.x&&!x.x.h&&x.x.cs)||[];return c.length>0&&c.every(n=>names.has(Array.isArray(n)?n[0]:n))};
const deckNames=d=>new Set(d.groups.flatMap(x=>x[1].map(c=>c[1])));
/* The Combos page is grouped by deck, so no combo floats on its own where a deck can hold it. */
function byDeck(l){
 const D=((typeof DECKS!=='undefined'&&DECKS[game])||[]).filter(d=>vdeck(d.id));if(!D.length)return l;
 const used=new Set(),names=x=>((x.x&&!x.x.h&&x.x.cs)||[]).map(c=>Array.isArray(c)?c[0]:c),extra=new Map();
 const whole=D.map(d=>{const n=deckNames(d),m=l.filter(x=>comboIn(x,n));m.forEach(x=>used.add(x));return m});
 /* A combo no list holds whole goes with the deck that already has at least half of it, naming what to add. */
 for(const x of l){const c=names(x);if(used.has(x)||!c.length)continue;let best=-1,miss=c;
  D.forEach((d,i)=>{const n=deckNames(d),m=c.filter(k=>!n.has(k));if(m.length<miss.length){best=i;miss=m}});
  if(best<0||miss.length>c.length/2)continue;used.add(x);
  if(!extra.has(best))extra.set(best,[]);
  extra.get(best).push({...x,d:(x.d||'')+' <br><b>Add to this deck:</b> '+miss.join(', ')+'.'})}
 const out=[];
 D.forEach((d,i)=>{const m=whole[i].concat(extra.get(i)||[]);if(!m.length)return;
  out.push({t:d.tag&&d.tag!==d.name?d.tag+': '+d.name:d.name,d:(extra.has(i)?'Combos for this deck. Some ask you to add a card or two. ':'These use only cards in this deck. ')+'<a href="#/'+game+'/d/'+d.id+'">Open the deck &rsaquo;</a>',x:{h:1}},...m)});
 if(!out.length)return l;
 const rest=l.filter(x=>!(x.x&&x.x.h)&&!used.has(x));
 if(rest.length)out.push({t:'Combos that need their own deck',d:'No deck on this site holds enough of these cards yet.',x:{h:1}},...rest);
 return out}
function showDecks(){
 const A=ver&&typeof ADK!=='undefined'&&ADK[game];if(!A)return '';
 const L=PEOPLE[game].list.map(p=>[p,(A[p.id]||[]).map((_,i)=>i).filter(i=>isV(adver(p.id,i),ver))]).filter(x=>x[1].length);
 const big=L.length>12,B=(p,I)=>`<div class="adks">${I.map(i=>adeckBtn(p.id,i,ver)).join('')}</div>`;
 return L.length?`<section class="card psec"><h2>Decks from the show</h2>${big?'<p class="muted">Tap a name to see those decks.</p>':''}${L.map(([p,I])=>big?`<details class="fold"><summary>${p.name} \u00b7 ${I.length} deck${I.length>1?'s':''}</summary>${B(p,I)}<p><a href="#/${game}/c/${p.id}">Open ${p.name}'s page &rsaquo;</a></p></details>`:`<h3 class="adh"><a href="#/${game}/c/${p.id}">${p.name}</a></h3>${B(p,I)}`).join('')}</section>`:''}
function verBar(){
 const V=VERS[game];if(!V)return '';
 const btn=([k,y])=>`<button type="button" class="stab" data-ver="${k}" aria-pressed="${k===ver}"><b>${k||'All'}</b><small>${y}</small></button>`;
 /* The standard for every game: one button that opens a list, grouped when the versions have groups. */
 const G=[...new Set(V.list.map(x=>x[2]))],now=V.list.find(x=>x[0]===ver);
  return `<section class="vbar vdrop${V.drop?'':' one'}" aria-labelledby="vbar-h"><p id="vbar-h">${V.ask}</p><div class="pick many"><div class="pick-bar"><button type="button" class="pick-now" aria-expanded="false"><span>${ver||'All versions'}</span><small>${now?now[1]:V.list.length+' to pick from'}</small></button></div><div class="pick-list vlist" role="group" aria-labelledby="vbar-h">${btn(['','Every version'])}${G.map(g=>`${g?`<p class="vgrp">${g}</p>`:''}${V.list.filter(x=>x[2]===g).map(btn).join('')}`).join('')}</div></div></section>`}
const verNone=t=>`<div class="card vnone"><h3>No ${(TINFO[t]||[t])[0].toLowerCase()} from ${ver} here yet</h3><p class="muted">Only what every version shares is shown.</p><button type="button" class="btn" data-ver="">Show all versions</button></div>`;
/* Returning Vanguard characters look older in G and are redrawn in the reboot: show that season's picture. */
/* Season pictures: s2 Asia Circuit, lj Link Joker, lm Legion Mate. */
const SERA={'Season 1':'s1','Asia Circuit':'s2','Link Joker':'lj','Legion Mate':'lm'};
/* Season pictures with the background removed. */
const SPNG={'Asia Circuit':'kai','Legion Mate':'misaki'};
const SFACE={s1:'aichi tetsu kyou kourin shin',s2:'aichi kai ren asaka misaki kamui tetsu miwa kourin suiko morikawa kyou rekka kenji yuri christopher lee leon sharlene jillian',lj:'aichi kai rekka kamui misaki ren asaka tetsu kyou naoki shingo miwa morikawa kourin suiko kenji yuri leon sharlene jillian',lm:'aichi kamui kai misaki ren asaka tetsu naoki shingo miwa morikawa kourin kenji leon sharlene jillian gaillard philip rati raul',g:'leon aichi kai misaki kamui naoki shingo emi shin miwa morikawa izaki nagisa asaka tetsu ibuki',v:'aichi kai misaki kamui ibuki ren kenji miwa morikawa izaki nagisa gouki kyou leon'};
/* Each team's page lists its members, with the picture from the season being looked at. */
const TMEM={"Team Q4": [["aichi", "Leader in seasons 1 and 2"], ["kai", ""], ["misaki", ""], ["kamui", ""], ["shin", "Manager"]], "Team Asteroid": [["ren", "Leader"], ["tetsu", "Team member who becomes the coach"], ["asaka", "The team’s Assassin"], ["kai", "Original member, back in Season 2"], ["kyou", "Season 1, thrown out, back later"]], "Team Caesar": [["kenji", "Leader"], ["gai", ""], ["yuri", ""]], "Team S.I.T. Genius": [["christopher", "Leader"], ["lee", ""], ["ali", ""]], "Team TRY3": [["chrono", ""], ["tokoha", ""], ["shion", ""]], "Team Striders": [["chrono", "Leader"], ["kazuma", ""], ["taiyou", ""]], "Team Trinity Dragon": [["tsuneto", "Leader"], ["kei", ""], ["karl", ""]], "Team Demise": [["ibuki", "Former coach"], ["shouma", ""], ["rin", ""], ["kariya", ""], ["taiyou", "Former member"]], "Team Dreadnought": [["leon", "Leader"], ["sharlene", ""], ["jillian", ""]], "Team Blackout": [["megumi", "Leader in DivineZ"], ["danji", "First leader"], ["yuyu", "Former leader"], ["tohya", "Former leader"], ["tomari", ""], ["zakusa", ""], ["urara", ""]], "Team Daybreak": [["mirei", "Leader"], ["haruka", ""], ["danji", ""], ["masanori", "Left the team"]], "Rummy Labyrinth": [["am", ""], ["luna", ""], ["saya", "Leader for the U20"]], "Jaime Flowers": [["tokoha", ""], ["kumi", ""], ["satoru", ""]], "The Company": [["ryuzu", "Leader"], ["shouma", ""], ["hiroki", ""], ["satoru", ""], ["sousuke", ""], ["handa", ""], ["am", "Left the team"], ["luna", ""]], "Ultra Rare": [["suiko", ""], ["kourin", ""], ["rekka", ""]], "Quatre Knights": [["gaillard", ""], ["raul", "Turned on the others"], ["philip", ""], ["rati", ""]]};
const TFULL={'Team Q4':'Team Quadrifoglio (Italian for four-leaf clover)','Team Asteroid':'Team Foo Fighter Apex Limited 4 (AL4)'};
const TPIC={'Team Q4':'q4','Team Asteroid':'asteroid','Team Caesar':'caesar','Team S.I.T. Genius':'sit','Team TRY3':'try3','Team Striders':'striders','Team Trinity Dragon':'trinity','Team Demise':'demise','Team Dreadnought':'dreadnought','Team Blackout':'blackout','Team Daybreak':'daybreak','Rummy Labyrinth':'rummy','Jaime Flowers':'jaime','The Company':'company','Quatre Knights':'quatre'};
(GAMES.vanguard.tabs.Teams||[]).forEach(c=>{if(TPIC[c.t])(c.x=c.x||{}).em=`images/team/${TPIC[c.t]}.${TPIC[c.t]==='daybreak'?'png':'webp'}`;if(TFULL[c.t])c.l=[`<b>Full name:</b> ${TFULL[c.t]}`,...(c.l||[])];if(TMEM[c.t])(c.x=c.x||{}).mem=TMEM[c.t]});
const memHTML=L=>{const T=L.map(([id,cap])=>{const p=PEOPLE[game].list.find(x=>x.id===id);return p&&{href:`#/${game}/c/${id}`,img:p.x&&p.x.img,name:p.name,cap}}).filter(Boolean);return `<details class="dd tmem"><summary><span>Members</span><small>${T.length}</small></summary>${ptiles(T)}</details>`};
/* Yu-Gi-Oh!: team pages for each series, and what happens in each one. */
const YTEAMS=[{"t": "Rare Hunters", "d": "Marik's gang of duelists, called the Ghouls in Japanese, who hunt rare cards in Battle City.", "l": ["<b>Goal:</b> win the three Egyptian God cards for Marik."], "g": "Rival team", "x": {"em": "images/team/yg-rare.webp", "mem": [["marik", "Leader"], ["odion", "Second in command"], ["arkana", ""]]}}, {"t": "Doma", "d": "The group led by Dartz that steals souls with the Seal of Orichalcos.", "l": ["<b>Goal:</b> gather enough souls to wake the Great Leviathan."], "g": "Rival team", "x": {"em": "images/team/yg-doma.webp", "mem": [["dartz", "Leader"], ["rafael", ""], ["valon", ""], ["alister", ""], ["mai", "Joins for a while"]]}}, {"t": "Society of Light", "d": "A cult that spreads through Duel Academy in season 2 and turns students to white uniforms.", "l": ["<b>Goal:</b> the Light of Destruction uses it to reach for the world."], "g": "Rival team", "x": {"em": "images/team/yg-light.webp", "mem": [["sartorius", "Leader"], ["chazz", "Member for a time"], ["alexis", "Member for a time"]]}}, {"t": "Shadow Riders", "d": "Duelists sent after the keys that seal the Sacred Beasts in season 1.", "l": ["<b>Goal:</b> free the Sacred Beasts for Kagemaru."], "g": "Rival team", "x": {"em": "images/team/yg-shadow.webp", "mem": [["kagemaru", "Leader"], ["camula", ""], ["tania", ""], ["titan", ""], ["nightshroud", ""]]}}, {"t": "Team 5D's", "d": "Yusei's team, made mostly of Signers. It rides in the World Racing Grand Prix.", "l": ["<b>Name:</b> Jack and Crow disagree over which of them came up with it."], "g": "Main team", "x": {"em": "images/team/yg-5ds.webp", "mem": [["yusei", ""], ["jack", ""], ["crow", ""], ["akiza", ""], ["leo", ""], ["luna", ""], ["bruno", "Mechanic"]]}}, {"t": "Team Satisfaction", "d": "Kalin's gang in the Satellite, before the main story.", "l": ["<b>Goal:</b> take over every Duel gang in the Satellite."], "g": "Past team", "x": {"em": "images/team/yg-satisfaction.webp", "mem": [["kalin", "Leader"], ["yusei", ""], ["jack", ""], ["crow", ""]]}}, {"t": "Dark Signers", "d": "People brought back from death to fight the Signers with Earthbound Immortals.", "l": ["<b>Goal:</b> defeat the Signers and let the Earthbound Immortals rule."], "g": "Rival team", "x": {"em": "images/team/yg-darksigners.webp", "mem": [["roman", "Leader"], ["goodwin", ""], ["kalin", ""], ["carly", ""], ["misty", ""], ["devack", ""], ["greiger", ""]]}}, {"t": "Yliaster", "d": "A secret group that has steered history from the shadows.", "l": ["<b>Goal:</b> remove New Domino City to prevent a ruined future."], "g": "Rival team", "x": {"em": "images/team/yg-yliaster.webp", "mem": [["z-one", "Leader"], ["goodwin", "New Domino faction leader"], ["lazar", "Defects"], ["primo", ""], ["lester", ""], ["jakob", ""]]}}, {"t": "Numbers Club", "d": "The club of friends who help Yuma and Astral hunt the Numbers.", "l": ["<b>Goal:</b> gather Astral's lost memories, one Number at a time."], "g": "Main team", "x": {"em": "images/team/yg-numbers.webp", "mem": [["tori", ""], ["bronk", ""], ["caswell", ""], ["cathy", ""], ["flip", ""]]}}, {"t": "Vetrix Family", "d": "Vetrix and three brothers, whose true surname is Arclight.", "l": ["<b>Goal:</b> revenge on Dr. Faker."], "g": "Rival team", "x": {"em": "images/team/yg-vetrix.webp", "mem": [["vetrix", "Leader"], ["quinton", ""], ["quattro", ""], ["trey", ""]]}}, {"t": "Seven Barian Emperors", "d": "The leaders of the Barian World, who were once human.", "l": ["<b>Goal:</b> save the Barian World by taking the Numbers and destroying the Astral World."], "g": "Rival team", "x": {"em": "images/team/yg-barians.webp", "mem": [["shark", "Nash, the leader"], ["rio", "Marin"], ["dumon", ""], ["vector", ""], ["alito", ""], ["girag", ""], ["mizar", ""]]}}, {"t": "Lancers", "d": "The team Declan builds to fight the invasion from the Fusion Dimension.", "l": ["<b>Goal:</b> defend the dimensions against Academia."], "g": "Main team", "x": {"em": "images/team/yg-lancers.webp", "mem": [["declan", "Founder"], ["yuya", ""], ["celina", ""], ["gong", ""], ["shay", ""], ["sylvio", ""], ["moonshadow", ""], ["dennis", "A spy for Academia"]]}}, {"t": "You Show Duel School", "d": "Yusho's duel school in Paradise City.", "l": ["<b>Teaches:</b> entertainment dueling, to make the crowd smile."], "g": "Main team", "x": {"em": "images/team/yg-youshow.webp", "mem": [["yusho", "Founder"], ["skip", "Head of the school"], ["yuya", ""], ["zuzu", ""], ["gong", ""], ["allie", ""], ["frederick", ""], ["tate", ""]]}}, {"t": "Knights of Hanoi", "d": "A hacker group of over a thousand members that hunts Cyberse cards in LINK VRAINS.", "l": ["<b>Goal:</b> destroy the Ignis."], "g": "Rival team", "x": {"em": "images/team/yg-hanoi.webp", "mem": [["varis", "Leader"], ["spectre", "Second in command"], ["kogami", "Founder"]]}}],YTV={"Rare Hunters": ["Duel Monsters"], "Doma": ["Duel Monsters"], "Society of Light": ["GX"], "Shadow Riders": ["GX"], "Team 5D's": ["5D's"], "Team Satisfaction": ["5D's"], "Dark Signers": ["5D's"], "Yliaster": ["5D's"], "Numbers Club": ["ZEXAL"], "Vetrix Family": ["ZEXAL"], "Seven Barian Emperors": ["ZEXAL"], "Lancers": ["ARC-V"], "You Show Duel School": ["ARC-V"], "Knights of Hanoi": ["VRAINS"]};
GAMES.yugioh.tabs.Teams=YTEAMS;Object.assign(VERS.yugioh.cards,YTV);
SGUIDE.yugioh=[["Duel Monsters", "Duel Monsters (2000)", [["Story", "Yugi Mutou solves the Millennium Puzzle and shares his body with the spirit of a forgotten Pharaoh. Friends help him through Duelist Kingdom, Battle City, the Doma fight and the Memory World."], ["Villains and goals", "Pegasus wants the Millennium Items to see his late wife again. Marik wants the Pharaoh dead and the God cards. Dartz wants to wake the Great Leviathan. Zorc wants darkness over the world."], ["Core ideas", "Trust in friends, and the heart of the cards."], ["Ending", "Yugi beats Atem in a last duel, and the Pharaoh passes on."]]], ["GX", "GX (2004)", [["Story", "Jaden Yuki joins Duel Academy and starts in Slifer Red, its lowest dorm. School duels grow into fights for the world, and later into another dimension."], ["Villains and goals", "Kagemaru wants the Sacred Beasts to get his youth back. Sartorius spreads the Light of Destruction. Yubel wants to be with Jaden at any cost. Nightshroud wants to pull the world into darkness."], ["Core ideas", "Dueling for fun, and growing up without losing it."], ["Ending", "Jaden graduates and finds the joy in dueling again."]]], ["5D's", "5D's (2008)", [["Story", "Yusei Fudo leaves the Satellite for New Domino City, where Riding Duels are fought on D-Wheels. A birthmark ties him to the Signers of the Crimson Dragon."], ["Villains and goals", "The Dark Signers want the Earthbound Immortals to rule. Yliaster wants to erase New Domino City to change a ruined future. Z-one is its last leader."], ["Core ideas", "Bonds between people, and building the future instead of erasing it."], ["Ending", "The city is saved and Team 5D's members go their separate ways."]]], ["ZEXAL", "ZEXAL (2011)", [["Story", "Yuma Tsukumo meets Astral, a spirit who has lost his memories as Number cards. Together they collect the Numbers and learn to use ZEXAL."], ["Villains and goals", "Vetrix wants revenge on Dr. Faker. The Barian Emperors want to save their world by destroying the Astral World. Don Thousand drives the war."], ["Core ideas", "Never giving up, called \"kattobingu\", and making rivals into friends."], ["Ending", "Don Thousand is defeated and Yuma brings the worlds to peace."]]], ["ARC-V", "ARC-V (2014)", [["Story", "Yuya Sakaki creates Pendulum Summoning while trying to make crowds smile. He finds that four dimensions are at war and that other duelists look like him."], ["Villains and goals", "Leo Akaba wants to bring back his daughter Ray by merging the dimensions. Zarc is the dragon-bonded duelist whose power split the world."], ["Core ideas", "Entertainment dueling: a duel should leave people smiling."], ["Ending", "Zarc is stopped and Yuya keeps dueling to bring smiles."]]], ["VRAINS", "VRAINS (2017)", [["Story", "Yusaku Fujiki duels in the virtual world LINK VRAINS as Playmaker, to learn the truth about the Lost Incident he went through as a child. He takes an AI named Ai."], ["Villains and goals", "The Knights of Hanoi want to destroy the Ignis. Lightning wants the Ignis to rule. Bohman is the weapon built for that."], ["Core ideas", "Whether people and AI can live together."], ["Ending", "Yusaku and Ai fight a last duel, and Yusaku keeps looking for Ai."]]]];
const SROLE={g:{kamui:'Mentor and ally to Chrono',ibuki:'Mentor, rival and ally'}};
/* On All versions, a character's season pictures side by side, oldest first, for anyone with two or more. */
const GERAS=[['s1','Season 1'],['s2','Asia Circuit'],['lj','Link Joker'],['lm','Legion Mate'],['g','G series']];
/* Season pictures for the other games, keyed by version name. */
const OPIC={bakugan:{shun:{'Battle Brawlers':'shun-bk1','New Vestroia':'shun-bk2','Gundalian Invaders':'shun-bk3','Mechtanium Surge':'shun-bk4'},marucho:{'Battle Brawlers':'','New Vestroia':'marucho-bk2','Gundalian Invaders':'marucho-bk3','Mechtanium Surge':'marucho-bk4'},dan:{'Battle Brawlers':'dan-bk1','New Vestroia':'dan-bk2','Gundalian Invaders':'dan-bk3','Mechtanium Surge':'dan-bk4'}},buddyfight:{noboru:{'Season 1':'noboru-bf1','Triple D':'','X':''},shido:{'Season 1':'shido-bf1','Hundred':'shido-bfh','Triple D':'shido-bfd','X':'shido-bfx'},kiri:{'Season 1':'kiri-bf1','Hundred':'kiri-bfh','Triple D':'kiri-bfd','X':'kiri-bfx'},tasuku:{'Season 1':'tasuku-bf1','Hundred':'tasuku-bfh','Triple D':'tasuku-bfd','X':'tasuku-bfx','Ace':'tasuku-bfa'},gao:{'Season 1':'gao-bf1','Hundred':'gao-bfh','Triple D':'gao-bfd','X':'gao-bfx','Ace':'gao-bfa'}}};
const opic=f=>iv(`images/char/${f}.jpg`);
/* An empty name means the character's usual picture already shows that season. */
const growth=p=>{if(ver)return '';
 if(game!=='vanguard'){const o=(OPIC[game]||{})[p.id];return o?`<div class="growth">${Object.entries(o).map(([n,f])=>`<figure><img src="${f?opic(f):p.img0||p.x.img}" alt="${p.name} in ${n}"><figcaption>${n}</figcaption></figure>`).join('')}</div>`:''}
 /* Season 1 uses the picture the site shows for that season, when there is no separate file for it. */
 const s1=p.x&&!SFACE.s1.split(' ').includes(p.id)&&prows('Season 1').g.some(([,ids])=>ids.includes(p.id));
 const L=GERAS.filter(([e])=>SFACE[e].split(' ').includes(p.id)||e==='s1'&&s1);if(L.length<2)return '';
 return `<div class="growth">${L.map(([e,n])=>`<figure><img src="${e==='s1'&&s1?p.img0||p.x.img:iv(`images/char/${p.id}-${e}.${e==='g'?(GJPG.includes(p.id)?'jpg':'webp'):(SPNG[n]||'').split(' ').includes(p.id)?'png':'jpg'}`)}" alt="${p.name} in ${n}"><figcaption>${n}</figcaption></figure>`).join('')}</div>`};
const faces=()=>{if(OPIC[game]&&PEOPLE[game]){syncVer();for(const p of PEOPLE[game].list){const o=OPIC[game][p.id];if(!o||!p.x)continue;if(p.img0===undefined)p.img0=p.x.img;p.x.img=o[ver]?opic(o[ver]):p.img0}return}
 if(game!=='vanguard'||!PEOPLE.vanguard)return;syncVer();const era=VG.includes(ver)?'g':ver==='2018 reboot'?'v':SERA[ver]||'';for(const p of PEOPLE.vanguard.list){if(!p.x)continue;if(p.img0===undefined)p.img0=p.id==='lee'?iv('images/char/lee-s2.jpg'):p.x.img;const has=era&&SFACE[era].split(' ').includes(p.id),png=era==='v'&&!['aichi','kai','misaki','kamui','ibuki'].includes(p.id);if(p.role0===undefined)p.role0=p.role;p.role=(SROLE[era]||{})[p.id]||p.role0;p.x.img=has?iv(`images/char/${p.id}-${era}.${SERA[ver]?(SPNG[ver]||'').split(' ').includes(p.id)?'png':'jpg':png?'png':era==='g'&&GJPG.includes(p.id)?'jpg':'webp'}`):p.img0}};
function pickVer(v){
 const all={...prefs().ver};if(v)all[game]=v;else delete all[game];GS_PREFS.set({ver:all});
 for(const k in SECM)if(k.startsWith(game+'/'))delete SECM[k];
 if(VERS[game].hideEmpty&&tab==='Variants'&&v)tab=Object.keys(GAMES[game].tabs)[0];
 const m=location.hash.match(/^#\/[a-z]+\/c\/([a-z0-9-]+)$/),y=scrollY;
 const t=location.hash.match(/^#\/[a-z]+\/team\/([a-z0-9-]+)$/);
 if(m)profile(m[1]);else if(/\/c\/[a-z0-9-]+\/team\//.test(location.hash))route();else if(t){syncVer();teamPage(t[1])}else page(false);
 scrollTo(0,y)}
/* ---- Character dex and profile pages ---- */
let pq='',pf='';
const MVIL=['Nicol Bolas, Planeswalker','Tezzeret the Seeker','Ob Nixilis Reignited'];
// Which group each character sits in. Anyone not listed is a friend; villains are tagged in the data.
const PGROUP={vanguard:{h:['aichi','kai','misaki','kamui','naoki','shingo','chrono','tokoha','shion'],r:[]},yugioh:{h:['yuga','luke','gavin','romin','yudias','yuhi','yuamu','yugi','joey','jaden','yusei','jack','crow','akiza','yuma','astral','yuya','zuzu','yusaku','ai'],r:['kaiba','chazz','zane','aster','shark','kite','declan','gore']},bakugan:{h:['dan','marucho','shun','runo','julie','alice'],r:[]},buddyfight:{h:['gao','drum','tasuku','gaito','yuga','subaru','masato'],r:['noboru','kanata']}};
PGROUP.yugioh.r.push('varis','mizar');
for(const k in VILLAINS)for(const v of VILLAINS[k])if(v.grp==='M')PGROUP[k].h.push(v.id);else if(v.grp==='R')PGROUP[k].r.push(v.id);
/* Villains who end up on the good side. All versions shows where they finish; a single season still shows them as villains. */
const REDEEMED={
 vanguard:'tetsu asaka kyou leon ibuki kanzaki gaillard philip rati shouma saori ruga kazumi verno',
 yugioh:'pegasus marik noah dartz rafael valon alister kagemaru sartorius yubel marcel fujiwara goodwin roman misty devack aporia z-one vetrix faker vector mizar alito girag dumon leo-akaba varis spectre',
 bakugan:'masquerade spectra helios gus philomena',
 buddyfight:'kyoya keisetsu'};
const isVil=p=>{const m=ver?eraVil(p):{};if(ver&&ver in m)return m[ver];if(!ver&&(REDEEMED[game]||'').split(' ').includes(p.id))return false;return p.role==='Villain'||MVIL.includes(p.name)};
const pgroup=(k,p)=>isVil(p)?'Villains':k==='magic'?'Planeswalkers':!PGROUP[k]||PGROUP[k].h.includes(p.id)?'Main characters':PGROUP[k].r.includes(p.id)?'Rivals':isFamily(k,p)?'Family':'Friends';
// Family of a main character gets its own group. A label must start with the family word, so "Little brother of his best friend" does not count.
const KIN=/^((big|little|older|younger|late older|twin|adopted( little)?|adoptive|foster) |step-)?(wife|husband|son|daughter|sister|brother|mother|father|grandfather|grandmother|grandson|granddaughter|aunt|uncle|cousin)\b(?! of\b)/i;
const isFamily=(k,p)=>{const main=q=>!PGROUP[k]||PGROUP[k].h.includes(q);
 return (p.rel||[]).some(([id,l])=>main(id)&&KIN.test(l))||PEOPLE[k].list.some(q=>main(q.id)&&(q.rel||[]).some(([id,l])=>id===p.id&&KIN.test(l)))};
const PORDER=['Main characters','Planeswalkers','Teammates','Mentors','Family','Friends','Allies','Rivals','Opponents','Villains','Returning characters'];
// Who appears in each generation: m main, f friend, r rival, v villain, b returning (back, but no longer in their old part).
const PGEN={
 vanguard:{label:'Generation',list:[
  ['Season 1','2011','m:aichi,kai,misaki,kamui f:morikawa,izaki,mark,eiji,reiji,nagisa,mai,mc-miya r:gouki,kenji,yuri,gai v:ren,tetsu,asaka,kyou n:shin h:emi a:miwa,kourin,rekka,suiko'],
  ['Asia Circuit','2012','m:aichi,kai,misaki,kamui f:morikawa,takuto,kenji,yuri,gai,mc-miya,reiji r:ren,tetsu,asaka,christopher,lee,ali,jillian,sharlene v:leon b:kyou,nagisa,mai h:emi a:miwa,shin,kourin,rekka,suiko'],
  ['Link Joker','2013','m:aichi,misaki,kamui,naoki,shingo f:takuto,mai,miwa,morikawa,izaki,shin,mark,kenji,yuri,gai,eiji v:takuto-reversed,kai,kourin,rekka,suiko b:tetsu,asaka,kyou,nagisa,gouki,jillian,sharlene,christopher,lee h:emi a:ren,leon'],
  ['Legion Mate','2014','m:kai,misaki,kamui,naoki,miwa f:shingo,morikawa,shin,kenji,mark v:aichi,kourin,gaillard,raul,philip,rati b:tetsu,asaka,kyou,christopher h:emi a:ren,leon,takuto'],
  ['Vanguard G','2014','m:chrono,tokoha,shion f:kumi,tsuneto,kei,karl,saya r:rin,kariya,shouma v:kanzaki,ryuzu b:aichi,misaki,morikawa,ren,kenji,nagisa o:taiyou n:kamui,ibuki,shin h:mamoru,mikuru a:jaime','Vanguard G'],
  ['G: GIRS Crisis','2015','m:chrono,tokoha,shion,jaime,luna f:kumi,taiyou,tsuneto,kei,karl v:ryuzu,shouma,am b:gouki,misaki,naoki,shingo,emi,miwa,morikawa,tetsu,asaka,kyou,gaillard,rati,nagisa,izaki n:kamui,ibuki,shin h:mamoru a:leon,jillian,sharlene,ren,aichi,kai','Vanguard G'],
  ['G: Stride Gate','2016','m:chrono,tokoha,shion,taiyou,am,luna,kamui,ibuki f:kumi,tsuneto,kei,karl,jaime,saya,shin v:ryuzu,shouma,hiroki,satoru,sousuke,handa b:naoki,miwa,tetsu,asaka h:mamoru,mikuru,rive a:aichi,kai,misaki,ren','Vanguard G'],
  ['G: NEXT','2016','m:chrono,kazuma,taiyou,tokoha,shion f:saya,jaime,tsuneto,kei,karl,nome r:kariya v:kazumi,verno,noa,saori b:kanzaki,aichi,kai,misaki,naoki,shingo,emi,miwa,morikawa t:henri,rin,satoru,kumi n:kamui,shin a:ibuki,am,luna','Vanguard G'],
  ['G: Z','2017','m:chrono,kazuma,taiyou,tokoha,shion,ibuki f:hiroki,kazumi,kumi,am,luna,nome v:noa,sousuke,saori,arte,ruga,gaily b:kanzaki,ryuzu,shouma a:aichi,kai,kamui,ren,satoru','Vanguard G'],
  ['2018 reboot','2018','m:aichi,kai,misaki,kamui,kourin,shingo,naoki f:izaki,morikawa,leon,nagisa,gouki,kenji,rekka,suiko,mamoru,nome,tsuneto,kei,karl v:ibuki,kyou,ren,asaka,tetsu,takuto h:emi n:shin a:miwa'],
  ['overDress','2021','m:yuyu,megumi,danji,tomari,zakusa r:tohya,mirei,masanori a:haruka'],
  ['will+Dress','2022','m:yuyu,megumi,tomari,zakusa f:urara r:raika,michiru,taizo,tohya,mirei,masanori a:danji'],
  ['DivineZ','2024','m:akina,nao r:suo,taizo,masanori,raika a:megumi'],
  ['DivineZ Season 2','2024','m:akina,nao r:suo,taizo,masanori'],
  ['DivineZ Deluxe','2025','m:akina,nao r:suo,taizo,masanori,raika,michiru a:megumi,urara,danji'],
  ['DivineZ Deluxe Finals','2025','m:akina,nao r:suo,taizo,masanori,raika,michiru a:megumi,yuyu,urara,danji'],
  ['DivineZ Parallactic Clash','2026','m:akina,nao r:suo,masanori,raika,michiru a:megumi,urara']]},
 yugioh:{label:'Generation',list:[
  ['Duel Monsters','2000','m:yugi,atem,joey f:tea,tristan,bakura,mai,duke,rebecca h:solomon,serenity,mokuba a:ishizu,odion,shadi,mahad,mana,seto r:kaiba o:weevil,rex,keith,bonz,mako,paradox,leon v:pegasus,marik,yami-bakura,zorc,dartz,rafael,valon,alister,noah,gozaburo,zigfried,arkana,panik'],
  ['GX','2004','m:jaden n:crowler,sheppard f:syrus,alexis,chumley,atticus,blair,fonda,dorothy,sarina a:jesse,axel,jim r:chazz,zane,aster,bastion o:jagger,slade v:kagemaru,camula,tania,titan,sartorius,viper,marcel,adrian,yubel,supreme-king,fujiwara,nightshroud b:pegasus,yugi'],
  ["5D's",'2008','m:yusei,jack,crow,akiza,leo,luna t:bruno h:martha f:carly,rally,yanagi a:trudge,mina r:kalin,sherry v:goodwin,roman,greiger,misty,devack,sayer,lazar,aporia,primo,lester,jakob,z-one'],
  ['ZEXAL','2011','m:yuma,astral f:tori,bronk,caswell,cathy,flip,anna,nelson a:rio,hart r:shark,kite,quattro,trey,quinton,dextra,nistro,eliphas v:vetrix,faker,heartland,number96,vector,mizar,alito,girag,dumon,fender,erazor,don-thousand'],
  ['ARC-V','2014','m:yuya,zuzu,yuto,celina t:gong,sylvio,moonshadow n:yusho h:skip f:yugo,rin,lulu,ray,allie,frederick,tate,nico a:sora,riley,henrietta,kit r:declan,shay,dennis o:julia,dipper,pierre,shinji v:leo-akaba,yuri,roget,zarc b:jack,crow,kite,alexis,aster'],
  ['VRAINS','2017','m:yusaku,ai t:cal h:jin f:naoki,miyu,flame,aqua,earth,frog,pigeon,roboppi a:soulburner,blue-angel,akira,gore,emma o:kenneth v:varis,spectre,kogami,queen,windy,lightning,bohman'],
  ['SEVENS','2020','m:yuga,luke,gavin,romin r:roa v:otes'],
  ['GO RUSH!!','2022','m:yudias,yuhi,yuamu r:zuwijo']]},
 bakugan:{label:'Generation',list:[
  ['Battle Brawlers','Season 1','m:dan,drago,marucho,shun,runo,julie,alice f:preyas,joe,michael,wavern,apollonir,captain-elright,miyoko-kuso,shinjiro-kuso,saki-misaki,tatsuo-misaki,kato,kyosuke-marukura,shouko-marukura,shiori-kazami,shuns-grandfather,daisy-makimoto,ms-purdy,eva-q8 r:chan,klaus,julio,komba,billy,christopher,jenny,jewls,nene,akira,shuji,brandon,travis,ryo,takashi,kosuke,mui,makoto,katie-lowery v:masquerade,halg,naga,tatsuya,rikimaru,kenta,kenji-magician'],
  ['New Vestroia','Season 2','m:dan,drago,mira,marucho,shun f:ace,baron,elfin,runo,julie,alice,apollonir,professor-fermin,maron-leltoy,miyoko-kuso,shinjiro-kuso,saki-misaki,tatsuo-misaki,kato,abyss v:spectra,gus,mylene,shadow,volt,lync,hydron,clay,helios,zenoheld,annie,vanessa b:klaus,chan,joe,michael,preyas r:jenny,jewls,nene,akira,brandon'],
  ['Gundalian Invaders','Season 3','m:dan,drago,marucho,shun,fabia,ren f:jake,julie,serena,nurzak,mason,captain-elright,serena-sheen,jin,professor-fermin,robin,floria,miyoko-kuso,kato v:barodius,gill,airzel,kazarina,stoica,sid,lena,jesse,zenet,barodius-father r:jenny,jewls,shuji,linus-claude,casey,taylor,lewin-pam,sein-pam,koji-beetle'],
  ['Mechtanium Surge','Season 4','m:dan,drago,marucho,shun f:rafe,paige,mira,runo,julie,spectra,helios,fabia,ren,nurzak,gus,captain-elright,serena-sheen,yoshida,miyoko-kuso,kato,kyosuke-marukura r:gunz,ben,jack-punt,robin-team-anubias,noah,chris,soon v:magmel,anubias,sellon,wiseman,dylan'],
  ['Battle Planet','2018 on','m:dan-kouzo,wynton,lia,lightning,shun-bp,ajit f:jenkins,emily-black,barbara-kouzo,bill-kouzo,veronica-venegas,lias-father,olivia-styles,wyntons-dad,anton-styles,jennifer-styles,ichiro-kazami,toshi,keiko,koda,bobby,kino,kinos-grandpa,mac,maggie,max,leo,mira-bp,monica,mr-b,athena-monde,callie-dahl,chet-chipman,marlowe-faustus,hamilton-bomburg,miss-bliss,omnivia-sykes,coach-short,mr-barnstaple,dr-nokkenhammer,gene,hank,lieutenant-dorman r:magnus,benton,strata,brakken,callous,china-riot,masato-kazami,marco-chezanello,aiden,chad,chester,noah-schmitt,oliver,parker,pepe,zhao,bethany,bubba-blakelee,crystal-blue,master-blue,master-green,master-red v:philomena,haavik,tiko,gregorius-reed,viloch,spartillion,goreene,colonel-armstrong-tripp,kravitz,kurin,duran-dane,mr-gold,trey,calloway-storm,mcq,sophie-judson-warfield,everett-ray,ebony,jenny-hackett,sterling-glatman,huxley-faber,mr-judge,wagner','New series']]},
 buddyfight:{label:'Generation',list:[
  ['Season 1','2014','m:gao,drum,tasuku f:jack,baku,kuguru,tetsuya,asmodai,zanya,akatsuki,kazane,kiri,jin,megumi,paruko,suzuha,genma,yota,hanako,takashi,tsurugi,stella,commander-i,kemura r:noboru,shosetsu v:kyoya,rouga,shido,sofia,raremaro,davide,elf,gremlin,sueroku,nobari,azi'],
  ['Hundred','2015','m:gao,drum,tasuku f:jack,baku,kuguru,tetsuya,asmodai,zanya,kazane,kiri,genma,paruko,hanako,tsurugi r:noboru v:ikazuchi,davide,kyoya,shido,sofia b:rouga,shosetsu'],
  ['Triple D','2016','m:gao,tasuku,gaito f:jack,baku,kuguru,tetsuya,asmodai,rouga,noboru,paruko,hanako,genma r:dai v:kyoya b:sofia,shido'],
  ['X','2017','m:gao,tasuku,gaito,batzz f:jack,baku,kuguru,tetsuya,noboru,paruko,hanako,ozon r:kanata,shosetsu v:wisdom,keisetsu b:kyoya,ikazuchi,shido'],
  ['Ace','2018','m:yuga,garga,subaru,masato f:ranma,miko,mel,eden,haru,paruko,ion,light,kazumat r:banjoe,mamoru,kanesada,note,rei v:seiji,daijiro,dada,vanity b:gao,tasuku']]},
 magic:{label:'First card',list:[
  ['Lorwyn and Alara','2007 to 2009','p:jace,chandra,liliana,ajani-goldmane,garruk-wildspeaker,elspeth-sun-s-champion,sarkhan-vol v:bolas,tezzeret-the-seeker'],
  ['Zendikar and New Phyrexia','2009 to 2011','p:sorin-markov,nissa,gideon,karn-liberated'],
  ['Innistrad, Ravnica and Theros','2012 to 2014','p:tamiyo-the-moon-sage,vraska-golgari-queen,ral-zarek,kiora-the-crashing-wave'],
  ['Commander 2014 and Tarkir','2014 to 2015','p:teferi-hero-of-dominaria,ugin,narset-parter-of-veils v:ob-nixilis-reignited'],
  ['Kaladesh and Dominaria','2016 to 2018','p:kaya-ghost-assassin,saheeli-rai,jaya-ballard']]}};
// Plain role tags that are only true in one group, so they are hidden when a generation puts the character elsewhere.
const PTAG={'Villain':'Villains','Rival':'Rivals','Rival team':'Rivals','Main character':'Main characters','Friend':'Friends'};
const GLET={m:'Main characters',t:'Teammates',n:'Mentors',h:'Family',a:'Allies',p:'Planeswalkers',f:'Friends',r:'Rivals',v:'Villains',o:'Opponents',b:'Returning characters'};
for(const k in PGEN)PGEN[k].list=PGEN[k].list.map(([n,y,t,o])=>({n,y,o,g:t.split(' ').map(x=>[GLET[x[0]],x.slice(2).split(',')])}));
let pgen='',pgame='',proles=[];
const popt=(v,t,on)=>`<option value="${v}"${on?' selected':''}>${t}</option>`;
const pshow=()=>popt('','Everyone',!pf)+proles.map(r=>popt(r,r,pf===r)).join('');
function pgenOpts(W){let o='',h=popt('','All',!pgen);for(const x of W.list){if((x.o||'')!==o){if(o)h+='</optgroup>';o=x.o||'';if(o)h+=`<optgroup label="${o}">`}h+=popt(x.n,`${x.n} (${x.y})`,pgen===x.n)}return h+(o?'</optgroup>':'')}
if(typeof PEOPLE!=='undefined')for(const k in PEOPLE)PEOPLE[k].list.sort((a,b)=>PORDER.indexOf(pgroup(k,a))-PORDER.indexOf(pgroup(k,b)));
// Profile links: sort each one into friends, rivals or villains.
const ALLY=/friend|team|classmate|helped|boss|right hand|worked|served|servant|master|part of her|pushed|former|father|his son/i;
function relGroup(p,r,l){
 if(isVil(p)){if(isVil(r))return /enemy|rival|bigger threat|opponent/i.test(l)||l==='Villain'?'Rivals and enemies':'Allies';return ALLY.test(l)?'Allies':'Rivals and enemies'}
 if(!isVil(r)&&/^(old )?friend,/i.test(l))return 'Friends';
 if(/villain|enemy|corrupted/i.test(l))return 'Villains';
 if(/rival/i.test(l))return 'Rivals';
 return isVil(r)&&!ALLY.test(l)?'Villains':'Friends'}
/* If a character picture fails to load, try it once more. */
/* A wide picture fills its square box, so no empty strips show above and below it. */
document.addEventListener('load',e=>{const i=e.target;if(i.tagName==='IMG'&&i.closest('.pimg')&&i.naturalWidth>i.naturalHeight*1.15)i.classList.add('fill')},true);
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.closest('.pimg')&&!i.dataset.again){i.dataset.again='1';setTimeout(()=>{i.src=i.src.replace('?v=','?again=1&v=')},1500)}},true);
const pname=p=>p.name+(p.nick?` <span class="nick">(${p.nick})</span>`:'');
const pthumb=p=>p.x&&p.x.img?`<img alt="" loading="lazy" src="${p.x.img}">`:(p.x&&p.x.p?portrait(...p.x.p):'');
/* The groups on the Characters page for one version. A version made of several series joins them: each character keeps the role they first had. */
function prows(v){
 const R=PGEN[game].list,E=VERS[game]&&VERS[game].eras;if(!E)return R.find(x=>x.n===v);
 const M=new Map(),seen=new Set();
 for(const x of R)if(sver(x.n)===v)for(const[n,L]of x.g){if(!M.has(n))M.set(n,[]);L.forEach(id=>{if(!seen.has(id)){seen.add(id);M.get(n).push(id)}})}

 const keep=ver;ver=v;const more=PEOPLE[game].list.filter(p=>!seen.has(p.id)&&inVer(p)).map(p=>p.id);ver=keep;if(more.length)M.set('Also appears',more);
 return {g:[...M].filter(x=>x[1].length)}}
function pbody(){
 const P=PEOPLE[game],pg=VERS[game]?ver:pgen,G=pg&&prows(pg);
 const groups=G?G.g.map(([n,ids])=>[n,ids.map(id=>P.list.find(p=>p.id===id)).filter(Boolean)]):PORDER.map(n=>[n,P.list.filter(p=>pgroup(game,p)===n)]).filter(x=>x[1].length);
 let buddies=[];
 if(game==='buddyfight'){buddies=buddyList(groups.flatMap(x=>x[1]));const own=new Set(buddies.map(b=>b.page).filter(Boolean));groups.forEach(g=>g[1]=g[1].filter(p=>!own.has(p)))}
 const all=groups.flatMap(x=>x[1]),roles=game==='magic'?[...new Set([...all.map(p=>p.role),...groups.filter(x=>x[0]==='Villains').map(x=>x[0])].filter(Boolean))]:groups.map(x=>x[0]);if(buddies.length)roles.push('Buddies');if(rivalTeams())roles.push('Rival teams');let ci=0;
 if(pf&&!roles.includes(pf))pf='';
 proles=roles;
 return `<p class="muted pcount" id="pcount" role="status"></p>
 ${groups.map(([n,L])=>`<section class="pgroup"><h2>${n} <small>${L.length}</small></h2><div class="pgrid">${L.map(p=>`<a class="card pcard" href="#/${game}/c/${p.id}" data-r="${p.role||''}" data-g="${n}" data-n="${(p.name+' '+(p.nick||'')+' '+(p.who||'')+' '+p.sub+' '+p.team+' '+p.role+' '+p.partner.join(' ')).toLowerCase().replace(/"/g,'')}" ${idx(ci++)}><div class="pimg">${pthumb(p)}</div>${isFav('c:'+game+':'+p.id)?`<span class="pfav" title="Favorite" aria-label="Favorite">\u2605</span>`:''}${p.who?`<span class="tag who">${p.who}</span>`:p.role&&(!PTAG[p.role]||PTAG[p.role]===n)?`<span class="tag">${p.role}</span>`:''}<h3>${pname(p)}</h3>${p.sub?`<p class="muted">${p.sub}</p>`:''}<span class="pmore">Open profile &rsaquo;</span></a>`).join('')}</div></section>`).join('')}${rivalTeams()}${buddies.length?`<section class="pgroup"><h2>Buddies <small>${buddies.length}</small></h2><div class="pgrid">${buddies.map(b=>budCard(b,ci++)).join('')}</div></section>`:''}`}
/* Rival teams are their own group, apart from single rivals. */
const rivalTeams=()=>{const L=vcards(GAMES[game].tabs.Teams||[],'Teams').filter(c=>c.g==='Rival team'&&!(c.x&&c.x.h));return L.length?`<section class="pgroup"><h2>Rival teams <small>${L.length}</small></h2><div class="pgrid">${L.map((c,i)=>{const names=teamMembers(c,ver).map(p=>p.name);return `<a class="card pcard rteam" href="#/${game}/team/${teamSlug(c.t)}" data-r="" data-g="Rival teams" data-n="${(c.t+' '+names.join(' ')+' rival team').toLowerCase().replace(/"/g,'')}" ${idx(i)}><div class="pimg">${teamPic(c,ver)}</div><div class="pcbody"><h3>${c.t}</h3></div></a>`}).join('')}</div></section>`:''};
/* Buddyfight: buddies get their own section on the Characters page. A buddy with its own page moves here from the other groups. */
const budImg=n=>BIMG[n]?`<img src="${iv('images/char/'+BIMG[n]+'.webp')}" alt="" loading="lazy">`:`<img src="${iv('images/bf/'+slug(n)+'.webp')}" alt="" loading="lazy" onerror="this.parentNode.classList.add('nopic');this.remove()">`;
function buddyList(owners){
 const all=PEOPLE.buddyfight.list,M=new Map();
 owners.forEach(o=>vbuds(o).forEach(n=>{if(!M.has(n))M.set(n,{n,by:[],page:budPage(n)});M.get(n).by.push(o.name)}));
 return [...M.values()]}
const budCard=(b,i)=>{const owner=PEOPLE.buddyfight.list.find(p=>p.name===b.by[0]),id=(b.page||owner).id,who='Buddy of '+b.by.join(', ');
 return `<a class="card pcard" href="#/buddyfight/c/${id}" data-r="" data-g="Buddies" data-n="${(b.n+' '+who+' buddies').toLowerCase().replace(/"/g,'')}" ${idx(i)}><div class="pimg">${b.page?pthumb(b.page):budImg(b.n)}</div><h3>${b.n}</h3><p class="muted">${who}</p></a>`};
function people(){
 const P=PEOPLE[game],W=PGEN[game];if(pgame!==game){pgame=game;pgen=pf=pq=''}
 const body=pbody();
 return `${P.intro.length?cards(P.intro):''}<div class="pbar"><label class="inp psearch"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="pq" type="search" placeholder="Search ${P.tab.toLowerCase()}…" aria-label="Search ${P.tab.toLowerCase()}" autocomplete="off" value="${pq.replace(/"/g,'&quot;')}"></label>
 <div class="psels">${W&&!VERS[game]?`<label class="psel"><span>${W.label}</span><select id="pgen">${pgenOpts(W)}</select></label>`:''}<label class="psel"><span>Show</span><select id="pshow">${pshow()}</select></label></div></div>
 <div id="pbody">${body}</div>
 ${P.notes.length?`<h2 class="psrc">Good to know</h2>${cards(P.notes)}`:''}`}
function filterPeople(){
 const C=[...app.querySelectorAll('.pcard')];if(!C.length)return;const w=pq.toLowerCase().split(/\s+/).filter(Boolean);let n=0;
 C.forEach(c=>{const ok=(!pf||c.dataset.r===pf||c.dataset.g===pf)&&w.every(x=>c.dataset.n.includes(x));c.hidden=!ok;if(ok)n++});
 app.querySelectorAll('.pgroup').forEach(s=>{s.hidden=!s.querySelector('.pcard:not([hidden])')});
 const pc=document.getElementById('pcount');if(pc)pc.textContent=n===C.length?'':n?`Showing ${n} of ${C.length}`:'Nobody matches. Try a shorter word or pick Everyone.';
 const sh=document.getElementById('pshow');if(sh)sh.value=pf}
const pdecks=(k,p)=>{const L=(typeof DECKS!=='undefined'&&DECKS[k])||[],ids=new Set(p.decks);const w1=k==='magic'?p.name.split(/[ ,]/)[0]:'';L.forEach(d=>{const al=d.also||[];if(w1&&d.groups.some(g=>g[1].some(c=>c[1].startsWith(w1+' ')||c[1].startsWith(w1+','))))ids.add(d.id);if(al.includes(p.name)||(p.seasons||[]).some(s=>(s.k&&al.includes(s.k))||(s.x||[]).includes(d.id)))ids.add(d.id)});return L.filter(d=>ids.has(d.id))};
// About stories are one file per game (story-<game>.js), fetched the first time a character page in that game opens.
// A game that gets a story file must be added to STORYF.
const STORY={},STORYF=['vanguard','magic','yugioh','buddyfight'],STORYV=document.currentScript.src.split('?v=')[1]||'';
function loadStory(k){
 if(!STORYF.includes(k)||k in STORY)return;
 STORY[k]=null;
 const s=document.createElement('script');s.src=`story-${k}.js?v=${STORYV}`;
 s.onload=()=>{const box=document.getElementById('pstory');if(!box||box.dataset.g!==k)return;const p=PEOPLE[k].list.find(x=>x.id===box.dataset.p);box.outerHTML=aboutHTML(k,p);foldProfile()};
 s.onerror=()=>{delete STORY[k];s.remove()};
 document.head.append(s)}
/* Which word each character takes: everyone not listed is "he". First list "she", second "they" (no he or she given).
   Read from each character's own description, and from the fan wikis where the site's text had neither. */
const PRONOUNS={"magic":["chandra liliana elspeth-sun-s-champion nissa vraska-golgari-queen kaya-ghost-assassin narset-parter-of-veils tamiyo-the-moon-sage saheeli-rai jaya-ballard kiora-the-crashing-wave",""],"vanguard":["misaki tokoha megumi tomari nao emi mikuru kourin kumi am luna saya mai rekka suiko yuri haruka urara rin jillian sharlene mirei asaka gaily verno rati",""],"yugioh":["romin yuamu akiza zuzu luna celina serenity martha alexis tori blue-angel tea mai ishizu rebecca mana blair fonda dorothy cathy anna rio lulu riley henrietta ray allie miyu aqua sherry dextra julia emma camula tania misty queen","yubel"],"bakugan":["runo julie alice mira fabia lia serena barbara-kouzo veronica-venegas serena-sheen miyoko-kuso saki-misaki shouko-marukura daisy-makimoto elfin wavern paige emily-black olivia-styles maggie mira-bp monica athena-monde callie-dahl miss-bliss omnivia-sykes maron-leltoy floria ms-purdy eva-q8 abyss chan china-riot bethany crystal-blue master-green jenny jewls nene chris soon taylor mui katie-lowery mylene kazarina lena zenet sellon philomena kravitz sophie-judson-warfield ebony jenny-hackett annie vanessa","anton-styles jennifer-styles professor-fermin keiko koda mr-b gene lieutenant-dorman robin callous pepe robin-team-anubias colonel-armstrong-tripp mr-gold"],"buddyfight":["paruko hanako kuguru miko mel eden kazane megumi suzuha stella ion b-electrodeity-of-light-amaterasu b-red-riding-hood-emma b-wonderland-walker-alice b-archangel-dragon-gavriel b-center-of-the-world-mary-sue b-mysterious-decarabia b-demonic-descent-sword-of-the-king-laevateinn sofia","b-stellar-deity-astraeus b-first-crimson-chieftain-greatest-general b-armorknight-black-drake b-martian-ufo-takosuke b-kalavinka-uguisukomachi b-inv-second-omni-demon-lord-death-asmodai b-boomerang-dragon b-wind-fairy-sylph b-inv-seventh-omni-earth-lord-twilight-count b-martian-ufo-takokichi b-dragon-knight-red-baron b-immortal-sword-durandal b-immortal-sword-of-the-king-durandal b-steelframe-swordsman-kurogane b-magic-singer-sync b-bluechase-dragon-garg b-silver-dragon-adelaide b-armorknight-lion-drake b-inv-eighth-omni-deity-lord-devilgadez b-black-dragon-of-demise-death-tallica b-knights-of-the-round-table-king-arthur b-lostknight-nero-siltlance b-domilord-zerberos"]};
const pron=(g,id)=>{const[s,t]=PRONOUNS[g]||['',''],has=l=>(' '+l+' ').includes(' '+id+' ');return has(s)?{s:'she',p:'her'}:has(t)?{s:'they',p:'their'}:{s:'he',p:'his'}};
const cap=w=>w[0].toUpperCase()+w.slice(1);
function aboutHTML(k,p){
 const st=(STORY[k]||{})[p.id];
 return `<div id="pstory" class="psx" data-g="${k}" data-p="${p.id}">${st?`<section class="card psec"><h2>About</h2><div class="kvs">${st.map(([h,t])=>`<div class="kv"><h4>${h}</h4><p>${t}</p></div>`).join('')}</div></section>`:''}${p.about.length?`<section class="card psec"><h2>${st?'How '+pron(k,p.id).s+(pron(k,p.id).s==='they'?' play':' plays'):'About'}</h2>${parts(p.about)}</section>`:''}</div>`}
const FORMS={'vanguard:ryuzu':[['ryuzu-child','As a baby'],['ryuzu-kid','As a child']]};
/* The seasons one character is in, for the drop-down on their profile. */
function profVer(p,picked){const V=VERS[game];if(!V||V.byCard)return '';
 const keep=ver,mine=V.list.filter(([v])=>{ver=v;return inVer(p)});ver=keep;if(!mine.length)return '';
 const on=mine.some(x=>x[0]===picked)?picked:'',now=mine.find(x=>x[0]===on);
 const btn=([k,y])=>`<button type="button" class="stab" data-ver="${k}" aria-pressed="${k===on}"><b>${k||'All versions'}</b><small>${y}</small></button>`;
 return `<section class="vbar vdrop one" aria-labelledby="vbar-h"><p id="vbar-h">${p.name}'s profile</p><div class="pick many"><div class="pick-bar"><button type="button" class="pick-now" aria-expanded="false"><span>${on||'All versions'}</span><small>${now?now[1]:mine.length+' to pick from'}</small></button></div><div class="pick-list vlist" role="group" aria-labelledby="vbar-h">${btn(['','Everything together'])}${mine.map(btn).join('')}</div></div></section>`}
/* A character has three views: all versions, one season, and a team profile that shows only their time on that team. */
const teamSeason=c=>{const T=TSEAS[c.t];return T&&ver&&T[ver]?ver:''};
const EVIL=['kai-lj','kenji-lj','rekka-lj','sharlene-lj','jillian-lj'];
const bestSeason=(c,p)=>{const T=TSEAS[c.t];if(!T)return '';const L=Object.keys(T).filter(k=>T[k].some(x=>x[0]===p.id));return [...L].reverse().find(k=>!EVIL.includes(p.id+'-'+(VG.includes(k)?'g':SERA[k])))||L.pop()||''};
/* All versions of a team profile: the person as they grow through their seasons with that team, and no other time. */
const teamGrowth=(c,p)=>{const T=TSEAS[c.t]||{},L=[];for(const k of Object.keys(T)){if(!T[k].some(x=>x[0]===p.id))continue;const src=teamLook(p,k);if(!L.some(x=>x[1]===src))L.push([k,src])}
 return L.length<2?`<div class="pimg big"><img alt="${p.name}" src="${L.length?L[0][1]:teamLook(p,'')}"></div>`:`<div class="growth">${L.map(([n,src])=>`<figure><img src="${src}" alt="${p.name} in ${n}"><figcaption>${n}</figcaption></figure>`).join('')}</div>`};
const teamsOf=id=>((GAMES[game].tabs||{}).Teams||[]).filter(c=>!(c.x&&c.x.h)&&teamMembers(c,'').some(p=>p.id===id));
function profile(id,tc){faces();
 const P=PEOPLE[game],i=P.list.findIndex(p=>p.id===id),p=P.list[i],g=GAMES[game];
 if(!p){app.innerHTML=`<div class="enter"><p class="pback"><a href="#/${game}">&lsaquo; Back to ${g.short||g.name}</a></p><div class="card"><h3>Character not found</h3><p class="muted">That page doesn't exist. Pick someone from the list instead.</p></div></div>`;return}
 setAccent(g.color);syncVer();
 /* A character who is not in the picked version keeps their full page, with a note saying so. */
 const stored=ver;if(tc)ver=teamSeason(tc);
 const tkeys=tc&&!ver&&TSEAS[tc.t]?Object.keys(TSEAS[tc.t]):null;
 const picked=ver,here=tc?true:inVer(p);if(!here)ver='';
 const vnote=tc||!picked||VERS[game].byCard||(here&&(profVer(p,picked)||/^(SEVENS|GO RUSH)/.test(picked)))?'':`<div class="vnote" role="status"><span>${here?`Showing <b>${picked}</b> only.${VERS[game].eras&&ADK[game]&&!((ADK[game]||{})[p.id]||[]).some((_,i)=>isV(adver(p.id,i),picked))?' None of their decks from it are on this site yet.':''}`:`<b>${p.name}</b> is not in ${picked}, so this page shows everything.`}</span><button type="button" class="btn" data-ver="">Show all versions</button></div>`;
 const SS=p.seasons&&(ver||tkeys)&&!VERS[game].byCard?p.seasons.filter(s=>(s.v?[s.v]:(VERS[game].span||{})[s.n]||[sver(s.n,p.id)]).some(v=>ver?v===ver:tkeys.includes(v))&&(s.t||(s.l&&s.l.length)||!charId(p.name)||adeckFor(charId(p.name),s.n).length||sdecks(s).length)):p.seasons,VL=tc?teamMembers(tc,picked):picked&&here?P.list.filter(inVer):P.list,vi=VL.indexOf(p),PB=vbuds(p);
 const cid=charId(p.name),sk=new Set((SS||[]).filter(s=>!cid||!adeckFor(cid,s.n).length).flatMap(s=>sdecks(s)).map(d=>d.id));
 const ds=pdecks(game,p).filter(d=>!sk.has(d.id)&&((VERS[game]||{}).byCard||vdeck(d.id))),prev=VL[(vi+VL.length-1)%VL.length],next=VL[(vi+1)%VL.length];
 const owner=p.partnerOf&&P.list.find(x=>x.id===p.partnerOf);
 const rel=p.rel.map(([rid,lbl])=>[P.list.find(x=>x.id===rid),lbl]).filter(r=>r[0]&&((VERS[game]||{}).byCard||inVer(r[0])));
 setTimeout(foldProfile);
 app.innerHTML=`<div class="enter profile${ver&&!VERS[game]?.byCard?' oneseason':''}"><p class="pback"><a href="${tc?`#/${game}/team/${teamSlug(tc.t)}`:`#/${game}`}">&lsaquo; ${tc?tc.t:'All '+P.tab.toLowerCase()}</a></p>${tc?teamSeasons(tc,picked):profVer(p,picked)}${vnote}
 <section class="phero card">${tc?(picked?`<div class="pimg big"><img alt="${p.name}" src="${teamLook(p,picked)}"></div>`:teamGrowth(tc,p)):growth(p)||`<div class="pimg big">${pthumb(p)}</div>`}<div class="ptext"><p class="eyebrow">${g.short||g.name} · ${tc?tc.t+' profile':P.tab}</p><h1>${pname(p)}</h1>${p.who?`<p class="pwho">${p.who}</p>`:''}${p.d?`<p class="lead">${p.d}${finalTurn(p)}</p>`:''}
 ${(tc?[]:FORMS[game+':'+id]||[]).map(([f,t])=>`<figure class="pform"><img src="images/char/${f}.webp" alt="${p.name}, ${t.toLowerCase()}"><figcaption>${t}</figcaption></figure>`).join(' ')}
  <div class="chips">${[...roleChips(p),seasonSub(p),seasonTeam(p)].filter((c,i,a)=>c&&a.indexOf(c)===i).map(c=>`<span class="chip">${c}</span>`).join('')}</div>
 <div class="pact">${ds.length&&!p.seasons?`<button type="button" class="primary" data-deck="${ds[0].id}">View ${ds[0].name} deck &rsaquo;</button>`:''}${favBtn('c:'+game+':'+p.id,p.name)}${rel.length?`<button type="button" class="btn" data-jump="related">Friends and rivals</button>`:''}${tc?`<a class="btn" href="#/${game}/c/${p.id}">Full profile</a>`:teamsOf(p.id).map(c=>`<a class="btn" href="#/${game}/c/${p.id}/team/${teamSlug(c.t)}">${c.t} profile</a>`).join('')}</div></div></section>
 ${game==='vanguard'&&!owner&&VAVU[p.name]?avuHTML(p):PB.length||owner?`<section class="card psec"><h2>${owner?'Partner':BUDS[p.name]&&PB.length>1?'Buddies':PARTNER[game]}</h2>${owner?ptiles([{href:`#/${game}/c/${owner.id}`,img:owner.x&&owner.x.img,name:owner.name,cap:'Buddy of'}]):''}${PB.length&&game==='buddyfight'?buds(PB.map(n=>[n,Object.keys(BUDS[p.name]||{}).filter(s=>BUDS[p.name][s].includes(n)).join(', ')])):p.partner.length?ptiles(p.partner.map(n=>game==='bakugan'?bkTile(n,p):({name:n,img:game==='bakugan'?iv('images/bk/partner-'+slug(n)+'.webp'):CDIR[game]?shotSrc(game,n):'',card:!!CDIR[game]&&game!=='bakugan'}))):''}${p.deckType?`<p class="muted">Deck type: ${p.deckType}.</p>`:''}</section>`:''}
 ${aboutHTML(game,p)}
 ${SS&&SS.length?`<section class="card psec"><h2>${game==='magic'?'Story':game==='bakugan'?cap(pron(game,p.id).p)+' story':(ver?ver+' ':'')+'Deck(s)'}</h2>${game==='magic'||game==='bakugan'?'':'<p class="muted">'+(ver?'':'What changed in the deck each season.'+(game==='vanguard'?' Where the show has no set ride deck, a deck’s ride line is one card picked for each grade; in the show, the ride changes from fight to fight.':''))+'</p>'}${p.animeIntro?`<p>${p.animeIntro}</p>`:''}${seasons(BUDS[p.name]?SS.map(s=>({...s,b:BUDS[p.name][s.n]})):SS,charId(p.name))}</section>`:''}
 ${(h=>h?`<section class="card psec"><h2>${SS&&SS.length&&game!=='magic'&&game!=='bakugan'?'More Deck(s)':(ver?ver+' ':'')+'Deck(s)'}</h2><p class="muted">Tap a box to open it.</p>${h}</section>`:'')(charId(p.name)?adeckRest(p.id,SS,ver&&VERS[game]?seasonOnly(p.id):null):'')}
 ${game==='bakugan'&&bkOf(p.id).length?`<section class="card psec"><h2>All ${pron(game,p.id).p} Bakugan</h2>${bkOf(p.id).map(([n,L])=>`${n?`<h3 class="adh">${n}</h3>`:""}<ul class="bkl">${L.map(y=>`<li>${y}</li>`).join('')}</ul>`).join('')}</section>`:''}
 ${game==='magic'&&ds.length?`<section class="card psec"><h2>${game==='magic'?'Decks that play this card':p.seasons?'More decks to try':'Decks to try'}</h2><p class="muted">${game==='magic'?'Decks on this site that run a version of this planeswalker.':'Real decks on this site in the same style. They are learning decks, not the exact decks from the show.'}</p><div class="adks">${ds.map(dbBtn).join('')}</div></section>`:''}
 ${rel.length?`<section class="card psec" id="related">${['Allies','Friends','Rivals','Rivals and enemies','Villains'].map(n=>[n,rel.filter(([r,l])=>relGroup(p,r,l)===n)]).filter(x=>x[1].length).map(([n,L])=>`<div class="prelg"><h2>${n}</h2><div class="prel">${L.map(([r,l])=>`<a href="#/${game}/c/${r.id}"><span class="pimg sm">${pthumb(r)}</span><span><b>${pname(r)}</b><small>${l}</small></span></a>`).join('')}</div></div>`).join('')}</section>`:''}
 <nav class="pnav" aria-label="More characters"><a href="#/${game}/c/${prev.id}${tc?'/team/'+teamSlug(tc.t):''}">&lsaquo; ${prev.name}</a><a href="#/${game}/c/${next.id}${tc?'/team/'+teamSlug(tc.t):''}">${next.name} &rsaquo;</a></nav>
 </div>`;
 ver=tc?stored:picked;document.title=p.name+(tc?' · '+tc.t:'')+' · '+g.name+' · Game Synergy';
 loadStory(game)}
/* ---- Section menu: every game's sections sit under the same few choices. A section not listed here falls under Learn, so nothing can go missing. ---- */
const TGROUPS={
 Learn:['Learn','Rules','Dictionary','Attributes','Colors','Card types','Keywords','House Rules','Variants','Formats'],
 Story:['Characters','Planeswalkers','Brawlers','Teams','Generations','History','Lore'],
 Decks:['Decks','Famous Decks','Top Deck','Clans','Nations','Worlds','Gate Cards','Ability Cards','Traps and Gear','Cards'],
 Strategy:['Strategy','Matchups','Combos']};
const TGICON={Learn:'Learn',Story:'Characters',Decks:'Decks',Strategy:'Combos'};
const TGCOLOR={Learn:'#4cc9f0',Story:'#b39cff',Decks:'#ffab57',Strategy:'#4fe0a5'};
const tglabel=g=>g==='Decks'?'Build':g;
// The name on each small button, and a few words on what is inside.
const TINFO={Dictionary:['Dictionary','Every word, basic to advanced'],Learn:['Basics','Start here, level by level'],Rules:['Rules','Setup, the table and your turn'],Attributes:['Attributes','What each element does'],Colors:['Colors','What each color is good at'],'Card types':['Card types','What each kind of card does'],Keywords:['Keywords','Special words on the cards'],'House Rules':['House rules','Rules people add at home'],Variants:['Other versions','Uno Flip, Uno Attack and more'],Formats:['Formats and versions','Other ways the game is played'],
 Characters:['Characters','Heroes, friends, rivals, villains'],Planeswalkers:['Planeswalkers','The faces of Magic'],Brawlers:['Brawlers','Heroes and villains'],Teams:['Teams','Who fights together'],Generations:['Generations','Every era, in order'],History:['History','How the game changed'],Lore:['Lore','The world behind the game'],
 Decks:['Deck Vault','Full decks you can copy'],'Famous Decks':['Famous decks','Decks people still talk about'],'Top Deck':['Deck styles','Find how you like to play'],Clans:['Clans','How each clan plays'],Nations:['Nations','How each nation plays'],Worlds:['Worlds','How each world plays'],'Gate Cards':['Gate Cards','The cards you battle on'],'Ability Cards':['Ability Cards','Boosts and tricks'],'Traps and Gear':['Traps and Gear','Extra power for battle'],Cards:['Card search','Look up any Magic card'],
 Strategy:['Tips','Play smarter'],Matchups:['Matchups','What beats what'],Combos:['Combos','Cards that work together']};
const tgroup=t=>Object.keys(TGROUPS).find(g=>TGROUPS[g].includes(t))||'Learn';
const tgroups=k=>{const T=vtabs(k);return Object.keys(TGROUPS).map(g=>[g,T.filter(t=>tgroup(t)===g).sort((a,b)=>TGROUPS[g].indexOf(a)-TGROUPS[g].indexOf(b))]).filter(x=>x[1].length)};
function menu(){
 const L=tgroups(game),cg=tgroup(tab),sub=(L.find(x=>x[0]===cg)||L[0])[1];
 return `<div class="gmenu" style="--g:${TGCOLOR[cg]}"><div class="tabs gtabs" role="group" aria-label="Sections" style="--n:${L.length}">${L.map(([g])=>`<button type="button" data-group="${g}" aria-pressed="${g===cg}" style="--g:${TGCOLOR[g]}"><i>${tabIcon(TGICON[g])}</i><span>${tglabel(g)}</span></button>`).join('')}</div>
 ${sub.length>1?picker(sub.map(t=>{const[n,h]=TINFO[t]||[t,''];return `<button type="button" data-tab="${t}" aria-pressed="${t===tab}"><i>${tabIcon(t)}</i><span><b>${n}</b>${h?`<small>${h}</small>`:''}</span></button>`}),sub.indexOf(tab),(TINFO[tab]||[tab])[0],`tabs subtabs n${sub.length}`,`role="group" aria-label="${tglabel(cg)}"`):''}</div>`}
const search=()=>`<h2>Look up any Magic card</h2><form id="f"><input id="q" placeholder="Try: Lightning Bolt" aria-label="Card name" autocomplete="off"><button>Search</button></form><div id="out"></div>`;
function page(anim,focusKey){faces();
 syncVer();if(ver&&VERS[game].hideEmpty&&!vtabs(game).includes(tab))tab=vtabs(game)[0];const g=GAMES[game],t=g.tabs[tab];
 /* Search or a quiz sent you to a card from another version: go back to all versions so it can be seen. */
 if(ver&&pendingCard&&Array.isArray(t)&&t.some(c=>strip(c.t)===pendingCard)&&!vcards(t,tab).some(c=>strip(c.t)===pendingCard)){const all={...prefs().ver};delete all[game];GS_PREFS.set({ver:all});ver=''}
 setAccent(g.color);let[sec,cnt]=stats(game);if(ver){sec=vtabs(game).length;cnt=Object.entries(g.tabs).reduce((n,[tn,v])=>n+(Array.isArray(v)?vcards(v,tn).length:v==='people'?PEOPLE[game].list.filter(inVer).length:0),0)}
 app.innerHTML=`<div class="${anim?'enter':''}"><div class="ghead"><div class="gicon">${gameIcon(game,84)}</div><div><h1>${g.name}</h1><p class="muted">${g.blurb}</p><div class="chips"><span class="chip">${sec} sections</span><span class="chip">${cnt} cards</span></div></div></div>${verBar()}<div class="cq-row">${Object.entries(FQ).filter(([k,q])=>q.game===game&&!(ver&&(VERS[game].noquiz||[]).includes(ver))).map(([k,q])=>`<a class="btn cq-top" href="#/${k}">${q.card}\u00a0›</a>`).join('')}<a class="btn cq-top" href="#/ask/${game}">${g.short} Game Coach\u00a0›</a></div>${menu()}
 ${t=='search'?search():t=='words'?dictHTML():t=='people'?people():tab==='Teams'?teamGrid(vcards(t,tab)):(tab==='Generations'?guideHTML():'')+(game==='magic'&&tab==='Combos'&&inV(VERS.magic.cards['Infinite life drain'])?combo():'')+(vgone(tab,t)?verNone(tab):'')+sectioned(tab,tab==='Combos'?byDeck(vcards(t,tab)):vcards(t,tab),TL.includes(tab))+(tab==='Decks'?showDecks():'')}</div>`;
 if(focusKey){const el=[...app.querySelectorAll('[data-group],[data-tab],[data-a]')].find(e=>(e.dataset.group?'g:'+e.dataset.group:e.dataset.tab||e.dataset.a)===focusKey);if(el)el.focus({preventScroll:true})}
 if(t=='people')filterPeople();
 document.title=g.name+' · Game Synergy';
}
/* Teams: a small tile for each, and a profile page of its own, so nobody scrolls through a wall of text. */
const teamSlug=n=>String(n).replace(/<[^>]+>/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const teamFaces=c=>((c.x&&c.x.mem)||[]).map(([id])=>PEOPLE[game].list.find(p=>p.id===id)).filter(p=>p&&p.x&&p.x.img);
/* A team's picture for each season it has one, the same idea as the character pictures. */
/* A team's picture is built from its members' own photos: that season's members and looks, or everyone on All versions. */
const TLOOK={christopher:'images/char/christopher-s2.jpg',lee:'images/char/lee-s2.jpg'};
const GJPG=['leon']; // G series pictures saved as jpg rather than webp
const teamLook=(p,v)=>{if(game==='vanguard'&&TLOOK[p.id])return iv(TLOOK[p.id]);const base=p.img0!==undefined?p.img0:p.x&&p.x.img;if(game!=='vanguard'||!v)return base;const era=VG.includes(v)?'g':SERA[v]||'';return era&&SFACE[era].split(' ').includes(p.id)?iv(`images/char/${p.id}-${era}.${SERA[v]?(SPNG[v]||'').split(' ').includes(p.id)?'png':'jpg':GJPG.includes(p.id)?'jpg':'webp'}`):base};
const teamMembers=(c,v)=>{const T=TSEAS[c.t],ids=v&&T&&T[v]?T[v].map(x=>x[0]):[...new Set([...((c.x&&c.x.mem)||[]).map(x=>x[0]),...Object.values(T||{}).flat().map(x=>x[0])])];return ids.map(id=>((PEOPLE[game]||{}).list||[]).find(x=>x.id===id)).filter(p=>p&&p.x&&p.x.img)};
const teamPic=(c,v)=>{const M=teamMembers(c,v);if(M.length<2)return c.x&&c.x.em?`<img class="tc-em" src="${iv(c.x.em)}" alt="" loading="lazy">`:'';const n=M.length,cols=n===4?2:n<=3?n:Math.ceil(n/Math.ceil(n/4));const rows=Math.ceil(n/cols),w=Math.min(100/cols,100/1.5/rows);return `<span class="tc-em tcollage"><span style="width:${cols*w}%;--cols:${cols}">${M.map(p=>`<img src="${iv(teamLook(p,v||bestSeason(c,p)))}" alt="${p.name}" loading="lazy">`).join('')}</span></span>`};
/* Who was in each Vanguard team in each season, so a team has a page per season like a character does. */
const TSEAS=(()=>{const L=(ids,caps={})=>ids.split(' ').map(i=>[i,caps[i]||'']),all=(names,ids,caps)=>Object.fromEntries(names.split(',').map(n=>[n,L(ids,caps)])),al4={ren:'Leader',tetsu:'Team member who becomes the coach',asaka:'The team’s Assassin'},q4={aichi:'Leader',shin:'Manager'};
 return {'Team Q4':{'Season 1':L('aichi kai misaki kamui shin',{...q4,kai:'First leader'}),'Asia Circuit':L('aichi misaki kamui shin',q4),'G: GIRS Crisis':L('kai kamui misaki'),'G: NEXT':L('aichi kai kamui misaki',q4)},
  'Team Asteroid':{'Season 1':L('ren tetsu asaka kyou',{...al4,kyou:'Fourth place, until Kai wins it'}),'Asia Circuit':L('ren tetsu asaka kai',{...al4,kai:'Back in the fourth place'}),'G: GIRS Crisis':L('ren tetsu asaka kyou',{...al4,kyou:'Back on the team'})},
  'Team Caesar':all('Season 1','kenji gai yuri',{kenji:'Leader'}),
  'Team S.I.T. Genius':all('Asia Circuit,Link Joker','christopher lee ali',{christopher:'Leader'}),
  'Team Dreadnought':all('Asia Circuit,Link Joker,G: GIRS Crisis','leon sharlene jillian',{leon:'Leader'}),
  'Team TRY3':all('G,G: GIRS Crisis,G: Stride Gate','chrono tokoha shion'),
  'Team Striders':all('G: NEXT','chrono kazuma taiyou',{chrono:'Leader'}),
  'Quatre Knights':all('Legion Mate','gaillard raul philip rati',{raul:'Turned on the others'}),
  'Ultra Rare':all('Season 1,Asia Circuit,Link Joker','suiko kourin rekka')}})();
/* Who else calls "Final Turn" (Vanguard wiki list): the seasons they call it in, so a season page only says it when true. */
const FTURN=(()=>{const S1='Season 1',S2='Asia Circuit',S3='Link Joker',S4='Legion Mate',G='G',GC='G: GIRS Crisis',A=' Also calls \'Final Turn\', the phrase Kai introduced.';
 return {ren:[[S1,S3],' Shares Kai\'s habit of calling \'Final Turn\'.'],aichi:[[S1],' Also calls \'Final Turn\', the phrase Kai introduced; in Season 1 it comes with PSYqualia.'],misaki:[[S1],A],gouki:[[S1],A],kyou:[[S1,S2],A],tetsu:[[S1,S3],A],miwa:[[S1,S3],A],morikawa:[[S1],' Also calls \'Final Turn\', the phrase Kai introduced, in the English dub.'],kiriya:[[S1],A],kenji:[[S2],A],leon:[[S2],' Also calls \'Final Turn\', the phrase Kai introduced, while PSYqualia has a hold on Leon.'],naoki:[[S3],A],gaillard:[[S4],A],raul:[[S4],A],shouma:[[G],A],jaime:[[G],A],shion:[[GC],A],tsuneto:[['G: NEXT'],A],tohya:[['overDress'],A]}})();
const finalTurn=p=>{const f=game==='vanguard'&&FTURN[p.id];return f&&(!ver||f[0].includes(ver))?f[1]:''};
/* A single season's profile names only the clan or deck type used in that season, going by that season's decks. */
const seasonSub=p=>{const sub=p.sub||'';if(!ver||!/ · |, later|, once/.test(sub))return sub;const rows=((typeof ADK!=='undefined'&&ADK[game])||{})[p.id]||[],mine=rows.filter((r,i)=>adver(p.id,i)===ver);
 if(game==='vanguard')return [...new Set(mine.map(r=>String(r[0]).split(' · ').pop().replace(/\s*\(.*\)$/,'')))].join(' · ');
 if(new Set(rows.map((r,i)=>String(adver(p.id,i)))).size<2)return sub;const text=mine.map(r=>r[0]+' '+r[1]).join(' ').toLowerCase();return sub.split(' · ').filter(x=>text.includes(x.toLowerCase().split(' ')[0].replace(/s$/,''))).join(' · ')};
/* A single season's profile names only the team that character was on in that season. */
const seasonTeam=p=>{if(game!=='vanguard'||!ver)return p.team;const mine=Object.keys(TSEAS).filter(t=>(TSEAS[t][ver]||[]).some(x=>x[0]===p.id));if(mine.length)return mine.join(', ');const moved=/then/.test(p.team||'')&&Object.keys(TSEAS).some(t=>p.team.includes(t));return moved?'':p.team};
const teamSeasons=(c,p)=>{const V=VERS[game],T=TSEAS[c.t];if(!V||!T)return '';
 const mine=V.list.filter(([v])=>T[v]),on=T[p]?p:'',now=mine.find(x=>x[0]===on);
 const btn=([k,y])=>`<button type="button" class="stab" data-ver="${k}" aria-pressed="${k===on}"><b>${k||'All versions'}</b><small>${y}</small></button>`;
 return `<section class="vbar vdrop one" aria-labelledby="vbar-h"><p id="vbar-h">${c.t}'s profile</p><div class="pick many"><div class="pick-bar"><button type="button" class="pick-now" aria-expanded="false"><span>${on||'All versions'}</span><small>${now?now[1]:mine.length+' to pick from'}</small></button></div><div class="pick-list vlist" role="group" aria-labelledby="vbar-h">${btn(['','Everything together'])}${mine.map(btn).join('')}</div></div></section>`};
function teamGrid(L){
 if(pendingCard){const f=L.find(c=>strip(c.t)===pendingCard);pendingCard=null;if(f)setTimeout(()=>{location.hash='#/'+game+'/team/'+teamSlug(f.t)})}
 return `<div class="tgrid">${L.filter(c=>!(c.x&&c.x.h)).map(c=>`<a class="tcard" href="#/${game}/team/${teamSlug(c.t)}">${teamPic(c,ver&&TSEAS[c.t]&&TSEAS[c.t][ver]?ver:'')}<b>${c.t}</b>${c.g?`<small>${c.g}</small>`:''}${teamMembers(c,'').length<2?`<span class="tc-faces">${teamFaces(c).slice(0,5).map(p=>`<img src="${iv(p.x.img)}" alt="" loading="lazy">`).join('')}</span>`:''}</a>`).join('')}</div>`}
function teamPage(slug){
 const c=(GAMES[game].tabs.Teams||[]).find(x=>teamSlug(x.t)===slug);if(!c){location.hash='#/'+game;return}
 setAccent(GAMES[game].color);document.title=c.t+' · '+GAMES[game].name+' · Game Synergy';
 const parts=String(c.d||'').match(/[^.!?]+[.!?]+(\s|$)/g)||[c.d||''],lead=parts.slice(0,2).join('').trim(),rest=parts.slice(2).join('').trim();
 const T=TSEAS[c.t],one=ver&&T&&T[ver]?ver:'',mem=(one?T[one]:(c.x&&c.x.mem)||[]).map(([id,cap])=>{const p=PEOPLE[game].list.find(x=>x.id===id);return p&&{href:`#/${game}/c/${id}/team/${slug}`,img:teamLook(p,one||bestSeason(c,p)),name:p.name,cap}}).filter(Boolean);
 const fold=(h,body)=>`<section class="card psec"><details class="fold"><summary><h2>${h}</h2></summary>${body}</details></section>`;
 app.innerHTML=`<div class="enter profile tprofile"><button type="button" class="btn tback">‹ All teams</button>${teamSeasons(c,ver)}${ver&&T&&!one?`<div class="vnote" role="status"><span>${c.t} is not listed in <b>${ver}</b>, so this page shows everything.</span></div>`:''}<section class="card thero">${teamPic(c,one)}<h1>${c.t}</h1>${c.g?`<span class="tag">${c.g}</span>`:''}<p>${lead}</p></section>${mem.length?`<section class="card psec"><h2>${one?one+' members':'Members'}</h2>${ptiles(mem)}</section>`:''}${rest&&!one?fold('About the team',`<p>${rest}</p>`):''}${(c.l||[]).length&&!one?fold('More about the team',`<ul class="tfacts">${c.l.map(y=>`<li>${y}</li>`).join('')}</ul>`):''}</div>`;
 app.querySelector('.tback').addEventListener('click',()=>{pendingTab='Teams';location.hash='#/'+game});
 setNav();scrollTo(0,0)}
function route(){
 stop();step=0;const k=location.hash.slice(2),prev=game;
 const pm=k.match(/^([a-z]+)\/c\/([a-z0-9-]+)$/);
 const um=k.match(/^([a-z]+)\/c\/([a-z0-9-]+)\/team\/([a-z0-9-]+)$/);
 if(um&&GAMES[um[1]]&&typeof PEOPLE!=='undefined'&&PEOPLE[um[1]]){game=um[1];tab='Teams';syncVer();const c=(GAMES[game].tabs.Teams||[]).find(x=>teamSlug(x.t)===um[3]);if(c&&PEOPLE[game].list.some(p=>p.id===um[2])){profile(um[2],c);setNav();scrollTo(0,0);return}location.hash='#/'+game+'/c/'+um[2];return}
 const dm=k.match(/^([a-z]+)\/d\/([a-z0-9-]+)$/);
 const tm=k.match(/^([a-z]+)\/team\/([a-z0-9-]+)$/);
 if(tm&&GAMES[tm[1]]&&GAMES[tm[1]].tabs.Teams){game=tm[1];tab='Teams';syncVer();teamPage(tm[2]);return}
 if(pm&&GAMES[pm[1]]&&typeof PEOPLE!=='undefined'&&PEOPLE[pm[1]]){game=pm[1];tab=PEOPLE[game].tab;profile(pm[2])}
 else if(dm&&GAMES[dm[1]]){game=dm[1];const keys=Object.keys(GAMES[game].tabs);tab=keys.includes('Decks')?'Decks':keys[0];page(true);setNav();setTimeout(()=>openDeck(dm[2]));return}
 else if(GAMES[k]){game=k;const keys=Object.keys(GAMES[k].tabs);if(!prev||(prev!==k&&prefs().fresh)||!keys.includes(tab))tab=keys[0];if(pendingTab&&keys.includes(pendingTab))tab=pendingTab;pendingTab=null;page(true)}
 else if(k==='ask'||k.startsWith('ask/')){const g=k.slice(4);game=GAMES[g]?g:'';tab=undefined;askPage(game)}
 else if(k==='quiz'){game='';tab=undefined;quizPage()}
 else if(Object.hasOwn(FQ,k)){game=FQ[k].game;tab=undefined;findPage(k)}
 else if(k==='calc'){game='';tab=undefined;calcPage()}
 else if(['account','privacy','terms','credits','settings'].includes(k.split('/')[0])){game='';tab=undefined;app.textContent='';setAccent(ALLC);dispatchEvent(new CustomEvent('gs-page',{detail:k}))}
 else{game='';tab=undefined;home()}
 setNav();scrollTo(0,0);
}
app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('pick-now')){const w=b.closest('.pick'),open=w.classList.toggle('open');b.setAttribute('aria-expanded',String(open));const cur=open&&w.querySelector('[aria-pressed=true],[aria-selected=true]');if(cur){const l=cur.parentElement;l.scrollTop+=cur.getBoundingClientRect().top-l.getBoundingClientRect().top-8}return}
 if(b.dataset.step){const inBar=!!b.closest('.vbar'),L=[...b.closest('.pick').querySelector('.pick-list').children].filter(x=>!x.hidden),i=L.findIndex(x=>x.matches('[aria-pressed=true],[aria-selected=true]'));L[(i+ +b.dataset.step+L.length)%L.length].click();if(!b.isConnected){const n=app.querySelector(`${inBar?'.vbar':'.gmenu'} [data-step="${b.dataset.step}"]`);if(n)n.focus({preventScroll:true})}return}
 if(b.dataset.ver!==undefined){const v=b.dataset.ver;pickVer(v);const n=[...app.querySelectorAll('.vbar [data-ver]')].find(x=>x.dataset.ver===v),t=n&&n.offsetParent?n:app.querySelector('.vbar .pick-now')||app.querySelector('h1');if(t)t.focus({preventScroll:true});return}
 if(b.dataset.ps){pickSection(b);return}
 if(b.classList.contains('stab')){const card=b.closest('.card'),j=b.dataset.st;card.querySelectorAll('.stab').forEach(t=>t.setAttribute('aria-selected',String(t===b)));card.querySelectorAll('.spanel').forEach(p=>{p.hidden=p.dataset.sp!==j});paintPick(b);linkDecks();return}
 if(b.dataset.deck){openDeck(b.dataset.deck);return}
 if(b.dataset.vid){playVid(b);return}
 if(b.dataset.shot){showShot(b);return}
 if(b.dataset.adeck){openAdeck(b.dataset.adeck);return}
 if(b.dataset.jump){const t=document.getElementById(b.dataset.jump);if(t)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});return}
 if(b.dataset.group){const L=tgroups(game).find(x=>x[0]===b.dataset.group);stop();step=0;if(tgroup(tab)!==b.dataset.group)tab=L[1][0];page(true,'g:'+b.dataset.group);return}
 if(b.dataset.tab){stop();step=0;tab=b.dataset.tab;page(true,tab);return}
 const a=b.dataset.a,n=COMBO.steps.length;if(!a)return;
 if(a=='next'){stop();step=(step+1)%n}
 if(a=='back'){stop();step=Math.max(0,step-1)}
 if(a=='play'){if(timer)stop();else{if(step==n-1)step=0;timer=setInterval(()=>{if(step<n-1)step++;else stop();paintCombo()},1800)}}
 paintCombo();
});
app.addEventListener('change',e=>{const t=e.target;if(t.id==='pshow'){pf=t.value;filterPeople()}else if(t.id==='pgen'){pgen=t.value;document.getElementById('pbody').innerHTML=pbody();document.getElementById('pshow').innerHTML=pshow();filterPeople()}});
app.addEventListener('input',e=>{if(e.target.id==='pq'){pq=e.target.value;filterPeople()}});
app.addEventListener('keydown',e=>{
 if(!['ArrowRight','ArrowLeft'].includes(e.key)||!e.target.closest('.tabs'))return;
 const bs=[...e.target.closest('.tabs').querySelectorAll('button')],i=bs.indexOf(e.target.closest('button'));if(i<0)return;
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
// Top of the home page: greet by name, or offer to add one. Same saved name as in Settings.
function greet(){
 const box=document.getElementById('greet');if(!box||box.querySelector('form'))return;
 const full=(prefs().name||(window.GS_USER&&window.GS_USER.name)||'').trim(),n=full.split(' ')[0];box.textContent='';
 if(n){const t=document.createElement('p');t.className='hello grad';t.textContent='Welcome back, '+n;box.append(t);return}
 const b=document.createElement('button');b.type='button';b.className='linkbtn';b.textContent='Add your name';
 b.addEventListener('click',()=>{
  const f=document.createElement('form'),i=document.createElement('input'),go=document.createElement('button'),no=document.createElement('button');
  i.maxLength=40;i.placeholder='Your name';i.autocomplete='given-name';i.setAttribute('aria-label','Your name');
  go.className='btn';go.textContent='Save';no.type='button';no.className='btn';no.textContent='Cancel';
  const done=()=>{box.textContent='';greet()};
  f.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();window.GS_PREFS.set({name:i.value.trim()});done()});
  no.addEventListener('click',done);f.append(i,go,no);box.textContent='';box.append(f);i.focus()});
 box.append(b)}
addEventListener('gs-auth',greet);
try{if(!location.hash.slice(2)&&prefs().start&&GAMES[prefs().start])location.replace('#/'+prefs().start)}catch{}
const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
addEventListener('hashchange',route);
// The Game Coach page uses lists defined further down, so it draws once this file has finished loading.
location.hash.startsWith('#/ask')?queueMicrotask(route):route();

/* ---- Search and Help windows (top bar) ---- */
const GS_GO=(k,t,c,v)=>{if(v)GS_PREFS.set({ver:{...prefs().ver,[k]:v}});pendingTab=t||null;pendingCard=c||null;if(location.hash==='#/'+k)route();else location.hash='#/'+k};
function openOverlay(){
 const opener=document.activeElement,ov=document.createElement('div');ov.className='overlay';
 const box=document.createElement('div');box.className='dialog wide';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
 const x=document.createElement('button');x.type='button';x.className='x';x.setAttribute('aria-label','Close');x.textContent='\u00d7';
 box.append(x);ov.append(box);document.body.append(ov);document.body.classList.add('noscroll');
 const key=e=>{if(e.key==='Escape'&&ov===[...document.querySelectorAll('.overlay')].pop()){e.preventDefault();e.stopPropagation();close()}};
 const close=()=>{ov.remove();if(!document.querySelector('.overlay'))document.body.classList.remove('noscroll');removeEventListener('keydown',key,true);if(opener&&opener.isConnected)opener.focus()};
 addEventListener('keydown',key,true);x.addEventListener('click',close);ov.addEventListener('mousedown',e=>{if(e.target===ov)close()});
 return{box,close}}
const strip=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&[a-z#0-9]+;/gi,' ');
let SIDX=null;
function searchIndex(){
 if(SIDX)return SIDX;const out=[];
 for(const k in GAMES){const g=GAMES[k];out.push({k,title:g.name,where:'Game',text:g.blurb});
  /* Cards that only show once a version is picked: opening one picks it. */
  const VX=(VERS[k]||{}).extra||{};for(const v in VX)for(const tn in VX[v])for(const c of VX[v][tn])if(tn!=='Learn'&&c.t!=='More guides')out.push({k,tab:tn,ver:v,title:strip(c.t),where:g.short+' \u203a '+v+' \u203a '+tn,text:strip((c.d||'')+' '+(c.l||[]).join(' '))});
  for(const tn in g.tabs){out.push({k,tab:tn,title:tn,where:g.short||g.name,text:''});const v=g.tabs[tn];
   if(v==='people'&&typeof PEOPLE!=='undefined'&&PEOPLE[k]){const P=PEOPLE[k];for(const c of [...P.intro,...P.notes])out.push({k,tab:tn,title:strip(c.t),where:(g.short||g.name)+' \u203a '+tn,text:strip((c.d||'')+' '+(c.l||[]).join(' '))});
    for(const p of P.list)out.push({href:'#/'+k+'/c/'+p.id,k,title:p.name,where:(g.short||g.name)+' \u203a '+tn+' \u203a Profile',text:strip([p.nick,p.who,p.d,p.sub,p.team,p.partner.join(' '),p.about.join(' '),p.animeIntro,(p.seasons||[]).map(s=>s.n+' '+(s.t||'')+' '+(s.l||[]).join(' ')).join(' ')].join(' '))})}
   if(Array.isArray(v))for(const c of v)out.push({k,tab:tn,title:strip(c.t),where:(g.short||g.name)+' \u203a '+tn,text:strip((c.d||'')+' '+(c.l||[]).join(' ')+' '+(c.s||[]).map(s=>s.n+' '+(s.t||'')+' '+(s.l||[]).join(' ')).join(' '))})}}
 for(const k in BASICS)for(const[t,d]of dictWords(k))out.push({href:'#/word/'+k+'/'+encodeURIComponent(t),k,title:t,where:(GAMES[k].short||GAMES[k].name)+' \u203a What it means',text:d});
 for(const [h,t,d] of [['#/settings','Settings','Appearance, games, account and sync, backups'],['#/settings/appearance','Light and dark mode, colors, text size','Settings \u203a Appearance'],...Object.entries(FQ).map(([k,q])=>['#/'+k,q.title,GAMES[q.game].short+' quiz: '+q.card]),['#/calc','Battle calculator','Who wins a fight: power, ATK, G-Power and Uno scoring'],['#/ask','Game Coach','Describe a situation and find the rule'],['#/quiz',"Guess the Character",'Picture quiz: name the character from a close-up or a blur'],['#/privacy','Privacy Policy','What Game Synergy keeps and why'],['#/terms','Terms of Use','The rules for using the site']])out.push({href:h,title:t,where:'Page',text:d});
 return SIDX=out}
function runSearch(q){
 const w=q.toLowerCase().split(/\s+/).filter(Boolean);if(!w.length)return[];
 const res=[];for(const e of searchIndex()){const ti=e.title.toLowerCase(),tx=e.text.toLowerCase(),wh=e.where.toLowerCase();
  if(!w.every(x=>ti.includes(x)||tx.includes(x)||wh.includes(x)))continue;
  let s=0;if(ti.includes(q.toLowerCase()))s+=10;for(const x of w){if(ti.includes(x))s+=4;if(wh.includes(x))s+=1;if(tx.includes(x))s+=1}res.push({e,s})}
 return res.sort((a,b)=>b.s-a.s).slice(0,24).map(r=>r.e)}
function hl(text,words){
 const f=document.createDocumentFragment();if(!words.length){f.append(text);return f}
 const re=new RegExp('('+words.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','ig');
 text.split(re).forEach((p,i)=>{if(i%2)f.append(el('mark','',p));else if(p)f.append(p)});return f}
function openSearch(){
 if(document.querySelector('.overlay:not([hidden])'))return;
 const{box,close}=openOverlay();
 const h2=el('h2','','Search');h2.id='gs-search-h';box.setAttribute('aria-labelledby','gs-search-h');
 const inp=el('input');inp.type='search';inp.placeholder='Search games, rules, decks\u2026';inp.setAttribute('aria-label','Search Game Synergy');inp.autocomplete='off';
 const list=el('ul','results');list.setAttribute('aria-live','polite');list.style.listStyle='none';
 const go=e=>{close();if(e.href)location.hash=e.href;else GS_GO(e.k,e.tab,e.title,e.ver)};
 const row=(e,words)=>{const li=el('li'),b=el('button','res');b.type='button';
  const t=el('strong');t.append(hl(e.title,words));const wh=el('span','where',e.where);b.append(t,wh);
  if(e.text&&words.length){const i=Math.max(0,e.text.toLowerCase().indexOf(words[0])-30);const sn=el('span','snip');sn.append((i?'\u2026':'')+'');sn.append(hl(e.text.slice(i,i+140),words));b.append(sn)}
  else if(e.text&&!words.length){b.append(el('span','snip',e.text))}
  b.addEventListener('click',()=>/^#\/word\//.test(e.href||'')?showWord(e.href):go(e));li.append(b);return li};
 const paint=()=>{const q=inp.value.trim(),words=q.toLowerCase().split(/\s+/).filter(Boolean);list.textContent='';
  if(!q){list.append(el('li','mut','Jump to a game, or start typing.'));for(const k of Object.keys(GAMES))list.append(row({k,title:GAMES[k].name,where:'Game',text:GAMES[k].blurb},[]));return}
  const r=runSearch(q);if(!r.length){list.append(el('li','mut','Nothing found. Try a shorter word, like "combo" or "deck".'));return}
  r.forEach(e=>list.append(row(e,words)))};
 inp.addEventListener('input',paint);
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){const f=list.querySelector('.res');if(f){e.preventDefault();f.click()}}else if(e.key==='ArrowDown'){const f=list.querySelector('.res');if(f){e.preventDefault();f.focus()}}});
 list.addEventListener('keydown',e=>{if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;const bs=[...list.querySelectorAll('.res')],i=bs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();if(e.key==='ArrowUp'&&i===0)inp.focus();else bs[Math.min(bs.length-1,Math.max(0,i+(e.key==='ArrowDown'?1:-1)))].focus()});
 box.append(h2,inp,list);paint();inp.focus()}
/* ---- Game Coach (searches this site's own rules, no outside service) ---- */
const ASK_EX={'':['how do I win','mulligan','what is a chain'],onepiece:['my leader is being attacked','trigger','where should my don go'],magic:['the stack','mulligan','commander damage'],vanguard:['how do I guard','trigger check','ride deck'],uno:['draw four','say uno','stacking'],yugioh:['chain','tribute summon','spell speed'],buddyfight:['size limit','buddy call','link attack'],bakugan:['gate card','double stand','how do I win']};
const ASK_STOP=new Set('a an the i my me you your yours is are was were be been am do does did done can could would should will to of in on at for from with and or but if then when what whats why how it its this that these those they them their there here just got get gets have has had into out up down not no so as by about after before again also than too very really only some any'.split(' '));
function askFind(q,gk){
 const raw=q.toLowerCase().replace(/[^a-z0-9\s'+-]/g,' ').split(/\s+/).filter(x=>x.length>1&&!ASK_STOP.has(x));
 const words=[...new Set(raw)];if(!words.length)return{words:[],res:[]};
 const stem=w=>w.length>4?w.replace(/(ing|ed|es|s)$/,''):w;
 const forms=words.map(w=>[...new Set([w,stem(w)])]);
 const res=[];
 for(const e of searchIndex()){
  if(e.href||(!e.text&&e.tab))continue;if(gk&&e.k!==gk)continue;
  const ti=e.title.toLowerCase(),tx=e.text.toLowerCase(),wh=(e.tab||'').toLowerCase();
  let s=0,hit=0;
  for(const fs of forms){let h=0;for(const f of fs){if(ti.includes(f))h=Math.max(h,5);if(wh.includes(f))h=Math.max(h,2);if(tx.includes(f))h=Math.max(h,1)}if(h){hit++;s+=h}}
  if(!hit)continue;
  s+=hit*2;if(/^(Rules|Learn|Card types|Attributes)$/.test(e.tab||''))s+=1.5;
  res.push({e,s})}
 res.sort((a,b)=>b.s-a.s);
 return{words:forms.flat(),res:res.slice(0,5).map(r=>r.e)}}
/* #/ask lists the coaches; #/ask/<game> is that game's own coach. */
function askPage(sel){
 const name=sel?GAMES[sel].short+' Game Coach':'Game Coach';
 setAccent(sel?GAMES[sel].color:ALLC);document.title=name+' · Game Synergy';
 app.textContent='';
 const wrap=el('div','enter ask');
 wrap.innerHTML=`<section class="hero"><p class="eyebrow">Help during a game</p><h1 class="grad">${name}</h1><p class="muted lead">${sel?'Say what is happening or type a word you do not know.':'Every game has its own coach. Pick yours.'}</p></section>`;
 if(!sel){const list=el('div','card'),g=el('div','ask-g');
  Object.keys(GAMES).forEach(k=>{const b=el('button');b.type='button';b.style.setProperty('--c',GAMES[k].color);b.innerHTML=gameIcon(k,22);b.append(el('span','',GAMES[k].short+' coach'));b.addEventListener('click',()=>{location.hash='#/ask/'+k});g.append(b)});
  list.append(g);wrap.append(list);app.append(wrap);setNav();return}
 const card=el('div','card'),all=el('button','btn ask-all','‹ All coaches');all.type='button';all.addEventListener('click',()=>{location.hash='#/ask'});
 const ex=el('div','ask-ex'),out=el('div','ask-res'),sits=el('div','ask-sits');out.setAttribute('aria-live','polite');
 const lab=el('label','ask-l','What is going on?');lab.htmlFor='ask-q';
 const ta=el('textarea');ta.id='ask-q';ta.rows=3;ta.placeholder='For example: '+(ASK_EX[sel]||ASK_EX[''])[0];
 const row=el('div','ask-row'),go=el('button','btn primary','Ask the coach');go.type='button';
 row.append(go,el('span','muted','Answers come from this site’s guides. At a tournament, the judge decides.'));
 const paintEx=()=>{ex.textContent='';(ASK_EX[sel]||ASK_EX['']).forEach(t=>{const b=el('button','',t);b.type='button';b.addEventListener('click',()=>{ta.value=t;run()});ex.append(b)})};
 const sitCard=x=>{const c=el('div','card coach-sit'),l=el('ul');x.points.forEach(t=>l.append(el('li','',t)));c.append(el('span','tag',GAMES[x.g].short),el('h3','',x.title),el('h4','','What you can do'),l);return c};
 const paintSits=()=>{sits.textContent='';sits.append(el('p','muted','Or pick your situation:'));SITUATIONS[sel].forEach(([title,,points])=>{const b=el('button','',title);b.type='button';b.addEventListener('click',()=>{ta.value=title;out.textContent='';out.append(sitCard({g:sel,title,points}));out.scrollIntoView({block:'nearest'})});sits.append(b)})};
 function run(){
  const q=ta.value.trim();out.textContent='';
  if(!q){out.append(el('p','muted','Type what is going on first, or tap an example.'));ta.focus();return}
  const r=askFind(q,sel),sit=coachSituations(q,sel),words=coachWords(q,sel);
  sit.forEach(x=>out.append(sitCard(x)));
  if(words.length){const c=el('div','card coach-words'),d=el('dl');words.forEach(x=>{const w=el('div');w.append(el('dt','',x.word),el('dd','',x.meaning));d.append(w)});c.append(el('h3','','What it means'),d);out.append(c)}
  if(!r.res.length){if(sit.length||words.length)return;const c=el('div','card');c.append(el('p','','Nothing on this site matched those words. Try fewer or simpler words, like the name of a rule or card.'));out.append(c);return}
  out.append(el('h2','',r.res.length===1?'Related page':'Related pages'));
  r.res.forEach(e=>{const c=el('div','card'),t=el('span','tag',e.where);c.append(t,el('h3','',e.title));
   const lo=e.text.toLowerCase();let idx=-1;for(const w of r.words){const i=lo.indexOf(w);if(i>=0&&(idx<0||i<idx))idx=i}
   const st=Math.max(0,idx-40);c.append(el('p','muted',(st?'…':'')+e.text.slice(st,st+200)+(e.text.length>st+200?'…':'')));
   const b=el('button','btn','Open this');b.type='button';b.addEventListener('click',()=>GS_GO(e.k,e.tab,e.title,e.ver));c.append(b);out.append(c)});
  out.append(el('p','muted','Not what you needed? Try other words, or open the Rules tab of your game.'))}
 go.addEventListener('click',run);
 ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();run()}});
 paintEx();paintSits();card.append(lab,ta,row,ex,sits);wrap.append(all,card,out);app.append(wrap);setNav();
}
function openHelp(){
 if(document.querySelector('.overlay:not([hidden])'))return;
 const{box}=openOverlay();box.classList.add('help');
 const h2=el('h2','','Help');h2.id='gs-help-h';box.setAttribute('aria-labelledby','gs-help-h');
 const sec=(t,...c)=>{const d=el('div');d.append(el('h3','',t));c.forEach(x=>d.append(x));return d};
 const p=(...parts)=>{const e=el('p');parts.forEach(x=>e.append(x));return e};
 const a=(href,t)=>{const e=el('a','',t);e.href=href;e.addEventListener('click',()=>box.querySelector('.x').click());return e};
 // Choose whose walkthrough to see (the page you are on is picked for you), then start it.
 const WALKS=[['','The whole site'],['vanguard','Vanguard'],['yugioh','Yu-Gi-Oh!'],['magic','Magic'],['buddyfight','Buddyfight'],['bakugan','Bakugan'],['uno','Uno'],['onepiece','One Piece']];
 let at=Math.max(0,WALKS.findIndex(w=>w[0]===(location.hash.split('/')[1]||'')));
 const row=el('div','help-walk');
 row.innerHTML=picker(WALKS.map(([,n],k)=>`<button type="button" class="stab" data-walk="${k}" aria-pressed="${k===at}">${n} walkthrough</button>`),at,WALKS[at][1]+' walkthrough','walks','role="group" aria-label="Pick a walkthrough"');
 const ac=el('button','slant help-ac','Open the Academy');ac.type='button';ac.addEventListener('click',()=>{const g=location.hash.split('/')[1]||'';box.querySelector('.x').click();startAcademy(g)});
 const choose=k=>{at=(k+WALKS.length)%WALKS.length;const L=[...row.querySelectorAll('[data-walk]')];L.forEach((x,n)=>x.setAttribute('aria-pressed',String(n===at)));paintPick(L[at])};
 row.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('pick-now'))return b.setAttribute('aria-expanded',String(b.closest('.pick').classList.toggle('open')));
  if(b.dataset.step)return choose(at+ +b.dataset.step);
  /* Picking a walkthrough starts it. */
  if(b.dataset.walk!==undefined){choose(+b.dataset.walk);const g=WALKS[at][0];box.querySelector('.x').click();if((location.hash.split('/')[1]||'')!==g)location.hash='#/'+g;setTimeout(startTour,800)}});
 /* The coach for the game you are looking at, or the list of coaches. */
 const parts=location.hash.split('/'),cg=parts[1]==='ask'?parts[2]:parts[1],cgame=GAMES[cg]?cg:'';
 const coach=el('button','slant help-coach',cgame?GAMES[cgame].short+' Game Coach':'All Game Coaches');coach.type='button';coach.addEventListener('click',()=>{box.querySelector('.x').click();location.hash='#/ask'+(cgame?'/'+cgame:'')});
 const rules=el('p','help-rules','Stuck in a game? Game Coach has answers.');
 const foot=el('p');foot.append(el('span','mut','Game Synergy is fan-made and not affiliated with the game companies. '),a('#/privacy','Privacy Policy'),' \u00b7 ',a('#/terms','Terms of Use'));
 box.append(h2,el('h3','','Walkthroughs'),row,ac,coach,rules,foot);
 box.querySelector('.x').focus()}
{const s=document.getElementById('tb-search'),q=document.getElementById('tb-help');
 s.addEventListener('click',openSearch);q.addEventListener('click',openHelp);
 addEventListener('keydown',e=>{const t=e.target,typing=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  if((e.key==='/'&&!typing&&!e.metaKey&&!e.ctrlKey&&!e.altKey)||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();openSearch()}})}

/* ---------- Deck viewer ---------- */
const ygoImg=n=>shotSrc('yugioh',n),bfImg=n=>shotSrc('buddyfight',n),vgImg=n=>shotSrc('vanguard',n);
const FRAMES={normal:'#c9a95a',effect:'#b8693a',ritual:'#4a78b4',fusion:'#7a3fa0',synchro:'#d8d8d8',xyz:'#2a2a33',link:'#1a5fa0',spell:'#1d9e74',trap:'#a5307f',token:'#8a8a8a',skill:'#6b6bb5',normal_pendulum:'#b58a3c',effect_pendulum:'#9a6a3a',ritual_pendulum:'#4a78b4',fusion_pendulum:'#7a3fa0',synchro_pendulum:'#9aa6b0',xyz_pendulum:'#2f3040'};
function tileFrame(g,d,info,meta){
 if(g==='yugioh')return FRAMES[info&&info[3]&&info[3].c]||'#6b7280';
 if(g==='vanguard'||g==='buddyfight')return d.color||'#6b7280';return '#6b7280'}
/* ---- Deck stats: what the deck is made of, and how often you open with its key cards ---- */
function deckStats(g,d,SIDE){
 const main=d.groups.filter(x=>!SIDE.includes(x[0])),N=main.reduce((a,x)=>a+x[1].reduce((y,c)=>y+c[0],0),0);
 const HS={magic:7,yugioh:5,vanguard:5,buddyfight:6}[g]||7;
 const sec=el('section','dv-stats');sec.append(el('h3',null,'Deck stats'));
 const bars=(title,rows,note)=>{const w=el('div','ds-block');w.append(el('h4',null,title));const mx=Math.max(1,...rows.map(r=>r[1]));
  rows.forEach(([lbl,v])=>{const r=el('div','ds-row');r.append(el('span','ds-l',lbl));const t=el('span','ds-t');const f=el('span','ds-f');f.style.width=Math.round(v/mx*100)+'%';t.append(f);r.append(t,el('span','ds-v',String(v)));w.append(r)});
  if(note)w.append(el('p','muted ds-note',note));sec.append(w)};
 const cards=main.flatMap(x=>x[1].map(c=>({n:c[0],name:c[1],m:c[2]||{},gn:x[0]})));
 const count=f=>cards.filter(f).reduce((a,c)=>a+c.n,0);
 if(g==='vanguard'){
  bars('Cards by grade',[0,1,2,3].map(k=>['Grade '+k,count(c=>c.m.g===k)]),'Grade 3s are your strongest units. Most decks run about 8.');
  const T=['Critical','Draw','Heal','Stand','Front'];const tr=T.map(t=>[t,count(c=>c.m.t===t)]).filter(r=>r[1]);
  if(tr.length)bars('Triggers',tr,'A deck has exactly 16 triggers, with no more than 4 Heal.');
 }else if(g==='buddyfight'){
  bars('Cards by size',[0,1,2,3].map(k=>['Size '+k,count(c=>c.m.s===k)]),'Your field can hold a total size of 3 at once.');
  bars('Card types',['Monster','Item','Spell','Impact'].map(t=>[t+'s',count(c=>c.m.t===t)]).filter(r=>r[1]));
 }else{
  bars('Cards by type',main.map(x=>[x[0],x[1].reduce((y,c)=>y+c[0],0)]));
 }
 const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
 const p=k=>1-C(N-k,HS)/C(N,HS);
 const kn=d.key&&d.key.length?d.key:(main.find(x=>x[0]==='Grade 3')||[0,[]])[1].map(c=>c[1]);
 const key=kn.map(nm=>[nm,count(c=>c.name===nm)]).filter(r=>r[1]);
 if(key.length&&N>=HS){const w=el('div','ds-block');w.append(el('h4',null,'Opening hand odds'));
  key.forEach(([nm,k])=>{const r=el('div','ds-row');r.append(el('span','ds-l',nm));const t=el('span','ds-t');const f=el('span','ds-f');const pc=Math.round(p(k)*100);f.style.width=pc+'%';t.append(f);r.append(t,el('span','ds-v',pc+'%'));w.append(r)});
  w.append(el('p','muted ds-note','The chance of drawing at least one copy in your first '+HS+' cards, from '+N+' in the deck. Press Test hand to try it yourself.'));sec.append(w)}
 return sec}
function openDeck(id){
 const g=game,d=typeof id==='object'?id:((typeof DECKS!=='undefined'&&DECKS[g])||[]).find(x=>x.id===id);if(!d)return;
 const{box}=openOverlay();box.classList.add('deck');
 const names=d.groups.flatMap(x=>x[1].map(c=>c[1]));
 const SIDE=['Extra Deck','Ride deck','Commander','Flag and buddy'],sideG=d.groups.filter(x=>SIDE.includes(x[0]));
 const total=d.groups.filter(x=>!SIDE.includes(x[0])).reduce((a,x)=>a+x[1].reduce((y,c)=>y+c[0],0),0);
 const extra=sideG.reduce((a,x)=>a+x[1].reduce((y,c)=>y+c[0],0),0),sideLbl=sideG.length&&(sideG[0][0]==='Ride deck'?'ride':sideG[0][0]==='Commander'?'Commander':'Extra');
 const diff=new Set(names).size;
 const head=el('div','dv-head');head.append(el('h2',null,d.name));
 const chips=el('div','chips');[d.tag,total+(d.anime?' cards seen':' cards')+(extra?' + '+(sideG[0][0]==='Flag and buddy'?'Flag and buddy':extra+' '+sideLbl):''),diff+' different'].forEach(t=>chips.append(el('span','chip',t)));head.append(chips);
 const cp=el('button','btn dv-copy','Copy list');cp.type='button';
 cp.addEventListener('click',async()=>{const txt=d.groups.map(x=>x[0]+'\n'+x[1].map(c=>c[0]+' '+c[1]).join('\n')).join('\n\n');try{await navigator.clipboard.writeText(txt);cp.textContent='Copied';}catch{cp.textContent='Could not copy'}setTimeout(()=>cp.textContent='Copy list',1800)});
 const tbtn=el('button','btn dv-copy','Test hand');tbtn.type='button';tbtn.setAttribute('aria-expanded','false');const sbtn=el('button','btn dv-copy','Deck stats');sbtn.type='button';sbtn.setAttribute('aria-expanded','false');if(d.anime){head.append(cp);if(g==='vanguard'||d.groups.some(x=>x[1].some(c=>c[2]&&c[2].w)||d.eps)){const what=g==='vanguard'?'dates':'episodes';const wb=el('button','btn dv-copy','Show '+what);wb.type='button';wb.setAttribute('aria-pressed','false');wb.addEventListener('click',()=>{const on=box.classList.toggle('dates');if(on&&g==='vanguard')vgRel().then(()=>box.querySelectorAll('.ct-e[data-rel]').forEach(e=>{const m=e.dataset.w||VGRELM[e.dataset.rel];e.textContent=m?epShort(m):'No date yet'}));wb.setAttribute('aria-pressed',String(on));wb.textContent=(on?'Hide ':'Show ')+what});head.append(wb)}}else{head.append(cp,tbtn,sbtn);const fv=document.createElement('span');fv.innerHTML=favBtn('d:'+g+':'+d.id,d.name);head.append(fv.firstElementChild)}{const acts=el('div','dv-acts');acts.append(...[...head.children].filter(x=>x.tagName==='BUTTON'));head.append(acts)}box.append(head);
 const stats=deckStats(g,d,SIDE);stats.hidden=true;box.append(stats);sbtn.addEventListener('click',()=>{const open=stats.hidden;stats.hidden=!open;sbtn.setAttribute('aria-expanded',String(open));sbtn.textContent=open?'Hide stats':'Deck stats'});
 box.append(el('p','dv-tap','Tap any card to read it'));
 {const rl=rideOf(g,d);if(rl)box.append(rideStrip(rl,{g,meta:Object.fromEntries(d.groups.flatMap(x=>x[1].map(c=>[c[1],{c:c[0],n:c[2]&&c[2].n,w:c[2]&&c[2].w}]))),anime:d.anime,ser:d.ser}))}
 {const n=new Set(names),m=((GAMES[g].tabs||{}).Combos||[]).filter(x=>comboIn(x,n));if(m.length){const s=el('details','fold dv-combos');s.innerHTML='<summary>Combos in this deck ('+m.length+')</summary>'+cards(m);box.append(s)}}if(d.anime&&d.eps&&g!=='vanguard')box.append(el('p','muted dv-epnote','Ep = the episodes of '+SERN[d.ser]+' where they played it, earliest first.'));const metas={};d.groups.forEach(x=>x[1].forEach(c=>metas[c[1]]={c:c[0],n:c[2]&&c[2].n,w:c[2]&&c[2].w}));
 const status=el('p','dv-status muted');status.setAttribute('role','status');box.append(status);
 const test=el('section','dv-test');test.hidden=true;box.append(test);
 const tiles=[];
 d.groups.forEach(([gn,list])=>{
  const sec=el('section','dv-group');const n=list.reduce((a,c)=>a+c[0],0);
  const gh=el('h3',null,gn);gh.append(el('small',null,n+(n===1?' card':' cards')));sec.append(gh);
  const grid=el('div','dv-grid');
  list.forEach(([cnt,name,meta])=>{
   const b=el('button','ctile');b.type='button';b.dataset.name=name;b.title=name;b.setAttribute('aria-label',cnt+' copies of '+name);
   b.style.setProperty('--fc',tileFrame(g,d,null,meta));
   const art=el('span','ct-art');
   if(g==='vanguard'){art.append(el('span','ct-g','G'+meta.g));if(meta.p)art.append(el('span','ct-p',String(meta.p)));const im=el('img');im.alt='';im.loading='lazy';im.src=vgImg(name);im.addEventListener('load',()=>b.classList.add('has-img'));im.addEventListener('error',()=>im.remove());art.append(im)}
   if(g==='buddyfight'){art.append(el('span','ct-g',(meta.t||'?')[0]));if(meta.p)art.append(el('span','ct-p',String(meta.p)));const im=el('img');im.alt='';im.loading='lazy';im.src=bfImg(name);im.addEventListener('load',()=>b.classList.add('has-img'));im.addEventListener('error',()=>im.remove());art.append(im)}
   b.append(art,el('span','ct-n',name),el('span','ct-c','×'+cnt));if(d.anime&&g==='vanguard'){const e=el('span','ct-e out');e.dataset.rel=name;if(typeof meta.w==='string')e.dataset.w=meta.w;b.append(e)}else if(d.anime){const ws=epShort(meta.w);if(ws||d.eps)b.append(el('span','ct-e'+(Array.isArray(meta.w)?'':' out'),ws||'Not recorded'))}
   b.addEventListener('click',()=>openCard(name,names,{g,meta:metas,anime:d.anime,ser:d.ser}));grid.append(b);tiles.push({b,name,art})});
  sec.append(grid);box.append(sec)});
 if(d.note)box.append(el('p','muted cr',d.note));
 /* ---- Test hand: shuffle the main deck, draw an opening hand, mulligan, draw turn by turn ---- */
 const HS={magic:7,yugioh:5,vanguard:5,buddyfight:6}[g]||7;
 const pool=[];d.groups.filter(x=>!SIDE.includes(x[0])).forEach(([gn,list])=>list.forEach(([cnt,name,meta])=>{for(let i=0;i<cnt;i++)pool.push({name,gn})}));
 let lib=[],hand=[],turn=1,mull=0,usedV=false,mode=null;const sel=new Set();
 const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 function newHand(){lib=shuf(pool.slice());hand=lib.splice(0,HS);turn=1;mull=0;usedV=false;mode=null;sel.clear();paint()}
 function paint(){
  test.replaceChildren();test.append(el('h3',null,'Test hand'));
  const ctl=el('div','dv-ctl');
  const mk=(t,fn,dis)=>{const b=el('button','btn dv-copy',t);b.type='button';if(dis)b.disabled=true;b.addEventListener('click',fn);ctl.append(b);return b};
  if(mode){
   if(mode.t==='bottom'){mk('Put '+mode.n+' on the bottom',()=>{const out=[...sel].map(i=>hand[i]);hand=hand.filter((_,i)=>!sel.has(i));lib.push(...out);mode=null;sel.clear();paint()},sel.size!==mode.n)}
   else{mk('Swap '+sel.size+' selected',()=>{const n=sel.size,out=[...sel].map(i=>hand[i]);hand=hand.filter((_,i)=>!sel.has(i));lib.push(...out);shuf(lib);hand.push(...lib.splice(0,n));usedV=true;mode=null;sel.clear();paint()},sel.size===0);mk('Cancel',()=>{mode=null;sel.clear();paint()})}
  }else{
   mk('New hand',newHand);
   mk('Draw a card',()=>{if(lib.length){hand.push(lib.shift());turn++}paint()},!lib.length);
   if(g==='magic')mk('Mulligan',()=>{mull++;lib=shuf(pool.slice());hand=lib.splice(0,HS);turn=1;mode={t:'bottom',n:mull};sel.clear();paint()});
   if(g==='vanguard')mk('Mulligan',()=>{mode={t:'swap'};sel.clear();paint()},usedV)}
  test.append(ctl);
  const info=el('p','dv-line');info.setAttribute('role','status');
  const by={};hand.forEach(c=>by[c.gn]=(by[c.gn]||0)+1);
  info.textContent='Hand: '+hand.length+' cards · Deck left: '+lib.length+' · Draws: '+(turn-1)+(Object.keys(by).length?' · In hand: '+Object.entries(by).map(([k,v])=>k+' '+v).join(', '):'');test.append(info);
  if(mode)test.append(el('p','muted',mode.t==='bottom'?'Mulligan '+mull+': tap '+mode.n+' card'+(mode.n>1?'s':'')+' to put on the bottom of your deck.':'Tap the cards you want to put back, then swap them. You may mulligan once.'));
  const grid=el('div','dv-grid');
  hand.forEach((c,i)=>{
   const b=el('button','ctile');b.type='button';b.title=c.name;const t0=tiles.find(x=>x.name===c.name);
   if(t0){b.style.setProperty('--fc',t0.b.style.getPropertyValue('--fc'));const art=t0.art.cloneNode(true);b.append(art);const im=art.querySelector('img');
    if(t0.b.classList.contains('has-img'))b.classList.add('has-img');else if(im)im.addEventListener('load',()=>b.classList.add('has-img'))}
   else b.append(el('span','ct-art'));
   b.append(el('span','ct-n',c.name));if(sel.has(i))b.setAttribute('aria-pressed','true');
   b.addEventListener('click',()=>{if(mode){if(sel.has(i))sel.delete(i);else if(mode.t==='bottom'?sel.size<mode.n:true)sel.add(i);paint()}else if(t0)t0.b.click()});
   grid.append(b)});
  test.append(grid);
  test.append(el('p','muted',{magic:'Mulligan: draw a fresh 7, then put one card on the bottom of your deck for each mulligan you have taken. The hand is random, so try it many times.',vanguard:'Vanguard lets you mulligan once: put any cards on the bottom, draw that many, then shuffle. Your ride deck is kept apart from this shuffle.',yugioh:'There is no mulligan in Yu-Gi-Oh!, so you play the hand you draw. Your Extra Deck is kept apart from this shuffle.',buddyfight:'You draw six cards. In the real game the top two cards of your deck then go into your gauge, which this tester does not do. There is no mulligan, so you play the hand you draw. Your Flag and buddy are kept apart from this shuffle.'}[g]||''))}
 tbtn.addEventListener('click',()=>{const open=test.hidden;test.hidden=!open;tbtn.setAttribute('aria-expanded',String(open));tbtn.textContent=open?'Hide test hand':'Test hand';if(open){if(!hand.length)newHand();test.scrollIntoView({block:'nearest',behavior:'auto'})}});
 if(g==='magic'||g==='yugioh'){
  cardText(g).then(C=>tiles.forEach(t=>{const c=C[t.name],x=(c&&c[3])||{};if(!c){t.b.classList.add('nf');return}
    t.b.style.setProperty('--fc',tileFrame(g,d,c));
    const im=el('img');im.alt='';im.loading='lazy';im.src=g==='magic'?x.u:ygoImg(t.name);im.addEventListener('error',()=>{im.remove();t.b.classList.remove('has-img')});t.art.append(im);t.b.classList.add('has-img')}))
  .catch(()=>{status.textContent='Card pictures could not load. You may be offline. The decklist still works.'})
 }
}

/* A way back up on long pages: it shows once you are well down the page. */
{const b=el('button','to-top','↑ Top');b.type='button';b.hidden=true;b.setAttribute('aria-label','Back to the top of the page');
 b.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
 addEventListener('scroll',()=>{b.hidden=scrollY<innerHeight*1.5},{passive:true});addEventListener('hashchange',()=>{b.hidden=true});document.body.append(b)}
