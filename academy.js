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
onepiece:[
 {t:'Read a card',d:'Cost, power and counter.',s:[
  say('The numbers on a card','Cost is in the top left corner. Power is in the top right. Many Characters also have a Counter value, and a Leader shows Life.'),
  quiz('Where do you look for a card’s cost?',[['The top left corner',true,'That is how many DON!! you rest to play it.'],['The top right corner',false,'The top right is its power.']]),
  quiz('Which card has Life instead of a cost?',[['The Leader',true,'Its Life number sets how many Life cards you start with.'],['A Character',false,'Characters have a cost.'],['A Stage',false,'Stages have a cost.']]),
  quiz('What is a Counter value for?',[['Adding power while you defend',true,'Trash the card from your hand during the Counter Step.'],['Attacking harder',false,'It only helps the player being attacked.']])]},
 {t:'Pay with DON!!',d:'Rest them to play cards.',s:[
  say('DON!! cards','They sit in your cost area. To play a card, turn as many active DON!! sideways as its cost.'),
  quiz('You have 4 active DON!!. Can you play a cost 3 Character and then a cost 2 Character?',[['No, that needs 5',true,'3 + 2 is more than 4.'],['Yes',false,'After the first you have only 1 left.']]),
  quiz('You have 5 active DON!! and play a cost 3 card. How many can still be used?',[['2',true,'5 − 3 = 2.'],['5',false,'Three of them are rested now.']]),
  quiz('How much power does one DON!! add when given to a Character?',[['+1000, during your turn',true,'It helps your attacks, not your defense on their turn.'],['+1000, all the time',false,'Only during your turn.'],['+2000',false,'Each one adds 1000.']])]},
 {t:'Win a battle',d:'Equal power is enough.',s:[
  say('Comparing power','The attacker wins if its power is equal to or higher than the defender’s. A Character that loses is K.O.’d. A Leader takes 1 damage.'),
  quiz('A 5000 Character attacks a 5000 Leader. What happens?',[['The Leader takes 1 damage',true,'A tie goes to the attacker.'],['Nothing, it is a tie',false,'Equal power is enough to hit.']]),
  quiz('A 6000 attack is coming at your 5000 Leader. How much Counter stops it?',[['2000',true,'7000 is higher than 6000.'],['1000',false,'6000 against 6000 is a tie, and a tie still hits.']]),
  quiz('Which Characters can you attack?',[['Only rested ones',true,'Upright Characters are safe.'],['Any of them',false,'The target has to be rested.']])]}],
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

/* ---------- More lessons: playing a turn (4 to 6), then playing smart (7 to 9) ---------- */
const order=(q,list,right,yes,no)=>pick(q,list,L=>L.join('|')===right.join('|')?[true,yes]:[false,no],'order');
const steps=(q,right,yes)=>{
 // Mixed the same way every time, and never just the answer forwards or backwards.
 const n=right.length,order={3:[1,2,0],4:[2,0,3,1],5:[2,4,0,3,1],6:[3,0,4,1,5,2]}[n]||right.map((x,i)=>(i+2)%n);
 return{t:'seq',q,cards:order.map(i=>right[i]),right,yes}};
