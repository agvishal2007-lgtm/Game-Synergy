// Character profiles: every character gets a page of their own (#/<game>/c/<id>).
// This file reads the character cards already written in data.js, merges in the anime deck seasons,
// and adds the extras below (partner, team, related characters, matching decks).
// Partner names come from each character's infobox on the fan-run wiki for that game.
const PEOPLE_TAB={magic:'Planeswalkers',vanguard:'Characters',yugioh:'Characters',bakugan:'Brawlers',buddyfight:'Characters'};
const PARTNER={magic:'Signature card',vanguard:'Avatar units',yugioh:'Ace monster',bakugan:'Guardian Bakugan',buddyfight:'Buddy'};
const PSRC={vanguard:'Cardfight!! Vanguard Wiki',yugioh:'Yu-Gi-Oh! Wiki',bakugan:'Bakugan Wiki',buddyfight:'Future Card Buddyfight Wiki',magic:'Scryfall'};
const PX={
 vanguard:{
  'Aichi Sendou':{id:'aichi',sub:'Royal Paladin · Gold Paladin',team:'Team Q4',partner:['Blaster Blade','Majesty Lord Blaster','Blaster Blade Liberator','Star-vader, Blaster Joker'],rel:[['kai','Rival and friend'],['ren','Rival'],['misaki','Team Q4'],['kamui','Team Q4'],['naoki','Cardfight Club']]},
  'Toshiki Kai':{id:'kai',sub:'Kagero · Narukami',team:'Team Q4, then Team Asteroid',partner:['Dragonic Overlord','Dragonic Kaiser Vermillion','Eradicator, Dragonic Descendant','Star-vader, Chaos Breaker Dragon','Dragonic Overlord the End'],rel:[['aichi','Rival and friend'],['ren','Team Asteroid'],['misaki','Team Q4'],['kamui','Team Q4']]},
  'Misaki Tokura':{id:'misaki',sub:'Oracle Think Tank · Genesis',team:'Team Q4',partner:['CEO Amaterasu','Goddess of the Full Moon, Tsukuyomi','Omniscience Regalia, Minerva'],rel:[['aichi','Team Q4'],['kai','Team Q4'],['kamui','Team Q4'],['naoki','Cardfight Club']]},
  'Ren Suzugamori':{id:'ren',sub:'Shadow Paladin · Gold Paladin',team:'Team Asteroid',partner:['Blaster Dark','Phantom Blaster Dragon','Phantom Blaster Overlord','Spectral Duke Dragon','Blaster Dark Revenger'],rel:[['aichi','Rival'],['kai','Old friend, Team Asteroid'],['tetsu','Team Asteroid'],['asaka','Team Asteroid'],['kyou','Team Asteroid']]},
  'Kamui Katsuragi':{id:'kamui',sub:'Nova Grappler',team:'Team Q4',partner:['Asura Kaiser','Beast Deity, Azure Dragon','Perfect Raizer','Ultra Beast Deity, Illuminal Dragon','Beast Deity, Ethics Buster'],rel:[['aichi','Team Q4'],['misaki','Team Q4'],['kai','Team Q4']]},
  'Naoki Ishida':{id:'naoki',sub:'Narukami',team:'Cardfight Club',partner:['Eradicator, Gauntlet Buster Dragon','Brawler, Big Bang Knuckle Dragon'],rel:[['aichi','Cardfight Club'],['shingo','Cardfight Club'],['misaki','Cardfight Club']]},
  'Shingo Komoi':{id:'shingo',sub:'Murakumo',team:'Cardfight Club',partner:['Covert Demonic Dragon, Magatsu Storm'],rel:[['naoki','Cardfight Club'],['aichi','Cardfight Club']]},
  'Chrono Shindou':{id:'chrono',sub:'Gear Chronicle',team:'Team TRY3',partner:['Chronojet Dragon','Chronodragon Nextage','Chrono Dran']},
  'Tetsu Shinjou':{id:'tetsu',sub:'Dark Irregulars',team:'Team Asteroid',partner:['King of Diptera, Beelzebub','Dark Lord of Abyss','Demon World Marquis, Amon'],rel:[['ren','Team Asteroid'],['asaka','Team Asteroid'],['kyou','Team Asteroid']]},
  'Asaka Narumi':{id:'asaka',sub:'Pale Moon',team:'Team Asteroid',partner:['Mistress Hurricane, Barking Manticore','Silver Thorn Dragon Tamer, Luquier'],rel:[['ren','Team Asteroid'],['tetsu','Team Asteroid'],['kyou','Team Asteroid']]},
  'Kyou Yahagi':{id:'kyou',sub:'Spike Brothers · Megacolony',team:'Team Asteroid',partner:['General Seifried','Martial Arts Mutant, Master Beetle'],rel:[['ren','Team Asteroid'],['tetsu','Team Asteroid'],['asaka','Team Asteroid']]},
  'Kenji Mitsusada':{id:'kenji',sub:'Dimension Police',team:'Team Caesar',partner:['Super Dimensional Robo, Daiyusha','Ultimate Dimensional Robo, Great Daiyusha']}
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
  'Gao Mikado':{id:'gao',sub:'Dragon World',team:'Balle du Soleil',partner:['Drum Bunker Dragon','Dragon of the Sun, Bal Dragon','Demon Lord Dragon, Batzz'],decks:['dragon-world'],rel:[['drum','His first buddy'],['tasuku','Friend and rival'],['noboru','Rival'],['baku','Balle du Soleil'],['kuguru','Balle du Soleil'],['tetsuya','Balle du Soleil'],['yuga','His son']]},
  'Drum Bunker Dragon':{id:'drum',sub:'Dragon World buddy',partner:[],partnerOf:'gao',rel:[['gao','His buddy']]},
  'Tasuku Ryuenji':{id:'tasuku',sub:'Dragon World · Star Dragon World',team:'Buddy Police',partner:['Jackknife Dragon','Purgatory Knights Leader, Demios Sword Dragon','Star Guardian, Jackknife'],decks:['dragon-world','darkness-dragon-world'],rel:[['gao','Friend and rival']]},
  'Noboru Kodo':{id:'noboru',sub:'Dragon World · Dungeon World',partner:['Dragon Knight, Red Baron','Dragon Knight, El Quixote','Knight of Glory, El Quixote'],decks:['dragon-world'],rel:[['gao','Rival'],['tetsuya','Classmate']]},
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
const PSPLIT={buddyfight:{'Kuguru Uki and Baku Omori':[
 {t:'Baku Omori',g:'Friend',d:"Gao's classmate and the deck-builder of team Balle du Soleil. He's friendly, always hungry, and builds decks that still play the way their owner likes.",l:['<b>Worlds:</b> Katana World and Legend World.','<b>Buddy:</b> Sky Ninja, Yamigarasu, from episode 58.','<b>Fun fact:</b> his card case looks like a toolbox, and he likes taking machines apart.'],x:{p:['Baku','#f59e0b','book'],img:'images/char/bf-baku.webp'}},
 {t:'Kuguru Uki',g:'Friend',d:"Gao's classmate and Baku's childhood friend. She's the team's card analyst, nicknamed The Library for how many cards she knows, and she carries a tablet to show card info.",l:['<b>World:</b> Legend World.','<b>Buddy:</b> Stellar Deity, Astraeus, from episode 58.','<b>Team:</b> Balle du Soleil, a name she came up with.'],x:{p:['Kuguru','#a855f7','book']}}]}};
const PEXTRA={buddyfight:{
 'Tetsuya Kurodake':['<b>World:</b> Magic World.','<b>Buddy:</b> Demon Lord, Asmodai.','<b>Growth:</b> he starts as the lowest-ranked fighter in his year at Aibo Academy and becomes strong enough to face skilled opponents, joining Balle du Soleil and later the Buddy Police.','<b>Fun fact:</b> he often raps when he talks.'],
 'Yuga Mikado':['<b>Series:</b> Future Card Buddyfight Ace, where he is the main character, nicknamed the Ace of Games.','<b>Buddy:</b> Gargantua Dragon.','<b>Family:</b> Gao and Paruko are his parents, and Haru is his sibling.','<b>Personality:</b> fun-loving and sometimes reckless, but a quick learner.'],
 'Gao Mikado':['<b>Buddies over time:</b> Drum Bunker Dragon, then Dragon of the Sun, Bal Dragon, then Demon Lord Dragon, Batzz.','<b>Series:</b> the main character of the first four series, and the father of Yuga in Ace.'],
 'Noboru Kodo':['<b>Later:</b> in Hundred he returns brainwashed under the name Tiger, playing a Dungeon World Knight deck with Knight of Glory, El Quixote.'],
 'Tasuku Ryuenji':['<b>Worlds over time:</b> Dragon World, then Darkness Dragon World as the Purgatory Knight, then Star Dragon World.','<b>In Ace:</b> a high-ranking Buddy Police officer called the Commissioner.']}};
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
    partner:ex.partner||[],partnerOf:ex.partnerOf||'',deckType:ex.deckType||'',animeIntro:a?a.d:'',seasons:(a&&a.s)||c.s||null,rel:ex.rel||[],decks:ex.decks||[]});
  }
  animeNotes.forEach(c=>notes.push(c));
  PEOPLE[k]={tab:tn,intro,notes,list};
  G.tabs[tn]='people';delete G.tabs['Anime Decks'];
 }
})();
