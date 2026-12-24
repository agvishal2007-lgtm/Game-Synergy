/* Game Coach: common situations and what you can do in them. Each row is [title, words to match, answer points]. */
const SITUATIONS={
onepiece:[
 ['What do I do on my turn','turn order what do phase',['Refresh: take back your DON!! and set your cards upright.','Draw 1, then add 2 DON!! from your DON!! deck.','In your Main Phase play cards, give DON!! and attack, in any order.','If you go first: no draw, 1 DON!!, and no attack on your first turn.']],
 ['My Leader is being attacked','leader attack attacked defend block counter hit guard life',['Rest a Blocker to take the hit for your Leader.','Trash cards with a Counter value, or pay for a Counter Event.','You survive only if your power ends up higher. A tie goes to the attacker.','At high Life you can take the hit and get the card.']],
 ['Can I attack this','attack target which rested active',['You can always aim at the opposing Leader.','Characters can be attacked only while rested.','Your Character can\'t attack on the turn you play it unless it has Rush.','Neither player can attack on their first turn.']],
 ['I cannot pay for my card','cost pay cannot don enough expensive',['You need that many active DON!! in your cost area.','DON!! already given to a card can\'t pay costs until you get them back.','Play your cards first, then give out the DON!! that are left.']],
 ['Where should my DON!! go','don give boost power extra where',['Pay for cards first.','Give the rest to the attacker that needs a little more to get through.','They add power only during your turn, and you get them all back next turn.']],
 ['My Character was K.O.\'d','ko destroyed lost trash character gone',['It goes to your trash.','Any DON!! on it go back to your cost area, rested.','Check its text for an On K.O. effect.']],
 ['I already have 5 Characters','full five 5 already room more character limit',['Play the new one and trash one of the five.','That is not a K.O., so On K.O. does nothing.']],
 ['I took a Life card with a Trigger','trigger life damage card revealed took',['You may show it and use the Trigger right away, then trash it unless the card says otherwise.','Or keep it: add it to your hand without showing it.','Banish trashes the Life card, so there is no Trigger.']],
 ['My opening hand is bad','mulligan bad hand opening start redraw',['Once, before the game starts, put your whole hand back, shuffle and draw 5.','Look for a cheap Character or two so you have early plays.','You keep the second hand.']],
 ['I am out of Life','losing low life last close',['The next hit on your Leader loses the game.','Keep cards with Counter values in hand, and a Blocker upright.','Attacking their Characters can leave them fewer ways to hit you.']],
 ['How do I win','win how beat lose',['Hit their Leader after their Life is gone.','You also win if their deck runs out of cards.']]],
vanguard:[
 ['I have no cards in hand','empty hand no cards guard',['You cannot guard without cards, so attack their rear-guards to slow them down.','Units with card draw and Draw triggers refill your hand.','Next game, keep back a few cards for guarding.']],
 ['I cannot pay a cost','cost counter blast soul charge pay cannot',['Counter Blast turns face-up damage face down, so you need enough face-up cards.','Soul Blast sends cards from your soul to the drop zone.','If you cannot pay in full, you cannot use the ability.']],
 ['My rear-guard was retired','retire retired destroyed lost unit',['It goes to your drop zone.','Call a new unit onto that circle in your next main phase.','Some cards can call units back from the drop zone.']],
 ['Can I attack this unit','attack target which rear front back',['You can attack front-row units only, unless a card says otherwise.','Back-row units are safe from normal attacks.','Your rested units cannot attack.']],
 ['What do I do on my turn','turn order what do phase',['Stand, draw, then ride.','Call units in your main phase.','Attack in the battle phase, then end your turn.','Whoever goes first cannot attack on their first turn.']],
 ['I am being attacked','attack attacked guard block defend shield hit',['Call units of any grade from your hand to the guardian circle to add their shield.','A front-row rear-guard with Intercept can move in to guard.','You may also let the hit through and take the damage.','You are safe if your power plus shield is higher than the attacker’s power.']],
 ['My opening hand is bad','mulligan bad hand opening start redraw',['Once, before the game starts, put any cards you do not want on the bottom of your deck, draw that many, then shuffle.','Look for your grade 1, 2 and 3 so you can ride every turn.']],
 ['I cannot ride','ride stuck grade cannot miss',['You can only ride the same grade as your vanguard or one higher.','Skip the ride, keep calling units and attacking.','Look for card abilities that search for the grade you need.']],
 ['I checked a trigger','trigger drive damage check revealed',['Choose one of your units and give it the extra power.','Then do the trigger’s own effect, such as draw, Critical or heal.']],
 ['I am close to losing','losing damage five low life',['At five damage, one more loses, so keep cards to guard.','A Heal trigger can remove damage if you have at least as much as your opponent.','Attack their vanguard when they have few cards to guard with.']]],
yugioh:[
 ['What do I do on my turn','turn order what do phase',['Draw, then the Standby Phase.','In Main Phase 1 summon, set and play cards.','Battle if you like, then Main Phase 2 and the End Phase.']],
 ['Can I attack directly','direct attack empty field life',['If they control no monsters, your monster attacks their Life Points.','Some monsters can attack directly because their text says so.','No Battle Phase for the player going first on turn one.']],
 ['My monster was destroyed','destroyed graveyard lost gone',['It goes to the Graveyard.','Cards such as Monster Reborn can bring it back.','Check whether its own text does something there.']],
 ['I have too many cards in hand','hand limit discard too many six',['At the End Phase, discard down to six.','Set Spells and Traps first so you keep them.']],
 ['Can I use this Trap now','trap set activate now wait',['A Trap must be Set first and cannot be used that same turn.','From the next turn you can use it when its condition is met.','It can be used on your opponent’s turn.']],
 ['My opponent attacks me','attack attacked defend block monster battle',['Use a set Trap or a Quick-Play Spell you set earlier, if its text allows.','Some monsters can act from your hand when an attack happens.','A monster in Defense Position takes no battle damage for you unless the attacker pierces.']],
 ['My opponent activated a card','chain activate respond answer negate stop',['You may add a card to the chain if its Spell Speed is high enough.','The last card added resolves first.','Counter Traps, Speed 3, can only be answered by other Speed 3 cards.']],
 ['My monster is too weak','weak bigger strong atk summon tribute boss',['Set it face down in Defense Position instead of attacking.','Tribute it to Normal Summon a bigger monster.','Use it as material if your Extra Deck has a monster that fits.']],
 ['I have a bad opening hand','bad hand opening brick start mulligan',['There is no mulligan in the official rules, so you play that hand.','Set a monster and any Traps to buy time.','Next time, check that your deck is 40 to 45 cards with enough starters.']],
 ['I cannot summon my big monster','tribute summon level cannot big',['Level 5 and 6 need one Tribute, Level 7 and higher need two.','Special Summons from card effects do not use your Normal Summon.','Monster Reborn can bring one back from a Graveyard.']]],
magic:[
 ['What do I do on my turn','turn order what do phase',['Untap, upkeep, draw.','Play one land and cast spells in your main phase.','Attack, then you get a second main phase before the end.']],
 ['I have too many cards in hand','hand limit discard too many seven',['In your cleanup step, discard down to seven.','Play your lands and cheap spells so less is wasted.']],
 ['My creature is about to die','die destroy removal save protect',['Cast an instant such as a pump or protection spell in response.','Hexproof creatures cannot be targeted by opponents.','Indestructible creatures are not destroyed by damage.']],
 ['I cannot pay for my spell','mana cannot cost cast color',['Each colored symbol needs that color of mana.','You normally play one land a turn.','Keep the card and cast it when you have enough.']],
 ['When can I cast this','when timing sorcery instant cast',['Instants can be cast almost any time you have priority.','Creatures, sorceries, artifacts and enchantments wait for your main phase with an empty stack.','Flash lets a card be cast like an instant.']],
 ['A creature is attacking me','attack attacked block defend creature',['Block with untapped creatures, or take the damage.','Flyers can only be blocked by flying or reach.','Cast an instant to save your blocker or remove the attacker.']],
 ['My opponent cast a spell','spell cast respond counter stack answer instant',['While it is on the stack you may cast an instant or use an ability.','The newest thing on the stack resolves first.','A counterspell stops it before it happens.']],
 ['My opening hand is bad','mulligan bad hand opening lands start',['Shuffle it back and draw seven again.','Once you keep, put one card on the bottom for each mulligan taken.','Two to four lands is usually a hand worth keeping.']],
 ['I have no lands to play','land mana screw stuck color',['Play your cheapest spells first and hold back the rest.','Draw and search effects help you find lands.','About 24 lands in 60 cards is a common start.']],
 ['My creature just arrived','summoning sick haste new attack tap',['It cannot attack this turn unless it has haste.','It can still block.','Abilities that need it to tap must also wait.']]],
buddyfight:[
 ['What do I do on my turn','turn order what do phase',['Start: stand and draw, and you may Charge and Draw.','Main: call, equip and cast.','Attack, then the Final phase.']],
 ['Can my monsters attack together','link attack together combine',['Two or more can link attack the same target, adding their power.','The player going first cannot do it on the first turn.']],
 ['I cannot use this card','cannot use flag world card',['Check the card matches your flag’s World, or is Generic.','Pay its full cost from your gauge or life as written.','Some cards need a certain situation, so read the whole text.']],
 ['My monster was destroyed','destroyed drop zone lost soulguard',['It goes to the drop zone.','A monster with Soulguard can discard a card from its soul to stay.','Call a new one if you have size and gauge.']],
 ['I want to attack their life','direct fighter attack center',['You can only attack the fighter when their center is empty, unless a card says otherwise.','Remove the center monster first.']],
 ['A monster is attacking me','attack attacked defend block shield counter',['Use a [Counter] spell or ability that fits your flag, if you can pay for it.','Your monster in the center position protects you from direct attacks.','Otherwise take the damage and save your resources.']],
 ['I cannot call my monster','call size gauge cost cannot limit',['Your monsters’ total size can be 3 at most.','The call cost must be paid from your gauge in full.','Check that the card belongs to your flag’s world.']],
 ['I am out of gauge','gauge empty cost pay charge',['Charge and Draw at the start of your turn.','Look for cards that add to your gauge.','Play lower cost cards while it builds up.']],
 ['When should I Buddy Call','buddy call partner life',['You can do it only once a game, and you gain 1 life.','Call it when your buddy can stay on the field or attack right away.']],
 ['I am low on life','low life losing defense',['Keep a monster in the center position.','Hold [Counter] cards and gauge for their attacks.','Some items, spells and impacts can turn the game, so check your hand.']]],
bakugan:[
 ['What do I do on my turn','turn order what do roll',['Put a Gate Card down when the rules call for it.','Roll a Bakugan onto a Gate Card.','If two sides stand on one card, battle.']],
 ['Which Bakugan should I roll','which choose roll attribute best',['Pick the attribute that gets the most from that Gate Card.','Keep your strongest G-Power for the card that matters.']],
 ['When do I use an Ability Card','ability card when use play',['Play it when it changes who wins the battle.','Check the bonus it gives your attribute before using it.']],
 ['The totals are tied','tie same total equal',['Rules for ties differ between series and editions.','Agree before the game, and check your rule sheet.']],
 ['How do I win','win how three gate',['Capture three Gate Cards.','In the Big Game Rules you need six.']],
 ['My Bakugan did not open','roll open stand missed miss',['A Bakugan has to stand on a Gate Card to count.','If it misses, pick it up and follow your table’s rule for rolling again next turn.','Roll gently toward the card so the magnet can catch.']],
 ['A battle is starting','battle fight win total power',['Add the Bakugan’s G-Power, the Gate Card bonus and any cards you play.','Play an Ability Card if it raises your total or lowers theirs.','The higher total wins the Gate Card.']],
 ['I am behind on Gate Cards','losing behind gate capture',['You need three to win, so one good battle still matters.','Save your best Ability Cards for the battles that decide it.','Roll the Bakugan whose attribute gets the most from that Gate Card.']],
 ['Two of my Bakugan are on one card','double stand two same',['That is a Double Stand: one moves to another Gate Card.','If there is no other card, you capture it.']]],
uno:[
 ['Someone played Skip or Reverse','skip reverse turn missed',['Skip: the next player misses their turn.','Reverse: play goes the other way.','With two players, Reverse works like a Skip.']],
 ['The draw pile ran out','draw pile empty run out deck shuffle',['Keep the top card of the discard pile.','Shuffle the rest to make a new draw pile.']],
 ['I played my last card','last card win round score',['You win the round.','If it was a draw card, the next player still draws.','You score the cards left in the other hands.']],
 ['Which color should I pick','wild color choose pick which',['Choose the color you hold the most of.','Avoid one you saw the next player use easily.']],
 ['Can I play two cards at once','two cards stack double jump same',['Not in the official rules: one card a turn.','Stacking and jumping in are house rules, so agree first.']],
 ['I cannot play any card','cannot play draw stuck none no match',['Draw one card.','If it can be played you may play it right away.','Otherwise your turn ends.']],
 ['I was hit with Draw Two','draw two stack stacking pass',['Draw two cards and miss your turn.','Passing it on with another Draw Two is only a house rule.']],
 ['Someone forgot to say UNO','forgot say uno catch call caught',['Catch them before the next player takes a turn and they draw two.','After that it is too late.']],
 ['Someone played Wild Draw Four on me','wild draw four challenge cheat bluff',['You may challenge if you think they held a card of the current color.','If they did, they draw four instead.','If they did not, you draw six.']],
 ['The next player has one card','one card left stop winning',['Play Skip, Reverse or a draw card if you can.','Change to a color you think they do not hold.']]]};