const L=(t,d,...s)=>({t,d,s});
const MORE={
onepiece:[
 L('Set up a game','Leader, deck, hand and Life.',
  say('Before the first turn','Put your Leader face up. Shuffle your 50 card deck and draw 5. You may swap the whole hand once. Then place Life cards face down, equal to your Leader’s Life.'),
  steps('Put setup in order.',['Leader face up','Shuffle the deck','Draw 5','Swap the hand if you want','Place Life cards'],'Then the first player begins.'),
  quiz('How many cards are in the deck, not counting the Leader and DON!!?',[['Exactly 50',true,'No more and no fewer.'],['At least 40',false,'It is exactly 50.'],['60',false,'That is the usual number in some other games.']]),
  quiz('Your Leader is red. Which cards may go in your deck?',[['Cards that include the Leader’s color',true,'The Leader decides the colors.'],['Any color',false,'Only your Leader’s colors.']])),
 L('A whole turn','The phases in order.',
  say('Five phases','Refresh, Draw, DON!!, Main, then End.'),
  steps('Put your turn in order.',['Refresh','Draw','DON!!','Main','End'],'That is every turn of the game.'),
  quiz('You go first. What do you get on your first turn?',[['No draw and 1 DON!!',true,'The player going first also cannot attack yet.'],['1 card and 2 DON!!',false,'That is for later turns.']]),
  quiz('When do the DON!! you gave out come back?',[['In your next Refresh Phase',true,'Then they are ready to use again.'],['Never',false,'They return every turn.']])),
 L('Damage and winning','Life cards and how you lose.',
  say('Life cards','When your Leader takes damage, the top Life card goes to your hand. A hit with no Life left loses the game.'),
  quiz('Your opponent has 0 Life and you hit their Leader. What happens?',[['You win',true,'That is the finishing hit.'],['Nothing',false,'With no Life left, one more hit wins.']]),
  quiz('The Life card you take has a Trigger. What may you do?',[['Show it and use the Trigger',true,'You may also just add it to your hand.'],['Put it back as Life',false,'It leaves your Life area.']]),
  quiz('Your deck reaches 0 cards. What happens?',[['You lose',true,'Keep an eye on your deck.'],['You shuffle the trash back',false,'An empty deck loses.']])),
 L('Blockers and counters','Two ways to defend.',
  say('Order of defense','First you may use one Blocker. Then you may add Counter power. Then power is compared.'),
  steps('Put an attack in order.',['Attack','Block','Counter','Damage'],'Block comes before Counter.'),
  quiz('What does a Blocker do?',[['Takes the attack instead',true,'Rest it and it becomes the target.'],['Cancels the attack',false,'The attack now hits the Blocker.']]),
  quiz('Can two Blockers block the same attack?',[['No, one per battle',true,'Choose the best one.'],['Yes',false,'Only one Blocker can be used in a battle.']])),
 L('Plan your DON!!','Pay first, then boost.',
  say('One pool, two uses','DON!! pay for cards and add power. Once given to a card, they cannot pay a cost until they come back.'),
  quiz('You want to play a Character and boost an attack. What comes first?',[['Play the Character',true,'Then give out whatever is left.'],['Give all the DON!! away',false,'You could not pay for the Character after that.']]),
  quiz('A 5000 attacker faces a 7000 Leader. How many DON!! does it need?',[['2',true,'5000 + 2000 = 7000, and a tie hits.'],['1',false,'6000 is still lower.'],['3',false,'Two are enough.']]),
  quiz('You already have 5 Characters and play another. What happens?',[['Trash one of the five',true,'It is not a K.O.'],['You cannot play it',false,'You can, by making room.']])),
 L('Keywords','The words that change a battle.',
  say('Short words, big effects','Rush, Blocker, Double Attack, Banish and Unblockable.'),
  quiz('Which lets a Character attack on the turn it is played?',[['Rush',true,'Without it, the Character waits a turn.'],['Blocker',false,'Blocker is for defense.']]),
  quiz('A Double Attack hit on a Leader deals how much damage?',[['2',true,'Two Life cards leave.'],['1',false,'Double Attack deals 2.']]),
  quiz('With Banish, what happens to the Life card?',[['It is trashed',true,'Its Trigger cannot be used.'],['It goes to the hand',false,'Banish sends it to the trash.']]))],
vanguard:[
 L('Set up a game','Deck, first vanguard and opening hand.',
  say('Before the first turn','Each player has a main deck of exactly 50 cards, plus a 5-card ride deck in the newest series: 55 in all. A grade 0 goes face down as your first vanguard, then you draw 5 and may return any of them for new ones.',['Barcgal']),
  quiz('How many cards are in a main deck?',[['Exactly 50',true,'Not more and not fewer.'],['At least 40',false,'A main deck is exactly 50.'],['60',false,'That is the usual number in some other games.']]),
  quiz('Which card can be your first vanguard?',[['Barcgal, grade 0',true,'The game starts at grade 0.'],['Blaster Blade, grade 2',false,'You ride up to grade 2 later.']],['Barcgal','Blaster Blade'])),
 L('A whole turn','The phases in order.',
  say('Six phases','Stand your rested cards, draw, ride, call units in the main phase, battle, then end.'),
  steps('Put your turn in order.',['Stand','Draw','Ride','Main','Battle','End'],'That is every turn of the game.'),
  quiz('How many times can you ride in one turn?',[['Once',true,'One ride a turn.'],['As often as you like',false,'You get one ride a turn.']]),
  quiz('You go first. Can you attack on your first turn?',[['No',true,'The player who goes first cannot attack on their first turn.'],['Yes',false,'Going first means no attack that turn.']])),
 L('Damage and winning','Damage checks and how you lose.',
  say('Six damage','Each hit on your vanguard deals damage equal to the attacker’s Critical, usually 1. For each one you check the top card, then put it in your damage zone. Six damage loses.'),
  quiz('A vanguard with Critical 2 hits you. How many damage checks?',[['Two',true,'One for each point of damage.'],['One',false,'Critical 2 means two.']]),
  quiz('Which of these also loses you the game?',[['Having no cards left in your deck',true,'Running out of deck loses.'],['Having no cards in hand',false,'An empty hand is risky but not a loss.']])),
 L('Triggers','What the icons do.',
  say('Drive and damage checks','A trigger works when it is revealed in a drive check or a damage check. You choose one of your units to get extra power, then you get the trigger’s own effect.',['Flogal','Bringer of Good Luck, Epona','Yggdrasil Maiden, Elaine']),
  quiz('Which trigger can remove one of your damage?',[['Heal',true,'Only if you have at least as much damage as your opponent.'],['Draw',false,'Draw gives you a card.'],['Critical',false,'Critical adds damage to your attack.']]),
  quiz('What does a Critical trigger add?',[['1 Critical to a unit',true,'That hit deals one more damage.'],['A card to your hand',false,'That is the Draw trigger.']]),
  tap('Flogal',/Trigger$/,'Tap the trigger icon.','The icon in the top corner says which trigger it is.')),
 L('Ability types','When an ability can be used.',
  say('AUTO, ACT and CONT','AUTO happens by itself when its moment comes. ACT is one you choose to use in your main phase. CONT is always on while its condition is true.',['Blaster Blade','King of Knights, Alfred']),
  quiz('An ability you choose to use in your main phase is...',[['ACT',true,'You decide when.'],['AUTO',false,'AUTO happens by itself.'],['CONT',false,'CONT is always on.']]),
  quiz('“When this unit is placed” is which type?',[['AUTO',true,'It happens when that moment arrives.'],['CONT',false,'CONT has no single moment.']]),
  quiz('What does 1/Turn mean?',[['It can be used once each turn',true,'It is ready again next turn.'],['It lasts one turn',false,'It limits how often you can use it.']])),
 L('Build a deck','Triggers, grades and limits.',
  say('The shape of a deck','A deck holds 16 triggers, at most 4 copies of a card, and only a few perfect guards. Most cards share one clan.'),
  quiz('How many triggers go in a deck?',[['16',true,'Exactly sixteen.'],['8',false,'Too few: a deck holds sixteen.'],['As many as you like',false,'The number is fixed.']]),
  quiz('How many copies of one card may you run?',[['4',true,'Four at most.'],['1',false,'You may run up to four.'],['8',false,'Four is the limit.']]),
  quiz('Why keep most cards in one clan?',[['Many abilities only work with their own clan',true,'A mixed deck often cannot use its abilities.'],['Other clans are banned',false,'You may mix, but abilities suffer.']]))],
yugioh:[
 L('Set up a duel','Life Points, deck and opening hand.',
  say('Before turn one','Both players start with 8000 Life Points, shuffle and draw 5. The player going first does not draw and has no Battle Phase on that turn.'),
  quiz('How many Life Points do you start with?',[['8000',true,'Both players start there.'],['4000',false,'The anime often used 4000. The card game uses 8000.'],['20',false,'That is Magic.']]),
  quiz('You go first. Do you draw on turn one?',[['No',true,'And you cannot attack that turn.'],['Yes',false,'Only from the second turn of the duel.']])),
 L('A whole turn','The phases in order.',
  say('Six phases','Draw, Standby, Main Phase 1, Battle, Main Phase 2, then End.'),
  steps('Put your turn in order.',['Draw','Standby','Main 1','Battle','Main 2','End'],'That is a full turn.'),
  quiz('Can you Normal Summon twice in one turn?',[['No, only once',true,'Card effects may let you Special Summon more.'],['Yes',false,'You get one Normal Summon a turn.']])),
 L('Spells and Traps','Fast cards and set cards.',
  say('Two other card kinds','Spells are usually played on your own turn. Traps are Set face down first and can be used from the next turn, often on the other player’s turn.',['Monster Reborn','Mirror Force']),
  quiz('You just Set Mirror Force. Can you use it right away?',[['No, not until a later turn',true,'A Trap must sit face down first.'],['Yes',false,'Traps wait at least until the next turn.']],['Mirror Force']),
  quiz('Monster Reborn does what?',[['Special Summons a monster from a Graveyard',true,'From either player’s Graveyard.'],['Destroys all attackers',false,'That is Mirror Force.']],['Monster Reborn'])),
 L('Chains','Who goes first when cards answer cards.',
  say('Last in, first out','When cards respond to each other they form a chain. The last link resolves first, then back down to the first.',['Mirror Force']),
  steps('You activate A, they answer with B, you answer with C. In what order do they resolve?',['C','B','A'],'The newest link always goes first.'),
  quiz('Which answers faster?',[['A Counter Trap, Spell Speed 3',true,'Only another Speed 3 card can answer it.'],['A Normal Spell, Spell Speed 1',false,'Speed 1 cannot answer anything.']])),
 L('Winning','The ways a duel ends.',
  say('Three ways','Bring the other player to 0 Life Points, have them unable to draw when they must, or meet a card’s own win condition.'),
  quiz('Your deck is empty and you must draw. What happens?',[['You lose',true,'Running out counts when you have to draw.'],['You shuffle your Graveyard back',false,'There is no reshuffle.']]),
  quiz('Summoned Skull (2500) attacks directly. They have 2400 Life Points. What happens?',[['You win',true,'2500 is more than 2400.'],['They have 100 left',false,'2400 − 2500 goes below zero.']],['Summoned Skull'])),
 L('Build a deck','Sizes and copies.',
  say('Three piles','A Main Deck of 40 to 60 cards, an Extra Deck of up to 15 and a Side Deck of up to 15. At most 3 copies of a card.'),
  quiz('Smallest Main Deck?',[['40',true,'Staying near 40 draws your best cards more often.'],['30',false,'The minimum is 40.'],['60',false,'That is the maximum.']]),
  quiz('How many copies of one card?',[['3',true,'Some cards are limited to 1 or 2.'],['4',false,'Three is the most.']]))],
magic:[
 L('Set up a game','Deck, life and opening hand.',
  say('Before turn one','Decks have at least 60 cards, with at most 4 copies of any card except basic lands. Each player starts at 20 life and draws 7.'),
  quiz('Starting life?',[['20',true,'In a normal two-player game.'],['8000',false,'That is Yu-Gi-Oh!.']]),
  quiz('You go first in a two-player game. Do you draw on turn one?',[['No',true,'The first player skips that draw.'],['Yes',false,'Only the second player draws on turn one.']])),
 L('A whole turn','The parts of a turn in order.',
  say('Five parts','Beginning (untap, upkeep, draw), first main phase, combat, second main phase, then the end.'),
  steps('Put your turn in order.',['Untap','Upkeep','Draw','Main','Combat','End'],'That is the shape of every turn.'),
  quiz('How many lands can you play in a turn?',[['One',true,'Some cards allow more.'],['Any number',false,'One land a turn.']],['Forest'])),
 L('The stack','Answering spells.',
  say('Last in, first out','Spells wait on the stack before they happen. Anyone may answer. The newest one resolves first.',['Lightning Bolt','Giant Growth']),
  quiz('Lightning Bolt targets your Elves. You answer with Giant Growth. Do the Elves survive?',[['Yes, Growth resolves first',true,'A 4/4 survives 3 damage.'],['No, Bolt was cast first',false,'The newest spell resolves first.']],['Llanowar Elves','Lightning Bolt','Giant Growth']),
  quiz('When can you cast an instant?',[['Almost any time, even on their turn',true,'That is what makes it an instant.'],['Only in your main phase',false,'That limit is for creatures and sorceries.']])),
 L('Keywords','Words that change combat.',
  say('Short words, big effects','Flying: only flying or reach can block it. Trample: extra damage goes to the player. Vigilance: attacking does not tap it. Haste: it can attack at once.',['Serra Angel']),
  quiz('Serra Angel has vigilance. After attacking it is...',[['Still untapped',true,'So it can block on their turn.'],['Tapped',false,'Vigilance keeps it untapped.']],['Serra Angel']),
  quiz('A creature without haste arrives this turn. Can it attack?',[['No',true,'It must wait until your next turn.'],['Yes',false,'Only haste allows that.']]),
  quiz('A 5/5 with trample is blocked by a 1/1. How much reaches the player?',[['4',true,'One is enough to destroy the blocker.'],['0',false,'Trample carries the rest over.'],['5',false,'The blocker must take lethal damage first.']])),
 L('The five colors','What each color likes to do.',
  say('Five styles','White builds wide and protects. Blue draws and counters. Black destroys at a price. Red burns and rushes. Green has big creatures and more mana.',['Serra Angel','Lightning Bolt','Llanowar Elves']),
  quiz('Which color is known for direct damage?',[['Red',true,'Lightning Bolt is the classic.'],['White',false,'White protects and gathers.']]),
  quiz('Which color is known for extra mana and big creatures?',[['Green',true,'Llanowar Elves does the first part.'],['Blue',false,'Blue draws and counters.']])),
 L('Build a deck','Lands, curve and copies.',
  say('A simple start','In 60 cards, about 24 lands is a common start, with mostly cheap spells and a few big ones.'),
  quiz('About how many lands in a 60-card deck?',[['24',true,'Adjust it to how expensive your spells are.'],['8',false,'You would often be stuck.'],['45',false,'You would run out of things to cast.']]),
  quiz('Your hand is all expensive spells and one land. What should you usually do?',[['Take a mulligan',true,'A hand that cannot be cast loses slowly.'],['Keep it',false,'One land is rarely enough.']]))],
buddyfight:[
 L('Set up a game','Flag, buddy and opening cards.',
  say('Before turn one','Set your flag and your buddy face down, shuffle, and draw six cards. The flag decides which cards your deck can use.'),
  quiz('How many cards do you draw at the start?',[['6',true,'Then you set your gauge.'],['5',false,'It is six.'],['7',false,'That is Magic.']]),
  quiz('What does your flag decide?',[['Which World’s cards you can play',true,'Your deck is built around it.'],['Who goes first',false,'The flag is about your cards.']])),
 L('A whole turn','Four phases.',
  say('Four phases','Start, Main, Attack, then Final.'),
  steps('Put your turn in order.',['Start','Main','Attack','Final'],'That is every turn.'),
  quiz('In the Start phase you may...',[['Charge and Draw',true,'Put a card into your gauge and draw a new one.'],['Attack',false,'Attacks come in the Attack phase.']])),
 L('Gauge','Your fuel.',
  say('Paying costs','Cards in your gauge sit face down. Call costs and other costs are paid from it.',['Adventure Continent, Gunvellz']),
  tap('Adventure Continent, Gunvellz',/^Ability$/,'Tap where the call cost is written.','The cost is in the card’s text.'),
  quiz('Gunvellz says Call Cost: pay 2 gauge. You have 1. Can you call it?',[['No',true,'The cost must be paid in full.'],['Yes, pay the rest later',false,'Costs are paid at once.']],['Adventure Continent, Gunvellz'])),
 L('Buddy Call','Your partner arrives.',
  say('Once a game','When you call your buddy by Buddy Call, you gain 1 life. It works only once a game, so choose the moment.'),
  quiz('What do you gain from a Buddy Call?',[['1 life',true,'A small bonus that adds up.'],['2 cards',false,'The reward is 1 life.']]),
  quiz('How often can you Buddy Call?',[['Once a game',true,'Make it count.'],['Once a turn',false,'It is once in the whole game.']])),
 L('First turn and winning','What limits the first player.',
  say('Life','Lose all your life, or run out of cards in your deck, and you lose. The player going first only gets one attack and cannot use a link attack.'),
  quiz('You go first. Can two monsters link attack?',[['No',true,'Not on the first turn of the game.'],['Yes',false,'Link attacks start after that turn.']]),
  quiz('Your deck runs out. What happens?',[['You lose',true,'Watch your deck when you Charge and Draw often.'],['Nothing',false,'An empty deck loses.']])),
 L('Items and spells','Your other tools.',
  say('Beyond monsters','You can equip one item at a time to your flag, and use spells for tricks and defense. Impacts are big finishers.'),
  quiz('You equip a second item. What happens to the first?',[['It goes to the drop zone',true,'Only one item at a time.'],['You keep both',false,'One at a time.']]),
  quiz('Which counts toward the size limit of 3?',[['Monsters',true,'Items and spells have no size.'],['Spells',false,'Spells are used and go to the drop zone.']]))],
bakugan:[
 L('Set up a game','What you bring.',
  say('Your kit','Three Bakugan, three Gate Cards (gold, silver and copper) and three Ability Cards.'),
  quiz('How many Bakugan do you bring?',[['3',true,'Three of each kind of thing.'],['1',false,'You bring three.'],['6',false,'Three, unless you play the big version.']]),
  quiz('Which three Gate Cards?',[['One gold, one silver, one copper',true,'One of each metal.'],['Any three gold',false,'One of each.']])),
 L('Roll and stand','Getting a Bakugan on the field.',
  say('Rolling','Gate Cards go on the table and you roll a Bakugan onto one. A magnet inside opens it when it reaches the metal in the card.',['Drago’s Turf']),
  quiz('What makes a Bakugan open?',[['Its magnet meeting the metal in a Gate Card',true,'That is called standing.'],['Pressing a button',false,'It opens by rolling onto a card.']]),
  quiz('When does a battle start?',[['When opposing Bakugan stand on the same Gate Card',true,'Then you compare totals.'],['At the end of each turn',false,'Only when they meet.']])),
 L('The six attributes','Why the color matters.',
  say('Six kinds','Pyrus (fire), Aquos (water), Subterra (earth), Haos (light), Darkus (dark) and Ventus (wind). Gate and Ability Cards give different amounts to each.',['Drago’s Turf']),
  quiz('Which attribute is wind?',[['Ventus',true,'Shun’s attribute.'],['Haos',false,'Haos is light.']]),
  quiz('Which attribute is fire?',[['Pyrus',true,'Dan and Drago.'],['Aquos',false,'Aquos is water.']])),
 L('Pick your Gate','Use the card that helps you.',
  say('Gate Cards','A good Gate Card gives your attribute much more than theirs.',['Drago’s Turf','Lockdown']),
  quiz('On Drago’s Turf, which attribute gets the most?',[['Pyrus, 200',true,'A strong card for a fire team.'],['Ventus, 20',false,'That is the smallest.']],['Drago’s Turf']),
  quiz('Your Bakugan is Ventus and theirs is Pyrus. Is Drago’s Turf good for you?',[['No, it favors them',true,'Save it for a better matchup.'],['Yes',false,'They get 200 and you get 20.']])),
 L('Winning the game','Three Gate Cards.',
  say('Capture three','The winner of a battle captures the Gate Card. Capture three to win.'),
  quiz('You stand two of your own Bakugan on one Gate Card. What is that?',[['A Double Stand',true,'One moves on, or you capture the card if there is nowhere to go.'],['A foul',false,'It is a rule of its own.']]),
  quiz('You hold two Gate Cards and win a battle. What happens?',[['You win the game',true,'That is your third.'],['You need two more',false,'Three is enough.']]))],
uno:[
 L('Set up a game','The deal and the first card.',
  say('The deal','Two to ten players get 7 cards each. Flip the top card to start the pile. The player to the dealer’s left goes first.'),
  quiz('How many cards each?',[['7',true,'Then flip one to start.'],['5',false,'It is seven.'],['10',false,'It is seven.']]),
  quiz('Who goes first?',[['The player to the dealer’s left',true,'Play goes on from there.'],['The youngest player',false,'The rules start left of the dealer.']])),
 L('A whole turn','Play, or draw.',
  say('Your turn','Play one matching card. If you cannot, draw one. If that card can be played you may play it, otherwise you pass.'),
  quiz('You draw a card and it matches. May you play it now?',[['Yes',true,'Only the card you just drew.'],['No, wait a turn',false,'You may play it right away.']]),
  quiz('The top card is Green 2. Can you play Blue 2?',[['Yes, the number matches',true,'Color changes to blue.'],['No, the color differs',false,'A matching number is enough.']],['Green 2','Blue 2'])),
 L('Action cards','Skip, Reverse and Draw Two.',
  say('Three tricks','Skip makes the next player miss a turn. Reverse flips direction. Draw Two makes them draw two and miss their turn.',['Red Skip','Red Reverse','Red Draw Two']),
  quiz('Two players. You play Reverse. What happens?',[['You take another turn',true,'With two players it works like a Skip.'],['Nothing',false,'It acts like a Skip.']],['Red Reverse']),
  quiz('You are hit by Draw Two. Can you play another Draw Two to pass it on?',[['No, not in the official rules',true,'Stacking is a house rule.'],['Yes',false,'Only if your table agrees on that house rule.']],['Red Draw Two'])),
 L('Wild cards','Choosing the color.',
  say('Two wilds','Wild lets you name the color. Wild Draw Four does the same and makes the next player draw four.',['Wild','Wild Draw Four']),
  quiz('The next player thinks your Wild Draw Four broke the rule. What can they do?',[['Challenge it',true,'If you held the color, you draw four. If not, they draw six.'],['Nothing',false,'They may challenge.']],['Wild Draw Four']),
  quiz('You hold many blue cards. Which color do you name?',[['Blue',true,'Name what you can follow.'],['Red',false,'Pick the color you hold most.']],['Wild'])),
 L('Scoring','Points over many rounds.',
  say('First to 500','The round winner scores everyone else’s cards: numbers at face value, action cards 20, wild cards 50.'),
  quiz('An opponent is left with Red 7, Red Skip and Wild. How many points?',[['77',true,'7 + 20 + 50.'],['57',false,'Skip is 20 and Wild is 50.'],['27',false,'A Wild is worth 50.']],['Red 7','Red Skip','Wild'])),
 L('Play smart','Simple habits that win.',
  say('Three habits','Get rid of high-point cards early, keep a Wild for when you are stuck, and watch who is nearly out.'),
  quiz('The next player has one card. What is a good play?',[['A Draw Two or a Skip',true,'Stop them from going out.'],['Your lowest number',false,'That lets them finish.']]),
  quiz('Why not play your Wild first?',[['It saves you when nothing matches',true,'Keep a way out.'],['It is illegal early',false,'It is legal, just often wasteful.']]))]};
