/* The Academy: short hands-on lessons for every game. Opened from the ? button.
   Step kinds: say (read), tap (find a part on a real card), pick (choose cards and check), quiz (answer a question).
   Nothing is ever drawn on a card: parts are tapped directly. */
(()=>{
const say=(h,p,cards)=>({t:'say',h,p,cards});
const tap=(card,part,ask,yes)=>({t:'tap',card,part,ask,yes});
const quiz=(q,a,cards)=>({t:'quiz',q,a,cards});
const pick=(q,cards,check,p)=>({t:'pick',q,cards,check,p});
const sum=L=>L.reduce((a,b)=>a+b,0);
const same=(a,b)=>a.length===b.length&&[...a].sort().join('|')===[...b].sort().join('|');

/* ---------- Vanguard ---------- */
const SHIELD={'Flogal':10000,'Little Sage, Marron':5000,'Knight of Silence, Gallatin':5000};
const guard=atk=>pick(`An attacker with ${atk} power hits your 10000 vanguard. Choose guards so the attack misses, using as few cards as you can.`,
 ['Flogal','Little Sage, Marron','Knight of Silence, Gallatin'],L=>{const s=sum(L.map(n=>SHIELD[n])),total=10000+s,line=`10000 + ${s} = ${total}. `;
  if(total<=atk)return[false,line+(total===atk?'A tie still hits. You need to be higher than the attacker.':'That is not higher than the attacker, so the attack hits.')];
  const fewest=atk<20000?1:2;
  return L.length>fewest?[false,line+'The attack misses, but fewer cards could do it. Keep the rest for later.']:[true,line+'The attack misses.']});
/* ---------- Yu-Gi-Oh! ---------- */
const tribute=(boss,need)=>pick(`Summon ${boss}. Choose the monsters on your field to Tribute.`,['Kuriboh','Celtic Guardian','Mystical Elf'],
 L=>L.length===need?[true,need===1?'One Tribute, then the monster arrives.':'Two Tributes, then the monster arrives.']:[false,L.length<need?'Not enough Tributes for that Level.':'That is more Tributes than the Level asks for.']);
const SIZE={'Adventure Continent, Gunvellz':3,'Agent Ninja, Linzo':2,'Accelerate Ninja, Hayate':1};
const ATK={'Adventure Continent, Gunvellz':8000,'Agent Ninja, Linzo':3000,'Accelerate Ninja, Hayate':2000};

const AC={
vanguard:[
 {t:'Read a card',d:'Find the numbers that matter.',s:[
  say('Every card tells you four things','Its grade, its power, its shield and its clan. Tap through them on a real card.',['Blaster Blade']),
  tap('Blaster Blade',/^Grade /,'Tap the grade.','Grade is the size of the unit. This one is grade 2.'),
  tap('Blaster Blade',/^Power /,'Tap the power.','Power is what it attacks and defends with.'),
  tap('Blaster Blade',/^Shield /,'Tap the shield.','Shield is what this card adds when you throw it from your hand to guard.'),
  tap('Blaster Blade',/Royal Paladin/,'Tap the clan.','The clan is the team. Many abilities only work with cards of the same clan.')]},
 {t:'Ride up',d:'Grow your vanguard from grade 0 to 3.',s:[
  say('Riding','On your turn you may put one vanguard on top of the last, usually one grade higher. You start on grade 0.',['Barcgal']),
  pick('Ride in order, from the first turn to the last. Choose the cards one at a time.',['Blaster Blade','Barcgal','King of Knights, Alfred','Little Sage, Marron'],
   L=>L.join('|')==='Barcgal|Little Sage, Marron|Blaster Blade|King of Knights, Alfred'?[true,'Grade 0, 1, 2, then 3.']:[false,'Start at grade 0 and go up one grade each time.'],'order'),
  quiz('Your vanguard is grade 2. Which of these can you call as a rear-guard?',[['Little Sage, Marron, grade 1',true,'You can call your vanguard’s grade or lower.'],['King of Knights, Alfred, grade 3',false,'Grade 3 is higher than your vanguard.']]),
  quiz('What does a grade 3 vanguard get when it attacks?',[['Twin Drive: two drive checks',true,'Two cards checked, and both go to your hand.'],['Intercept',false,'Intercept belongs to grade 2 rear-guards.'],['Nothing extra',false,'A grade 3 vanguard has Twin Drive.']])]},
 {t:'Guard an attack',d:'Stop a hit with the cards in your hand.',s:[
  say('How guarding works','Throw cards from your hand onto the guardian circle. Each adds its shield to your unit. The attack hits if the attacker’s power is equal to or higher than your total.',['King of Knights, Alfred']),
  guard(15000),guard(20000),
  quiz('You have taken no damage yet. Is it ever right to let an attack hit?',[['Yes, early damage can help',true,'Damage gives you a damage check and cards to pay costs with. Six damage loses, so guard more as it rises.'],['No, always guard',false,'Guarding everything empties your hand. Early damage is useful.']])]}],
yugioh:[
 {t:'Read a card',d:'Level, attribute, ATK and DEF.',s:[
  say('A monster card','Its Level, its attribute and its ATK and DEF decide how you play it.',['Summoned Skull']),
  tap('Summoned Skull',/^Level /,'Tap the Level stars.','Level 6, so it needs one Tribute to Normal Summon.'),
  tap('Summoned Skull',/attribute$/,'Tap the attribute.','DARK is its element. Some effects only work on certain attributes.'),
  tap('Summoned Skull',/^ATK /,'Tap the ATK and DEF.','ATK is used in Attack Position, DEF in Defense Position.')]},
 {t:'Summon a monster',d:'Tributes for the big ones.',s:[
  say('One Normal Summon a turn','Level 4 or lower needs no Tribute. Level 5 or 6 needs one. Level 7 or higher needs two.',['Celtic Guardian','Summoned Skull','Dark Magician']),
  quiz('Your field is empty. Which can you Normal Summon?',[['Celtic Guardian, Level 4',true,'Level 4 or lower needs no Tribute.'],['Summoned Skull, Level 6',false,'It needs one Tribute.'],['Dark Magician, Level 7',false,'It needs two Tributes.']]),
  tribute('Summoned Skull (Level 6)',1),tribute('Dark Magician (Level 7)',2)]},
 {t:'Win a battle',d:'Attack Position against Defense Position.',s:[
  say('Two kinds of fight','Against Attack Position, higher ATK wins and the loser’s owner takes the difference. Against Defense Position, your ATK must beat its DEF, and nobody takes damage for destroying it.',['Summoned Skull','Mystical Elf']),
  quiz('Summoned Skull (ATK 2500) attacks Celtic Guardian (ATK 1400) in Attack Position. What happens?',[['Guardian is destroyed and its owner takes 1100',true,'2500 − 1400 = 1100.'],['Guardian is destroyed, no damage',false,'That is how it goes against Defense Position.'],['Both are destroyed',false,'Only a tie in ATK destroys both.']]),
  pick('Mystical Elf (DEF 2000) is in Defense Position. Choose every attacker that can destroy it.',['Kuriboh','Summoned Skull','Celtic Guardian','Dark Magician'],
   L=>same(L,['Summoned Skull','Dark Magician'])?[true,'Both have more than 2000 ATK.']:[false,'Look for every monster with ATK above 2000, and only those.'])]}],
magic:[
 {t:'Read a card',d:'Cost, type, power and toughness.',s:[
  say('A creature card','The cost says what you pay. The type line says what it is. Power and toughness are for fighting.',['Serra Angel']),
  tap('Serra Angel',/^Mana cost/,'Tap the mana cost.','Five mana in all, and two of it must be white.'),
  tap('Serra Angel',/^Creature/,'Tap the type line.','It is a creature, so it stays on the battlefield.'),
  tap('Serra Angel',/^Power and toughness/,'Tap the power and toughness.','It deals 4 damage and takes 4 damage to destroy.')]},
 {t:'Pay for a spell',d:'Lands make your mana.',s:[
  say('One land a turn','You may play one land each turn. Turn a land sideways to get one mana from it.',['Plains','Forest','Mountain']),
  pick('Serra Angel costs 3 and two white. Choose the lands to tap. Plains make white.',['Plains','Forest','Plains','Mountain','Forest','Island'],
   L=>{const w=L.filter(n=>n==='Plains').length;return L.length!==5?[false,L.length<5?'That is not enough mana. The total is five.':'That is more than you need.']:w<2?[false,'Two of the five must be white, from Plains.']:[true,'Two white from Plains, and three of any color.']}),
  quiz('You have one Forest untapped. Which can you cast?',[['Llanowar Elves, cost one green',true,'One green mana is exactly what it asks for.'],['Lightning Bolt, cost one red',false,'A Forest makes green, not red.']],['Llanowar Elves','Lightning Bolt'])]},
 {t:'Combat',d:'Flying, blocking and tricks.',s:[
  say('Attacking and blocking','You attack the player. The other player chooses which creatures block. A creature with flying can only be blocked by flying or reach.',['Serra Angel','Llanowar Elves']),
  quiz('Serra Angel attacks. Can Llanowar Elves block it?',[['No, the Angel is flying',true,'Elves have neither flying nor reach.'],['Yes, any creature can block',false,'Flying limits who can block.']]),
  pick('Lightning Bolt deals 3 damage. Choose every creature it can destroy.',['Llanowar Elves','Serra Angel','Air Elemental'],
   L=>same(L,['Llanowar Elves'])?[true,'Only the Elves have toughness 3 or less.']:[false,'A creature is destroyed when the damage reaches its toughness.']),
  quiz('Giant Growth gives +3/+3. How big is Llanowar Elves (1/1) with it?',[['4/4',true,'1 + 3 for each number, until the turn ends.'],['3/3',false,'It adds to what the creature already has.']],['Giant Growth'])]}],
buddyfight:[
 {t:'Read a card',d:'Size, power, critical and defense.',s:[
  say('A monster card','Size is how much room it takes. Power attacks, defense protects, and critical is the damage it deals.',['Adventure Continent, Gunvellz']),
  tap('Adventure Continent, Gunvellz',/^Size /,'Tap the size.','Size 3 fills your whole field by itself.'),
  tap('Adventure Continent, Gunvellz',/^Defense /,'Tap the defense.','An attack destroys it when the attacking power reaches this number.'),
  tap('Adventure Continent, Gunvellz',/^Critical /,'Tap the critical.','A hit on the player takes this much life.')]},
 {t:'Fill your field',d:'Sizes can add up to 3.',s:[
  say('The size limit','Your monsters’ sizes can add up to 3. Paying a call cost uses gauge.',['Agent Ninja, Linzo','Accelerate Ninja, Hayate']),
  pick('Choose monsters that fill your field exactly.',['Adventure Continent, Gunvellz','Agent Ninja, Linzo','Accelerate Ninja, Hayate'],
   L=>{const s=sum(L.map(n=>SIZE[n]));return s===3?[true,L.length===1?'One size 3 monster.':'Sizes 2 and 1 make 3, and you get two attackers.']:[false,`Those sizes add up to ${s}. Aim for 3.`]})]},
 {t:'Attack together',d:'Link attacks add power.',s:[
  say('Link attack','Several of your cards can attack the same target together. Their power is added. The target is destroyed if the total reaches its defense.',['Armorknight Cerberus']),
  pick('Armorknight Cerberus has 5000 defense. Choose attackers that can destroy it, without Gunvellz.',['Agent Ninja, Linzo','Accelerate Ninja, Hayate'],
   L=>{const s=sum(L.map(n=>ATK[n]));return s>=5000?[true,'3000 + 2000 = 5000. Reaching the defense is enough.']:[false,`${s} power does not reach 5000.`]}),
  quiz('Gunvellz (power 8000) attacks Agent Ninja, Linzo (defense 6000). What happens?',[['Linzo is destroyed',true,'8000 reaches 6000.'],['Linzo survives',false,'The attack only needs to reach the defense.']])]}],
bakugan:[
 {t:'Read a card',d:'G-Power by attribute.',s:[
  say('Gate Cards','Gate Cards are the ground you battle on. Each gives extra G-Power based on your Bakugan’s attribute.',['Drago’s Turf']),
  tap('Drago’s Turf',/^G-Power/,'Tap the G-Power list.','Find your attribute in the list. That number is your bonus.'),
  tap('Drago’s Turf',/^Ability$/,'Tap the card’s rule.','Some cards change the battle with words as well as numbers.')]},
 {t:'Win a battle',d:'Add it up.',s:[
  say('Who wins','Each side adds its Bakugan’s G-Power and the bonuses. The higher total wins the Gate Card.',['Drago’s Turf']),
  quiz('Your Pyrus Bakugan has 300 G and theirs, Ventus, has 400 G. On Drago’s Turf, Pyrus gets 200 and Ventus gets 20. Who wins?',[['You, 500 to 420',true,'300 + 200 beats 400 + 20.'],['They do, 400 to 300',false,'Add the Gate Card bonuses first.']],['Drago’s Turf']),
  quiz('How many Gate Cards do you need to win the game?',[['Three',true,'The first to capture three wins.'],['One',false,'One battle wins one card.'],['Six',false,'Six is for the Big Game Rules.']])]},
 {t:'Play an ability',d:'Turn a close battle around.',s:[
  say('Ability Cards','An Ability Card adds G-Power or bends a rule. Read when it says you may play it.',['Earth Help']),
  quiz('You battle with a Darkus Bakugan at 350 G. Theirs has 400 G. Earth Help gives Darkus 100. Are you ahead?',[['Yes, 450 to 400',true,'The ability adds to your total.'],['No, still behind',false,'350 + 100 = 450.']],['Earth Help'])]}],
uno:[
 {t:'Read a card',d:'Color, number and symbol.',s:[
  say('Every card','A card has a color and a number or a symbol. The corner mark shows it while you hold your hand.',['Red 7']),
  tap('Red 7',/^Corner mark$/,'Tap the corner mark.','That is what you see in a fan of cards.'),
  tap('Red 7',/^Center$/,'Tap the middle of the card.','The big number or symbol in the middle.')]},
 {t:'What can you play?',d:'Match the top card.',s:[
  say('Matching','Play a card that matches the top card’s color, number or symbol. A Wild can be played on anything.',['Red 7']),
  pick('The top card is Red 7. Choose every card you could play.',['Blue 7','Red Skip','Green 2','Wild'],
   L=>same(L,['Blue 7','Red Skip','Wild'])?[true,'A matching number, a matching color and a Wild.']:[false,'Look for a red card, a 7, or a Wild, and only those.']),
  quiz('You cannot play anything. What do you do?',[['Draw a card',true,'You draw from the pile.'],['Skip without drawing',false,'You draw first.']])]},
 {t:'Finish the game',d:'Action cards and calling UNO.',s:[
  say('Action cards','Skip makes the next player miss a turn. Reverse changes direction. Draw Two makes the next player take two.',['Red Skip','Red Reverse','Red Draw Two']),
  quiz('You play your second-to-last card. What must you do?',[['Say UNO',true,'If someone catches you before the next turn starts, you draw 2.'],['Nothing',false,'Say UNO, or risk drawing 2.']]),
  quiz('When may you play Wild Draw Four?',[['When you hold no card of the current color',true,'Otherwise the next player may challenge you.'],['Any time',false,'It has a condition: no card of the current color.']],['Wild Draw Four'])]}]};

const GAMENAMES=[['vanguard','Vanguard'],['yugioh','Yu-Gi-Oh!'],['magic','Magic'],['buddyfight','Buddyfight'],['bakugan','Bakugan'],['uno','Uno']];
const KEY='gs-academy';
const done=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}};
const finish=id=>{try{const d=done();d[id]=1;localStorage.setItem(KEY,JSON.stringify(d))}catch{}};

