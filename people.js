// Character profiles: every character gets a page of their own (#/<game>/c/<id>).
// This file reads the character cards already written in data.js, merges in the anime deck seasons,
// and adds the extras below (partner, team, related characters, matching decks).
// Partner names come from each character's infobox on the fan-run wiki for that game.
const PEOPLE_TAB={magic:'Planeswalkers',vanguard:'Characters',yugioh:'Characters',bakugan:'Brawlers',buddyfight:'Characters'};
const PARTNER={magic:'Signature card',vanguard:'Avatar units',yugioh:'Ace monster',bakugan:'Guardian Bakugan',buddyfight:'Buddy'};
const PSRC={vanguard:'Cardfight!! Vanguard Wiki',yugioh:'Yu-Gi-Oh! Wiki',bakugan:'Bakugan Wiki',buddyfight:'Future Card Buddyfight Wiki',magic:'Scryfall'};
const PX={
 vanguard:{
  'Aichi Sendou':{id:'aichi',sub:'Royal Paladin · Gold Paladin',team:'Team Q4',partner:['Blaster Blade','Majesty Lord Blaster','Blaster Blade Liberator','Star-vader, Blaster Joker'],rel:[['kai','Rival and friend'],['ren','Friend, once the Season 1 villain'],['misaki','Team Q4'],['kamui','Team Q4'],['naoki','Cardfight Club'],['kenji','Friend, leader of Team Caesar']]},
  'Toshiki Kai':{id:'kai',sub:'Kagero · Narukami',team:'Team Q4, then Team Asteroid',partner:['Dragonic Overlord','Dragonic Kaiser Vermillion','Eradicator, Dragonic Descendant','Star-vader, Chaos Breaker Dragon','Dragonic Overlord the End'],rel:[['aichi','Rival and friend'],['ren','Old friend, his enemy in Season 1'],['misaki','Team Q4'],['kamui','Team Q4']]},
  'Misaki Tokura':{id:'misaki',sub:'Oracle Think Tank · Genesis',team:'Team Q4',partner:['CEO Amaterasu','Goddess of the Full Moon, Tsukuyomi','Omniscience Regalia, Minerva'],rel:[['aichi','Team Q4'],['kai','Team Q4'],['kamui','Team Q4'],['naoki','Cardfight Club']]},
  'Ren Suzugamori':{id:'ren',sub:'Shadow Paladin · Gold Paladin',team:'Team Asteroid',partner:['Blaster Dark','Phantom Blaster Dragon','Phantom Blaster Overlord','Spectral Duke Dragon','Blaster Dark Revenger'],rel:[['aichi','Friend, once his enemy'],['kai','Old friend, broke with him before Season 1'],['tetsu','Team Asteroid'],['asaka','Team Asteroid'],['kyou','Team Asteroid']]},
  'Kamui Katsuragi':{id:'kamui',sub:'Nova Grappler',team:'Team Q4',partner:['Asura Kaiser','Beast Deity, Azure Dragon','Perfect Raizer','Ultra Beast Deity, Illuminal Dragon','Beast Deity, Ethics Buster'],rel:[['aichi','Team Q4'],['misaki','Team Q4'],['kai','Team Q4']]},
  'Naoki Ishida':{id:'naoki',sub:'Narukami',team:'Cardfight Club',partner:['Eradicator, Gauntlet Buster Dragon','Brawler, Big Bang Knuckle Dragon'],rel:[['aichi','Cardfight Club'],['shingo','Cardfight Club'],['misaki','Cardfight Club']]},
  'Shingo Komoi':{id:'shingo',sub:'Murakumo',team:'Cardfight Club',partner:['Covert Demonic Dragon, Magatsu Storm'],rel:[['naoki','Cardfight Club'],['aichi','Cardfight Club']]},
  'Chrono Shindou':{id:'chrono',sub:'Gear Chronicle',team:'Team TRY3',partner:['Chronojet Dragon','Chronodragon Nextage','Chrono Dran']},
  'Tetsu Shinjou':{id:'tetsu',sub:'Dark Irregulars',team:'Team Asteroid',partner:['King of Diptera, Beelzebub','Dark Lord of Abyss','Demon World Marquis, Amon'],rel:[['ren','Team Asteroid'],['asaka','Team Asteroid'],['kyou','Team Asteroid']]},
  'Asaka Narumi':{id:'asaka',sub:'Pale Moon',team:'Team Asteroid',partner:['Mistress Hurricane, Barking Manticore','Silver Thorn Dragon Tamer, Luquier'],rel:[['ren','Team Asteroid'],['tetsu','Team Asteroid'],['kyou','Team Asteroid']]},
  'Kyou Yahagi':{id:'kyou',sub:'Spike Brothers · Megacolony',team:'Team Asteroid',partner:['General Seifried','Martial Arts Mutant, Master Beetle'],rel:[['ren','Team Asteroid'],['tetsu','Team Asteroid'],['asaka','Team Asteroid']]},
  'Kenji Mitsusada':{id:'kenji',sub:'Dimension Police',team:'Team Caesar',partner:['Super Dimensional Robo, Daiyusha','Ultimate Dimensional Robo, Great Daiyusha'],rel:[['aichi','Friend, though their teams are rivals']]}
 },
 yugioh:{
  'Yugi Mutou':{id:'yugi',sub:'Dark Magician',partner:['Dark Magician'],deckType:'Strategy',rel:[['kaiba','Rival'],['joey','Best friend']]},
  'Seto Kaiba':{id:'kaiba',sub:'Blue-Eyes White Dragon',partner:['Blue-Eyes White Dragon'],deckType:'Power',rel:[['yugi','Rival'],['joey','Rival']]},
  'Joey Wheeler':{id:'joey',sub:'Red-Eyes Black Dragon',partner:['Red-Eyes Black Dragon'],deckType:'Warrior, Beast-Warrior and luck',rel:[['yugi','Best friend'],['kaiba','Rival']]},
  'Jaden Yuki':{id:'jaden',sub:'Elemental HERO',partner:['Elemental HERO Neos'],deckType:'Elemental HERO'},
  'Yusei Fudo':{id:'yusei',sub:'Synchro',partner:['Stardust Dragon'],deckType:'Warrior and Synchron'},
  'Yuma Tsukumo':{id:'yuma',sub:'Numbers and Utopia',partner:['Number 39: Utopia']},
  'Yuya Sakaki':{id:'yuya',sub:'Pendulum',partner:['Odd-Eyes Pendulum Dragon'],deckType:'Performapal, Magician and Odd-Eyes'},
  'Yusaku Fujiki':{id:'yusaku',sub:'Cyberse',partner:['Decode Talker'],deckType:'Cyberse'}
 },
 bakugan:{
  'Dan Kuso':{id:'dan',sub:'Pyrus',team:'Bakugan Battle Brawlers',partner:['Drago (Dragonoid)','Fusion Dragonoid'],rel:[['shun','Best friend'],['runo','Battle Brawlers'],['marucho','Battle Brawlers'],['julie','Battle Brawlers'],['alice','Battle Brawlers']]},
  'Marucho Marukura':{id:'marucho',sub:'Aquos',team:'Bakugan Battle Brawlers',partner:['Preyas','Angelo and Diablo Preyas','Minx Elfin','Akwimos'],rel:[['dan','Battle Brawlers'],['shun','Battle Brawlers']]},
  'Shun Kazami':{id:'shun',sub:'Ventus',team:'Bakugan Battle Brawlers',partner:['Storm Skyress','Master Ingram','Hawktor'],rel:[['dan','Best friend'],['marucho','Battle Brawlers'],['alice','Battle Brawlers']]},
  'Runo Misaki':{id:'runo',sub:'Haos',team:'Bakugan Battle Brawlers',partner:['Blade Tigrerra'],rel:[['dan','Battle Brawlers'],['julie','Battle Brawlers']]},
  'Julie Makimoto':{id:'julie',sub:'Subterra',team:'Bakugan Battle Brawlers',partner:['Hammer Gorem'],rel:[['dan','Battle Brawlers'],['runo','Battle Brawlers']]},
  'Alice Gehabich':{id:'alice',sub:'Darkus',team:'Bakugan Battle Brawlers',partner:['Alpha Hydranoid'],rel:[['shun','Battle Brawlers'],['dan','Battle Brawlers']]}
 },
 buddyfight:{
  'Gao Mikado':{id:'gao',sub:'Dragon World',team:'Balle du Soleil',partner:['Drum Bunker Dragon','Dragon of the Sun, Bal Dragon','Demon Lord Dragon, Batzz'],decks:['dragon-world'],rel:[['tasuku','Friend and rival'],['noboru','Rival, later a friend'],['gaito','Rival, Triple D and X'],['kanata','Rival, X'],['baku','Balle du Soleil'],['kuguru','Balle du Soleil'],['tetsuya','Balle du Soleil'],['yuga','His son']]},
  'Drum Bunker Dragon':{id:'drum',sub:'Dragon World buddy',partner:[],partnerOf:'gao',rel:[]},
  'Tasuku Ryuenji':{id:'tasuku',sub:'Dragon World · Star Dragon World',team:'Buddy Police',partner:['Jackknife Dragon','Purgatory Knights Leader, Demios Sword Dragon','Star Guardian, Jackknife','Star Dragoner, Jackknife'],decks:['dragon-world','darkness-dragon-world'],rel:[['gao','Friend and rival'],['gaito','Rival and ally'],['kanata','Took his World Buddy Masters spot']]},
  'Noboru Kodo':{id:'noboru',sub:'Dragon World · Dungeon World',partner:['Dragon Knight, Red Baron','Dragon Knight, El Quixote','Knight of Glory, El Quixote'],decks:['dragon-world'],rel:[['gao','Rival, later a friend'],['tetsuya','Classmate']]},
  'Gaito Kurouzu':{id:'gaito',sub:'Darkness Dragon World',partner:['Black Death Dragon, Abygale'],decks:['darkness-dragon-world'],rel:[['gao','Rival'],['tasuku','Rival and ally'],['kanata','Rival']]},
  'Kanata Ozora':{id:'kanata',sub:'Star Dragon World',partner:['Quintessence Crystal Dragon, Athora'],rel:[['gao','Rival'],['tasuku','Recruited him'],['gaito','Rival']]},
  'Baku Omori':{id:'baku',sub:'Katana World · Legend World',team:'Balle du Soleil',partner:['Sky Ninja, Yamigarasu'],decks:['katana-world'],rel:[['kuguru','Childhood friend'],['gao','Balle du Soleil'],['tetsuya','Balle du Soleil']]},
  'Kuguru Uki':{id:'kuguru',sub:'Legend World',team:'Balle du Soleil',partner:['Stellar Deity, Astraeus'],rel:[['baku','Childhood friend'],['gao','Balle du Soleil']]},
  'Tetsuya Kurodake':{id:'tetsuya',sub:'Magic World',team:'Balle du Soleil',partner:['Demon Lord, Asmodai','Second Omni Demon Lord, Asmodai','Fervent Demon Lord Teacher, Asmodai'],decks:['magic-world'],rel:[['gao','Balle du Soleil'],['baku','Balle du Soleil']]},
  'Yuga Mikado':{id:'yuga',sub:'Dragon World',partner:['Gargantua Dragon'],decks:['dragon-world'],rel:[['gao','His father']]}
 },
 magic:{
  'Jace Beleren':{id:'jace',rel:[['chandra','Gatewatch'],['liliana','Gatewatch'],['gideon','Gatewatch'],['nissa','Gatewatch']]},
  'Chandra Nalaar':{id:'chandra',rel:[['jace','Gatewatch'],['liliana','Gatewatch'],['gideon','Gatewatch'],['nissa','Gatewatch']]},
  'Liliana Vess':{id:'liliana',rel:[['jace','Gatewatch'],['chandra','Gatewatch'],['gideon','Gatewatch'],['nissa','Gatewatch']]},
  'Gideon Jura':{id:'gideon',rel:[['jace','Gatewatch'],['chandra','Gatewatch'],['liliana','Gatewatch'],['nissa','Gatewatch']]},
  'Nissa, Sage Animist':{id:'nissa',rel:[['jace','Gatewatch'],['chandra','Gatewatch'],['liliana','Gatewatch'],['gideon','Gatewatch']]},
  'Nicol Bolas, Planeswalker':{id:'bolas',rel:[['ugin','Brother and enemy']]},
  'Ugin, the Spirit Dragon':{id:'ugin',rel:[['bolas','Brother and enemy']]}
 }
};
// Characters that are split out of a shared card, with what the wiki says about them.
/* Buddyfight buddies: picture per buddy, and which buddy each fighter uses in each season */
const BIMG={'Drum Bunker Dragon':'bf-drum','Dragon of the Sun, Bal Dragon':'bud-bal','Demon Lord Dragon, Batzz':'bud-batzz','Jackknife Dragon':'bud-jackknife','Purgatory Knights Leader, Demios Sword Dragon':'bud-demios','Star Guardian, Jackknife':'bud-star-guardian','Star Dragoner, Jackknife':'bud-star-dragoner','Dragon Knight, Red Baron':'bud-red-baron','Dragon Knight, El Quixote':'bud-el-quixote','Knight of Glory, El Quixote':'bud-glory','Black Death Dragon, Abygale':'bud-abygale-black','Quintessence Crystal Dragon, Athora':'bud-athora','Sky Ninja, Yamigarasu':'bud-yamigarasu','Stellar Deity, Astraeus':'bud-astraeus','Demon Lord, Asmodai':'bud-asmodai','Second Omni Demon Lord, Asmodai':'bud-asmodai2','Fervent Demon Lord Teacher, Asmodai':'bud-fervent','Gargantua Dragon':'bud-gargantua','Death Ruler, Gallows':'bud-gallows','Azi Dahaka':'bud-azi','Great Fiend, Yamigedo':'bud-yamigedo','Ruler of CHAOS, Geargod VII':'bud-geargod','Twin-Headed Hellhound, Orthrus':'bud-orthrus','Armorknight Cerberus':'../bf/armorknight-cerberus','Armorknight Eagle':'../bf/armorknight-eagle'};
const BUDS={
 'Gao Mikado':{'Season 1':['Drum Bunker Dragon'],'Hundred':['Drum Bunker Dragon'],'Triple D':['Dragon of the Sun, Bal Dragon'],'X':['Demon Lord Dragon, Batzz']},
 'Tasuku Ryuenji':{'Season 1':['Jackknife Dragon','Purgatory Knights Leader, Demios Sword Dragon'],'Hundred':['Star Guardian, Jackknife'],'Triple D':['Star Dragoner, Jackknife']},
 'Noboru Kodo':{'Season 1':['Dragon Knight, Red Baron','Dragon Knight, El Quixote'],'Hundred':['Knight of Glory, El Quixote'],'Triple D':['Dragon Knight, El Quixote']},
 'Gaito Kurouzu':{'Triple D':['Black Death Dragon, Abygale'],'X':['Black Death Dragon, Abygale']},
 'Kanata Ozora':{'X':['Quintessence Crystal Dragon, Athora']},
 'Baku Omori':{'Season 1':['Sky Ninja, Yamigarasu']},
 'Kuguru Uki':{'Season 1':['Stellar Deity, Astraeus']},
 'Tetsuya Kurodake':{'Season 1':['Demon Lord, Asmodai'],'Hundred':['Second Omni Demon Lord, Asmodai']},
 'Yuga Mikado':{'Ace':['Gargantua Dragon']}
};
const PSPLIT={buddyfight:{'Kuguru Uki and Baku Omori':[
 {t:'Baku Omori',g:'Friend',d:"Gao's classmate and the deck-builder of team Balle du Soleil. He's friendly, always hungry, and builds decks that still play the way their owner likes.",l:['<b>Worlds:</b> Katana World and Legend World.','<b>Buddy:</b> Sky Ninja, Yamigarasu, from episode 58.','<b>Fun fact:</b> his card case looks like a toolbox, and he likes taking machines apart.'],x:{p:['Baku','#f59e0b','book'],img:iv('images/char/bf-baku.webp')}},
 {t:'Kuguru Uki',g:'Friend',d:"Gao's classmate and Baku's childhood friend. She's the team's card analyst, nicknamed The Library for how many cards she knows, and she carries a tablet to show card info.",l:['<b>World:</b> Legend World.','<b>Buddy:</b> Stellar Deity, Astraeus, from episode 58.','<b>Team:</b> Balle du Soleil, a name she came up with.'],x:{p:['Kuguru','#a855f7','book'],img:iv('images/char/bf-kuguru.webp')}}]}};
