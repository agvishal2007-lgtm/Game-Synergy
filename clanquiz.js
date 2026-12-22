/* ---- Find your clan (Vanguard). Traits follow the Clans and Nations pages in data.js; the result quotes those pages. ---- */
const CQ=[
 ['What sounds most fun on your turn?',[['Attacking again and again','multi'],['One huge hit they cannot stop','one'],['A whole crowd of units','wide'],['Stopping their plans','control']]],
 ['A game is going badly. What do you do?',[['Stay calm and plan ahead','plan'],['Take a big risk','risk'],['Get back up and never quit','comeback'],['Charge straight at them','aggro']]],
 ['What would you most like to use?',[['Power I have been saving up (soul)','soul'],['Cards I already lost (drop zone)','drop'],['Tricks from my hand','hand'],['Whatever is on top of my deck','top'],['The hits I have taken (damage zone)','damage']]],
 ['What would you do to their side?',[['Blow their units away','retire'],['Freeze or lock them in place','freeze'],['Take away their options','strip'],['Ignore them and do my own thing','own']]],
 ['How do you see your own team?',[['Loyal friends who fight together','team'],['Worth trading for more power','trade'],['Players who swap in and out','swap'],['Copies that strike as one','copy']]],
 ['What pace suits you?',[['Fast and fierce','fast'],['Steady and clever','steady'],['Slow build, big finish','late']]],
 ['Pick a world.',[['Knights and angels','holy'],['Dragons and ninjas','fire'],['Space and heroes','space'],['Night circus and monsters','dark'],['The open sea','sea'],['Wild nature','nature']]]
];
/* name: [traits that define it, traits it also has, deck id, note when that deck is not the clan's own] */
const CQ_NEAR='There is no deck for this clan on the site yet. ';
const CQC={
 'Royal Paladin':['wide team','steady holy top','royal-paladin'],
 'Shadow Paladin':['trade risk','wide one holy dark','shadow-paladin'],
 'Gold Paladin':['top','wide multi aggro risk holy swap','gold-paladin'],
 'Oracle Think Tank':['plan top','hand steady late holy own','oracle-think-tank'],
 'Angel Feather':['damage comeback','steady late holy','royal-paladin',CQ_NEAR+'This is an easy first deck while you learn.'],
 'Genesis':['soul late','own plan multi holy','genesis'],
 'Kagero':['retire','control one steady fire','kagero'],
 'Narukami':['aggro retire','multi fast fire','narukami'],
 'Nubatama':['strip','control plan fire','link-joker',CQ_NEAR+'This one also stops the opponent from playing.'],
 'Tachikaze':['trade aggro','one multi fire drop','shadow-paladin',CQ_NEAR+'This one also gives up units for power.'],
 'Murakumo':['copy','risk wide fire fast','murakumo'],
 'Nova Grappler':['multi','aggro fast space swap','nova-grappler'],
 'Dimension Police':['one space','late team own','dimension-police'],
 'Link Joker':['freeze control','steady space late','link-joker'],
 'Spike Brothers':['swap fast','risk aggro multi dark','spike-brothers'],
 'Dark Irregulars':['soul one','late dark own','dark-irregulars'],
 'Pale Moon':['swap soul','multi dark plan','pale-moon'],
 'Gear Chronicle':['plan control','swap late strip space','gear-chronicle'],
 'Granblue':['drop comeback','sea wide dark','stoicheia','There is no Granblue deck here yet. This is the deck of Stoicheia, the nation Granblue became part of.'],
 'Bermuda Triangle':['hand sea','swap own steady team','lyrical-monasterio','There is no Bermuda Triangle deck here yet. This is the deck of Lyrical Monasterio, the nation that carries on its style.'],
 'Aqua Force':['multi plan','sea steady team','nova-grappler',CQ_NEAR+'This one also attacks again and again.'],
 'Megacolony':['freeze nature','control steady strip plan','link-joker',CQ_NEAR+'This one also stops units from acting.'],
 'Great Nature':['trade hand','one nature plan steady','shadow-paladin',CQ_NEAR+'This one also gives up units to get ahead.'],
 'Neo Nectar':['copy wide','nature team late','royal-paladin',CQ_NEAR+'This one also fills the board.']
};
const CQN={
 'Dragon Empire':['retire aggro','fast fire one multi','dragon-empire'],
 'Dark States':['soul late','dark one swap risk','dark-states'],
 'Brandt Gate':['control freeze','space steady strip plan','brandt-gate'],
 'Keter Sanctuary':['top plan','holy steady team hand damage','keter-sanctuary'],
 'Stoicheia':['wide drop','nature sea comeback copy','stoicheia'],
 'Lyrical Monasterio':['hand','multi swap own team','lyrical-monasterio']
};
/* The first question says most about how someone plays; the world is mostly a tie-breaker. */
const CQW=[3,2,2,2,2,1.5,1];
function cqRank(T,ans){
 return Object.keys(T).map((n,order)=>{const a=T[n][0].split(' '),b=T[n][1].split(' ');let s=0;const hit=[];
  ans.forEach((j,q)=>{const[label,t]=CQ[q][1][j],w=a.includes(t)?2:b.includes(t)?1:0;if(w){s+=w*CQW[q];hit.push([w*CQW[q],label])}});
  /* a clan with a long trait list should not win just for having more of them */
  return{n,order,score:s/Math.sqrt(a.length*4+b.length),why:hit.sort((x,y)=>y[0]-x[0]).slice(0,3).map(x=>x[1])}})
 .sort((x,y)=>y.score-x.score||x.order-y.order)}
