/* ---- Battle calculator: who wins a fight, and by how much, for each game ---- */
const cel=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
const CALC={
 vanguard:{t:'Power against power',d:'An attack hits when the attacker\'s power is equal to or higher than the defender\'s power. Guard cards add their shield to the defender.',
  f:[['ap','Attacker power',13000],['boost','Boost from the unit behind',8000],['abonus','Other power bonuses',0],['crit','Critical',1],['dp','Defender power',13000],['shield','Shield from guards',0]],
  run(v){const atk=v.ap+v.boost+v.abonus,def=v.dp+v.shield,hit=atk>=def,gap=atk-v.dp,steps=(Math.floor(gap/5000)+1)*5000;
   return{ok:hit,big:hit?'The attack hits':'The attack is stopped',lines:[`Attack: ${atk.toLocaleString()} power. Defense: ${def.toLocaleString()}.`,hit?`If it hits the vanguard, it deals ${v.crit} damage.`:`The defender is ${(def-atk).toLocaleString()} power ahead.`,gap>=0?`To stop it, the defender needs more than ${gap.toLocaleString()} shield in total. In steps of 5000, that means guarding with ${steps.toLocaleString()}.`:'The defender is already ahead without any guard.']}}},
 yugioh:{t:'ATK against ATK or DEF',d:'Compare the attacker\'s ATK with the target\'s ATK in Attack Position, or its DEF in Defense Position. A direct attack deals the full ATK.',
  f:[['ap','Attacker ATK',2500],['tgt','Target',['Attack Position','Defense Position','No monster (direct attack)']],['tv','Target ATK or DEF',2000],['pierce','Attacker has piercing damage',false]],
  run(v){const A=v.ap,T=v.tv;
   if(v.tgt===2)return{ok:true,big:`Direct attack: ${A} damage`,lines:['There is no monster to attack, so your opponent takes damage equal to the ATK.']};
   if(v.tgt===0){if(A>T)return{ok:true,big:'The target is destroyed',lines:[`Your opponent takes ${A-T} damage (${A} minus ${T}).`]};
    if(A<T)return{ok:false,big:'Your attacker is destroyed',lines:[`You take ${T-A} damage (${T} minus ${A}).`]};
    return{ok:null,big:A===0?'Nothing happens':'Both monsters are destroyed',lines:[A===0?'Both have 0 ATK, so neither is destroyed.':'They have the same ATK, so both are destroyed and nobody takes damage.']}}
   if(A>T)return{ok:true,big:'The target is destroyed',lines:[v.pierce?`Piercing: your opponent takes ${A-T} damage.`:'A monster in Defense Position takes no damage to its owner, unless the attacker has piercing damage.']};
   if(A<T)return{ok:false,big:'Nothing is destroyed',lines:[`The DEF is higher, so you take ${T-A} damage. Your attacker stays on the field.`]};
   return{ok:null,big:'Nothing happens',lines:['ATK and DEF are equal: nothing is destroyed and nobody takes damage.']}}},
 buddyfight:{t:'Power against defense',d:'A monster is destroyed when the attacking power is equal to or higher than its defense. An attack on the fighter deals damage equal to the critical. In a link attack, add the attackers\' power and critical together.',
  f:[['p1','Attacker 1 power',5000],['c1','Attacker 1 critical',2],['p2','Attacker 2 power (link attack, 0 if none)',0],['c2','Attacker 2 critical',0],['tgt','Target',['A monster','The fighter']],['def','Monster\'s defense',5000],['pen','Attacker has Penetrate',false]],
  run(v){const P=v.p1+v.p2,C=v.c1+v.c2;
   if(v.tgt===1)return{ok:true,big:`The fighter takes ${C} damage`,lines:[`Total critical: ${C}. Each point is 1 life.`,'Your opponent can still nullify or block the attack with cards.']};
   const kill=P>=v.def;return{ok:kill,big:kill?'The monster is destroyed':'The monster survives',lines:[`Total power ${P.toLocaleString()} against defense ${v.def.toLocaleString()}.`,kill?(v.pen?`Penetrate: if that monster was on the center, the fighter also takes ${C} damage.`:'No damage goes to the fighter unless the attacker has Penetrate.'):`You need ${(v.def-P).toLocaleString()} more power.`]}}},
 magic:{t:'Combat damage',d:'Each creature deals damage equal to its power to the other. A creature dies when the damage it takes is equal to or more than its toughness.',
  f:[['ap','Attacker power',3],['at','Attacker toughness',3],['blk','Blocked?',['Yes, by one creature','No, unblocked']],['bp','Blocker power',2],['bt','Blocker toughness',2],['fs','Attacker has first strike',false],['dt','Attacker has deathtouch',false],['tr','Attacker has trample',false]],
  run(v){if(v.blk===1)return{ok:true,big:`Your opponent takes ${v.ap} damage`,lines:['Nothing blocked, so all the attacker\'s power goes to the player.']};
   const lethal=v.dt?Math.min(1,v.bt):v.bt,bDies=v.ap>=lethal&&v.ap>0,excess=v.tr?Math.max(0,v.ap-lethal):0;
   const aDies=!(v.fs&&bDies)&&v.bp>=v.at&&v.bp>0;
   const lines=[];
   lines.push(bDies?`The blocker dies (${v.dt?'deathtouch: any damage is enough':v.ap+' damage against '+v.bt+' toughness'}).`:`The blocker survives (${v.ap} damage against ${v.bt} toughness).`);
   lines.push(v.fs&&bDies?'First strike: the blocker dies before it can deal damage back.':aDies?`The attacker dies (${v.bp} damage against ${v.at} toughness).`:`The attacker survives (${v.bp} damage against ${v.at} toughness).`);
   if(v.tr)lines.push(excess?`Trample: ${excess} extra damage goes to the player.`:'Trample: no damage left over for the player.');
   return{ok:bDies&&!aDies?true:aDies&&!bDies?false:null,big:bDies&&aDies?'Both creatures die':bDies?'Your attacker wins':aDies?'The blocker wins':'Both survive',lines}}},
 bakugan:{t:'G-Power against G-Power',d:'In a battle on a Gate Card, add each Bakugan\'s G-Power to its Gate Card and Ability Card bonuses. The higher total wins the battle.',
  f:[['g1','Your Bakugan\'s G-Power',450],['gate1','Your Gate Card bonus',0],['ab1','Your Ability Card bonuses',0],['g2','Opponent\'s G-Power',400],['gate2','Their Gate Card bonus',0],['ab2','Their Ability Card bonuses',0]],
  run(v){const a=v.g1+v.gate1+v.ab1,b=v.g2+v.gate2+v.ab2;
   return{ok:a>b?true:a<b?false:null,big:a>b?'Your Bakugan wins':a<b?'Their Bakugan wins':'It is a tie',lines:[`Your total: ${a} Gs. Theirs: ${b} Gs.`,a===b?'Check your rulebook for how ties are settled.':`The gap is ${Math.abs(a-b)} Gs.`,'Gate and Ability Cards can also change who wins in other ways, so read each card.']}}},
 onepiece:{t:'Power against power',d:'An attack succeeds when the attacker\'s power is equal to or higher than the defender\'s power. Counter cards add power to the card being attacked.',
  f:[['ap','Attacker power',5000],['don','DON!! given to the attacker (+1000 each, on your turn)',0],['abonus','Other power bonuses',0],['tgt','Target',['A Leader','A rested Character']],['dbl','Attacker has Double Attack',false],['dp','Defender power',5000],['counter','Counter power added',0]],
  run(v){const atk=v.ap+v.don*1000+v.abonus,def=v.dp+v.counter,hit=atk>=def;
   return{ok:hit,big:hit?'The attack succeeds':'The attack fails',lines:[`Attack: ${atk.toLocaleString()} power. Defense: ${def.toLocaleString()}.`,hit?(v.tgt===0?`The Leader takes ${v.dbl?2:1} damage from Life.`:'The Character is K.O.\'d.'):`The defender is ${(def-atk).toLocaleString()} power ahead.`,hit?`To stop it, use a Blocker, or add at least ${((Math.floor((atk-def)/1000)+1)*1000).toLocaleString()} counter power.`:'Nothing happens to the defender.']}}},
 uno:{t:'Round score',d:'When someone plays their last card, they score points for every card still in the other players\' hands. The first player to 500 points wins.',
  f:[['num','Total of the number cards left (face value)',0],['act','Skip, Reverse and Draw Two cards left',0],['wild','Wild and Wild Draw Four cards left',0],['have','Winner\'s score before this round',0]],
  run(v){const pts=v.num+v.act*20+v.wild*50,tot=v.have+pts;
   return{ok:tot>=500,big:`${pts} points this round`,lines:[`Number cards ${v.num}, action cards ${v.act} × 20, wild cards ${v.wild} × 50.`,`New total: ${tot}.`,tot>=500?'That reaches 500, so the game is won.':`${500-tot} more to reach 500.`]}}}
};
function calcPage(){
 setAccent(ALLC);document.title='Battle calculator · Game Synergy';app.textContent='';
 const keys=Object.keys(CALC).filter(k=>GAMES[k]);let gk=keys.includes(prefs().start)?prefs().start:keys[0];
 const wrap=cel('div','enter calc');
 wrap.innerHTML='<section class="hero"><p class="eyebrow">Tool</p><h1 class="grad">Battle calculator</h1><p class="muted lead">Type in the numbers from your cards and see who wins a fight, and by how much.</p></section>';
 const pick=cel('div','ask-g calc-pick');pick.setAttribute('role','group');pick.setAttribute('aria-label','Game');
 const body=cel('div','card calc-body');
 keys.forEach(k=>{const b=cel('button');b.type='button';b.style.setProperty('--c',GAMES[k].color);b.innerHTML=gameIcon(k,22)+' '+(GAMES[k].short||GAMES[k].name);b.setAttribute('aria-pressed',String(k===gk));
  b.addEventListener('click',()=>{gk=k;pick.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw()});pick.append(b)});
 wrap.append(pick,body,cel('p','muted cr','A simplified helper for learning. Card effects can change any of these results, so check the official rules when it matters.'));
 app.append(wrap);
 function draw(){
  const C=CALC[gk];setAccent(GAMES[gk].color);body.replaceChildren();
  body.append(cel('h2',null,C.t),cel('p','muted',C.d));
  const form=cel('div','calc-form'),out=cel('div','calc-out');out.setAttribute('role','status');out.setAttribute('aria-live','polite');
  const inputs={};
  C.f.forEach(([id,label,def])=>{const row=cel('label','calc-row');
   if(Array.isArray(def)){row.append(cel('span',null,label));const s=cel('select');def.forEach((o,i)=>{const op=cel('option',null,o);op.value=i;s.append(op)});inputs[id]=s;row.append(s)}
   else if(typeof def==='boolean'){row.classList.add('chk');const c=cel('input');c.type='checkbox';c.checked=def;inputs[id]=c;row.append(c,cel('span',null,label))}
   else{row.append(cel('span',null,label));const n=cel('input');n.type='number';n.inputMode='numeric';n.value=def;n.min='0';n.step=(gk==='onepiece'&&id!=='don')||gk==='vanguard'||gk==='buddyfight'?'1000':gk==='yugioh'?'100':gk==='bakugan'?'10':'1';inputs[id]=n;row.append(n)}
   form.append(row)});
  const calc=()=>{const v={};for(const k in inputs){const e=inputs[k];v[k]=e.type==='checkbox'?e.checked:e.tagName==='SELECT'?+e.value:Math.max(0,+e.value||0)}
   const r=C.run(v);out.className='calc-out '+(r.ok===true?'win':r.ok===false?'lose':'even');out.innerHTML='';out.append(cel('p','calc-big',r.big));const ul=cel('ul');r.lines.forEach(l=>ul.append(cel('li',null,l)));out.append(ul)};
  form.addEventListener('input',calc);form.addEventListener('change',calc);
  body.append(form,out);calc()}
 draw()}