const PEXTRA={buddyfight:{
 'Tetsuya Kurodake':['<b>World:</b> Magic World.','<b>Buddy:</b> Demon Lord, Asmodai.','<b>Growth:</b> he starts as the lowest-ranked fighter in his year at Aibo Academy and becomes strong enough to face skilled opponents, joining Balle du Soleil and later the Buddy Police.','<b>Fun fact:</b> he often raps when he talks.'],
 'Yuga Mikado':['<b>Series:</b> Future Card Buddyfight Ace, where he is the main character, nicknamed the Ace of Games.','<b>Buddy:</b> Gargantua Dragon.','<b>Family:</b> Gao and Paruko are his parents, and Haru is his sibling.','<b>Personality:</b> fun-loving and sometimes reckless, but a quick learner.'],
 'Gao Mikado':['<b>Buddies over time:</b> Drum Bunker Dragon, then Dragon of the Sun, Bal Dragon, then Demon Lord Dragon, Batzz.','<b>Series:</b> the main character of the first four series, and the father of Yuga in Ace.'],
 'Noboru Kodo':['<b>Later:</b> in Hundred he returns brainwashed under the name Tiger, playing a Dungeon World Knight deck with Knight of Glory, El Quixote.'],
 'Tasuku Ryuenji':['<b>Worlds over time:</b> Dragon World, then Darkness Dragon World as the Purgatory Knight, then Star Dragon World.','<b>In Ace:</b> a high-ranking Buddy Police officer called the Commissioner.']}};
