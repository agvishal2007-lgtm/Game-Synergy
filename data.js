const c=(t,d,l,g)=>({t,d,l,g});
const U="Unverified";
const GAMES={
magic:{short:"Magic",color:"#f2c14e",name:"Magic: The Gathering",blurb:"Five colors, endless combos.",
 tabs:{
 "Learn":[
  c("Level 1: How you win","You start at 20 life. Get your opponent to 0. Your deck is usually 60 cards and you start with 7 in hand."),
  c("Level 2: Your turn","Untap, upkeep, draw. Play up to one land, cast things using mana from your lands, attack, then play more in your second main phase."),
  c("Level 3: Combat","You pick attackers, they pick blockers. Power is damage dealt, toughness is damage it takes to die. New creatures usually wait a turn to attack."),
  c("Level 4: Card advantage","One card that deals with two of theirs puts you ahead. Good players count cards as much as life."),
  c("Level 5: Priority and bluffing","Know when to hold mana open, when to respond, and when to make them think you have the answer.")],
 "Rules":[
  c("Setup","Shuffle, draw 7. If you dislike your hand you may mulligan: draw a fresh 7, then put cards on the bottom to get back down to the right size. A normal deck is 60 cards with at most 4 copies of any card except basic lands."),
  c("The turn, step by step","",["<b>Beginning:</b> untap everything, upkeep (some cards trigger), draw a card.","<b>Main 1:</b> play one land, cast spells, use abilities.","<b>Combat:</b> declare attackers, declare blockers, damage.","<b>Main 2:</b> do whatever you saved for after combat.","<b>End:</b> end-of-turn effects, then discard down to 7 cards."]),
  c("Mana and spells","Tap a land for one mana of its color. A spell's cost is in its top-right corner: the number is any color, the colored symbols need that exact color."),
  c("Combat damage","Each blocked creature deals damage to its blocker and takes damage back at the same time. Unblocked attackers hit the player. Damage wears off at end of turn."),
  c("Keywords you will see","",["<b>Flying:</b> can only be blocked by flying or reach.","<b>Trample:</b> extra damage goes through to the player.","<b>Haste:</b> can attack the turn it comes in.","<b>Deathtouch:</b> any damage kills the creature.","<b>First strike:</b> deals damage before regular damage.","<b>Lifelink:</b> damage dealt also gains you life.","<b>Vigilance:</b> attacks without tapping."]),
    c("How you lose","Life hits 0, you try to draw from an empty library, or you get 10 poison counters. Some cards also say you lose."),
    c("Check the exact wording","This is a friendly summary from memory, not the Comprehensive Rules. When a card and a summary disagree, the card text wins.",null,U)],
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
  c("State-based actions","A creature with lethal damage dies before anyone gets to cast anything else.")],
 "Decks":[
  c("Mono-Red Aggro","Win fast. Cheap creatures, then burn to the face.",["<b>Key cards:</b> Goblin Guide, Lightning Bolt, Monastery Swiftspear.","<b>How to play it:</b> curve out one-drops and two-drops, attack every turn, and keep burn for the last points of damage.","<b>Watch out for:</b> running out of cards. Don't burn creatures you could race past."],"Aggro"),
  c("White-Blue Control","Answer everything, then win with one big threat.",["<b>Key cards:</b> Counterspell, Wrath of God.","<b>How to play it:</b> hold mana open on their turn, counter the scary spell, wipe the board when they overcommit.","<b>Watch out for:</b> falling behind early. Keep cheap interaction in hand."],"Control"),
  c("Green Ramp","Make extra mana early, then land something huge.",["<b>Key cards:</b> Llanowar Elves, Rampant Growth.","<b>How to play it:</b> use turn 1 and 2 to make mana, cast your biggest creature a turn or two ahead of schedule.","<b>Watch out for:</b> fast decks that punish a slow start."],"Ramp"),
  c("Black-Green Midrange","Strong creatures plus removal. Trade one-for-one, win with better cards.",["<b>How to play it:</b> kill their best creature, play a bigger one, repeat.","<b>Why it is a good first deck:</b> few tricky rules, lots of simple good cards."],"Midrange"),
  c("Deck-building rule of thumb","Around 24 lands in a 60-card deck, 12 to 16 spells that cost 1 to 2, a few big finishers. Pick two colors to start.",null,U)],
 "Famous Decks":[
  c("Affinity","Mirrodin-era artifact deck that dumped its hand fast. Arcbound Ravager and cheap artifacts made it hard to stop.",null,"Standard era"),
  c("Caw-Blade","Around 2011, a white-blue deck built on Stoneforge Mystic and a Sword. It was so strong that the format needed a ban to settle down.",null,"2011"),
  c("Splinter Twin","A combo deck: Deceiver Exarch plus Splinter Twin makes infinite hasty copies. Opponents had to keep an answer ready every single turn.",null,"Combo"),
  c("These are from memory","Dates and card choices are summaries from my own knowledge. Check a deck database before copying a list.",null,U)],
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
 "Rules":[
  c("Setup","Players have a deck of 50 cards. Put your starting vanguard face down, draw 5, and you may swap any of them once. Flip your vanguard and start. Rules change slightly between eras, so check which format you play.",null,U),
  c("The field","Your <b>vanguard circle</b> is in the middle front. Around it are five rear-guard circles: two in the front row and three in the back row. A back-row unit sits behind a front-row unit and can <b>boost</b> it."),
  c("Phases","",["<b>Stand:</b> stand all your rested units.","<b>Draw:</b> draw one card.","<b>Ride:</b> put a unit of the next grade on your vanguard. The old vanguard goes into your soul.","<b>Main:</b> call rear-guards from hand, move them, use skills.","<b>Battle:</b> attack with your units, one at a time.","<b>End:</b> end-of-turn effects."]),
  c("Riding","Each turn you ride up one grade: 0, then 1, 2, 3. Missing a ride is a big deal, so keep a card of each grade in hand. The unit you ride over goes to the soul, which matters for some clans."),
  c("Calling and boosting","Call units from hand into empty circles in your Main phase. A unit in the back row can boost the unit in front of it, adding its power to the attacker."),
  c("Attacking","Rest an attacker and pick a target in their front row. If you attack their vanguard, you do a drive check. Their units that were not attacked can stay safe."),
  c("Guarding and shield","The defender may call units to the guardian circle to add shield. If the attacker's power is greater than or equal to the defender's power plus shield, the attack hits."),
  c("Triggers","",["<b>Critical:</b> +1 damage, power to a unit.","<b>Draw:</b> draw a card, power to a unit.","<b>Stand:</b> stand a rear-guard, power to a unit.","<b>Heal:</b> heal a damage if you have as many or more than them, power to a unit."]),
  c("Damage","When a vanguard attack hits, you do a damage check: the top card goes to the damage zone face up. At 6 damage you lose."),
  c("How you lose","6 damage in your damage zone, or you have no cards in your deck when you need to draw."),
  c("Check the exact wording","This is a friendly summary from memory, not the official rulebook.",null,U)],
 "Clans":[
  c("Royal Paladin","Aichi's original clan. The specialty is <b>superior calling</b>: units that put more units from your deck onto rear-guard circles, so your board gets wide fast.",["<b>Plays like:</b> build a big board, boost, win with numbers.","<b>Iconic card:</b> Blaster Blade, Aichi's signature unit."],"Aichi S1"),
  c("Shadow Paladin","The dark mirror of Royal Paladin. It is about <b>soul</b>: stacking cards in the soul and then spending them for skills and power.",["<b>Plays like:</b> charge the soul, then pay it out in a big turn.","<b>In the anime:</b> shown when Aichi is pushed into a darker deck."],"Aichi S1"),
  c("Gold Paladin","The clan Aichi is forced into in Season 2. It leans on <b>Liberators</b>, units that call and support each other, many of them reworked Royal Paladin cards.",["<b>Iconic card:</b> Blazing Lion, Platina Ezel."],"Aichi S2"),
  c("Kagero","Kai's clan from Season 1. Dragons and fire: big attacks, <b>Counter-Blast</b> for power, and pressure on the opponent's rear-guards.",["<b>Plays like:</b> go big and fast.","<b>Iconic card:</b> Dragonic Overlord, Kai's trump card."],"Kai S1"),
  c("Verify the clan details","These clan descriptions are from my own knowledge. The wiki pages I wanted to cross-check blocked automated access, so double-check exact skill wording on a card database.",null,U)],
 "Nations":[
  c("Dragon Empire","Dragons and warriors. Aggressive, goes after the opponent. The official guide lists its Nirvana ride line as Aggro."),
  c("Dark States","Demons and schemers. Big on <b>soul</b>: you stack cards in the soul and use them to fuel skills.",null,"Soul"),
  c("Brandt Gate","Sci-fi heroes, aliens and machines. A nation of defenders who use science against invaders. Playstyle not verified.",null,U),
  c("Keter Sanctuary","Knights and angels. Known for extra drive checks and hand size, and for playing with the top and bottom of the deck."),
  c("Stoicheia","Nature, beasts and the sea. Described as resource-rich and fast growing. Playstyle not verified.",null,U),
  c("Lyrical Monasterio","Idols, students and performers. Some cards get stronger when your soul is empty, and units in the same column can link up.")],
 "Decks":[
  c("Aichi-style Royal Paladin","A beginner-friendly deck about building a wide board.",["<b>Ride line:</b> one unit of each grade, then keep your best grade 3 for the final turns.","<b>Early:</b> ride on curve and call rear-guards so your back row has boosters.","<b>Mid:</b> use superior calls to fill the board. The more rear-guards, the more attacks per turn.","<b>Late:</b> attack with boosted rear-guards first so they spend guard cards, then swing with your vanguard.","<b>Watch out for:</b> having a wide board that is easy to retire. Keep one card in hand for guarding."],"Royal Paladin"),
  c("Kai-style Kagero","Aggressive dragon deck that wants to end the game before the opponent stabilises.",["<b>Ride line:</b> push into Dragonic Overlord as fast as possible.","<b>Plan:</b> use Counter-Blast skills at the right moment to remove their rear-guards and make guarding hard.","<b>Watch out for:</b> spending too much damage. You lose at 6."],"Kagero"),
  c("Soul deck, Dark States style","A deck that puts cards in the soul and spends them for a big finish.",["<b>Early:</b> every ride puts a card in the soul, so you are filling it for free.","<b>Mid:</b> use soul-charge skills to speed it up.","<b>Late:</b> spend the soul when it wins you the turn."],"Dark States"),
  c("Starter deck advice","Buy a current Start Deck for the nation whose art you love. It is playable out of the box. Learn it for ten games before you change anything."),
  c("About these lists","The plans are simplified and from my own knowledge. They are meant to teach the idea of each clan, not to be tournament lists.",null,U)],
 "Anime Decks":[
  c("Aichi, Season 1: Royal Paladin","Aichi starts with a Royal Paladin deck centred on Blaster Blade. Midway through, he is manipulated by Ren into a darker Shadow Paladin deck using Psyqualia, then returns to Royal Paladin after his match with Kai.",["<b>What changed:</b> from a wide Royal Paladin board to a dark, soul-based deck and back again.","<b>Why:</b> the story is about Aichi losing and finding himself."],"Aichi S1"),
  c("Aichi, Season 2: Gold Paladin","In the Asia Circuit season, his Royal Paladin deck is effectively sealed away, so Aichi is given Gold Paladin. His signature unit is Blazing Lion, Platina Ezel.",["<b>What changed:</b> Royal Paladin to Gold Paladin, with Liberators."],"Aichi S2"),
  c("Kai, Season 1: Kagero","Kai's deck is Kagero, built around Dragonic Overlord. His habits are saying THE when he calls and 'Final Turn' before the last attack.",["<b>Playstyle:</b> aggressive, wants to burst the opponent down."],"Kai S1"),
  c("Kai, Season 2: Narukami","Kai moves to Narukami. The story is that Kagero has been sealed away and forgotten, so he must win with a different clan.",["<b>What changed:</b> Kagero to Narukami.","<b>Why:</b> a story reason: his old clan is out of reach."],"Kai S2"),
  c("Kai, later seasons","In Season 3 he starts with Narukami, then uses a Link Joker deck after becoming a Reversed fighter, and later a Reverse Kagero deck. In Season 4 he plays Royal Paladin while looking for Aichi, loses Blaster Blade Seeker to Kourin, and returns to Kagero, which Miwa built for him.",null,"Kai S3-S4"),
  c("Misaki","Misaki plays Oracle Think Tank in Seasons 1 and 2 and Genesis in Seasons 3 and 4. The reason for the switch is not clear from my sources.",null,"Misaki"),
  c("Ren Suzugamori","Ren starts with Shadow Paladin. In Season 2 he plays Gold Paladin, and in Season 3 a modified Shadow Paladin. His Psyqualia is reawakened by Takuto during the Seoul Stage fight with Aichi.",null,"Ren"),
  c("Kamui and Naoki","Kamui plays Nova Grappler. Naoki is introduced in Season 3 and begins with a Narukami trial deck.",null,"Q4 and friends"),
  c("About the anime facts","Season-by-season clans come from the Wikipedia character list. Exact cards, skill text and story reasons beyond this I could not verify, so treat anything more detailed as unconfirmed.",null,U)],
 "Card types":[
  c("Normal units","Your fighters, grade 0 to 3 and up."),c("Trigger units","Critical adds damage power, Draw gets you a card, Front powers your front row, Heal can remove damage, Over is the huge one."),
  c("Orders","One-shot or set effects, a bit like spells."),c("Sentinels","Perfect guards that can stop a big attack cold.")],
 "The Stack":[
  c("No Magic-style stack","You generally can't chain instant responses like in Magic. Defense happens mainly in the guard step.")],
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
 "Rules":[
  c("Setup","2 to 10 players. Everyone draws 7. Flip the top card of the draw pile to start the discard pile. The player to the dealer's left goes first.",null),
  c("On your turn","Play one card that matches the top card by color, number or symbol. If you cannot, draw one card; if that card is playable you may play it, otherwise you pass."),
  c("Action cards","",["<b>Skip:</b> the next player misses their turn.","<b>Reverse:</b> play direction flips. With 2 players it acts like a Skip.","<b>Draw Two:</b> the next player draws 2 and misses their turn.","<b>Wild:</b> choose the color.","<b>Wild Draw Four:</b> choose the color, the next player draws 4 and misses a turn."]),
  c("Calling UNO","When you play your second-to-last card, say UNO. If someone catches you before the next player takes their turn, you draw 2."),
  c("Scoring","The round winner scores the points of everyone's remaining cards: number cards face value, action cards 20, wild cards 50. First to 500 wins the match in the classic rules."),
  c("Check the exact wording","Rules vary slightly between editions. This is a summary from memory.",null,U)],
 "Colors":[c("Red, Yellow, Green, Blue","Four colors, no special powers of their own. Wilds let you pick which one is live.")],
 "Card types":[c("Number","0 to 9, just match it."),c("Skip","Next player loses their turn."),c("Reverse","Direction flips."),c("Draw Two","Next player draws 2 and is skipped."),c("Wild","Choose the color."),c("Wild Draw Four","Choose the color, they draw 4. Official rule: only if you have no card of the current color.")],
 "The Stack":[c("Can you stack +2s?","Not in the official rules. It's a house rule, so agree before you start.")],
 "Strategy":[
  c("The color hoarder","Keep your longest color for last and dump the others first. When the pile finally lands on your color you can go out in one chain.",null,"Playstyle"),
  c("The attacker","Save your Draw Twos and Skips. Play them against whoever is about to win, not the first person you see.",null,"Playstyle"),
  c("The table reader","Watch what color people draw on. If someone keeps passing on blue, they have no blue. Change the color to blue when they are next.",null,"Playstyle"),
  c("Two players","Skip and Reverse both give you another turn. Chain them and they never play.")],
 "House Rules":[
  c("Stacking","Players can stack +2 on +2 and +4 on +4. Agree before the game.",null,"Common"),
  c("Jump-in","If you have the exact same card as the top one, you can play it out of turn.",null,"Common"),
  c("Seven-O","Playing a 7 swaps hands with someone. Playing a 0 passes everyone's hand around.",null,"Common"),
  c("Draw until you play","Instead of one draw, keep drawing until you can play. Slower, but nobody gets stuck.",null,"Common"),
  c("They are not official","These are popular but not in the official rules. They vary from table to table.",null,U)],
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
 "Rules":[
  c("Setup","Both players start with 8000 Life Points, shuffle their decks and draw 5. The player going first does not draw and cannot attack on the first turn."),
  c("The field","",["Five Monster Zones and five Spell and Trap Zones.","A Field Zone for Field Spells.","Two Pendulum Zones, which sit with the Spell and Trap Zones in newer rules.","Extra Monster Zones for Extra Deck summons, shared by both players.","Graveyard, banished area, deck and Extra Deck."]),
  c("Phases","",["<b>Draw:</b> draw a card.","<b>Standby:</b> some effects trigger.","<b>Main 1:</b> summon, set, play Spells.","<b>Battle:</b> declare attacks.","<b>Main 2:</b> more summons or sets.","<b>End:</b> discard down to 6 cards."]),
  c("Summoning","",["<b>Normal Summon:</b> once per turn, Level 4 or lower without Tribute.","<b>Tribute Summon:</b> Level 5 to 6 needs one Tribute, Level 7 or higher needs two.","<b>Set:</b> place face-down in defense.","<b>Special Summon:</b> from effects. No once-per-turn limit."]),
  c("Battle damage","Attacker's ATK vs the defender's ATK or DEF. If a monster in Defense is attacked, no damage goes to the player unless the attacker has piercing."),
  c("Chains and Spell Speed","Chain Link 1 is the first card; later links resolve first. Speed 1 is monster effects and Normal Spells, Speed 2 is Quick-Play and Traps, Speed 3 is Counter Traps. You can only respond with equal or higher speed."),
  c("How you lose","Life Points hit 0, you must draw and your deck is empty, or the opponent meets a special win condition like Exodia."),
  c("Check the exact wording","This is a friendly summary. The official rulebook and card text always win, and the rules have changed several times.",null,U)],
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
  c("Spell Speed","Speed 1: most monster effects and Normal Spells. Speed 2: Quick-Play Spells, Traps, quick effects. Speed 3: Counter Traps. You can only respond with equal or higher speed.")],
 "Decks":[
  c("Dark Magician, Yugi style","A spellcaster deck about protecting one key monster and using it to finish games.",["<b>Key cards:</b> Dark Magician, Dark Magician Girl.","<b>How to play it:</b> use a Tribute Summon for Dark Magician, keep Spells and Traps to protect it, and attack when the opponent has no way to answer.","<b>Watch out for:</b> relying on one monster. Keep a backup plan."],"Spellcasters"),
  c("Blue-Eyes, Kaiba style","A deck about big dragons and overwhelming ATK.",["<b>Key cards:</b> Blue-Eyes White Dragon, Polymerization, Blue-Eyes Ultimate Dragon.","<b>How to play it:</b> get multiple copies on the field, then fuse them into a huge Fusion Monster.","<b>Watch out for:</b> having the pieces in hand at the right time."],"Dragons"),
  c("Elemental HERO, Jaden style","A fusion deck that makes strong monsters out of cheap ones.",["<b>Key cards:</b> Elemental HERO Avian, Elemental HERO Burstinatrix, Polymerization.","<b>How to play it:</b> keep two matching HEROs in hand, use Polymerization to fuse them into something bigger.","<b>Watch out for:</b> having only one half of a fusion."],"Fusion"),
  c("Synchro, Yusei style","A deck about adding Levels together fast.",["<b>Key cards:</b> Stardust Dragon, Junk Warrior.","<b>How to play it:</b> Special Summon a Tuner and a non-Tuner, then Synchro Summon a bigger monster. Do it again from the graveyard to chain pressure.","<b>Watch out for:</b> overextending into a board wipe."],"Synchro"),
  c("Pendulum, Yuya style","A deck about summoning many monsters at once.",["<b>Key cards:</b> Odd-Eyes Pendulum Dragon, Performapal monsters.","<b>How to play it:</b> put two Pendulum monsters in your Pendulum Zones with different scales, then Pendulum Summon every monster whose Level is between them.","<b>Watch out for:</b> the scales having to be set up first."],"Pendulum"),
  c("About these decks","These plans are simplified and from my own knowledge. Real competitive lists have been banned and rebuilt many times.",null,U)],
 "Anime Decks":[
  c("Yugi: from Duelist Kingdom to Battle City","Early on Yugi plays a mixed deck with Dark Magician as his star. Later he adds Dark Magician Girl and the Egyptian God Slifer the Sky Dragon, and plays more tricks and combinations.",["<b>What changed:</b> from many mixed monsters to a Dark Magician core with stronger finishers and God cards.","<b>Why:</b> the story keeps giving him new, higher-stakes opponents."],"Yugi"),
  c("Kaiba: Blue-Eyes grows","Kaiba is the Blue-Eyes duelist. He starts with Blue-Eyes White Dragon, then builds fusions around it, including Blue-Eyes Ultimate Dragon, and later the God card Obelisk the Tormentor.",["<b>What changed:</b> single big monsters to fusion and bigger boss monsters."],"Kaiba"),
  c("Joey: Red-Eyes","Joey's ace is Red-Eyes Black Dragon, paired with luck-based cards. He grows from a lucky beginner into a real contender.",null,"Joey"),
  c("Jaden: HERO fusions","In Yu-Gi-Oh! GX, Jaden uses Elemental HERO monsters and fuses them into stronger ones. Later his deck brings in Neos and Neo-Spacians, which change how fusions work.",["<b>What changed:</b> from Polymerization fusions to a Neos-based style."],"Jaden"),
  c("Yusei: Synchro","In Yu-Gi-Oh! 5D's, Yusei's ace is Stardust Dragon and his deck is built on Synchro Summons, growing into stronger Synchro forms over the series.",null,"Yusei"),
  c("Yuma and Yuya","Yuma (ZEXAL) uses Xyz Summons and Number monsters. Yuya (ARC-V) uses Pendulum Summons with Odd-Eyes and Performapal monsters.",null,"Yuma and Yuya"),
  c("About the anime facts","These are summaries from my own knowledge, not checked against episode guides. Details of exactly when each card appears may be wrong.",null,U)],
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
