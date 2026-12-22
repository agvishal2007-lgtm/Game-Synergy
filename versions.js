/* Version picker: pick one version of a game and its pages show only that version.
   list: [key, short line]. The key is also the name used in PGEN and in season tabs.
   cards: card title -> the versions it belongs to. A card not listed here is shared and always shows.
   decks: deck id -> versions. adecks: "<character>:<deck number>" -> version, for show decks whose name does not say.
   Buddyfight Worlds are tagged by the sets that printed cards for them, from the fan wiki's World pages (checked Dec 22, 2026). */
const VERS={
 buddyfight:{ask:'Which Buddyfight series?',list:[['Season 1','2014'],['Hundred','2015'],['Triple D','2016'],['X','2017'],['Ace','2018 on']],
  cards:{
   'Hero World':['Hundred','Triple D','X','Ace'],'Star Dragon World':['Hundred','Triple D','X','Ace'],'Lost World':['Ace'],'Collaboration Worlds':['Ace'],
   'Gargantua Punisher':['Ace'],'Armorknights':['Season 1'],'Ninja Secret Swords':['Season 1'],'Purgatory Knights':['Season 1'],'Dance! Asmodai':['Season 1'],'Adventure Continent, Gunvellz':['Hundred'],'Magma and Freeza Horus':['Ace'],
   'Dragon World matchups':['Ace'],'Danger World matchups':['Season 1'],'Katana World matchups':['Season 1'],'Darkness Dragon World matchups':['Season 1'],'Magic World matchups':['Season 1'],'Hero World matchups':['Hundred'],
   'The manga (November 2013)':['Season 1'],'The anime and the card game (January 2014)':['Season 1'],'Early boosters':['Season 1'],'Cardfight!! Vanguard cameo':['Season 1'],
   'Hundred (2015)':['Hundred'],'Triple D and X (2016 to 2018)':['Triple D','X'],'Ace (2018 to 2019)':['Ace'],'The end of the game (2020)':['Ace'],
   'Cards that become real':['Season 1'],'Yamigedo and the Omni Lords':['Hundred'],'Gao meets Tasuku':['Season 1'],'The ABC Cup':['Season 1'],'Drum takes a new role':['Triple D'],'A new generation':['Ace'],
   'Original (2014)':['Season 1'],'Triple D (2016)':['Triple D'],'X (2017 to 2018)':['X'],
   "Garcat's free gauge":['Ace'],'Discard rewards':['Ace'],'Laufen Gardragon wall':['Ace'],'Counter spells that add gauge':['Season 1','Hundred'],'Hero World and Katana World gauge':['Season 1','Hundred'],'Starved Yamigedo gauge':['Hundred'],
   '10000 power boost':['Ace'],'Lethal Formation ambush':['Season 1'],'Asmodai board clear':['Season 1'],'Speed Summon block':['Season 1'],'Freeza Horus and Magma Horus':['Ace'],'Midan and Mathaf extra attack':['Ace'],'Impact finisher':['Season 1','Hundred']},
  decks:{'dragon-world':['Ace'],'danger-world':['Season 1'],'katana-world':['Season 1'],'darkness-dragon-world':['Season 1'],'magic-world':['Season 1'],'hero-world':['Hundred'],'legend-world':['Ace']},
  /* Pages where most cards are shared, so they never count as empty. */
  mixed:['Worlds','Lore'],
  adecks:{'genma:0':'Season 1','genma:1':'Hundred'}}};