// Seasons where a character used more than one deck: extra decklist ids, shown next to the season's main deck.
const PSEASONX={vanguard:{'Aichi Sendou':{'Season 1':['shadow-paladin']},'Toshiki Kai':{'Season 3':['narukami'],'Season 4':['royal-paladin']}}};
// Deck journeys for characters whose cards had none. n: season, t: text, l: points, x: decklist ids on this site.
const PSEASONS={
 vanguard:{
  'Shingo Komoi':[{n:'Season 3',t:'Shingo joins the Cardfight Club and fights Naoki as his self-declared rival.',l:['<b>Clan:</b> Murakumo, a ninja clan that copies its own units.','<b>Ace:</b> Covert Demonic Dragon, Magatsu Storm.','<b>Other decks:</b> Spike Brothers and Narukami.'],x:['murakumo']}],
  'Chrono Shindou':[{n:'Vanguard G',t:'Chrono is the hero of Vanguard G. He plays Gear Chronicle, the clan that moves time, with Chronojet Dragon as his avatar.',l:['<b>Team:</b> Team TRY3, later the Striders.','<b>Later aces:</b> Chronodragon Nextage, and his buddy unit Chrono Dran.'],x:['gear-chronicle']}],
  'Tetsu Shinjou':[{n:'Season 1',t:'Ren\'s right hand in Team AL4. He plays Dark Irregulars, a clan that grows by filling its soul.',l:['<b>Ace:</b> King of Diptera, Beelzebub.','<b>Later aces:</b> Dark Lord of Abyss and Demon World Marquis, Amon.'],x:['dark-irregulars']},{n:'Season 2',t:'Tetsu fights in Team Asteroid with Ren, Asaka and Kyou.',l:['<b>Deck:</b> still Dark Irregulars.'],x:['dark-irregulars']}],
  'Asaka Narumi':[{n:'Season 1',t:'A member of Team AL4, devoted to Ren. She plays Pale Moon, a circus clan that moves units in and out of the soul.',l:['<b>Ace:</b> Mistress Hurricane, Barking Manticore.'],x:['pale-moon']},{n:'Season 2',t:'Asaka plays in Team Asteroid.',l:['<b>Later ace:</b> Silver Thorn Dragon Tamer, Luquier.'],x:['pale-moon']}],
  'Kyou Yahagi':[{n:'Season 1',t:'An arrogant fighter who wants to beat Aichi and later joins Team Asteroid.',l:['<b>Clan:</b> Spike Brothers, a monster football team that calls units and sends them back to the deck.','<b>Ace:</b> General Seifried.'],x:['spike-brothers']},{n:'Season 2',t:'In the anime Kyou also plays Megacolony, the insect clan that stops units from standing.',l:['<b>Ace:</b> Martial Arts Mutant, Master Beetle.'],x:['spike-brothers']}],
  'Kenji Mitsusada':[{n:'Season 1',t:'Kenji, called Koutei (Emperor), leads Team Caesar. His team trains with Team Q4 and wishes them luck.',l:['<b>Clan:</b> Dimension Police, giant hero robots that power up their vanguard.','<b>Ace:</b> Super Dimensional Robo, Daiyusha.'],x:['dimension-police']},{n:'Later',t:'Kenji\'s deck grows with stronger Daiyusha forms.',l:['<b>Later ace:</b> Ultimate Dimensional Robo, Great Daiyusha.'],x:['dimension-police']}]
 },
 yugioh:{
  'Yusaku Fujiki':[{n:'VRAINS',t:'Yusaku fights in the network world LINK VRAINS as Playmaker. He plays a Cyberse deck of Link Monsters.',l:['<b>Ace:</b> Decode Talker, the first Link Monster he summons.','<b>Specialty:</b> Link Summons that point arrows at more monsters.'],x:['cyberse']}]
 },
 bakugan:{
  'Runo Misaki':[{n:'Battle Brawlers',t:'Runo is a Haos brawler and one of the original Battle Brawlers.',l:['<b>Partner:</b> Tigrerra, who evolves into Blade Tigrerra.','<b>Later:</b> she is shown working as a waitress.']}],
  'Julie Makimoto':[{n:'Battle Brawlers',t:'Julie is a Subterra brawler and one of the original Battle Brawlers.',l:['<b>Partner:</b> Gorem, who evolves into Hammer Gorem.','<b>Later:</b> she becomes a reporter.']}],
  'Alice Gehabich':[{n:'Battle Brawlers',t:'Alice is a Darkus brawler. She joins the Battle Brawlers after a secret tied to Masquerade comes out.',l:['<b>Partner:</b> Alpha Hydranoid.']}]
 },
 buddyfight:{
  'Gao Mikado':[{n:'Season 1',t:'Gao meets Drum Bunker Dragon, becomes the Sun Fighter, and forms team Balle du Soleil with Baku, Kuguru and Tetsuya.',l:['<b>World:</b> Dragon World.','<b>Buddy:</b> Drum Bunker Dragon.','<b>Big fights:</b> the ABC Cup, the battle with Disaster and the Gaen Cup.'],x:['dragon-world']},{n:'Hundred',t:'Gao stands in for Tasuku at the Buddy Police and searches for the Omni Lords during the Hundred Demons invasion.',l:['<b>Buddy:</b> still Drum Bunker Dragon.'],x:['dragon-world']},{n:'Triple D',t:'A buddy rare card turns out to be a legendary dragon egg. It hatches into Dragon of the Sun, Bal Dragon, who becomes his new buddy.',l:['<b>Deck:</b> Bal and Sun Dragon cards, plus Bal\'s Impact Monster.','<b>Power:</b> Gao releases the Dragon Force in this season.'],x:['dragon-world']},{n:'X',t:'After Triple D, a messenger from Dragon World helps Gao search for a new buddy.',l:['<b>Buddy:</b> Demon Lord Dragon, Batzz.']},{n:'Ace',t:'Twenty-three years later, Gao is an adult and the father of Yuga, the new hero.'}],
  'Tasuku Ryuenji':[{n:'Season 1',t:'A young Buddy Police officer who met Jackknife Dragon during the event called the Disaster. He is the strongest fighter Gao meets early on.',l:['<b>World:</b> Dragon World.','<b>Buddy:</b> Jackknife Dragon.','<b>Dark turn:</b> as the Purgatory Knight he plays Darkness Dragon World with Demios Sword Dragon.'],x:['dragon-world','darkness-dragon-world']},{n:'Hundred',t:'While training, Tasuku overcomes his past as the Purgatory Knight and is given a new power, Star Dragon World.',l:['<b>World:</b> Star Dragon World.','<b>Buddy:</b> Star Guardian, Jackknife.']},{n:'Triple D',t:'Tasuku returns to Aibo Academy as a student with his evolved buddy, Star Dragoner, Jackknife, and later fights at the WBC Cup in America.',l:['<b>Power:</b> he gains the Dragon Force after beating Ageha Gokuraku.']},{n:'X',t:'Still with the Buddy Police, he challenges Kanata Ozora to earn a spot in the World Buddy Masters.'},{n:'Ace',t:'Now the Buddy Police Commissioner, he challenges Yuga to a Buddyfight right after Yuga meets Gargantua Dragon.'}],
  'Tetsuya Kurodake':[{n:'Season 1',t:'Tetsuya plays Magic World with Demon Lord, Asmodai. His deck has no real plan until Baku rebuilds it around Asmodai, and with it he beats Noboru.',l:['<b>World:</b> Magic World.','<b>Team:</b> Balle du Soleil.'],x:['magic-world']},{n:'Hundred',t:'Tetsuya helps Gao fight the Hundred Demons and is offered a place in the Buddy Police.',l:['<b>Buddy:</b> Asmodai grows into Second Omni Demon Lord, Asmodai.'],x:['magic-world']}],
  'Noboru Kodo':[{n:'Season 1',t:'Noboru is ranked second among the sixth-years at Aibo Academy and keeps challenging Gao.',l:['<b>World:</b> Dragon World, with a Dragon Knight deck.','<b>Buddy:</b> Dragon Knight, Red Baron, then Dragon Knight, El Quixote.'],x:['dragon-world']},{n:'Hundred',t:'Noboru returns brainwashed under the name Tiger.',l:['<b>World:</b> Dungeon World.','<b>Buddy:</b> Knight of Glory, El Quixote.']},{n:'Triple D',t:'Noboru tells Bal that Buddyfight is a game of luck, then loses to Gaito when he can\'t draw the item he needs.'}],
  'Gaito Kurouzu':[{n:'Triple D',t:'Gaito finds the injured Abygale in Darkness Dragon World and becomes his buddy. He beats Gao in their first fight, loses to him in the WBC Cup, and later earns the Dragon Force.',l:['<b>World:</b> Darkness Dragon World.','<b>Buddy:</b> Black Death Dragon, Abygale.','<b>Style:</b> Black Dragons that destroy cards and send cards from the opponent\'s deck to the drop zone.','<b>Deck below:</b> the same World, but a starter build without his Abygale cards.'],x:['darkness-dragon-world']},{n:'X',t:'Gaito represents Darkness Dragon World in the World Buddy Masters. He beats Dai Kaido, then loses to Kanata.',l:['<b>New finisher:</b> Death Count Requiem, an Impact that wins the game outright.']}],
  'Kanata Ozora':[{n:'X',t:'Kanata had quit because nobody could challenge him. Gao and Tasuku bring him back, and he beats Tasuku to become the Star Dragon World representative. He reaches the World Buddy Masters final, where Gao gives him his first loss.',l:['<b>World:</b> Star Dragon World.','<b>Buddy:</b> Quintessence Crystal Dragon, Athora.','<b>Style:</b> Prism Dragons that work as a wall, so he takes no damage.','<b>Later impact:</b> Direct Dynamic Diamond Overhead!!, which he uses to beat Keisetsu.']}],
  'Baku Omori':[{n:'Season 1',t:'Baku is Gao\'s deck-builder. He rebuilds Tetsuya\'s deck in exchange for a banana, and that is how team Balle du Soleil forms.',l:['<b>World:</b> Katana World.','<b>Buddy:</b> Sky Ninja, Yamigarasu, from episode 58.'],x:['katana-world']},{n:'Hundred',t:'Baku helps the team name the blank Impact card Tasuku gave Gao.',l:['<b>World:</b> Legend World.'],x:['legend-world']}],
  'Kuguru Uki':[{n:'Season 1',t:'Kuguru is the team\'s card analyst, nicknamed The Library, and she named Balle du Soleil.',l:['<b>World:</b> Legend World.','<b>Buddy:</b> Stellar Deity, Astraeus, from episode 58.'],x:['legend-world']}],
  'Yuga Mikado':[{n:'Ace',t:'Yuga finds the card Gargantua Punisher!! behind his parents\' photo, buys a start deck, and pulls Gargantua Dragon as his buddy. Tasuku challenges him straight away.',l:['<b>World:</b> Dragon World, later also Katana and Magic World cards.','<b>Buddy:</b> Gargantua Dragon.','<b>Big fight:</b> the ABC Cup.'],x:['dragon-world']}]
 }
};
// Extra points and decklists added to seasons that already exist.
const PSEASONL={
 vanguard:{'Ren Suzugamori':{'Season 1':{l:['<b>Role:</b> the main villain. His friendship with Kai is broken.']},'Season 2':{l:['<b>Role:</b> a rival, leading his own team in the VF Circuit.']},'Season 3':{l:['<b>Role:</b> a friend, on the heroes\' side.']},'Season 4':{l:['<b>Role:</b> a friend, who helps in the search for Aichi.']}},'Misaki Tokura':{'Season 3':{x:['genesis']},'Season 4':{x:['genesis']}},'Naoki Ishida':{'Season 3':{x:['narukami']},'Season 4':{x:['nova-grappler']},'G era':{x:['narukami']}}},
 yugioh:{'Jaden Yuki':{'Dimension World':{x:['evil-hero']}},'Yuma Tsukumo':{'First Syllable':{x:['utopia']},'World Duel Carnival':{x:['utopia']},'Barian Invasion':{x:['utopia']},'Barian Emperors':{x:['utopia']}}},
 bakugan:{
  'Dan Kuso':{'Season 1':{l:['<b>Partner Bakugan:</b> Pyrus Dragonoid, who evolves into Delta, Ultimate and then Infinity Dragonoid.']},'Season 2':{l:['<b>Partner Bakugan:</b> Neo Dragonoid, who evolves into Cross and then Helix Dragonoid.']},'Season 3':{l:['<b>Partner Bakugan:</b> Helix Dragonoid, who evolves into Lumino, Blitz and then Titanium Dragonoid.','<b>New:</b> his first Battle Gear, JetKor.']}},
  'Marucho Marukura':{'Season 1':{l:['<b>Partner Bakugan:</b> Preyas, then Angelo/Diablo Preyas.']},'Season 2':{l:['<b>Partner Bakugan:</b> Elfin, who evolves into Minx Elfin. He reunites with Preyas later.']},'Season 3':{l:['<b>Partner Bakugan:</b> Akwimos, first as a digital clone and then the real one.']}},
  'Shun Kazami':{'Season 1':{l:['<b>Partner Bakugan:</b> Skyress, who evolves into Storm Skyress.']},'Later seasons':{l:['<b>New Vestroia:</b> Ingram, who becomes Master Ingram.','<b>Gundalian Invaders:</b> Hawktor, with the Battle Gear Swayther.','<b>Mechtanium Surge:</b> Taylean, then Jaakor.']}}
 }
};
// Villains (villains.js): add their profiles, seasons and buddies, then link them from the heroes' pages.
for(const k in VILLAINS){const X=PX[k],byId={};for(const v of VILLAINS[k]){
  X[v.n]={id:v.id,sub:v.sub,team:v.team||'',partner:v.partner||[],decks:v.decks||[],rel:v.rel.map(r=>[r[0],r[1]])};
  if(v.s)(PSEASONS[k]=PSEASONS[k]||{})[v.n]=v.s;if(v.b)BUDS[v.n]=v.b}
 for(const n in X)byId[X[n].id]=X[n];
 for(const v of VILLAINS[k])for(const [id,,back] of v.rel)if(byId[id]){const R=byId[id].rel=byId[id].rel||[];if(!R.some(r=>r[0]===v.id))R.push([v.id,back||'Villain'])}}
