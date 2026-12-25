// Plain-words help for the card viewer: what each label on a card means, and a clear layout for ability text.
/* ---- Vanguard ---- */
const VRACE={'Human':'A regular person, like a knight, soldier or mage.','High Beast':'A smart animal, often in armor, that fights beside the others.','Battleroid':'A fighting robot.','Elf':'A long-lived person with pointed ears, often good with magic.','Angel':'A winged being, often a healer or guardian.','Demon':'A being with dark powers. Not always evil.','Flame Dragon':'A dragon with fire powers.','Abyss Dragon':'A dragon with dark powers.','Noble':'A person from a powerful magic bloodline.','Alien':'A being from another world.','Bioroid':'A plant-like person, grown from seeds.','Mermaid':'A person with a fish tail. Many are singing idols.','Ghost':'A spirit of the dead.','Thunder Dragon':'A dragon with lightning powers.','Warbeast':'A beast person who walks and fights like a human.','Aquaroid':'A person made for life in water.','Workeroid':'A robot or machine built to do a job.','Gear Dragon':'A dragon made of gears and clockwork.','Cyberoid':'An artificial person, part machine.','Gearoid':'A person made of gears and clockwork.','Dinodragon':'A dinosaur-like dragon, often with weapons on it.','Vampire':'A blood-drinking night creature.','Gear Beast':'An animal made of gears and clockwork.','Dragonman':'A person with dragon features.','Giant':'A very big, strong person. Little Sage, Marron is one, even though he looks small.','Cosmo Dragon':'A dragon from outer space.','Succubus':'A charming demon.','Tear Dragon':'A dragon of the sea.','Sylph':'A small wind or nature fairy.','Cyber Dragon':'A dragon that is part machine.','Cyber Beast':'An animal that is part machine.','Insect':'A bug, or a person with bug features.','Talisman':'A being brought to life by a magic charm.','Cyber Golem':'A heavy machine body, like a walking statue.','Winged Dragon':'A smaller flying dragon.','Ogre':'A strong horned being from Japanese stories.','Cyber Fairy':'A fairy that is part machine.','Forest Dragon':'A dragon of the woods.','Gear Colossus':'A huge body made of gears.','Messiah':'A giant cosmic being tied to the fate of the planet.','Salamander':'A fire spirit.','Skeleton':'An undead made of bones.','Prayer Dragon':'A dragon born from people\'s prayers.','Space Dragon':'A dragon from outer space.','Chimera':'A mix of several creatures.','Wild Dragon':'An untamed dragon.','Zombie':'An undead body that still walks.','Golem':'A body of stone or clay brought to life.','Gillman':'A fish person.','Hydragrum':'A being tied to the Dragontree.','Goblin':'A small, sneaky creature.','Gnome':'A small earth spirit.','Dryad':'A tree spirit.','Royal Beast':'A noble beast.','Sylvan':'A forest creature.','Elemental':'A spirit of a natural force.','Kraken':'A giant sea monster.','Shadow Dragon':'A dragon of shadows.','Plasma Dragon':'A dragon with electric powers.','Wind Dragon':'A dragon with wind powers.','Nature Dragon':'A dragon of nature.','Earth Dragon':'A dragon of the earth.','Dragoroid':'A robot dragon.','Chrono Dragon':'A dragon with time powers.'};
const VNAT=['Dragon Empire','Keter Sanctuary','Dark States','Stoicheia','Brandt Gate','Lyrical Monasterio'];
const VGRADE=['Your starting card. You begin the game on one of these. It has no trigger symbol, so it is never a trigger.','Your first ride. It can also boost the unit in front of it.','Your second ride. From the front row, it can jump in to guard (Intercept).','Your main vanguard. It checks two cards when it attacks (Twin Drive).','Bigger than your normal rides. You use it for a huge turn.'];
/* ---- Yu-Gi-Oh! ---- */
const YATT={DARK:'darkness',LIGHT:'light',EARTH:'earth',WATER:'water',FIRE:'fire',WIND:'wind',DIVINE:'the gods'};
const YKIND={Normal:'no effect, only stats',Effect:'has a special effect',Fusion:'made by fusing monsters',Synchro:'made by adding up Levels with a Tuner',Xyz:'made by stacking monsters of the same Level',Link:'made by linking monsters, and it has no DEF',Pendulum:'can also sit in a Pendulum Zone',Tuner:'needed for a Synchro Summon',Ritual:'needs a Ritual Spell',Flip:'works when it is flipped face-up',Union:'can attach to another monster',Toon:'a cartoon version',Spirit:'goes back to your hand',Gemini:'gains its effect after a second summon'};
const YST={'Normal Spell':'Use it once on your turn, then it goes to the GY.','Continuous Spell':'Stays on the field and keeps working.','Quick-Play Spell':'Can be used fast, even on the other player\'s turn if you Set it first.','Equip Spell':'Attaches to one monster.','Field Spell':'Changes the whole field while it stays.','Ritual Spell':'Summons a Ritual Monster.','Speed Spell':'Only for Turbo Duels in the show. It needs Speed Counters.','Normal Trap':'Set it first, use it once from the next turn.','Continuous Trap':'Set it first. It stays on the field and keeps working.','Counter Trap':'The fastest kind. Only another Counter Trap can answer it.','Anime card':'Only from the show.'};
// One label on a card -> [name, value, what it means]
function explainStat(g,s,L){
 let m;
 if(g==='vanguard'){
  if(m=s.match(/^Grade (\d)/))return['Grade',m[1],m[1]==='0'&&L&&L.some(x=>/ Trigger$/.test(x))?'A grade 0 trigger card. It goes in your deck and helps when you check it.':VGRADE[Math.min(4,+m[1])]];
  if(m=s.match(/^Power (.+)/))return['Power',m[1],'How hard it hits, and how hard it is to hit.'];
  if(m=s.match(/^Shield (.+)/))return['Shield',m[1],'How much it adds when you guard with it.'];
  if(m=s.match(/^(\w+) Trigger/))return['Trigger',m[1],{Critical:'One more damage when you check it.',Draw:'Draw a card when you check it.',Stand:'Stand a rested rear-guard when you check it.',Heal:'You may recover one damage when you check it.',Front:'Powers up your whole front row when you check it.',Over:'A huge bonus. You can only have one in your deck.'}[m[1]]||''];
  if(/ Order$/.test(s))return['Card type',s,'A one-time or lasting effect, not a unit.'];
  if(s==='G Unit')return['Card type',s,'Waits in the G zone. You Stride onto it for one turn.'];
  if(s==='Sentinel')return['Card type',s,'A perfect guard: it can stop any attack.'];
  if(VRACE[s])return['Race',s,VRACE[s]];
  if(VNAT.includes(s))return['Nation',s,'The part of the planet it fights for. Your deck uses one nation.'];
  if((GAMES.vanguard.tabs.Clans||[]).some(x=>x.t===s))return['Clan',s,'The team it belongs to. Most decks use one clan.'];
  return['Race',s,'What kind of creature it is.']}
 if(g==='yugioh'){
  if(YATT[s])return['Attribute',s,'Its element: '+YATT[s]+'. Some effects only work on one Attribute.'];
  if(m=s.match(/^Level (.+)/))return['Level',m[1],+m[1]<5?'You can Normal Summon it without a Tribute.':+m[1]<7?'Needs 1 Tribute for a Normal Summon.':'Needs 2 Tributes for a Normal Summon.'];
  if(m=s.match(/^Rank (.+)/))return['Rank',m[1],'You stack monsters of this Level to summon it.'];
  if(m=s.match(/^Link (.+)/))return['Link',m[1],'How many Link Materials it takes.'];
  if(m=s.match(/^Pendulum Scale (.+)/))return['Scale',m[1],'Sets which Levels you can Pendulum Summon.'];
  if(/^ATK/.test(s))return['Stats',s,s.includes('DEF')?'ATK is for attacking. DEF is for when it lies sideways to defend.':'ATK is for attacking.'];
  if(YST[s])return['Card type',s,YST[s]];
  const p=s.split('/').map(x=>x.trim()).filter(Boolean);
  return['Type',p.join(' / '),(YKIND[p[0]]?'':p[0]+' is what kind of creature it is. ')+p.slice(YKIND[p[0]]?0:1).filter(x=>YKIND[x]).map(x=>x+': '+YKIND[x]).join('. ')+(p.slice(YKIND[p[0]]?0:1).some(x=>YKIND[x])?'.':'')]}
 if(g==='magic'){
  if(m=s.match(/^Cost (.+)/)){const C={W:'white',U:'blue',B:'black',R:'red',G:'green'},c=[...new Set(m[1].split(/[\s/]+/))].filter(x=>C[x]).map(x=>C[x]),n=m[1].match(/\d+/);return['Cost',m[1],'Mana you pay: '+[n&&+n[0]?n[0]+' of any kind':'',c.length?c.join(' and '):''].filter(Boolean).join(', plus ')+'.']}
  if(m=s.match(/^Loyalty (.+)/))return['Loyalty',m[1],'Its health. Abilities raise or lower it.'];
  if(/^(Common|Uncommon|Rare|Mythic)/.test(s))return['Rarity',s,'How hard it is to find in packs.'];
  if(/^[\d*+X]+\/[\d*+X]+$/.test(s))return['Power / toughness',s,'Damage it deals / damage it can take.'];
  const[a,b]=s.split(' — ');return['Card type',s,[/Legendary/.test(a)?'Legendary: you can only have one out at a time.':'',b&&/Creature/.test(a)?b+' is what kind of creature it is.':'',/Land/.test(a)?'Gives you mana. Play one each turn.':'',/Saga/.test(b||'')?'Tells a story: a new chapter happens each turn.':'',/Vehicle/.test(b||'')?'Tap creatures to crew it, then it can fight.':'',/^Battle/.test(a)?'Attack it to defeat it and get the other side.':'',/Equipment/.test(b||'')?'Attaches to a creature.':'',/Aura/.test(b||'')?'Attaches to another card.':'',!b&&/Instant/.test(a)?'You can cast it at almost any time.':'',!b&&/Sorcery/.test(a)?'You can only cast it on your own turn.':'',!b&&/Enchantment/.test(a)?'Stays out and keeps working.':'',!b&&/Artifact/.test(a)?'A magic object.':''].filter(Boolean).join(' ')]}
 if(g==='buddyfight'){
  if(m=s.match(/^Size (.+)/))return['Size',m[1],'Your monsters can add up to size 3 at most.'];
  if(m=s.match(/^Power (.+)/))return['Power',m[1],'Must match or beat the target\'s defense.'];
  if(m=s.match(/^Critical (.+)/))return['Critical',m[1],'How much life a hit takes.'];
  if(m=s.match(/^Defense (.+)/))return['Defense',m[1],'How hard it is to destroy.'];
  if(/World$/.test(s))return['World',s,'You need this World\'s flag to use it.'];
  const K={Monster:'Fights for you on the field.',Spell:'A one-time or lasting trick.',Item:'A weapon you hold yourself.',Impact:'A finishing move for your final phase.',Flag:'Decides which cards your deck can use.'};
  if(K[s])return['Card type',s,K[s]];
  return['Attribute',s,'The groups it belongs to. Other cards may look for them.']}
 if(g==='bakugan'){
  if(m=s.match(/^(\w+) \+(\d+)/))return[m[1],'+'+m[2],'G-Power for '+m[1]+' Bakugan here.'];
  return['Card type',s,{Gold:'Extra bonuses for certain Bakugan.',Silver:'A basic gate.',Copper:'Has an unusual rule.',Green:'Strong, often tied to one attribute.',Blue:'A simple power boost.',Red:'For one special situation.'}[s.split(' ')[0]]||'']}
 if(g==='uno')return[/points?$/.test(s)?'Points':/card$/.test(s)?'Card type':'Color',s,/points?$/.test(s)?'What it scores for the winner.':''];
 if(g==='onepiece'){
  if(m=s.match(/^Cost (.+)/))return['Cost',m[1],'DON!! you rest to play it.'];
  if(m=s.match(/^Life (.+)/))return['Life',m[1],'Face-down cards you start with.'];
  if(m=s.match(/^Power (.+)/))return['Power',m[1],'The bigger number wins a battle. A tie goes to the attacker.'];
  if(m=s.match(/^Counter (.+)/))return['Counter',m[1],'Added when you trash it from your hand while defending.'];
  if(/^(Leader|Character|Event|Stage)$/.test(s))return['Card type',s,''];
  if(/^(Slash|Strike|Ranged|Special|Wisdom)$/.test(s))return['Attribute',s,'How it fights.'];
  if(s==='Red')return['Color',s,'Must match your Leader.'];
  if(/^ST/.test(s))return['Card number',s,''];
  return['Type',s,'Other cards may look for it.']}
 return['',s,'']}
