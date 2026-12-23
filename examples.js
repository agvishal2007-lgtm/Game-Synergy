// More card examples for every game, plus the first-deck guides split into small sections.
// Every name here has its picture and exact text in cards/<game>.json. Tap a card to open the card viewer.
{const at=(g,t)=>GAMES[g].tabs[t]||[];
const put=(g,t,name,cs,extra)=>{const k=at(g,t).find(x=>x.t===name);if(!k){console.warn('no card',g,t,name);return}k.x={...(k.x||{}),cs};if(extra)Object.assign(k,extra)};
const add=(g,t,after,list)=>{const L=at(g,t),i=L.findIndex(x=>x.t===after);L.splice(i+1,0,...list)};
const C=(t,d,cs,l)=>({t,d,l:l||null,g:null,x:{cs}});

/* ---- Vanguard ---- */
{const g='vanguard',T='Card types',L=at(g,T),i=L.findIndex(x=>x.t==='Normal units');
L.splice(i,1,
 C('Grade 0: starting units','You begin every game with one of these as your first vanguard. Most do something useful after you ride over them.',[['Barcgal','Royal Paladin. Aichi\'s first starter'],['Fullbau','Shadow Paladin. Aichi\'s and Ren\'s starter'],['Lizard Soldier, Conroe','Kagero. Finds a grade 1'],['Godhawk, Ichibyoshi','Oracle Think Tank. Misaki\'s starter'],['Hades Ringmaster','Pale Moon. Fills the soul'],['Crimson Lion Cub, Kyrph','Gold Paladin'],['Gunnergear Dracokid','Gear Chronicle. Chrono\'s starter'],['Trickstar','Dragon Empire. Yu-yu\'s starter']]),
 C('Grade 1 units','Your first ride. They can Boost, which adds their power to the unit in front.',[['Wingal','Boosts Blaster Blade harder'],['Little Sage, Marron','No skill, high power for a grade 1'],['Lake Maiden, Lien','Swaps a card in hand for a new one'],['Pongal','Searches your deck for a key card'],['Battle Sister, Cocoa','Looks at the top of your deck'],['Embodiment of Armor, Bahr','Kagero\'s 8000 power booster'],['Flash Shield, Iseult','A Sentinel']]),
 C('Grade 2 units','Solid attackers that can also Intercept: move from the front row to guard.',[['Blaster Blade','Retires a rear-guard when placed'],['Blaster Dark','The Shadow Paladin version'],['Knight of Silence, Gallatin','No skill, 10000 power'],['Dragon Knight, Nehalem','Kagero\'s 10000 power attacker'],['High Dog Breeder, Akane','Calls a High Beast from the deck'],['Berserk Dragon','Retires a small rear-guard'],['Silent Tom','They can\'t guard it with grade 0s']]),
 C('Grade 3 units','Your main vanguard. Twin Drive lets it check two cards when it attacks.',[['King of Knights, Alfred','Stronger with a full board'],['Dragonic Overlord','Stands again after it hits a rear-guard'],['Phantom Blaster Dragon','Gives up units for power and Critical'],['Soul Saver Dragon','Powers up three rear-guards at once'],['CEO Amaterasu','Stronger with four cards in hand'],['Asura Kaiser','Stands a rear-guard off a drive check'],['Mr. Invincible','Fills the soul every turn']]),
 C('Grade 4 and G Units','G Units wait in their own zone. You Stride onto them for one turn, or call them as G Guardians to block.',[['Chronodragon Nextage','Stride: can attack twice'],['Aerial Divine Knight, Altmile','Stride: powers up the board'],['Great Flash, Iseult','G Guardian'],['Holy Dragon, Laserguard Dragon','G Guardian'],['Sylvan Horned Beast Emperor, Magnolia Elder','Grade 4 you ride normally']]));
put(g,T,'Trigger units',[['Future Knight, Llew','Critical'],['Embodiment of Spear, Tahr','Critical'],['Margal','Draw'],['Dragon Dancer, Monica','Draw'],['Flogal','Stand'],['Battleraizer','Stand'],['Yggdrasil Maiden, Elaine','Heal'],['Dragon Monk, Genjo','Heal'],['White Crow Sorcerer, Taxus','Front'],['Blaze Maiden, Parama','Front'],['Light Dragon Deity of Honors, Amartinoa','Over'],['Dragon Deity King of Resurgence, Dragveda','Over']],
 {d:'You check one when your vanguard attacks and when you take damage. The icon in the corner tells you what you get.',l:['<b>Critical:</b> that unit deals one more damage.','<b>Draw:</b> draw a card.','<b>Stand:</b> stand a rested rear-guard. Older decks use these.','<b>Front:</b> powers up your whole front row. Newer decks use these.','<b>Heal:</b> recover one damage if you have as much damage as they do, or more.','<b>Over:</b> one per deck, and a huge power boost.']});
const O=at(g,T).findIndex(x=>x.t==='Orders');at(g,T).splice(O,1,
 C('Normal Orders','Play one in your main phase, do what it says, then it goes to the drop zone.',[['Spiritual Body Condensation','Calls a unit back from the drop zone'],['Sunburst Evolution','A quick power boost'],['Sunlight Punishment','Retires a rear-guard'],['Brothers\' Soul','Dark States'],['Clouded Miasma','Stoicheia'],['Sealed Blaze Spear, Aadhitya','Arms: your vanguard wears it']]),
 C('Blitz Orders','Played while you are defending, at the moment you could call guardians.',[['Heavenly Bright','Keter Sanctuary'],['Call to the Beasts','Stoicheia. Powers up the unit being attacked'],['Sealed Path','Stoicheia. Takes away their Critical'],['Elementaria Sanctitude','Works like a Sentinel']]),
 C('Set Orders','They stay in your order zone and keep working.',[['Six-Flower Fractale','Lyrical Monasterio'],['Galaxy Central Prison, Galactolus','Brandt Gate. Locks up their cards'],['Neatness Meteor Shower','Brandt Gate. A meteorite'],['Heavy Strike Cannon Fortress, Freischutz','Brandt Gate'],['Twilight Sound of Waves','Lyrical Monasterio'],['Romantic Happiness','Lyrical Monasterio']]));
put(g,T,'Sentinels',[['Flash Shield, Iseult','Royal Paladin'],['Dark Shield, Mac Lir','Shadow Paladin'],['Halo Shield, Mark','Gold Paladin'],['Wyvern Guard, Barri','Kagero'],['Dragon Dancer, Anastasia','Narukami'],['Battle Sister, Chocolat','Oracle Think Tank'],['Twin Blader','Nova Grappler'],['Cheer Girl, Marilyn','Spike Brothers'],['Emerald Shield, Paschal','Aqua Force'],['Diamond Ace','Dimension Police'],['Barrier Star-vader, Promethium','Link Joker'],['Cable Sheep','Great Nature']],{d:'Also called perfect guards. Discard a card and the unit being attacked can\'t be hit, however strong the attack is. You may run up to four in a deck, and every clan has its own.'});}

/* ---- Yu-Gi-Oh! ---- */
{const g='yugioh',T='Card types',L=at(g,T),i=L.findIndex(x=>x.t==='Normal and Effect monsters');
L.splice(i,1,
 C('Normal monsters','Yellow cards. No effect, only stats and a short description.',[['Blue-Eyes White Dragon','3000 ATK'],['Dark Magician','Yugi\'s ace'],['Red-Eyes Black Dragon','Joey\'s ace'],['Summoned Skull','Level 6, 2500 ATK'],['Celtic Guardian','Level 4'],['Mystical Elf','High DEF']]),
 C('Effect monsters','Orange cards. The text tells you when the effect works.',[['Kuriboh','Stops battle damage from your hand'],['Breaker the Magical Warrior','Destroys a Spell or Trap'],['Man-Eater Bug','A Flip effect'],['Jinzo','Shuts off Traps'],['Dark Magician Girl','Grows with the GY'],['Elemental HERO Neos','A Normal monster many effects name']]),
 C('Tuners','A label some monsters carry. You need one to Synchro Summon.',[['Junk Synchron','Yusei\'s Tuner'],['Blackwing - Gale the Whirlwind','Halves ATK and DEF'],['Effect Veiler','Also stops an effect from your hand']]));
// Neos has no effect of its own, so show a real Effect monster there instead
at(g,T).find(x=>x.t==='Effect monsters').x.cs[5]=['Skilled Dark Magician','Brings out Dark Magician'];
put(g,T,'Ritual',[['Black Luster Soldier','Yugi'],['Relinquished','Pegasus'],['Magician of Black Chaos','Yugi'],['Cyber Angel Benten','Alexis'],['Black Luster Ritual','The Ritual Spell you need']]);
put(g,T,'Fusion',[['Elemental HERO Flame Wingman','Jaden'],['Blue-Eyes Ultimate Dragon','Kaiba'],['Dark Paladin','Yugi'],['Gaia the Dragon Champion','Yugi'],['Cyber End Dragon','Zane'],['Polymerization','The Spell that fuses them']]);
put(g,T,'Synchro',[['Stardust Dragon','Yusei'],['Red Dragon Archfiend','Jack'],['Black Rose Dragon','Akiza'],['Junk Warrior','Yusei'],['Blackwing Armor Master','Crow'],['Ancient Fairy Dragon','Luna']]);
put(g,T,'Xyz',[['Number 39: Utopia','Yuma'],['Number 17: Leviathan Dragon','Yuma'],['Galaxy-Eyes Full Armor Photon Dragon','Kite'],['Number 32: Shark Drake','Shark'],['Dark Rebellion Xyz Dragon','Yuto']]);
put(g,T,'Pendulum',[['Odd-Eyes Pendulum Dragon','Yuya'],['Stargazer Magician','Low scale'],['Timegazer Magician','High scale'],['Performapal Skullcrobat Joker','Finds Pendulum cards'],['D/D Savant Kepler','Declan']]);
put(g,T,'Link',[['Decode Talker','Link 3'],['Link Spider','Link 1'],['Firewall Dragon','Link 4'],['Borreload Dragon','Link 4, Varis'],['Accesscode Talker','Link 4'],['Salamangreat Sunlight Wolf','Link 2, Soulburner']]);
put(g,T,'Spells',[['Monster Reborn','Normal'],['Pot of Greed','Normal'],['Mystical Space Typhoon','Quick-Play'],['Messenger of Peace','Continuous'],['Black Pendant','Equip'],['Yami','Field'],['Black Luster Ritual','Ritual'],['Swords of Revealing Light','Normal, but stays 3 turns']]);
put(g,T,'Traps',[['Mirror Force','Normal'],['Magic Cylinder','Normal'],['Trap Hole','Normal'],['Call of the Haunted','Continuous'],['Skill Drain','Continuous'],['Solemn Judgment','Counter'],['Seven Tools of the Bandit','Counter']])}

/* ---- Magic ---- */
{const g='magic',T='Card types';
put(g,T,'Land',['Plains','Island','Swamp','Mountain','Forest',['Command Tower','Not a basic land']]);
put(g,T,'Creature',[['Llanowar Elves','Makes mana'],['Goblin Guide','Haste'],['Serra Angel','Flies, and can still block'],['Snapcaster Mage','Flash'],['Baneslayer Angel','Lifelink'],['Shivan Dragon','Grows with red mana']]);
put(g,T,'Instant',[['Lightning Bolt','Damage'],['Counterspell','Stops a spell'],['Swords to Plowshares','Removal'],['Giant Growth','A combat trick'],['Dark Ritual','Fast mana']]);
put(g,T,'Sorcery',[['Divination','Draws cards'],['Wrath of God','Destroys every creature'],['Rampant Growth','Finds a land'],['Demonic Tutor','Finds any card'],['Lava Axe','Damage to a player']]);
put(g,T,'Enchantment',[['Glorious Anthem','Helps your whole team'],['Pacifism','An Aura, attached to a creature'],['Oblivion Ring','Removal while it stays'],['Rhystic Study','Draws cards'],['History of Benalia','A Saga, with chapters']]);
put(g,T,'Artifact',[['Sol Ring','Makes mana'],['Skullclamp','Equipment'],['Lightning Greaves','Equipment'],['Smuggler\'s Copter','A Vehicle'],['Wurmcoil Engine','An artifact creature']]);
put(g,T,'Planeswalker',['Jace Beleren','Chandra, Torch of Defiance','Liliana of the Veil','Garruk Wildspeaker','Karn Liberated']);
put(g,T,'Battle',['Invasion of Zendikar','Invasion of Ikoria','Invasion of Alara']);
put(g,'Colors','White: order',['Serra Angel','Swords to Plowshares','Wrath of God','Soul Warden','Glorious Anthem']);
put(g,'Colors','Blue: knowledge',['Counterspell','Ponder','Delver of Secrets','Air Elemental','Divination']);
put(g,'Colors','Black: ambition',['Doom Blade','Thoughtseize','Gravedigger','Vampire Nighthawk','Demonic Tutor']);
put(g,'Colors','Red: chaos',['Lightning Bolt','Goblin Guide','Monastery Swiftspear','Shivan Dragon','Lava Axe']);
put(g,'Colors','Green: nature',['Llanowar Elves','Giant Growth','Rampant Growth','Colossal Dreadmaw','Garruk Wildspeaker']);
put(g,'Colors','Colorless and multicolor',[['Sol Ring','Colorless'],['Wurmcoil Engine','Colorless'],['Lightning Helix','Red and white'],['Bloodbraid Elf','Red and green']])}

/* ---- Buddyfight ---- */
{const g='buddyfight',T='Card types';
put(g,T,'Monster',[['Armorknight Eagle','Size 0'],['Awakened Deity Dragon, Dolch Gardra','Size 1'],['Accelerate Ninja, Hayate','Size 1'],['Armorknight Cerberus','Size 2'],['Dance! Asmodai','Size 2'],['Armorknight Black Drake','Size 3'],['Gigant Sword Dragon','Size 3']]);
put(g,T,'Item',[['Dragonblade, Dragobrave','Dragon World'],['Staff of Mathaf','Legend World'],['Gunrod, Bechstein','Magic World'],['Boulder Piercing Spear','Danger World'],['Ninja Blade, Kurogachi','Katana World'],['Army Rifle, Line Thunder','Hero World']]);
put(g,T,'Spell',[['Dragon Breath','Dragon World'],['Green Dragon Shield','Dragon World. A counter'],['Chillax!','Magic World'],['Battle Aura Circle','Danger World'],['Clear Serenity','Katana World'],['Black Revenger','Darkness Dragon World']]);
put(g,T,'Impact',[['Gargantua Punisher!!','Dragon World'],['Drill Bunker!!','Danger World'],['Secret Sword, Shooting Star','Katana World'],['Demonic Strike Arts, Death Requiem','Darkness Dragon World'],['Equation of Victory, Winning Formula!','Hero World'],['Asmodai Eternal Rolling Back-drop!','Magic World']]);
put(g,T,'Flag',['Dragon World Flag','Danger World Flag','Katana World Flag','Magic World Flag','Darkness Dragon World Flag','Hero World Flag','Legend World Flag'])}

/* ---- Bakugan ---- */
{const g='bakugan';
const G=at(g,'Gate Cards'),i=G.findIndex(x=>x.t==='Gold, silver and bronze');
G.splice(i+1,0,
 C('Gold Gate Cards','Extra bonuses for certain Bakugan.',['Drago\'s Turf','Faces of Drago','Dual Snap','Energize']),
 C('Silver Gate Cards','The basic ones: mostly the G-Power bonus.',['Atlantic Arena','Black Hole','Cliffs','Deep Well']),
 C('Copper Gate Cards','Unusual rules that can flip a battle.',['Lockdown','Catch-Up','Dark Earth','Doom Zone','River Styx']));
delete G[i].x;
const A=at(g,'Ability Cards'),j=A.findIndex(x=>x.t==='The three colors');
A.splice(j+1,0,
 C('Green Ability Cards','Powerful, and often tied to one attribute.',['Posidon\'s Call','Freedom\'s Wind','Bright Torch','Copy Cat']),
 C('Blue Ability Cards','Simple G-Power boosts.',['Dragonoid Charge','Boost All','Earth Help','Dark Hole']),
 C('Red Ability Cards','For one special situation.',['Water Home','Hurricane of Fire','Destroy Evil','Do Over']));
delete A[j].x}

/* ---- Uno ---- */
{const g='uno',T='Card types',K=['Red','Yellow','Green','Blue'];
put(g,T,'Number',['Red 7','Yellow 0','Green 4','Blue 2','Red 9','Yellow 5']);
for(const t of ['Skip','Reverse','Draw Two'])put(g,T,t,K.map(c=>c+' '+t));
put(g,'Colors','Red, Yellow, Green, Blue',['Red 1','Red Skip','Yellow 6','Yellow Reverse','Green 3','Green Draw Two','Blue 8','Blue 0','Wild','Wild Draw Four'])}

/* ---- First-deck guides, one small section per play style. Each: [button, what it feels like, who does it, [cards], [deck ids]] ---- */
const guide=(g,tab,title,intro,secs,tip)=>{const T=GAMES[g].tabs;T[tab]=T[tab]||[];const L=T[tab],k=L.findIndex(x=>x.t===title),c={t:title,d:intro,l:null,g:'Start here',x:{w:1,sec:secs,tip2:tip}};if(k>-1)L[k]=c;else L.unshift(c)};
const Q='Find your play style';
guide('vanguard','Top Deck',Q,'Choose by the <b>style and specialty</b> you want to fight with. Tap what sounds fun to you.',[
 ['Fill the board','You like calling units straight from your deck until every circle is full.','<b>Royal Paladin</b> does it best. <b>Neo Nectar</b> does it with copies, and <b>Gold Paladin</b> calls off the top of the deck. In nations: <b>Stoicheia</b>.',[["Barcgal", "Grade 0"], ["Knight of Transience, Marehope", "Grade 1"], ["High Dog Breeder, Akane", "Grade 2"], ["King of Knights, Alfred", "Grade 3"]],['royal-paladin','gold-paladin','stoicheia']],
 ['Use the soul','You like stacking cards under your vanguard and spending them later.','<b>Dark Irregulars</b> get stronger the bigger the soul is. <b>Pale Moon</b> calls units out of it. <b>Genesis</b> spends it in one big burst. In nations: <b>Dark States</b>.',[["Battle Maiden, Kukurihime", "Grade 0"], ["Battle Maiden, Tatsutahime", "Grade 1"], ["Witch of Ravens, Chamomile", "Grade 2"], ["Goddess of Good Luck, Fortuna", "Grade 3"]],['dark-irregulars','pale-moon','genesis','dark-states']],
 ['Attack again','You like standing units and swinging more than three times.','<b>Nova Grappler</b> stands its rear-guards. <b>Aqua Force</b> gets better with every attack you count.',[["Energy Girl", "Grade 0"], ["Death Army Guy", "Grade 1"], ["Death Army Lady", "Grade 2"], ["Asura Kaiser", "Grade 3"]],['nova-grappler']],
 ['Burn their board','You like removing their rear-guards one by one.','<b>Kagero</b> retires them, and <b>Narukami</b> hits several at once. In nations: <b>Dragon Empire</b>.',[["Gattling Claw Dragon", "Grade 0"], ["Demonic Dragon Mage, Kimnara", "Grade 1"], ["Berserk Dragon", "Grade 2"], ["Dragon Monk, Goku", "Grade 3"]],['kagero','narukami','dragon-empire']],
 ['Stop them playing','You like leaving your opponent with nothing to do.','<b>Link Joker</b> locks units, <b>Megacolony</b> stops them standing and <b>Nubatama</b> attacks the hand. In nations: <b>Brandt Gate</b>.',[["Stealth Beast, Hagakure", "Grade 0"], ["Stealth Dragon, Dreadmaster", "Grade 1"], ["Star-vader, Mobius Breath Dragon", "Grade 2"], ["Star-vader, Nebula Lord Dragon", "Grade 3"]],['link-joker','brandt-gate']],
 ['One giant vanguard','You like one unit so strong they can\'t guard it.','<b>Dimension Police</b> is built for this.',[["Dimensional Robo, Daibattles", "Grade 0"], ["Dimensional Robo, Daitiger", "Grade 1"], ["Dimensional Robo, Daidragon", "Grade 2"], ["Ultimate Dimensional Robo, Great Daiyusha", "Grade 3"]],['dimension-police']],
 ['Know what\'s next','You like drawing cards and looking at the top of your deck.','<b>Oracle Think Tank</b>. In nations: <b>Keter Sanctuary</b>.',[["Psychic Bird", "Grade 0"], ["Battle Sister, Cocoa", "Grade 1"], ["Maiden of Libra", "Grade 2"], ["Oracle Guardian, Apollon", "Grade 3"]],['oracle-think-tank','keter-sanctuary']],
 ['Give up units for power','You like paying with your own board to win now.','<b>Shadow Paladin</b> and <b>Tachikaze</b>.',[["Phantom Bringer Demon", "Grade 0"], ["Ancient Dragon, Gattlingaro", "Grade 1"], ["Ancient Dragon, Dinocrowd", "Grade 2"], ["Phantom Blaster Dragon", "Grade 3"]],['shadow-paladin']],
 ['Bring units back','You like getting value from cards you already used.','<b>Granblue</b> calls from the drop zone. <b>Bermuda Triangle</b> returns units to your hand to use again. <b>Gear Chronicle</b> sends their units back in time.',[["Fledgling Pirate, Pinot Gris", "Grade 0"], ["PR♥ISM-Image, Clear", "Grade 1"], ["Pirate Swordsman, Colombard", "Grade 2"], ["Witch Doctor of the Abyss, Negromarl", "Grade 3"]],['gear-chronicle','lyrical-monasterio']]],
 'Play the same deck for ten games before you change any cards, so you learn what it really does.');
guide('yugioh','Top Deck',Q,'Choose by the style and specialty you want to play with. Tap what sounds fun to you.',[
 ['One huge monster','You like winning with one monster nobody can beat in battle.','<b>Blue-Eyes White Dragon</b>.',['Blue-Eyes White Dragon','Blue-Eyes Ultimate Dragon'],['blue-eyes']],
 ['Fuse monsters','You like mixing two monsters into a stronger one.','<b>Elemental HERO</b>, the classic Fusion deck.',['Elemental HERO Flame Wingman','Polymerization'],['elemental-hero']],
 ['Fill the field fast','You like putting down three monsters in one turn.','<b>Blackwing</b> or <b>Six Samurai</b>.',['Blackwing - Gale the Whirlwind','Blackwing Armor Master'],['blackwing','six-samurai']],
 ['Protect a key monster','You like keeping one star alive with Spells and Traps.','<b>Dark Magician</b>.',['Dark Magician','Magic Cylinder'],['dark-magician']],
 ['One big attack','You like ending the Duel in one turn.','<b>Cyber Dragon</b>.',['Cyber Dragon','Cyber End Dragon'],['cyber-dragon']],
 ['Reuse your cards','You like getting the same cards back again and again.','<b>Salamangreat</b>.',['Salamangreat Sunlight Wolf'],['salamangreat']],
 ['Many at once','You like summoning a whole hand together.','A <b>Pendulum</b> deck.',['Odd-Eyes Pendulum Dragon','Stargazer Magician','Timegazer Magician'],['pendulum']],
 ['An ace that upgrades','You like one monster that keeps turning into better ones.','<b>Utopia</b>.',['Number 39: Utopia'],['utopia']]],
 'Play it as printed for ten Duels before you swap cards.');
guide('magic','Top Deck',Q,'Choose by the style and specialty you want to play with. Tap what sounds fun to you.',[
 ['Attack from turn one','You like winning before they set up.','<b>Mono-Red Aggro</b>, <b>White Weenie</b> or <b>Boros Aggro</b>.',['Goblin Guide','Lightning Bolt','Monastery Swiftspear'],['mono-red','white-weenie','boros-aggro']],
 ['Say no','You like stopping their spells and winning late.','<b>White-Blue Control</b>.',['Counterspell','Wrath of God'],['white-blue-control']],
 ['Giant creatures','You like making extra mana and dropping monsters early.','<b>Green Ramp</b>.',['Llanowar Elves','Rampant Growth'],['green-ramp']],
 ['Trade and outlast','You like trading one for one and winning with better cards.','<b>Black-Green Midrange</b> or <b>Mono-Black Midrange</b>.',['Doom Blade','Thoughtseize'],['black-green-midrange','mono-black']],
 ['Cheap tricks','You like one small threat and a hand full of answers.','<b>Izzet Tempo</b>.',['Delver of Secrets','Ponder','Lightning Bolt'],['izzet-tempo']],
 ['Big group games','You like playing with three friends at one table.','<b>Krenko, Mob Boss</b> in Commander.',['Krenko, Mob Boss'],['krenko-commander']]],
 'Play the same deck for ten games before you change it.');
guide('buddyfight','Top Deck','Find your World','Your flag decides which cards you can use, so choose by the style and specialty you want. Tap what sounds fun to you.',[
 ['Balanced','You like having an answer for everything.','<b>Dragon World</b>: strong monsters, shields and a big finishing move.',['Dragonblade, Dragobrave','Gargantua Punisher!!','Green Dragon Shield'],['dragon-world']],
 ['Pure attack','You like big weapons and monsters that hit again.','<b>Danger World</b>.',['Armorknight Cerberus','Boulder Piercing Spear'],['danger-world']],
 ['Surprise them','You like counters and sneaky finishing moves.','<b>Katana World</b>.',['Accelerate Ninja, Hayate','Secret Sword, Shooting Star'],['katana-world']],
 ['Tricks and draws','You like a hand full of spells.','<b>Magic World</b>.',['Dance! Asmodai','Chillax!'],['magic-world']],
 ['Destroy monsters','You like clearing their field and hurting them for it.','<b>Darkness Dragon World</b>.',['Death Claw, Grim Reaper','Death Damage'],['darkness-dragon-world']],
 ['Ride and transform','You like joining the fight yourself.','<b>Hero World</b>.',['Adventure Continent, Gunvellz','Army Rifle, Line Thunder'],['hero-world']],
 ['One huge monster','You like one giant monster that won\'t go away.','<b>Ancient World</b>.',[],[]],
 ['A whole party','You like adventurers who help each other.','<b>Dungeon World</b>.',[],[]],
 ['Keep upgrading','You like stacking parts onto one dragon.','<b>Star Dragon World</b>.',[],[]],
 ['Myths and spells','You like mixing items, spells and legendary monsters.','<b>Legend World</b>.',['Staff of Mathaf','Sceptre of Midan'],['legend-world']]],
 'Play the same World for ten games before you switch.');
guide('bakugan','Top Deck','Find your attribute','Gate Cards give each attribute a different bonus, so choose by how you want to battle. Tap what sounds fun to you.',[
 ['Attack','You like winning with raw G-Power.','<b>Pyrus</b>, the fire attribute.',['Hurricane of Fire','Drago\'s Turf'],[]],
 ['Adapt','You like changing the battle after it starts.','<b>Aquos</b>, the water attribute.',['Water Home','Posidon\'s Call'],[]],
 ['Move around','You like quick, surprising plays.','<b>Ventus</b>, the wind attribute.',['Freedom\'s Wind'],[]],
 ['Stand firm','You like being hard to beat on your own gates.','<b>Subterra</b>, the earth attribute.',['Earth Help','Dark Earth'],[]],
 ['Help each other','You like boosts that work for the whole team.','<b>Haos</b>, the light attribute.',['Boost All'],[]],
 ['Weaken them','You like taking the opponent\'s power away.','<b>Darkus</b>, the darkness attribute.',['Dark Hole','Doom Zone'],[]]],
 'Pick Gate Cards that give your attribute a high bonus. That matters as much as the Bakugan.')
/* ---- Cards of each Uno version ---- */
{const S={"Uno Flip!": ["Draw One · Flip", "Red Reverse", "Red Skip", "Flip Card · Flip", "Wild", "Wild Draw Two · Flip", "Draw Five · Flip", "Skip Everyone · Flip", "Wild Draw Color · Flip"], "Uno Attack": ["Hit 2 · Attack", "Discard All · Attack", "Wild Attack-Attack · Attack"], "Uno Spin": ["Spin Card · Spin"], "Uno H2O": ["Wild Downpour · H2O"], "Uno Show 'Em No Mercy": ["Red Draw Two", "Draw Four · No Mercy", "Skip Everyone · No Mercy", "Discard All · No Mercy", "Wild Draw Six · No Mercy", "Wild Draw Ten · No Mercy", "Wild Reverse Draw Four · No Mercy", "Wild Color Roulette · No Mercy", "Red 0", "Blue 7"], "Uno All Wild": ["Wild", "Wild Skip · All Wild", "Wild Skip Two · All Wild", "Wild Reverse · All Wild", "Wild Targeted Draw Two · All Wild", "Wild Forced Swap · All Wild"], "Uno Flex!": ["Flex Skip · Flex", "Flex Draw Two · Flex", "Flex Wild All Draw · Flex"], "Uno Dare": ["Dare · Dare", "Wild Dare · Dare"], "Uno Triple Play": ["Discard Two · Triple Play", "Wild Clear · Triple Play", "Wild Give Away · Triple Play"], "Uno Junior": ["Draw One · Junior", "Green Draw Two", "Blue Skip", "Red Reverse", "Wild"], "Uno Blast": ["Draw One · Blast", "Discard Color · Blast", "Wild Blast · Blast"], "Uno Power Grab": ["Power Icon · Power Grab", "Grab-2-Towers · Power Grab", "Wild Grab-A-Tower · Power Grab"], "Uno Flash": ["SLAP · Flash", "Red Draw Two", "Blue Skip", "Wild", "Wild Draw Four"], "Uno Wild Jackpot": ["Jackpot · Wild Jackpot", "Wild Jackpot · Wild Jackpot", "Customizable Rule · Wild Jackpot"], "Uno Roboto": ["Red Skip", "Blue Reverse", "Green Draw Two", "Wild", "Wild Draw Four"], "Uno Teams!": ["Wild Team Play · Teams", "Wild Team Draw Four · Teams", "Passing Symbol · Teams"], "Uno Royal Revenge": ["King’s Choice · Royal Revenge", "Jester · Royal Revenge", "Royal Wild · Royal Revenge"], "Uno Party!": ["Point Taken · Party", "Wild Pile Up · Party", "Wild Drawn Together · Party"], "Uno Remix": ["Plus Card · Remix", "Wild + Name · Remix", "Skip-To · Remix", "Giving Card · Remix", "Shield + Name · Remix", "Draw 2 + Name · Remix", "Wild Draw 4 + Name · Remix", "Add a Mark · Remix", "Add a Name · Remix"], "Uno Elite": ["Elite Card · Elite", "Elite Wild · Elite", "Wild Recover · Elite", "Recover · Elite"], "Uno Hearts": ["Heart · Hearts", "Yellow 13 · Hearts", "Green 8 · Hearts", "Purple 8 · Hearts", "Wild Draw · Hearts"], "DOS": ["Wild DOS · DOS", "Wild Play Two · DOS"]};
for(const k in S)put('uno','Variants',k,S[k]);}
put('uno','Variants','Uno Disney 100',['Wild Mickey Movie Madness · Disney']);
put('uno','Variants','Nonpartisan Uno',['VETO · Nonpartisan']);
put('uno','Variants','Uno Cowboys',['Wild Hail Mary · Cowboys']);
put('uno','Card types','Wild Shuffle Hands',['Wild Shuffle Hands · Classic']);
}
