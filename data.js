const c=(t,d)=>({t,d});
const GAMES={
magic:{name:"Magic: The Gathering",blurb:"Five colors, endless combos.",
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
  c("Official rules","<a style='color:#f2c14e' href='https://magic.wizards.com/en/rules' target='_blank' rel='noopener'>Read the Comprehensive Rules</a>")],
 "Combos":"combo",
 "Cards":"search",
 "Top Deck":[
  c("Aggro","Win before they set up. Usually red. Best first deck."),c("Control","Say no to everything, then win late. Usually blue."),
  c("Midrange","Strong creatures plus removal. Black and green love this."),c("Combo","Assemble two or three cards that win on the spot."),c("Ramp","Make extra mana early and drop monsters. Very green.")],
 "Legendary Moments":[
  c("The Lightning Helix topdeck","Pro Tour Honolulu 2006. Craig Jones needed a miracle against Olivier Ruel, drew Lightning Helix off the top at the critical moment, and burned him out. One of the most replayed draws in Magic history.")]
 }},
vanguard:{name:"Cardfight!! Vanguard",blurb:"Ride your avatar. Check your triggers. Believe.",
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
  c("Official rules","<a style='color:#f2c14e' href='https://en.cf-vanguard.com/howto/' target='_blank' rel='noopener'>Bushiroad's how to play</a>")],
 "Combos":[
  c("Easy: Boost math","Put a booster behind an attacker so the combined power forces them to spend an extra card guarding."),
  c("Medium: Small, big, small","Attack with a rear-guard first to drain their hand, swing your vanguard second, save a rear-guard last for any trigger power."),
  c("Nasty: Trigger funneling","When a drive check hits, give the power to a unit that hasn't attacked yet. They guarded for the old number and now have to deal with a new one.")],
 "Top Deck":[c("First deck","Buy a current Start Deck for the nation whose art you love. It's playable out of the box. Learn it for ten games before changing anything.")]
 }},
uno:{name:"Uno",blurb:"Friendships end here.",
 tabs:{
 "Learn":[
  c("Level 1: How you win","7 cards each. Match the top card by color, number or symbol. First to empty their hand wins."),
  c("Level 2: Say it","Call UNO when you're down to one card. Get caught not saying it and you draw 2."),
  c("Level 3: Play the table","Track what color the next player keeps drawing on, and steer the pile there.")],
 "Colors":[c("Red, Yellow, Green, Blue","Four colors, no special powers of their own. Wilds let you pick which one is live.")],
 "Card types":[c("Number","0 to 9, just match it."),c("Skip","Next player loses their turn."),c("Reverse","Direction flips."),c("Draw Two","Next player draws 2 and is skipped."),c("Wild","Choose the color."),c("Wild Draw Four","Choose the color, they draw 4. Official rule: only if you have no card of the current color.")],
 "The Stack":[c("Can you stack +2s?","Not in the official rules. It's a house rule, so agree before you start.")],
 "Combos":[c("Two-player lockout","With two players, Skip and Reverse both give you another turn. Chain them and they never play.")]
 }}
};
const SOON=["Yu-Gi-Oh!","Bakugan","Future Card Buddyfight","One Piece Card Game","Disney Lorcana","Flesh and Blood"];
const COMBO={cards:["Exquisite Blood","Sanguine Bond"],steps:[
 {on:-1,me:20,them:20,say:"Both of these are on your battlefield. Right now nothing is happening."},
 {on:-1,me:21,them:20,say:"You gain 1 life from anything at all. That's the spark."},
 {on:1,me:21,them:19,say:"Sanguine Bond sees you gain life, so your opponent loses 1."},
 {on:0,me:22,them:19,say:"Exquisite Blood sees them lose life, so you gain 1."},
 {on:1,me:22,them:18,say:"You gained life... so Sanguine Bond triggers again."},
 {on:0,me:23,them:18,say:"They lost life... so Exquisite Blood triggers again. See where this is going?"},
 {on:-1,me:41,them:0,say:"It loops until they hit 0. Game over. That's an infinite."}]};