let cqAns=[];
function clanPage(){
 setAccent(GAMES.vanguard.color);document.title='Find your clan · Game Synergy';app.textContent='';
 const E=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
 const btn=(c,txt,fn)=>{const b=E('button',c,txt);b.type='button';b.addEventListener('click',fn);return b};
 const wrap=E('div','enter cq');
 wrap.innerHTML='<section class="hero"><p class="eyebrow">Cardfight!! Vanguard</p><h1 class="grad">Find your clan</h1><p class="muted lead">Seven quick questions about you and how you like to play.</p></section>';
 const box=E('div','cq-box');wrap.append(box);app.append(wrap);
 const page=(tab,n)=>(GAMES.vanguard.tabs[tab]||[]).find(c=>c.t===n)||{l:[]};
 const line=(card,key)=>(card.l||[]).find(y=>y.startsWith('<b>'+key+':'))||'';
 const draw=focus=>{box.textContent='';const q=cqAns.length;if(q<CQ.length)ask(q,focus);else result(focus)};
 function ask(q,focus){
  const c=E('div','card'),h=E('h2','',CQ[q][0]);h.tabIndex=-1;
  const list=E('div','cq-opts');list.setAttribute('role','group');list.setAttribute('aria-label',CQ[q][0]);
  CQ[q][1].forEach(([label],j)=>list.append(btn('cq-opt',label,()=>{cqAns.push(j);draw(true)})));
  const bar=E('div','cq-bar');bar.style.setProperty('--p',(q/CQ.length*100)+'%');
  c.append(E('p','muted',`Question ${q+1} of ${CQ.length}`),bar,h,list);
  if(q)c.append(btn('btn cq-back','‹ Back',()=>{cqAns.pop();draw(true)}));
  box.append(c);if(focus)h.focus({preventScroll:true})}
 function result(focus){
  const[first,second]=cqRank(CQC,cqAns),nation=cqRank(CQN,cqAns)[0];
  const card=(r,tag,tabName,table,full)=>{const p=page(tabName,r.n),[,,deck,note]=table[r.n],d=DECKS.vanguard.find(z=>z.id===deck);
   const c=E('div','card');c.append(E('span','tag',tag),E('h2','',r.n));
   if(p.d)c.append(E('p','',p.d));
   const kv=E('div','cq-kv');(full?['Specialty','Good at','Not so good at']:['Specialty']).forEach(k=>{const t=line(p,k);if(t){const e=E('p');e.innerHTML=t;kv.append(e)}});c.append(kv);
   if(full&&r.why.length){c.append(E('h3','','Why it fits you'));const ul=E('ul');r.why.forEach(w=>ul.append(E('li','','You picked “'+w+'”')));c.append(ul)}
   if(note)c.append(E('p','muted',note));
   const act=E('div','cq-act');act.append(btn('btn','Read about '+r.n,()=>GS_GO('vanguard',tabName,r.n)));
   if(d){const a=E('a','btn','Deck: '+d.name);a.href='#/vanguard/d/'+d.id;act.append(a)}
   c.append(act);return c};
  const top=card(first,'Your clan','Clans',CQC,true);top.querySelector('h2').tabIndex=-1;
  box.append(top,card(second,'Runner-up','Clans',CQC,false),card(nation,'Your nation in newer cards','Nations',CQN,false));
  const again=E('div','cq-act');again.append(btn('btn','Change my last answer',()=>{cqAns.pop();draw(true)}),btn('btn','Start again',()=>{cqAns=[];draw(true)}));box.append(again);
  if(focus){top.querySelector('h2').focus({preventScroll:true});wrap.scrollIntoView({block:'start'})}}
 draw(false);
}