function statRows(g,L){
 const d=el('dl','cv-rows');const bonus=[];
 L.forEach(s=>{const[k,v,w]=explainStat(g,s,L);if(g==='bakugan'&&/^\+/.test(v)){bonus.push(s);return}const r=el('div');r.append(el('dt',null,k));const c=el('dd');c.append(el('b',null,v));if(w)c.append(el('span',null,w));r.append(c);d.append(r)});
 if(bonus.length){const r=el('div');r.append(el('dt',null,'G-Power'));const c=el('dd');c.append(el('b',null,bonus.join(' · ')),el('span',null,'What each attribute gains on this gate.'));r.append(c);d.append(r)}
 return d}
/* ---- Words in the rules text that a new player may not know ---- */
const WORDS={
 vanguard:[[/^(?:[\w ]+-)?\[AUTO\]/m,'AUTO','Happens by itself when its moment comes.'],[/^(?:[\w ]+-)?\[ACT\]/m,'ACT','You choose to use it, in your main phase.'],[/^(?:[\w ]+-)?\[CONT\]/m,'CONT','Always on while it is in that place.'],[/\(VC|VC\)/,'VC','Vanguard circle: the front middle spot, where your vanguard stands.'],[/\(RC|RC\)|\/RC/,'RC','Rear-guard circle: the five spots for your helpers.'],[/\(GC|GC\)/,'GC','Guardian circle: where you put cards to block.'],[/1\/Turn/,'1/Turn','Only once each turn.'],[/Counter Blast/,'Counter Blast','Turn that many damage cards face down to pay.'],[/Soul Blast/,'Soul Blast','Drop that many cards from under your vanguard to pay.'],[/Soul Charge/,'Soul Charge','Put the top cards of your deck under your vanguard.'],[/Energy Blast/,'Energy Blast','Spend that much energy.'],[/Counter Charge/,'Counter Charge','Turn that many damage cards face up again.'],[/\bsoul\b/,'Soul','The stack of cards under your vanguard.'],[/\bretire/i,'Retire','Send a rear-guard to the drop zone.'],[/Limit Break (\d)/,'Limit Break','Works only when you have that much damage or more.'],[/Generation Break/,'Generation Break','Works only when you have that many face-up G units.'],[/\bbind/i,'Bind','Set a card aside in the bind zone.'],[/\[Stand\]/,'Stand','Turn it upright, so it can attack again.'],[/\[Rest\]|Rest this/,'Rest','Turn it sideways.'],[/\bboost/i,'Boost','A back-row unit adds its power to the one in front.'],[/Twin Drive|[Dd]rive check/,'Drive check','Flip the top card of your deck when your vanguard attacks.'],[/\bStride/,'Stride','Put a G unit on your vanguard for one turn.'],[/superior/i,'Superior','For free, outside the normal way.'],[/\block(ed)?\b/i,'Lock','Turn a unit face down so it can\'t do anything.'],[/Sentinel/,'Sentinel','A perfect guard. Four at most in a deck.'],[/cannot be hit/,'Cannot be hit','The attack misses, however strong it is.'],[/Legion/,'Legion','Two vanguards fight side by side.'],[/Persona/,'Persona','Uses another copy of the same card.']],
 yugioh:[[/\bGY\b|Graveyard/,'GY','Graveyard: your used and destroyed cards.'],[/Tribute/,'Tribute','Give up a monster to pay for something.'],[/Special Summon/,'Special Summon','An extra summon, on top of your one Normal Summon.'],[/Normal Summon/,'Normal Summon','The one summon you get each turn.'],[/banish/i,'Banish','Remove a card from play, past the GY.'],[/negate/i,'Negate','Cancel it.'],[/Quick Effect/,'Quick Effect','Can be used on the other player\'s turn too.'],[/\bSet\b/,'Set','Put it face down.'],[/Extra Deck/,'Extra Deck','The side pile for Fusion, Synchro, Xyz and Link Monsters.'],[/Xyz Material|detach/i,'Xyz Material','The cards under an Xyz Monster. You detach them to pay.'],[/\btarget/i,'Target','Pick a card before the effect happens.'],[/piercing/,'Piercing','Damage goes through a defending monster.'],[/Tuner/,'Tuner','The monster a Synchro Summon needs.'],[/once per turn/i,'Once per turn','Only one time each turn.']],
 magic:[[/Flying|flying/,'Flying','Only flyers and reach can block it.'],[/\bHaste|haste/,'Haste','Can attack the turn it arrives.'],[/Vigilance|vigilance/,'Vigilance','Attacks without tapping.'],[/Lifelink|lifelink/,'Lifelink','Its damage also gives you life.'],[/Trample|trample/,'Trample','Extra damage goes through to the player.'],[/Deathtouch|deathtouch/,'Deathtouch','Any damage it deals to a creature is deadly.'],[/First strike|first strike/,'First strike','Deals its damage first.'],[/Flash\b/,'Flash','Can be cast at almost any time.'],[/\{T\}|\bTap\b|\btap\b/,'Tap','Turn it sideways to use it.'],[/\bexile/i,'Exile','Remove from the game zone, past the graveyard.'],[/[Ss]acrifice/,'Sacrifice','Put your own card into the graveyard.'],[/\bgraveyard/,'Graveyard','Your used and destroyed cards.'],[/\btoken/,'Token','A permanent made by an effect. It isn\'t a card from your deck.'],[/[Ss]cry/,'Scry','Look at the top cards and choose to keep or bottom them.'],[/Equip\b/,'Equip','Pay to attach it to your creature.'],[/\+1\/\+1 counter/,'+1/+1 counter','A marker that makes a creature bigger for good.']],
 buddyfight:[[/gauge/i,'Gauge','Your energy pile. You pay costs from it.'],[/\[Counter\]/,'Counter','Can be used on the other player\'s turn.'],[/\[Cast Cost\]/,'Cast Cost','What you pay to use the spell or impact.'],[/\[Call Cost\]/,'Call Cost','What you pay to put the monster out.'],[/\[Equip Cost\]/,'Equip Cost','What you pay to hold the item.'],[/Soulguard/,'Soulguard','Drop a card from its soul and it survives.'],[/Penetrate/,'Penetrate','Destroying the center monster also hurts the player.'],[/Double Attack/,'Double Attack','It can attack twice.'],[/Triple Attack/,'Triple Attack','It can attack three times.'],[/Counterattack/,'Counterattack','Hits back if it survives an attack.'],[/\[Move\]/,'Move','Can change spots during the attack phase.'],[/nullif/i,'Nullify','Cancel it.'],[/drop zone/i,'Drop zone','Your used and destroyed cards.'],[/link attack/i,'Link attack','Several cards attack together.']],
 bakugan:[[/G-Power/,'G-Power','A Bakugan\'s strength. The higher one wins.'],[/Power Level/,'Power Level','How many battles have been won: it goes up during the game.'],[/used pile/,'Used pile','Cards and Bakugan already spent.']]};