for(const g in MORE)AC[g].push(...MORE[g]);
/* Longer lessons and more of them, from academy2.js. */
for(const g in AC){const E=(window.ACADEMY2||{})[g];if(!E)continue;const Q=([q,a,y,b,n])=>quiz(q,[[a,true,y],[b,false,n]]);
 E.add.forEach((list,i)=>{if(AC[g][i])AC[g][i].s.push(...list.map(Q))});
 E.more.forEach(([t,d,h,p,list])=>AC[g].push(L(t,d,say(h,p),...list.map(Q))))}
/* The first One Piece lesson taps real cards. */
AC.onepiece[0].s.splice(1,0,tap('Usopp',/^Cost /,'Tap the cost.','Rest that many DON!! to play it.'),
 tap('Usopp',/^Power /,'Tap the power.','The bigger number wins a battle, and a tie goes to the attacker.'),
 tap('Usopp',/^Counter /,'Tap the Counter value.','Trash this card while defending to add that much.'),
 tap('Monkey.D.Luffy',/^Life /,'Tap the Life on this Leader.','That is how many Life cards you start with.'));
const MODS=['Start here','Playing the game','Play smart','Going further'];

const GAMENAMES=[['vanguard','Vanguard'],['yugioh','Yu-Gi-Oh!'],['magic','Magic'],['buddyfight','Buddyfight'],['bakugan','Bakugan'],['uno','Uno'],['onepiece','One Piece']];
const KEY='gs-academy';
const done=()=>{let d={};try{d=JSON.parse(localStorage.getItem(KEY))||{}}catch{}return {...d,...GS_PREFS.get().acad}};
const finish=id=>GS_PREFS.learned(id);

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
  const todo=L.findIndex((x,i)=>!d[game_+':'+i]);
  if(n&&todo>-1)body.append(btn('ac-next ac-resume',`Continue: ${L[todo].t}`,()=>lesson(todo)));
  if(todo<0)body.append(el('p','ac-p',`You finished every ${GAMENAMES.find(x=>x[0]===game_)[1]} lesson. Play any of them again, or pick another game.`));
  L.forEach((les,i)=>{if(i%3===0)body.append(el('h3','ac-mod',MODS[i/3]));const ok=d[game_+':'+i],b=btn('ac-lesson','',()=>lesson(i));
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
   const next=btn('ac-next',at+1<les.s.length?'Next':'Finish lesson',()=>{if(at+1<les.s.length){at++;step()}else{finish(g+':'+i);ended()}});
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
   if(s.t==='seq'){const chosen=[],chips=[];const paint=()=>chips.forEach(c=>{const j=chosen.indexOf(c.dataset.v);c.setAttribute('aria-pressed',String(j>=0));c.textContent=(j<0?'':(j+1)+'. ')+c.dataset.v});
    s.cards.forEach(v=>{const c=btn('ac-chip',v,()=>{const j=chosen.indexOf(v);j<0?chosen.push(v):chosen.splice(j,1);out.className='ac-result';out.replaceChildren();paint()});c.dataset.v=v;chips.push(c);row.append(c)});
    body.append(row,btn('ac-check','Check',()=>{if(chosen.length<s.right.length){tell(false,'Tap every step, first to last.');return}chosen.join('|')===s.right.join('|')?tell(true,s.yes):tell(false,'Not that order. Tap a step again to take it back.')}))}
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
  const ended=()=>{
   body.replaceChildren();root.scrollTop=0;const L=AC[g],d=done();
   const todo=[...L.keys()].filter(k=>k>i&&!d[g+':'+k]).concat([...L.keys()].filter(k=>k<i&&!d[g+':'+k]))[0];
   body.append(el('h2','ac-title','Lesson finished'),el('p','ac-sub',les.t));
   if(todo!==undefined)body.append(btn('ac-next',`Next: ${L[todo].t}`,()=>lesson(todo)));
   body.append(btn('ac-check','All lessons',home));
  };
  step();
 }
 home();
}
window.startAcademy=start;
})();
