/* ---- "Which one are you?" quizzes. Traits follow each game's own pages in data.js, and the results quote those pages. ---- */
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

const MGQ=[
 ['What sounds most fun?',[['Striking first and fast','fast'],['Saying no to their plans','control'],['Summoning giant creatures','big'],['Building an army','wide']]],
 ['What matters most to you?',[['Order and fairness','order'],['Knowledge','mind'],['Winning, whatever it costs','power'],['Freedom and passion','freedom'],['Nature and growth','nature']]],
 ['Something is in your way. What do you do?',[['Think it through','mind'],['Remove it and pay the price','removal'],['Burn it down','burn'],['Protect my own team','protect'],['Grow bigger than it','big']]],
 ['Which trick do you want?',[['Drawing lots of cards','draw'],['Using what has died','graveyard'],['Gaining life','life'],['Making extra mana','mana'],['Haste and damage spells','burn']]],
 ['Pick your team.',[['Many small, loyal soldiers','wide'],['Sneaky flyers','fly'],['One huge beast','big'],['Undead servants','graveyard'],['Reckless attackers','fast']]],
 ['Pick a home.',[['Open plains','order'],['A quiet island','mind'],['A dark swamp','power'],['A wild mountain','freedom'],['A deep forest','nature']]]
];
const MGC={
 'White: order':['order wide protect','life control','white-weenie'],
 'Blue: knowledge':['mind control draw','fly','white-blue-control','The site has no all-blue deck. This one pairs blue with white.'],
 'Black: ambition':['power removal graveyard','control','mono-black'],
 'Red: chaos':['freedom burn fast','wide','mono-red'],
 'Green: nature':['nature big mana','life wide','green-ramp']
};
const MGPAIR={'Blue+White':'white-blue-control','Black+Green':'black-green-midrange','Blue+Red':'izzet-tempo','Red+White':'boros-aggro'};
const YGQ=[
 ['How do you want to win?',[['With one monster nobody can beat','big'],['By fusing monsters into new ones','fuse'],['By filling the field fast','swarm'],['With one giant surprise attack','burst']]],
 ['How do you like to play?',[['Protect my key card and be patient','protect'],['Chain effects like a puzzle','combo'],['Bring my monsters back again and again','recur'],['Overpower them head-on','atk']]],
 ['Which summon sounds coolest?',[['Fusion','fuse'],['Synchro','synchro'],['Xyz','xyz'],['Link','link'],['Pendulum','pendulum'],['Tribute for a big one','tribute']]],
 ['Pick your monsters.',[['Dragons','dragon'],['Spellcasters','caster'],['Heroes','hero'],['Warriors','warrior'],['Machines','machine'],['Birds and beasts','beast'],['Digital creatures','cyber']]],
 ['What mood fits you?',[['The classic first series','classic'],['A dark edge','dark'],['Teamwork','team'],['High tech','tech']]]
];
const YGC={
 'Dark Magician':['protect caster','classic tribute','dark-magician'],
 'Blue-Eyes White Dragon':['big dragon','classic atk fuse','blue-eyes'],
 'Elemental HERO':['fuse hero','team classic','elemental-hero'],
 'Synchro':['synchro','combo recur dragon','synchro'],
 'Pendulum':['pendulum','swarm combo','pendulum'],
 'Red-Eyes Black Dragon':['dragon tribute','classic atk dark','red-eyes'],
 'Blackwing':['beast swarm','synchro dark team','blackwing'],
 'Six Samurai':['warrior team','swarm atk','six-samurai'],
 'Cyber Dragon':['burst machine','fuse atk tech','cyber-dragon'],
 'Salamangreat':['link recur','combo beast','salamangreat'],
 'Utopia (Numbers)':['xyz','warrior team atk','utopia'],
 'Cyberse Code Talkers':['cyber link','tech combo','cyberse'],
 'Evil HERO':['dark fuse','hero','evil-hero']
};
const BKQ=[
 ['A battle starts. What do you do?',[['Hit harder','attack'],['Turn it around with a trick','change'],['Choose which fights to take','speed'],['Stand my ground','size'],['Help my team','support'],['Weaken the other side','drain']]],
 ['Which sounds most like you?',[['Brave and hot-headed','fire'],['Calm and clever','water'],['Quick and independent','wind'],['Patient and solid','earth'],['Kind and protective','light'],['Mysterious and ambitious','dark']]],
 ['Among friends, you are...',[['The one who leads the charge','attack'],['The one with the plan','change'],['The one who goes their own way','speed'],['The one everyone leans on','size'],['The one who looks after people','support'],['The rival who pushes them','drain']]],
 ['Pick a place.',[['A volcano','fire'],['The ocean','water'],['The open sky','wind'],['A mountain','earth'],['A sunlit temple','light'],['A moonless night','dark']]]
];
const BKC={
 'Pyrus':['attack fire','',null,'',['dan','Meet Dan']],
 'Aquos':['change water','',null,'',['marucho','Meet Marucho']],
 'Ventus':['speed wind','',null,'',['shun','Meet Shun']],
 'Subterra':['size earth','',null,'',['julie','Meet Julie']],
 'Haos':['support light','',null,'',['runo','Meet Runo']],
 'Darkus':['drain dark','',null,'',['masquerade','Meet Masquerade']]
};
const BFQ=[
 ['What sounds most fun?',[['Smashing their monsters','destroy'],['Raising one giant monster','giant'],['Grabbing a weapon and fighting myself','weapon'],['Answering them on their turn','counter']]],
 ['Which power do you want?',[['Lots of spells and cards','spells'],['Becoming the hero','hero'],['Leading a party','party'],['Upgrading one dragon piece by piece','upgrade'],['Mixing many legends','variety']]],
 ['How do you take a risk?',[['Pay life for power','revenge'],['Take the hits myself','brawl'],['Wait for the right moment','counter'],['Trust my luck','luck'],['Hide behind something huge','giant']]],
 ['Pick your company.',[['Knights and dragons','dragon'],['Ninjas and samurai','japan'],['Wizards and demons','demon'],['Space heroes and robots','scifi'],['Gods and myths','myth'],['Ancient guardians','ancient'],['Wild beasts and fighters','brawl']]]
];
const BFC={
 'Dragon World':['destroy dragon','weapon','dragon-world'],
 'Ancient World':['giant ancient','dragon','dragon-world','There is no Ancient World deck here yet. This is an easy first deck while you learn.'],
 'Danger World':['weapon brawl','destroy','danger-world'],
 'Darkness Dragon World':['revenge destroy','dragon demon','darkness-dragon-world'],
 'Katana World':['counter japan','spells','katana-world'],
 'Magic World':['spells demon','counter','magic-world'],
 'Hero World':['hero scifi','weapon party upgrade','hero-world'],
 'Legend World':['variety myth','luck','legend-world'],
 'Dungeon World':['party luck','myth','legend-world','There is no Dungeon World deck here yet. This one is another adventure through old stories.'],
 'Star Dragon World':['upgrade scifi','dragon','dragon-world','There is no Star Dragon World deck here yet. This is the deck of Dragon World, which it grew out of.']
};
/* w: how much each question counts. keys: the lines quoted from the matching page. */
const FQ={
 clan:{game:'vanguard',title:'Find your clan',card:'Which Vanguard clan suits you?',mine:'Your clan',tabs:['Clans','Nations'],tab:'Clans',qs:CQ,w:CQW,table:CQC,keys:['Specialty','Good at','Not so good at'],extra:{label:'Your nation in newer cards',tab:'Nations',table:CQN}},
 color:{game:'magic',title:'Find your color',card:'Which Magic color are you?',mine:'Your color',tabs:['Colors'],tab:'Colors',qs:MGQ,w:[2,3,2,2,2,1.5],table:MGC,keys:['Advantages','Weaknesses'],pair:MGPAIR},
 style:{game:'yugioh',title:'Find your deck style',card:'Which Yu-Gi-Oh! deck suits you?',mine:'Your deck',tabs:['Decks','Top Deck'],tab:'Decks',qs:YGQ,w:[3,2,2.5,2,1],table:YGC,keys:['How to play it','Watch out for']},
 attribute:{game:'bakugan',title:'Find your attribute',card:'Which Bakugan attribute are you?',mine:'Your attribute',tabs:['Attributes'],tab:'Attributes',qs:BKQ,w:[3,2,2,1],table:BKC,keys:['Specialty (in the anime)','Good at','Not so good at']},
 world:{game:'buddyfight',title:'Find your world',card:'Which Buddyfight world is yours?',mine:'Your world',tabs:['Worlds'],tab:'Worlds',qs:BFQ,w:[3,2,2,1.5],table:BFC,keys:['Specialty','Good at','Not so good at']}
};
function fqRank(Q,T,ans){
 return Object.keys(T).map((n,order)=>{const a=T[n][0].split(' '),b=T[n][1].split(' ').filter(Boolean);let s=0;const hit=[];
  ans.forEach((j,q)=>{const[label,t]=Q.qs[q][1][j],w=a.includes(t)?2:b.includes(t)?1:0;if(w){s+=w*Q.w[q];hit.push([w*Q.w[q],label])}});
  /* a long trait list should not win just for having more traits */
  return{n,order,score:s/Math.sqrt(a.length*4+b.length),why:hit.sort((x,y)=>y[0]-x[0]).slice(0,3).map(x=>x[1])}})
 .sort((x,y)=>y.score-x.score||x.order-y.order)}