/* Card names are typed here with a straight or curly apostrophe; the data decides which. */
const lookup=(C,n)=>C[n]||C[n.replace(/\u2019/g,"'")];
const nameIn=(C,n)=>C&&C[n]?n:n.replace(/\u2019/g,"'");
function picture(g,n){
 const w=el('span','ac-pic');
 if(g==='uno'){w.innerHTML=unoCard(n);return w}
 const im=el('img');im.alt=n;im.src=shotSrc(g,n.replace(/\u2019/g,"'"));
 im.addEventListener('error',()=>{w.replaceChildren(el('span','ac-noimg',n))});w.append(im);return w}

let root=null,keys=null;
function close(){if(!root)return;root.remove();root=null;document.body.style.overflow='';removeEventListener('keydown',keys)}
function start(g){
 close();
 let game_=AC[g]?g:'vanguard';
 root=el('div','ac');root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Academy');
 const x=el('button','ac-x','✕');x.type='button';x.setAttribute('aria-label','Close the Academy');x.addEventListener('click',close);
 const body=el('div','ac-body');root.append(x,body);document.body.append(root);document.body.style.overflow='hidden';
 keys=e=>{if(e.key==='Escape')close()};addEventListener('keydown',keys);
 const btn=(cls,text,fn)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b};

 function home(){
  body.replaceChildren();root.dataset.g=game_;root.scrollTop=0;
  const d=done(),L=AC[game_],n=L.filter((_,i)=>d[game_+':'+i]).length;
  body.append(el('h2','ac-title','Academy'),el('p','ac-sub','Learn by doing: short lessons on real cards.'));
  const row=el('div','ac-games');
  GAMENAMES.forEach(([id,name])=>{const b=btn('ac-game',name,()=>{game_=id;home()});b.setAttribute('aria-pressed',String(id===game_));row.append(b)});
  const meter=el('div','ac-meter');const fill=el('span');fill.style.width=(n/L.length*100)+'%';meter.append(fill);
  body.append(row,el('p','ac-count',`${n} of ${L.length} lessons finished`),meter);
  L.forEach((les,i)=>{const ok=d[game_+':'+i],b=btn('ac-lesson','',()=>lesson(i));
   const t=el('span','ac-lt');t.append(el('b',null,les.t),el('small',null,les.d));
   b.append(el('span','ac-num',String(i+1)),t,el('span','ac-go',ok?'✓ Again':'Start'));body.append(b)});
 }

 async function lesson(i){
  const g=game_,les=AC[g][i];let at=0;
  const C=g==='uno'?null:await cardText(g);
  const step=()=>{
   body.replaceChildren();root.scrollTop=0;const s=les.s[at];
   const head=el('div','ac-head');head.append(btn('ac-back','‹ Lessons',home),el('span','ac-count',`${les.t} · ${at+1} of ${les.s.length}`));
   const meter=el('div','ac-meter'),fill=el('span');fill.style.width=(at/les.s.length*100)+'%';meter.append(fill);
   const out=el('div','ac-result');out.setAttribute('aria-live','polite');
   const next=btn('ac-next',at+1<les.s.length?'Next':'Finish lesson',()=>{if(at+1<les.s.length){at++;step()}else{finish(g+':'+i);home()}});
   next.hidden=s.t!=='say';
   const tell=(ok,text,extra)=>{out.className='ac-result '+(ok?'yes':'no');out.replaceChildren(el('b',null,ok?'Correct':'Not yet'),el('p',null,text),...(extra?[extra]:[]));
    if(ok){next.hidden=false;next.scrollIntoView({behavior:'smooth',block:'nearest'})}};
   body.append(head,meter,el('h3','ac-q',s.h||s.ask||s.q));
   const row=el('div','ac-cards');
   if(s.t==='say'){body.append(el('p','ac-p',s.p));(s.cards||[]).forEach(n=>row.append(picture(g,n)));body.append(row)}
   if(s.t==='quiz'){(s.cards||[]).forEach(n=>row.append(picture(g,n)));if(s.cards)body.append(row);
    const list=el('div','ac-answers');
    s.a.map(a=>[Math.random(),a]).sort((a,b)=>a[0]-b[0]).forEach(([,[text,ok,why]])=>list.append(btn('ac-answer',text,()=>tell(ok,why))));body.append(list)}
   if(s.t==='pick'){const order=s.p==='order',chosen=[],tiles=[];
    const paint=()=>tiles.forEach((t,k)=>{const j=chosen.indexOf(k);t.setAttribute('aria-pressed',String(j>=0));t.lastChild.textContent=j<0?'Choose':order?`Chosen ${j+1}`:'Chosen'});
    s.cards.forEach((n,k)=>{const t=btn('ac-tile','',()=>{const j=chosen.indexOf(k);j<0?chosen.push(k):chosen.splice(j,1);out.className='ac-result';out.replaceChildren();paint()});
     t.setAttribute('aria-label',n);t.append(picture(g,n),el('span','ac-name',n),el('span','ac-flag','Choose'));tiles.push(t);row.append(t)});
    body.append(row,btn('ac-check','Check',()=>{if(!chosen.length){tell(false,'Choose at least one card first.');return}tell(...s.check(chosen.map(k=>s.cards[k])))}))}
   if(s.t==='tap'){
    const c=g==='uno'?unoInfo(s.card):lookup(C,s.card),P=c?partsOf(g,c):[],stage=el('div','ac-stage'),pic=picture(g,nameIn(C,s.card));
    stage.append(pic);
    const right=p=>{const extra=el('div','ac-zoom'),im=pic.querySelector('img');
     if(im){const cv=el('canvas');extra.append(cv);const[x,y,w,h0]=p.rect;closeUp(cv,im,[x,y,w,h0||w*(im.naturalWidth/im.naturalHeight||.69)],g==='buddyfight'&&/^(Power|Defense) /.test(p.title)?90:p.turn||0)}
     tell(true,s.yes,im?extra:null)};
    stage.addEventListener('click',()=>tell(false,'Not there. Look again and tap the card.'));
    P.forEach(p=>{const t=el('button','ac-spot');t.type='button';t.setAttribute('aria-label',p.title);const[x,y,w,h]=p.rect;
     Object.assign(t.style,{left:x+'%',top:y+'%',width:w+'%'},p.round||!h?{aspectRatio:'1'}:{height:h+'%'});
     t.addEventListener('click',e=>{e.stopPropagation();s.part.test(p.title)?right(p):tell(false,'That is the '+p.title.toLowerCase()+'. Try another part.')});pic.append(t)});
    body.append(stage);
    if(!P.some(p=>s.part.test(p.title)))next.hidden=false;
   }
   body.append(out,next);
  };
  step();
 }
 home();
}
window.startAcademy=start;
})();