const PEOPLE={};
(function(){
 const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 for(const k in PEOPLE_TAB){
  const G=GAMES[k];if(!G)continue;const tn=PEOPLE_TAB[k],L=G.tabs[tn];if(!Array.isArray(L))continue;
  const anime={};(G.tabs['Anime Decks']||[]).forEach(c=>{if(c.s)anime[c.t]=c});
  const animeNotes=(G.tabs['Anime Decks']||[]).filter(c=>!c.s);
  const intro=[],notes=[],list=[];
  const cardsIn=[];L.forEach(c=>{const sp=PSPLIT[k]&&PSPLIT[k][c.t];if(sp)cardsIn.push(...sp);else cardsIn.push(c)});
  for(const c of cardsIn){
   if(!(c.x&&c.x.p)){(c.g==='Unverified'||c.g==='Source'?notes:intro).push(c);continue}
   const ex=(PX[k]||{})[c.t]||{},a=anime[c.t];
   list.push({id:ex.id||slug(c.t),name:c.t,role:c.g,sub:ex.sub||'',team:ex.team||'',d:c.d,about:[...(c.l||[]),...(((PEXTRA[k]||{})[c.t])||[])],x:c.x,
    partner:ex.partner||[],partnerOf:ex.partnerOf||'',deckType:ex.deckType||'',animeIntro:a?a.d:'',seasons:(((a&&a.s)||c.s||((PSEASONS[k]||{})[c.t]))||null)&&((a&&a.s)||c.s||PSEASONS[k][c.t]).map(x=>{const ex=((PSEASONX[k]||{})[c.t]||{})[x.n],ad=((PSEASONL[k]||{})[c.t]||{})[x.n];if(!ex&&!ad)return x;const y=Object.assign({},x);if(ex)y.x=[...(y.x||[]),...ex];if(ad&&ad.x)y.x=[...(y.x||[]),...ad.x];if(ad&&ad.l)y.l=[...(y.l||[]),...ad.l];return y}),rel:ex.rel||[],decks:ex.decks||[]});
  }
  animeNotes.forEach(c=>notes.push(c));
  PEOPLE[k]={tab:tn,intro,notes,list};
  G.tabs[tn]='people';delete G.tabs['Anime Decks'];
 }
})();
// Who each character is to the others. Shown on their card and profile, in place of a plain "Friend" or "Rival".
const PWHO={
 vanguard:{kai:"Aichi's rival and friend",misaki:"Card Capital's quiet genius",kamui:"Team Q4, Emi's admirer",naoki:"Aichi's clubmate",shingo:"Naoki's self-declared rival",tokoha:"Chrono's teammate",shion:"Chrono's teammate and rival",
  ren:"Kai's old friend",kenji:'Leader of Team Caesar',takuto:'Host of the VF Circuit',emi:"Aichi's little sister",miwa:"Kai's best friend",morikawa:"Aichi's friend, once a bully",kourin:"Aichi's friend and clubmate",kumi:"Tokoha's best friend",am:"Luna's singing partner",luna:"Am's singing partner",
  tetsu:"Ren's friend",asaka:'Fiercely loyal to Ren',kyou:"Ren's teammate",'takuto-reversed':'Possessed by the Void',leon:'Leader of Team Dreadnought',ibuki:"Kai's old classmate",ryuzu:'Founder of the Vanguard Association',gaillard:'Guards the sleeping Aichi',shouma:"Shion's greatest enemy"},
 yugioh:{kaiba:"Yugi's biggest rival",joey:"Yugi's best friend",syrus:"Jaden's best friend",alexis:"Jaden's close friend",chazz:"Jaden's main rival",zane:"Syrus's big brother",aster:"Jaden's rival, later ally",jack:"Yusei's rival and foster brother",crow:"Yusei's foster brother",akiza:"Yusei's friend",
  astral:"Yuma's partner",tori:"Yuma's best friend",shark:"Yuma's friend and rival",kite:"Yuma's rival, later friend",zuzu:"Yuya's childhood friend",gong:"Yuya's old friend",declan:"Yuya's main rival",ai:"Yusaku's partner",soulburner:"Yusaku's friend and ally",'blue-angel':"Yusaku's classmate",gore:"Yusaku's rival",
  pegasus:'Creator of Duel Monsters',marik:'Leader of the Rare Hunters','yami-bakura':'Spirit of the Millennium Ring',dartz:'Last king of Atlantis',sartorius:"Aster's manager",yubel:"Jaden's childhood spirit",goodwin:'Director of New Domino City','z-one':'Founder of Iliaster','don-thousand':'God of Barian World','leo-akaba':"Declan's father",varis:'Leader of the Knights of Hanoi'},
 bakugan:{marucho:"Dan's friend and teammate",shun:"Dan's best friend",runo:"Dan's teammate",julie:"Dan's teammate",alice:"The team's strategist",masquerade:"Dan's main rival",naga:"Masquerade's master",spectra:"Mira's older brother",zenoheld:'Former king of Vestal',barodius:'Emperor of Gundalia'},
 buddyfight:{drum:"Gao's first buddy",tasuku:"Gao's friend and rival",noboru:"Gao's rival, later friend",gaito:"Gao's rival",kanata:"Gao's rival",baku:"Gao's deck-builder",kuguru:"Baku's childhood friend",tetsuya:"Gao's friend",yuga:"Gao's son",subaru:"Yuga's friend and rival",masato:"Yuga's friend and rival",ranma:"Yuga's best friend",miko:"Yuga's preschool friend",mel:"Yuga's friend, Subaru's admirer",eden:"Yuga's friend, once an opponent",
  kyoya:'Leader of Disaster',rouga:"Gao's rival, later ally",shido:'Student council president',sofia:"Kyoya's right hand",wisdom:'CEO of Chaos Control'}};
