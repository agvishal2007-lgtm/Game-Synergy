/* The short tour: a light moves around the real screen, one thing at a time. Started only from the ? button. */
(()=>{
 const main=()=>document.querySelector('main');
 const btn=re=>[...main().querySelectorAll('button')].find(b=>re.test(b.textContent.trim()));
 const shown=sel=>[...document.querySelectorAll(sel)].find(e=>e.offsetParent!==null);
 const drop=sel=>[...document.querySelectorAll(sel)].map(e=>e.closest('.pick')).find(e=>e&&e.offsetParent!==null); // a closed list is hidden, so point at its box
 const tab=name=>()=>btn(new RegExp('^'+name+'$'))?.click();
 // One tour for every game. A step is left out where the game doesn't have that part.
 const names=()=>[...(shown('.gtabs')?.querySelectorAll('button')||[])].map(x=>x.textContent.trim());
 const list=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a.join('');
 const WHAT={Learn:'the rules',Story:'the characters',Build:'the decks',Strategy:'how to win'};
 // The section holding this game's play style guide and its decks, if it has one.
 const guideTab=g=>(Object.entries(GAMES[g]?.tabs||{}).find(([,L])=>Array.isArray(L)&&L.some(x=>x?.x?.sec?.some(s=>s[4]?.length)))||[])[0];
 const openGuide=async()=>{const g=location.hash.split('/')[1],t=guideTab(g),G=tgroups(g).find(x=>x[1].includes(t));if(!t||!G)return;
  document.querySelector(`.gtabs [data-group="${G[0]}"]`)?.click();await wait(250);document.querySelector(`[data-tab="${t}"]`)?.click()};
 // Each game's own words: its versions, lessons, play styles, card parts and decks.
 const OWN={
  vanguard:{ver:'Pick your series, from the original to Divinez. Cards, characters and decks then match it.',learn:'Start with how to win, then how to read a card, then the turn itself.',
   style:'Do you like filling the board, burning theirs or one giant vanguard? Pick one to see its clans and decks.',card:'Tap the grade, shield, power, trigger or ability to see what each does.',deck:'Open a box to see the whole deck and its ride line.'},
  yugioh:{ver:'Pick your series. Characters, decks and summoning methods then match it.',learn:'Start with how to win, then how to read a card, then summoning.',
   style:'Do you like big monsters, traps or long combos? Pick one to see the decks that play that way.',card:'Tap the attribute, level, ATK and DEF or effect to see what each does.',deck:'Open a box to see every monster, spell and trap in it.'},
  magic:{ver:'Pick the era you know. The page then keeps to it.',learn:'Start with how to win, then how to read a card, then your turn and mana.',
   style:'Do you like attacking fast, countering spells or giant creatures? Pick one to see its colors and decks.',card:'Tap the mana cost, type line, set symbol or rules text to see what each does.',deck:'Open a box to see every card and land in it.'},
  buddyfight:{ver:'Pick your series. Flags, buddies and decks then match it.',learn:'Start with how to win, then your Flag, buddy and gauge.',
   style:'Pick the way you like to fight to see the Worlds and decks that suit it.',card:'Tap the size, power, defense, critical or ability to see what each does.',deck:'Open a box to see the monsters, spells, items and Impacts in it.'},
  bakugan:{ver:'Pick your series. Brawlers, gates and abilities then match it.',learn:'Start with how a battle is won, then Gate Cards and Ability Cards.'},
  uno:{ver:'Pick which Uno you are playing. The rules and cards then match it.',learn:'Start with how to win, then the action cards and scoring.'}};
 const own=(k,any)=>OWN[location.hash.split('/')[1]]?.[k]||any;
 const HELP={t:'Help is here',b:'The question mark starts any walkthrough again, for the whole site or one game.',el:()=>document.getElementById('tb-help')};
 const SEARCH={t:'Search everything',b:'Look up a card, a rule or a deck from anywhere. The / key opens it too.',el:()=>document.getElementById('tb-search')};
 const at=h=>()=>{if(location.hash!==h)location.hash=h};
 const panel=title=>()=>[...main().querySelectorAll('.panel')].find(p=>p.querySelector('h2,h3')?.textContent.trim()===title);
 const page=()=>main().firstElementChild;
 // The whole site: the home page, the top bar, then every page of Settings.
 const HOME=[
  {t:'Pick a game',b:'Six games, each with its own rules, characters, decks and tips. Tap one to open it.',go:at('#/'),el:()=>document.querySelector('main a[href="#/vanguard"]')?.parentElement},
  SEARCH,
  {t:'Light or dark',b:'One tap switches the whole site between light and dark.',el:()=>document.querySelector('.tb-btn[aria-label^="Switch to"]')},
  {t:'Your account',b:'You never need an account to learn. Signing in saves your settings and favorites and carries them to your other devices.',el:()=>document.querySelector('[aria-label^="Account"],.syncpill')},
  {t:'Game Coach',b:'Stuck during a game? Say what is happening or type a word, and see what you can do, what it means and the rules that match.',go:at('#/ask'),el:page},
  {t:'Appearance',b:'Settings lets you make the site yours. The live preview shows each change as you make it.',go:at('#/settings/appearance'),el:panel('Live preview')},
  {t:'Light and dark',b:'Keep it light, keep it dark, or follow your device.',go:at('#/settings/appearance'),el:panel('Light and dark')},
  {t:'Colors and visibility',b:'Choose an accent color, a background and how strong the contrast is.',go:at('#/settings/appearance'),el:panel('Colors and visibility')},
  {t:'Page layout and reading',b:'Change the space between lines and sections, and how links look.',go:at('#/settings/appearance'),el:panel('Page layout and reading')},
  {t:'Your workspace',b:'Set the name you are greeted by, the text size and how much things move.',go:at('#/settings/appearance'),el:panel('Your workspace')},
  {t:'Games',b:'Pick which page opens first, and how switching between games behaves.',go:at('#/settings/games'),el:page},
  {t:'Account and sync',b:'Sign in, add a backup way to get in, and check that your settings are synced.',go:at('#/settings/account'),el:page},
  {t:'Backups and storage',b:'Save your settings to a file, restore them, see what this device keeps or reset.',go:at('#/settings/storage'),el:page},
  {...HELP,go:at('#/')}];
 const GAME=[
  {t:'Pick your version',get b(){return own('ver','Choose the one you watch or play. The whole page then shows only that version.')},el:()=>shown('.vbar')},
  {t:'Where to go',get b(){return 'This game has '+list(names().map(n=>WHAT[n]?n+' for '+WHAT[n]:n))+'.'},el:()=>shown('.gtabs')},
  {t:'Learn a section at a time',get b(){return own('learn','This drop-down moves between the lessons. New players start at the top and go down.')},need:'Learn',go:tab('Learn'),el:()=>drop('.subtabs')},
  {t:'Find your play style',get b(){return own('style','Pick what sounds like you. The example cards and decks below follow your choice.')},guide:1,go:openGuide,el:()=>drop('.gsec')},
  {t:'Tap any card',get b(){return own('card','A card opens large. Tap a part of it to see what it means.')},guide:1,el:()=>shown('.card .shot')},
  {t:'Open a deck',get b(){return own('deck','Tap a deck box to see every card in it.')},guide:1,el:()=>shown('.dbtn')},
  SEARCH,
  HELP];
 let T=null;
 const end=()=>{if(!T)return;T.root.remove();removeEventListener('resize',place);removeEventListener('scroll',place,true);removeEventListener('keydown',keys,true);T=null};
 const keys=e=>{if(e.key==='Escape'){e.preventDefault();end()}};
 function place(){
  if(!T||!T.target)return;const r=T.target.getBoundingClientRect(),P=8,card=T.card;
  Object.assign(T.light.style,{left:r.left-P+'px',top:r.top-P+'px',width:r.width+P*2+'px',height:r.height+P*2+'px'});
  const h=card.offsetHeight,below=r.bottom+P+14,above=r.top-P-14-h;
  card.style.top=(below+h<innerHeight?below:above>8?above:innerHeight-h-10)+'px';
  card.style.left=Math.max(10,Math.min(innerWidth-card.offsetWidth-10,r.left+r.width/2-card.offsetWidth/2))+'px'}
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 async function show(i,dir){
  const s=T.steps[i],mine=T;T.i=i;
  T.card.querySelectorAll('[data-d]').forEach(b=>b.disabled=true); // no double taps while the screen changes
  if(s.go){await s.go();await wait(350)}
  let el=null;for(let k=0;k<10&&!(el=s.el());k++)await wait(150);
  if(T!==mine||T.i!==i)return;
  if(!el){const n=i+dir;return n>=0&&n<T.steps.length?show(n,dir):end()}
  T.target=el;const tall=el.offsetHeight>innerHeight*.55;el.scrollIntoView({block:tall?'start':'center',behavior:'instant'});if(tall)window.scrollBy({top:-20,behavior:'instant'});
  const n=T.steps.length,last=i===n-1;
  T.card.innerHTML=`<p class="tour-n">Step ${i+1} of ${n}</p><div class="tour-bar"><i style="width:${(i+1)/n*100}%"></i></div><h2>${s.t}</h2><p>${s.b}</p><div class="tour-nav"><button type="button" data-d="-1"${i?'':' disabled'}>Back</button><button type="button" class="tour-next" data-d="1">${last?'Finish':'Next'}</button></div><button type="button" class="tour-x" aria-label="Close the tour">×</button>`;
  T.card.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const j=i+ +b.dataset.d;j<n?show(j,+b.dataset.d):end()});
  T.card.querySelector('.tour-x').onclick=end;
  place();T.card.querySelector('.tour-next').focus({preventScroll:true})}
 window.startTour=()=>{end();const g=location.hash.split('/')[1],inGame=!!(g&&shown('.gtabs'));
  const steps=(inGame?GAME:HOME).filter(s=>s.guide?!!guideTab(g):s.need?names().includes(s.need):!!s.go||!!s.el());if(!steps.length)return;
  const root=document.createElement('div');root.className='tour';root.innerHTML='<div class="tour-light"></div><div class="tour-card" role="dialog" aria-modal="true" aria-label="Site tour"></div>';
  document.body.append(root);window.scrollTo(0,0);
  T={root,light:root.firstChild,card:root.lastChild,steps,i:0,target:null};
  addEventListener('resize',place);addEventListener('scroll',place,true);addEventListener('keydown',keys,true);show(0,1)};
})();