// The situations that fit what was typed, best first.
function coachSituations(q,gk){
 const t=' '+q.toLowerCase().replace(/[^a-z0-9\s]/g,' ')+' ',out=[];
 for(const g in SITUATIONS){if(gk&&g!==gk)continue;
  for(const[title,keys,points]of SITUATIONS[g]){
   let s=keys.split(' ').filter(k=>new RegExp('\\s'+k+'(s|ed|ing)?\\s').test(t)).length;
   if(t.includes(' '+title.toLowerCase().replace(/[^a-z0-9\s]/g,' ')+' '))s+=10;
   if(s)out.push({g,title,points,s})}}
 out.sort((a,b)=>b.s-a.s);
 const top=out.length?out[0].s:0;
 return out.filter(x=>x.s>=Math.min(top,2)).slice(0,3)}

// Words from the question that the site has a meaning for.
function coachWords(q,gk){
 const t=q.toLowerCase().trim(),esc=s=>s.replace(/[.*+?^${}()|[\]\\\/-]/g,'\\$&'),out=[];
 for(const g in SITUATIONS){if(gk&&g!==gk)continue;
  for(const[word,meaning]of allWords(g)){const w=word.toLowerCase();
   if(new RegExp('(^|[^a-z0-9])'+esc(w)+'(s|ed|ing)?($|[^a-z0-9])').test(t)||(t.length>3&&w.startsWith(t)))out.push({g,word,meaning})}}
 out.sort((a,b)=>b.word.length-a.word.length);
 return out.slice(0,4)}