// Nicknames and other names, shown in brackets after the last name.
const PNICK={vanguard:{kenji:'Koutei'},yugioh:{zane:'Kaiser',shark:'Reginald Kastle',soulburner:'Theodore Hamilton','blue-angel':'Skye Zaizen',gore:'George Gore','leo-akaba':'The Professor',varis:'Revolver'},
 bakugan:{spectra:'Keith Fermin',barodius:'Mag Mel'},buddyfight:{rouga:'Wolf',kuguru:'The Library',yuga:'Ace of Games',subaru:'Ace of Study',masato:'Ace of Sports',ranma:'Vile Ranma',ikazuchi:'Bolt Fuchigami'}};
for(const k in VILLAINS)for(const v of VILLAINS[k]){if(v.who)(PWHO[k]=PWHO[k]||{})[v.id]=v.who;if(v.nick)(PNICK[k]=PNICK[k]||{})[v.id]=v.nick}
for(const [M,f] of [[PWHO,'who'],[PNICK,'nick']])for(const k in M)for(const p of PEOPLE[k].list)if(M[k][p.id])p[f]=M[k][p.id];
// Buddies and partner Bakugan from the wikis, for everyone who had none listed.
if(typeof XP!=='undefined')for(const k in XP)for(const p of PEOPLE[k].list)if(XP[k][p.id]&&!p.partner.length)p.partner=XP[k][p.id];