WORDS.uno=[];
WORDS.onepiece=[[/\[Blocker\]/,'Blocker','Rest it to take an attack aimed at another of your cards.'],[/\[Rush\]/,'Rush','Can attack on the turn it is played.'],[/\[Trigger\]/,'Trigger','Used when the card comes out of your Life.'],[/\[Counter\]/,'Counter','Power you add while defending.'],[/\[On Play\]/,'On Play','Happens when the card is played.'],[/\[When Attacking\]/,'When Attacking','Happens when the card attacks.'],[/\[Activate: Main\]/,'Activate: Main','You choose to use it in your Main Phase.'],[/\[Once Per Turn\]/,'Once Per Turn','One time each turn.'],[/\[DON!! x\d\]/,'DON!! x1','Works while the card has at least that many DON!! on it.'],[/K\.O\./,'K.O.','The Character is defeated and goes to the trash.']];
// Everyday words every player learns first. A card's Key terms leave these out; the full meanings stay in Game Coach.
const BASICW={vanguard:['AUTO','ACT','CONT','VC','RC','GC','1/Turn','Soul','Retire','Stand','Rest','Boost','Drive check','Damage check','Damage zone','Drop zone','Guard','Shield'],yugioh:['GY','Tribute','Normal Summon','Set','Extra Deck','Target','Once per turn'],magic:['Tap','Graveyard','Mana','Land'],buddyfight:['Gauge','Drop zone','Cast Cost','Call Cost','Equip Cost','Impact'],bakugan:['G-Power','Power Level','Used pile']};
const specialWord=(g,k)=>!(BASICW[g]||[]).includes(k);
function wordList(g,t){
 const L=(WORDS[g]||[]).filter(([r,k])=>r.test(t)&&specialWord(g,k));if(!L.length)return null;
 const d=el('details','fold cv-words'),o=el('dl');d.append(el('summary',null,'Key terms'));L.forEach(([,k,w])=>{const r=el('div');r.append(el('dt',null,k),el('dd',null,w));o.append(r)});d.append(o);return d}
