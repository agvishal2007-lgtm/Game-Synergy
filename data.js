const c=(t,d)=>({t,d});
const GAMES={
magic:{short:"Magic",color:"#f2c14e",name:"Magic: The Gathering",blurb:"Five colors, endless combos.",
 tabs:{
 "Learn":[
  c("Level 1: How you win","You start at 20 life. Get your opponent to 0. Your deck is usually 60 cards and you start with 7 in hand."),
  c("Level 2: Your turn","Untap, upkeep, draw. Play up to one land, cast things using mana from your lands, attack, then play more in your second main phase."),
  c("Level 3: Combat","You pick attackers, they pick blockers. Power is damage dealt, toughness is damage it takes to die. New creatures usually wait a turn to attack."),
  c("Level 4: Card advantage","One card that deals with two of theirs puts you ahead. Good players count cards as much as life."),
  c("Level 5: Priority and bluffing","Know when to hold mana open, when to respond, and when to make them think you have the answer.")],
 "Colors":[
  c("White: order","Lots of small creatures, life gain, protection, board wipes. Land: Plains."),
  c("Blue: knowledge","Drawing cards, countering spells, flyers, tricks. Land: Island."),
  c("Black: ambition","Killing creatures, discard, paying life for power, graveyard plays. Land: Swamp."),
  c("Red: chaos","Burn damage, haste, fast aggressive decks. Land: Mountain."),
  c("Green: nature","Huge creatures, extra mana, trample. Land: Forest."),
  c("Colorless and multicolor","Colorless cards (many artifacts) fit almost anywhere. Gold cards need two or more colors and are often stronger for it.")],
 "Card types":[
  c("Land","Makes mana. One per turn."),c("Creature","Attacks and blocks."),
  c("Instant","A spell you can cast almost any time, even on their turn."),c("Sorcery","A bigger-timing spell: your main phase, empty stack."),
  c("Enchantment","A lasting magical effect."),c("Artifact","An item or machine, often colorless."),
  c("Planeswalker","An ally with loyalty points and abilities. They can attack it."),c("Battle","A card you attack to flip or unlock a reward.")],
 "The Stack":[
  c("Last in, first out","You cast Giant Growth. They respond with a counterspell. The counterspell happens first, so your Giant Growth never does."),
  c("Removal in response","They try to pump their creature, you kill it in response. Their pump fizzles because its target is gone."),
  c("State-based actions","A creature with lethal damage dies before anyone gets to cast anything else."),
  c("Turn order cheat sheet","Beginning (untap, upkeep, draw), main phase 1, combat, main phase 2, end step. Play a land once per turn, cast spells in either main phase."),
  c("How you lose","Life hits 0, you try to draw from an empty library, or you get 10 poison counters. Some cards also say you lose."),
  c("Mulligan","Start with 7 cards. If you don't like your hand you may shuffle and draw a new 7, then put cards on the bottom to get down to the right size.")],
 "Combos":"combo",
 "Cards":"search",
 "Top Deck":[
  c("Aggro","Win before they set up. Usually red. Best first deck."),c("Control","Say no to everything, then win late. Usually blue."),
  c("Midrange","Strong creatures plus removal. Black and green love this."),c("Combo","Assemble two or three cards that win on the spot."),c("Ramp","Make extra mana early and drop monsters. Very green.")],
 "Legendary Moments":[
  c("The Lightning Helix topdeck","Pro Tour Honolulu 2006. Craig Jones needed a miracle against Olivier Ruel, drew Lightning Helix off the top at the critical moment, and burned him out. One of the most replayed draws in Magic history.")]
 }},
vanguard:{short:"Vanguard",color:"#4cc9f0",name:"Cardfight!! Vanguard",blurb:"Ride your avatar. Check your triggers. Believe.",
 tabs:{
 "Learn":[
  c("Level 1: How you win","Deal 6 damage to the other player, or have them run out of deck. Main deck is 50 cards, plus a ride deck in current rules."),
  c("Level 2: Your turn","Stand, Draw, Ride, Main, Battle, End. Ride up one grade at a time: 0, 1, 2, 3."),
  c("Level 3: Attacking and guarding","Rest a unit to attack. Front row attacks, back row can boost. The defender throws cards from hand to add shield."),
  c("Level 4: Drive checks","When your vanguard attacks you reveal from the top of your deck. Hit a trigger and the battle can flip completely."),
  c("Level 5: Resource wars","Damage pays for skills (Counter-Blast), soul pays for others (Soul-Blast). Sometimes taking a hit on purpose is the right play.")],
 "Nations":[
  c("Dragon Empire","Dragons and warriors. Aggressive, goes after the opponent."),c("Dark States","Demons and schemers. Big on soul."),
  c("Brandt Gate","Sci-fi heroes, aliens and machines."),c("Keter Sanctuary","Knights and angels. Strong formations."),
  c("Stoicheia","Nature, beasts and the sea."),c("Lyrical Monasterio","Idols, students and performers.")],
 "Card types":[
  c("Normal units","Your fighters, grade 0 to 3 and up."),c("Trigger units","Critical adds damage power, Draw gets you a card, Front powers your front row, Heal can remove damage, Over is the huge one."),
  c("Orders","One-shot or set effects, a bit like spells."),c("Sentinels","Perfect guards that can stop a big attack cold.")],
 "The Stack":[
  c("No Magic-style stack","You generally can't chain instant responses like in Magic. Defense happens mainly in the guard step."),
  c("Phase cheat sheet","Stand, Draw, Ride, Main, Battle, End. Ride by discarding a card of the next grade, call rear-guards in the Main phase, then attack."),
  c("Damage","Each hit that connects sends a card from your deck to your damage zone. At 6 damage you lose, so pick when to guard and when to take it."),
  c("How you lose","6 damage, or you can't draw because your deck is empty.")],
 "Combos":[
  c("Easy: Boost math","Put a booster behind an attacker so the combined power forces them to spend an extra card guarding."),
  c("Medium: Small, big, small","Attack with a rear-guard first to drain their hand, swing your vanguard second, save a rear-guard last for any trigger power."),
  c("Nasty: Trigger funneling","When a drive check hits, give the power to a unit that hasn't attacked yet. They guarded for the old number and now have to deal with a new one.")],
 "Top Deck":[c("First deck","Buy a current Start Deck for the nation whose art you love. It's playable out of the box. Learn it for ten games before changing anything.")]
 }},
uno:{short:"Uno",color:"#ff6b6b",name:"Uno",blurb:"Friendships end here.",
 tabs:{
 "Learn":[
  c("Level 1: How you win","7 cards each. Match the top card by color, number or symbol. First to empty their hand wins."),
  c("Level 2: Say it","Call UNO when you're down to one card. Get caught not saying it and you draw 2."),
  c("Level 3: Play the table","Track what color the next player keeps drawing on, and steer the pile there.")],
 "Colors":[c("Red, Yellow, Green, Blue","Four colors, no special powers of their own. Wilds let you pick which one is live.")],
 "Card types":[c("Number","0 to 9, just match it."),c("Skip","Next player loses their turn."),c("Reverse","Direction flips."),c("Draw Two","Next player draws 2 and is skipped."),c("Wild","Choose the color."),c("Wild Draw Four","Choose the color, they draw 4. Official rule: only if you have no card of the current color.")],
 "The Stack":[c("Can you stack +2s?","Not in the official rules. It's a house rule, so agree before you start.")],
 "Combos":[c("Two-player lockout","With two players, Skip and Reverse both give you another turn. Chain them and they never play.")]
 }},
yugioh:{short:"Yu-Gi-Oh!",color:"#a78bfa",name:"Yu-Gi-Oh!",blurb:"It's time to duel. Summon big, chain smart.",
 tabs:{
 "Learn":[
  c("Level 1: How you win","Start at 8000 Life Points and bring your opponent to 0. Main deck is 40 to 60 cards, you start with 5 in hand, and you can add up to 15 cards in an Extra Deck."),
  c("Level 2: Your turn","Draw, Standby, Main 1, Battle, Main 2, End. You can Normal Summon or Set one monster per turn, and that limit does not apply to Special Summons."),
  c("Level 3: Tributes","Level 5 or 6 monsters need 1 Tribute. Level 7 or higher need 2. Tribute means sending your own monsters from the field to the graveyard."),
  c("Level 4: Battle","Attack with a monster and compare ATK to their monster's ATK or DEF. The loser is destroyed, and ATK vs ATK also deals the difference as damage to its controller. With no monster on their side, you hit them directly."),
  c("Level 5: Chains","Cards and effects can respond to each other in a chain. Learn Spell Speed and when to hold a trap or hand effect until the right moment.")],
 "Card types":[
  c("Normal and Effect monsters","Normal ones are just stats. Effect monsters add text that does something."),
  c("Ritual","Summoned with a Ritual Spell plus the right Tributes."),
  c("Fusion","Extra Deck. Combine the listed materials, usually with Polymerization."),
  c("Synchro","Extra Deck. One Tuner plus other monsters, with Levels adding up to the Synchro's Level."),
  c("Xyz","Extra Deck. Overlay two or more monsters of the same Level. Detach materials to use effects."),
  c("Pendulum","Can sit in a Pendulum Zone for a scale effect, or be summoned as a monster."),
  c("Link","Extra Deck. Has no DEF and points at zones. Link Rating is the number of materials needed."),
  c("Spells","Normal, Quick-Play (playable on their turn if Set), Continuous, Equip, Field, Ritual."),
  c("Traps","Normal, Continuous and Counter. Set them face-down, then flip on a later turn.")],
 "The Stack":[
  c("Chains: last in, first out","Chain Link 1 is the first card. Whatever is added after it resolves first, so the newest effect happens before the one you started with."),
  c("Spell Speed","Speed 1: most monster effects and Normal Spells. Speed 2: Quick-Play Spells, Traps, quick effects. Speed 3: Counter Traps. You can only respond with equal or higher speed."),
  c("Phase cheat sheet","Draw, Standby, Main 1, Battle, Main 2, End. You can't attack on the very first turn of the duel."),
  c("How you lose","Life Points hit 0, you have to draw and your deck is empty, or the opponent meets a special win condition like Exodia.")],
 "Combos":[
  c("Easy: Tribute Summon","Summon a Level 4 on turn one. Next turn Tribute it for a Level 5 or 6 monster, bigger ATK than anything they have."),
  c("Medium: Polymerization","Hold Polymerization with the right two monsters in hand. Both go away and you get a Fusion Monster from your Extra Deck that is usually much stronger."),
  c("Nasty: Synchro math","A Level 3 Tuner plus a Level 4 monster gives you a Level 7 Synchro. If the monsters came from effects and not your Normal Summon, you still have your Normal Summon left.")],
 "Top Deck":[
  c("First deck","Pick a structure deck whose art you love. Play it as printed for ten duels before you start swapping cards."),
  c("Beatdown","Big monsters, simple plan. Attack until they cannot keep up."),
  c("Control","Traps and removal first. Win after they run out of answers."),
  c("Combo","Chain several effects to build a board in one turn. Powerful, but needs practice.")],
 "Legendary Moments":[
  c("Exodia the Forbidden One","Get all five pieces in your hand at once and you win on the spot. It is the most famous win condition in the game.")]
 }}
};
const SOON=["Bakugan","Future Card Buddyfight","One Piece Card Game","Disney Lorcana","Flesh and Blood"];
const COMBO={cards:["Exquisite Blood","Sanguine Bond"],steps:[
 {on:-1,me:20,them:20,say:"Both of these are on your battlefield. Right now nothing is happening."},
 {on:-1,me:21,them:20,say:"You gain 1 life from anything at all. That's the spark."},
 {on:1,me:21,them:19,say:"Sanguine Bond sees you gain life, so your opponent loses 1."},
 {on:0,me:22,them:19,say:"Exquisite Blood sees them lose life, so you gain 1."},
 {on:1,me:22,them:18,say:"You gained life... so Sanguine Bond triggers again."},
 {on:0,me:23,them:18,say:"They lost life... so Exquisite Blood triggers again. See where this is going?"},
 {on:-1,me:41,them:0,say:"It loops until they hit 0. Game over. That's an infinite."}]};