// Buddies with their own page. Their About stories are in story-buddyfight.js.
for(const b of [{"id": "bal", "name": "Dragon of the Sun, Bal Dragon", "role": "Buddy", "sub": "Dragon World buddy", "d": "A newborn dragon who hatched from a Buddy Rare card and became Gao's buddy in Triple D.", "who": "Gao's second buddy", "partnerOf": "gao", "img": "char/bud-bal"}, {"id": "demios", "name": "Purgatory Knights Leader, Demios Sword Dragon", "role": "Buddy", "sub": "Dragon World buddy", "d": "The proud leader of the Purgatory Knights, once Tasuku's buddy.", "who": "Tasuku's former buddy", "partnerOf": "tasuku", "img": "char/bud-demios"}, {"id": "star-guardian", "name": "Star Guardian, Jackknife", "role": "Buddy", "sub": "Star Dragon World buddy", "d": "Jack after Star Dragon World changed him. He is still Tasuku's buddy.", "who": "Jackknife's Star Dragon World form", "partnerOf": "tasuku", "img": "char/bud-star-guardian"}, {"id": "star-dragoner", "name": "Star Dragoner, Jackknife", "role": "Buddy", "sub": "Star Dragon World buddy", "d": "Jack's form in Triple D, a mix of his Dragon World and Star Dragon World selves.", "who": "Jackknife's Triple D form", "partnerOf": "tasuku", "img": "char/bud-star-dragoner"}, {"id": "abygale", "name": "Black Death Dragon, Abygale", "role": "Buddy", "sub": "Darkness Dragon World buddy", "d": "A black dragon who wants to beat Azi Dahaka, and Gaito Kurouzu's buddy.", "who": "Gaito's buddy", "partnerOf": "gaito", "img": "char/bud-abygale-black"}, {"id": "cross-astrologia", "name": "Skyseer Dragon, Cross Astrologia", "role": "Buddy", "sub": "Star Dragon World buddy", "d": "A star-reading dragon who can tell the future, and Subaru Hoshiyomi's buddy.", "who": "Subaru's buddy", "partnerOf": "subaru", "img": "bf/skyseer-dragon-cross-astrologia"}, {"id": "agito", "name": "Thunderaxe, Agito", "role": "Buddy", "sub": "Ancient World buddy", "d": "A red dragon with an axe at the end of his tail, leader of the Linkdragon Order and Masato Rikuo's buddy.", "who": "Masato's buddy", "partnerOf": "masato", "img": "bf/thunderaxe-agito"}, {"id": "tsukikage", "name": "Nanomachine Ninja, Tsukikage", "role": "Buddy", "sub": "Katana World buddy", "d": "A ninja who speaks in scrolls, and Zanya Kisaragi's loyal buddy.", "who": "Zanya's buddy", "partnerOf": "zanya", "img": "bf/nanomachine-ninja-tsukikage"}, {"id": "overturn-tsukikage", "name": "Overturn Ninja, Tsukikage", "role": "Buddy", "sub": "Katana World buddy", "d": "A later form of Tsukikage, Zanya's ninja buddy.", "who": "Tsukikage's Overturn form", "partnerOf": "zanya", "img": "bf/overturn-ninja-tsukikage"}, {"id": "soarspeed-tsukikage", "name": "Soarspeed Moonglow, Tsukikage", "role": "Buddy", "sub": "Katana World buddy", "d": "Another card form of Tsukikage, Zanya's ninja buddy.", "who": "Tsukikage's Soarspeed form", "partnerOf": "zanya", "img": "bf/soarspeed-moonglow-tsukikage"}])
 if(!PEOPLE.buddyfight.list.some(p=>p.id===b.id||p.name===b.name))
  PEOPLE.buddyfight.list.push({about:[],animeIntro:'',deckType:'',decks:[],partner:[],rel:[],seasons:null,team:'',...b,x:{p:[b.id,'#f97316','flame'],img:iv('images/'+b.img+'.webp')}});

// The other buddies' pages: [id, name, world, intro, owners].