/* ---- Ability text, laid out: label on its own line, then the cost, then what happens. The words are never changed. ---- */
const airy=s=>s.replace(/\[(Power|Critical|Shield|Drive|Stand|Rest)\]/g,'$1').replace(/\b(Power|Critical|Shield|Drive)([+-]\d)/g,'$1 $2').replace(/([a-z)\]"”»]):(?=[^\s\d/])/g,'$1: ').replace(/\](?=[A-Za-z(])/g,'] ').replace(/([a-z.])\((?=[A-Za-z])/g,'$1 (');
const CIR={VC:'Vanguard circle',RC:'Rear-guard circle',GC:'Guardian circle'};
function cutCost(t){
 const p=t.match(/^(?:COST\s*)?\[/);if(!p)return['',t];let n=0;
 for(let i=p[0].length-1;i<t.length;i++){if(t[i]==='[')n++;else if(t[i]===']'&&!--n)return[t.slice(p[0].length,i),t.slice(i+1).replace(/^[,\s]+/,'')]}
 return['',t]}
const VRULE=/^(?:([A-Z][\w ]{1,22})-)?\[(AUTO|ACT|CONT)\]\s*(?:\(([^)]{1,16})\))?\s*(1\/Turn)?\s*([^:["“]*?)\s*:\s*(.+)$/s;
// Some headings are split over two lines in the source: put them back together.
const ruleLines=(t,g)=>{const o=[];t.split(/\n+/).map(x=>x.trim()).filter(x=>x&&!/^-+$/.test(x)).forEach(x=>{const l=o[o.length-1];if(g==='vanguard'&&l&&/^(?:[A-Z][\w ]{1,22}-)?\[(AUTO|ACT|CONT)\]/.test(l)&&!VRULE.test(l)&&!/^(?:[A-Z][\w ]{1,22}-)?\[(AUTO|ACT|CONT)\]/.test(x))o[o.length-1]=l+' '+x;else o.push(x)});return o};
function ruleText(t,g){
 const f=document.createDocumentFragment();
 ruleLines(t,g).forEach(p=>{
  const e=el('div','cv-rule');f.append(e);
  const m=g==='vanguard'&&p.match(VRULE);
  if(m){
   const h=el('p','cv-head');h.append(el('b','cv-k '+m[2].toLowerCase(),m[2]));
   if(m[3])m[3].split('/').forEach(x=>h.append(el('span','cv-tag',CIR[x]?CIR[x]+' ('+x+')':x)));
   if(m[4])h.append(el('span','cv-tag','Once per turn (1/Turn)'));
   const c=(m[5]||'').match(/^([^(]*)(\(.*\))?(.*)$/s);const lab=[m[1],c&&c[1].trim()].filter(Boolean).join(' · ');if(lab)h.append(el('span','cv-tag on',lab));e.append(h);
   if(c&&c[2])e.append(el('p','cv-note',airy(c[2].slice(1,-1))+(c[3]||'')));
   const[cost,rest]=cutCost(m[6]);if(cost){const q=el('p','cv-cost');q.append(el('b',null,'Cost'),airy(cost));e.append(q)}
   if(rest)e.append(el('p',null,airy(rest)));return}
  const b=g!=='vanguard'&&p.match(/^\[([^\]]{2,24})\]\s*(.*)$/s);
  if(b){const h=el('p','cv-head');h.append(el('b','cv-k act',b[1]));e.append(h);if(b[2])e.append(el('p',null,airy(b[2])));return}
  e.append(el('p',null,airy(p)))});
 return f}
/* ---- When a card was played in the show. A list is episode numbers, a "2012-01" is the month the card came out. ---- */
const SERN={CV:'Cardfight!! Vanguard',V:'the 2018 reboot',G:'Vanguard G',GC:'Vanguard G: GIRS Crisis and Stride Gate',NX:'Vanguard G: NEXT',Z:'Vanguard G: Z',DM:'Yu-Gi-Oh!',GX:'Yu-Gi-Oh! GX','5D':'Yu-Gi-Oh! 5D\'s',ZX:'Yu-Gi-Oh! ZEXAL',AV:'Yu-Gi-Oh! ARC-V',VR:'Yu-Gi-Oh! VRAINS'};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const epRuns=L=>{const o=[];L.forEach(n=>{const l=o[o.length-1];if(l&&n===l[1]+1)l[1]=n;else o.push([n,n])});return o.map(([a,b])=>a===b?''+a:b===a+1?a+', '+b:a+'–'+b)};
const epShort=w=>{if(!w)return'';if(typeof w==='string')return'Released '+MON[+w.slice(5)-1]+' '+w.slice(0,4);const r=epRuns(w),c=r.slice(0,2);return'Ep '+c.join(', ')+(r.length>2?'\u00a0+':'')};
function epBox(w,ser,g){
 // Nothing shows until the button is pressed, so it never sits over the card.
 const e=el('div','cv-when');if(!w)return e;
 const eps=Array.isArray(w),word=eps?'episodes':'release date';
 const text=eps?(w.length>1?'Episodes ':'Episode ')+epRuns(w).join(', ')+(SERN[ser]?' of '+SERN[ser]:''):'Released '+MON[+w.slice(5)-1]+' '+w.slice(0,4);
 const b=el('button','btn','Show '+word),o=el('p','cv-when-t',text);b.type='button';b.setAttribute('aria-expanded','false');o.hidden=true;
 b.addEventListener('click',()=>{o.hidden=!o.hidden;b.setAttribute('aria-expanded',String(!o.hidden));b.textContent=(o.hidden?'Show ':'Hide ')+word});
 e.append(b,o);return e}