const FQA={};
function findPage(key){
 const Q=FQ[key],g=Q.game,ans=FQA[key]||(FQA[key]=[]);
 setAccent(GAMES[g].color);document.title=Q.title+' · Game Synergy';app.textContent='';
 const E=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
 const btn=(c,txt,fn)=>{const b=E('button',c,txt);b.type='button';b.addEventListener('click',fn);return b};
 const link=(href,txt)=>{const a=E('a','btn',txt);a.href=href;return a};
 const wrap=E('div','enter cq'),hero=E('section','hero');
 hero.append(E('p','eyebrow',GAMES[g].name),E('h1','grad',Q.title),E('p','muted lead',Q.qs.length+' quick questions about you and how you like to play.'));
 const box=E('div','cq-box');wrap.append(hero,box);app.append(wrap);
 const page=(tab,n)=>(GAMES[g].tabs[tab]||[]).find(c=>c.t===n)||{l:[]};
 const line=(card,k)=>(card.l||[]).find(y=>y.startsWith('<b>'+k+':'))||'';
 const deck=id=>(DECKS[g]||[]).find(z=>z.id===id);
 const draw=focus=>{box.textContent='';if(ans.length<Q.qs.length)ask(ans.length,focus);else result(focus)};
 function ask(q,focus){
  const c=E('div','card'),h=E('h2','',Q.qs[q][0]);h.tabIndex=-1;
  const list=E('div','cq-opts');list.setAttribute('role','group');list.setAttribute('aria-label',Q.qs[q][0]);
  Q.qs[q][1].forEach(([label],j)=>list.append(btn('cq-opt',label,()=>{ans.push(j);draw(true)})));
  const bar=E('div','cq-bar');bar.style.setProperty('--p',(q/Q.qs.length*100)+'%');
  c.append(E('p','muted',`Question ${q+1} of ${Q.qs.length}`),bar,h,list);
  if(q)c.append(btn('btn cq-back','‹ Back',()=>{ans.pop();draw(true)}));
  box.append(c);if(focus)h.focus({preventScroll:true})}
 function result(focus){
  const[first,second]=fqRank(Q,Q.table,ans);
  const card=(r,tag,tab,table,full)=>{const p=page(tab,r.n),[,,id,note,meet]=table[r.n],d=id&&deck(id);
   const c=E('div','card');c.append(E('span','tag',tag),E('h2','',r.n));
   if(p.d)c.append(E('p','',p.d));
   const kv=E('div','cq-kv');(full?Q.keys:Q.keys.slice(0,1)).forEach(k=>{const t=line(p,k);if(t){const e=E('p');e.innerHTML=t;kv.append(e)}});c.append(kv);
   if(full&&r.why.length){c.append(E('h3','','Why it fits you'));const ul=E('ul');r.why.forEach(w=>ul.append(E('li','','You picked “'+w+'”')));c.append(ul)}
   if(note)c.append(E('p','muted',note));
   const act=E('div','cq-act');act.append(btn('btn','Read about '+r.n,()=>GS_GO(g,tab,r.n)));
   if(d)act.append(link('#/'+g+'/d/'+d.id,'Deck: '+d.name));
   if(meet)act.append(link('#/'+g+'/c/'+meet[0],meet[1]));
   c.append(act);return c};
  const top=card(first,Q.mine,Q.tab,Q.table,true);top.querySelector('h2').tabIndex=-1;
  box.append(top,card(second,'Runner-up',Q.tab,Q.table,false));
  if(Q.extra)box.append(card(fqRank(Q,Q.extra.table,ans)[0],Q.extra.label,Q.extra.tab,Q.extra.table,false));
  if(Q.pair){const names=[first.n,second.n].map(n=>n.split(':')[0]).sort(),d=deck(Q.pair[names.join('+')]);
   if(d){const c=E('div','card');c.append(E('span','tag','Your two colors together'),E('h2','',names.join(' and ')));const act=E('div','cq-act');act.append(link('#/'+g+'/d/'+d.id,'Deck: '+d.name));c.append(act);box.append(c)}}
  const again=E('div','cq-act');again.append(btn('btn','Change my last answer',()=>{ans.pop();draw(true)}),btn('btn','Start again',()=>{ans.length=0;draw(true)}));box.append(again);
  if(focus){top.querySelector('h2').focus({preventScroll:true});wrap.scrollIntoView({block:'start'})}}
 draw(false);
}