for(const [id,name,world,d,by] of [["b-sky-ninja-yamigarasu", "Sky Ninja, Yamigarasu", "Katana World", "A bird ninja who is loyal to his buddy and guards his school.", ["baku"]], ["b-stellar-deity-astraeus", "Stellar Deity, Astraeus", "Legend World", "A Legend World monster of the Olympus group.", ["kuguru", "sofia"]], ["b-second-omni-demon-lord-asmodai", "Second Omni Demon Lord, Asmodai", "Magic World", "Tetsuya's buddy, a muscular demon with his own dancing show.", ["tetsuya"]], ["b-fervent-demon-lord-teacher-asmodai", "Fervent Demon Lord Teacher, Asmodai", "Magic World", "Asmodai in a teacher form.", ["tetsuya"]], ["b-armorknight-cerberus", "Armorknight Cerberus", "Danger World", "Rouga's real buddy, an armored three-headed dog.", ["rouga"]], ["b-armorknight-eagle", "Armorknight Eagle", "Danger World", "A white eagle in headphones who rides on Rouga's shoulder.", ["rouga"]], ["b-first-crimson-chieftain-greatest-general", "First Crimson Chieftain, Greatest General", "Dragon World", "A large Armordragon from Dragon World.", ["ranma"]], ["b-vile-demonic-dragon-vanity-husk-destroyer", "Vile Demonic Dragon, Vanity Husk Destroyer", "Lost World", "The main villain of Ace and Ranma's buddy.", ["ranma"]], ["b-electrodeity-of-light-amaterasu", "Electrodeity of Light, Amaterasu", "Katana World", "A kind, clumsy deity and Miko's buddy.", ["miko"]], ["b-red-riding-hood-emma", "Red Riding Hood, Emma", "Dungeon World", "A cheerful folktale girl and Mel's buddy. The wiki spells her name Ema.", ["mel"]], ["b-wonderland-walker-alice", "Wonderland Walker, Alice", "Dungeon World", "A girl from the folktale world who came looking for Emma.", ["mel"]], ["b-archangel-dragon-gavriel", "Archangel Dragon, Gavriel", "Legend World", "A gentle young angel dragon and Eden's buddy.", ["eden"]], ["b-nanomachine-ninja-byakuya", "Nanomachine Ninja, Byakuya", "Katana World", "Tsukikage's talkative little brother.", ["akatsuki"]], ["b-bladewing-phoenix", "Bladewing Phoenix", "Dungeon World", "Kazane's strict but supportive buddy, a sword-winged phoenix.", ["kazane"]], ["b-count-dawn", "Count Dawn", "Legend World", "An Omni Lord who helps the Buddy Police.", ["kazane"]], ["b-iceblade-joker", "Iceblade Joker", "Legend World", "The joking, scythe-armed side of Kiri's true buddy.", ["kiri"]], ["b-aide-of-the-water-lord-stein-blade-joker", "Aide of the Water Lord, Stein Blade Joker", "Legend World", "Kiri's true buddy, who serves the Water Lord.", ["kiri"]], ["b-thunderblade-joker", "Thunderblade Joker", "Dungeon World", "A boastful Dungeon Enemy from Dungeon World.", ["kiri"]], ["b-armorknight-black-drake", "Armorknight Black Drake", "Danger World", "A big Armorknight from Danger World.", ["kiri"]], ["b-evil-in-heart-yamigitsune", "Evil in Heart, Yamigitsune", "Katana World", "Jin's masked buddy.", ["jin"]], ["b-inv-first-omni-beast-lord-kage-ziun", "INV First Omni Beast Lord, Kage Ziun", "Katana World", "The Inverse form of the First Omni Lord.", ["jin"]], ["b-martian-ufo-takosuke", "Martian UFO, Takosuke", "", "Paruko's buddy, a pink alien in a flying saucer.", ["paruko"]], ["b-kalavinka-uguisukomachi", "Kalavinka, Uguisukomachi", "", "One of the Hundred Demons, who took control of Paruko.", ["paruko"]], ["b-center-of-the-world-mary-sue", "Center of the World, Mary Sue", "", "Suzuha's buddy, who never speaks but often laughs.", ["suzuha"]], ["b-mysterious-decarabia", "Mysterious Decarabia", "", "A Hundred Demon who was Suzuha's buddy for a while.", ["suzuha"]], ["b-inv-second-omni-demon-lord-death-asmodai", "INV Second Omni Demon Lord, Death Asmodai", "Magic World", "The Inverse form of Asmodai.", ["suzuha"]], ["b-martial-arts-dragon-emperor-duel-sieger", "Martial Arts Dragon Emperor, Duel Sieger", "Ancient World", "Genma's buddy, a huge red dragon who only roars.", ["genma"]], ["b-captain-answer", "Captain Answer", "Hero World", "A retired Buddy Police hero from Hero World.", ["genma"]], ["b-inv-fourth-omni-fire-lord-venom-nova", "INV Fourth Omni Fire Lord, Venom Nova", "Ancient World", "The Inverse form of the Fourth Omni Lord.", ["genma"]], ["b-boomerang-dragon", "Boomerang Dragon", "Dragon World", "A small Armordragon who always comes back.", ["hanako"]], ["b-drum-bunker-dragon-father", "Drum Bunker Dragon Father", "Dragon World", "Drum's father and chief of the Drum clan.", ["takashi"]], ["b-card-burn", "Card Burn", "Hero World", "A Hero World officer who stayed on to study humans.", ["tsurugi"]], ["b-wind-fairy-sylph", "Wind Fairy, Sylph", "", "Kemura's hot-tempered fairy buddy.", ["kemura"]], ["b-inv-seventh-omni-earth-lord-twilight-count", "INV Seventh Omni Earth Lord, Twilight Count", "Legend World", "The Inverse form of Count Dawn's title.", ["kemura"]], ["b-martian-ufo-takokichi", "Martian UFO, Takokichi", "", "Ion's buddy in Ace.", ["ion"]], ["b-black-dragon-knight-geil", "Black Dragon Knight, Geil", "Darkness Dragon World", "Light's stand-in buddy, who looks a little like Abygale.", ["light"]], ["b-dragon-knight-red-baron", "Dragon Knight, Red Baron", "Dragon World", "A respected Dragon Knight.", ["noboru"]], ["b-dragon-knight-el-quixote", "Dragon Knight, El Quixote", "Dragon World", "An old knight who does things his own way.", ["noboru"]], ["b-knight-of-glory-el-quixote", "Knight of Glory, El Quixote", "Dungeon World", "Another card form of El Quixote.", ["noboru"]], ["b-quintessence-crystal-dragon-athora", "Quintessence Crystal Dragon, Athora", "Star Dragon World", "Kanata's modest, protective crystal dragon.", ["kanata"]], ["b-immortal-sword-durandal", "Immortal Sword, Durandal", "Legend World", "A living sword and Shosetsu's buddy.", ["shosetsu"]], ["b-immortal-sword-of-the-king-durandal", "Immortal Sword of the King, Durandal", "Legend World", "Durandal in its king's form.", ["shosetsu"]], ["b-martial-arts-chief-duel-jaeger", "Martial Arts Chief, Duel Jaeger", "Ancient World", "Dai's buddy, a big orange dragon.", ["dai"]], ["b-searing-surging-chief-duel-jaeger-dynamite", "Searing Surging Chief, Duel Jaeger \"Dynamite\"", "Ancient World", "A fired-up card form of Duel Jaeger.", ["dai"]], ["b-overturn-chief-duel-jaeger", "Overturn Chief, Duel Jaeger", "Ancient World", "The Overturn form of Duel Jaeger.", ["dai"]], ["b-topfist-vainglory-brawlzeus", "Topfist Vainglory, Brawlzeus", "Danger World", "Banjoe's buddy in Ace.", ["banjoe"]], ["b-galaxy-exalt-cosmoman", "Galaxy Exalt, Cosmoman", "Hero World", "Mamoru's buddy in Ace.", ["mamoru"]], ["b-steelframe-swordsman-kurogane", "Steelframe Swordsman, KUROGANE", "Katana World", "Kanesada's buddy in Ace.", ["kanesada"]], ["b-magic-singer-sync", "Magic Singer, Sync", "Magic World", "Note's buddy in Ace.", ["note"]], ["b-deathraider-orven", "Deathraider Orven", "Darkness Dragon World", "Rei's buddy in Ace.", ["rei"]], ["b-death-ruler-gallows", "Death Ruler, Gallows", "", "Shido's true buddy, a skeleton serpent who mocks everyone.", ["shido"]], ["b-bluechase-dragon-garg", "Bluechase Dragon, Garg", "Danger World", "A small but fierce Duel Dragon.", ["shido"]], ["b-silver-dragon-adelaide", "Silver Dragon, Adelaide", "Ancient World", "One of the lost Silver Dragons.", ["shido"]], ["b-twin-headed-hellhound-orthrus", "Twin-Headed Hellhound, Orthrus", "", "A two-headed Hundred Demon, Sofia's buddy for a while.", ["sofia"]], ["b-great-fiend-yamigedo", "Great Fiend, Yamigedo", "", "The world-eating leader of the Hundred Demons.", ["ikazuchi"]], ["b-ruler-of-chaos-geargod-vii", "Ruler of CHAOS, Geargod VII", "", "The leader of Chaos and Wisdom's buddy, the great threat of X.", ["wisdom"]], ["b-death-dragon-deathgaze-dragon", "Death Dragon, Deathgaze Dragon", "", "Davide's buddy, a dark serpent dragon.", ["davide"]], ["b-armorknight-lion-drake", "Armorknight Lion Drake", "Danger World", "A tough Armorknight from Danger World.", ["davide"]], ["b-inv-eighth-omni-deity-lord-devilgadez", "INV Eighth Omni Deity Lord, Devilgadez", "Danger World", "The Inverse form of the Eighth Omni Lord.", ["davide"]], ["b-black-dragon-of-demise-death-tallica", "Black Dragon of Demise, Death Tallica", "Darkness Dragon World", "A large Black Dragon of Darkness Dragon World.", ["gremlin"]], ["b-demonic-beast-grendel", "Demonic Beast, Grendel", "", "Raremaro's buddy, a golden beast.", ["raremaro"]], ["b-knights-of-the-round-table-king-arthur", "Knights of the Round Table King Arthur", "Legend World", "The legendary king as a Legend World knight.", ["keisetsu"]], ["b-demonic-descent-sword-of-the-king-laevateinn", "\"Demonic Descent Sword of the King\" Laevateinn", "", "Keisetsu's buddy, who barely speaks.", ["keisetsu"]], ["b-knight-argento-lance", "Knight: Argento Lance", "Star Dragon World", "A steadfast Drametal knight.", ["seiji"]], ["b-lostknight-nero-lance", "Lostknight: Nero Lance", "Star Dragon World", "Seiji's buddy in Ace.", ["seiji"]], ["b-lostknight-nero-siltlance", "Lostknight: Nero Siltlance", "Star Dragon World", "A newer card form of Nero Lance.", ["seiji"]], ["b-domilord-zerberos", "Domilord, Zerberos", "Ancient World", "Daijiro's buddy in Ace.", ["daijiro"]], ["b-dragonblood-eyes-bloody-eyes", "†Dragonblood Eyes† Bloody Eyes", "Dragon World", "Dan's buddy, who is sure he holds a sealed power.", ["dada"]]]){
 const L=PEOPLE.buddyfight.list;if(L.some(p=>p.id===id||p.name===name))continue;
 const slug=name.toLowerCase().replace(/\u2019/g,"'").replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 L.push({about:[],animeIntro:'',deckType:'',decks:[],partner:[],rel:[],seasons:null,team:'',id,name,d,role:'Buddy',sub:world?world+' buddy':'Buddy',
  who:'Buddy of '+by.map(o=>L.find(p=>p.id===o).name).join(' and '),partnerOf:by[0],
  x:{p:[name,'#f97316','flame'],img:iv(BIMG[name]?'images/char/'+BIMG[name]+'.webp':'images/bf/'+slug+'.webp')}})}

// Links added to both pages: [id, other id, what the other is to them, what they are to the other].
// A third and fourth entry give each side its own wording; without them both pages say Rival.
const PREL={buddyfight:[
 ['drum','azi'],
 ['drum','abygale'],
 ['drum','b-martial-arts-dragon-emperor-duel-sieger'],
 ['bal','azi'],
 ['bal','abygale','Rival, once his teammate','Rival, once took him in'],
 ['zanya','genma'],
 ['genma','kemura'],
 ['cross-astrologia','agito'],
 ['cross-astrologia','garga'],
 ['b-count-dawn','commander-i']
],vanguard:[
 ['naoki','shingo'],
 ['ren','kai'],
 ['kourin','rekka'],
 ['masanori','zakusa'],
 ['hiroki','taiyou']
],yugioh:[
 ['joey','weevil'],
 ['joey','mako'],
 ['weevil','yugi'],
 ['kite','astral'],
 ['shark','quattro'],
 ['bronk','yuma'],
 ['nelson','yuma'],
 ['nistro','yuma'],
 ['mina','carly'],
 ['bohman','yusaku'],
 ['varis','yusaku'],
 ['devack','yusei'],
 ['primo','yusei'],
 ['atem','seto'],
 ['shay','kite'],
 ['zuzu','julia'],
 ['duke','solomon']
],bakugan:[
 ['dan','masquerade'],
 ['dan','spectra'],
 ['dan','barodius'],
 ['dan','sid'],
 ['dan-kouzo','magnus'],
 ['shun','airzel'],
 ['marucho','klaus'],
 ['runo','julio'],
 ['ace','mylene'],
 ['fabia','kazarina'],
 ['kazarina','gill'],
 ['anubias','sellon'],
 ['drago','helios']
]};
// Every buddy page links back to its fighters, and the fighters link to it.
(function(){
 const L=PEOPLE.buddyfight.list,byId=Object.fromEntries(L.map(p=>[p.id,p]));
 const link=(a,b,l)=>{const p=byId[a];if(!p||!byId[b])return;p.rel=(p.rel||[]).slice();if(!p.rel.some(r=>r[0]===b))p.rel.push([b,l])};
 for(const b of L)if(b.role==='Buddy'||b.partnerOf)for(const o of L)if(o!==b&&o.role!=='Buddy'&&((o.partner||[]).includes(b.name)||b.partnerOf===o.id)){link(b.id,o.id,'Buddy');link(o.id,b.id,'Buddy')}
})();
for(const k in PREL)for(const [a,b,al,bl] of PREL[k])for(const [from,to,l] of [[a,b,al],[b,a,bl]]){
 const L=PEOPLE[k].list,p=L.find(x=>x.id===from);if(!p||!L.some(x=>x.id===to))continue;
 // A rivalry is added to whatever the link already said.
 const old=(p.rel||[]).find(r=>r[0]===to),text=l||(old&&old[1]!=='Buddy'?(/rival/i.test(old[1])?old[1]:old[1]+' · rival'):'Rival');
 p.rel=(p.rel||[]).filter(r=>r[0]!==to);p.rel.push([to,text])}
