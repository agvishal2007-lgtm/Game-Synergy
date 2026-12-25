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
   'Dragon World matchups':['Ace'],'Danger World matchups':['Season 1'],'Katana World matchups':['Season 1'],'Darkness Dragon World matchups':['Season 1'],'Magic World matchups':['Season 1'],'Hero World matchups':['Hundred'],'Legend World matchups':['Ace'],'Sun Dragon matchups':['Triple D'],'Thunder Empire matchups':['X'],'Blessing of the Sun gauge':['Triple D'],'Bal Grand Strike!':['Triple D'],'Thunder Sword X Tempest Blade!':['X'],'Batzz clears a monster':['X'],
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

/* Uno: every version is its own game, so a card belongs to Classic unless it is tagged. '*' = every version.
   hideEmpty: a section with nothing for the picked version leaves the menu. extra: cards only shown for one version.
   Rules for Flip!, Attack, No Mercy, All Wild and Flex! were read on UnoRules.com, a fan site, on Dec 22, 2026. */
{const V=(k,sub,grp,card)=>[k,sub,grp,card??'Uno '+k];
 const CARDS='New cards and rules',GADGET='With a machine or gadget',OTHER='A different kind of game';
 const L=[V('Classic','The original, 1971','The original',''),
  V('Flip!','Two-sided cards',CARDS),V('No Mercy','168 harsh cards',CARDS,"Uno Show 'Em No Mercy"),V('All Wild','Every card is wild',CARDS),V('Flex!','Power cards',CARDS),V('Teams!','Play in pairs',CARDS),V('Party!','6 to 14 players',CARDS),V('Dare','Draw or do a dare',CARDS),V('Remix','Write on the cards',CARDS),V('Elite','NFL player cards',CARDS),V('H2O','Waterproof cards',CARDS),V('Junior','Ages 3 to 5',CARDS),
  V('Attack','Card launcher',GADGET),V('Blast','Card Blaster',GADGET),V('Spin','Spin the wheel',GADGET),V('Triple Play','Three piles',GADGET),V('Power Grab','Power Towers',GADGET),V('Flash','Beat the timer',GADGET),V('Wild Jackpot','Lever and spinner',GADGET),V('Roboto','Talking robot',GADGET),V('Royal Revenge','King and Jester',GADGET),
  V('Stacko','Block tower',OTHER),V('Hearts','Trick-taking',OTHER),V('DOS','Uno’s spin-off',OTHER,'DOS')];
 const ALL=['*'],five=['Classic','Flip!','Attack','No Mercy','Flex!'];
 const T={};GAMES.uno.tabs.History.forEach(x=>T[x.t]=ALL);
 T['Sort by color, then plan']=T['Keep two colors, not four']=T['Remember who draws on what']=five;
 T['Playing your hand']=T['Playing the table']=T['Save attacks for the leader']=[...five,'All Wild'];
 T['Play high numbers first']=five;T['Save the Wilds']=['Classic','Attack','Flex!'];T["Don't look like the threat"]=['Classic','Flip!','Flex!'];T['When to challenge a Wild Draw Four']=['Classic','Flex!'];
 const src=(t,u)=>c('More guides','Where these rules come from, with more detail.',null,'',{w:1,go:[[t,'https://www.unorules.com/'+u+'/','UnoRules.com, a fan site']]});
 const uno2='If someone catches you before the next player goes, you draw 2.';
 const R={
  'Flip!':{Rules:[
   c('Flip! setup','2 to 10 players, 112 cards, 7 cards each.',['Every card has a light side and a dark side. A round always starts on the light side.','Hold your cards with the light side toward you. Everyone else can see your dark sides.','The draw pile sits with the dark side up. Turn its top card over to start the discard pile.']),
   c('Your turn in Flip!','Match the color, number or symbol on the side in play.',['If you can’t play, draw one card. You may play it if it fits.','You may choose not to play even if you could.','Draw cards can’t be stacked.']),
   c('Playing a Flip card','Everything turns over: every hand, the draw pile and the discard pile.',['Play it on its own color or on another Flip card.','The Flip card you played ends up at the bottom of the discard pile.','The new side stays in play until someone plays another Flip card.'],'',{cs:['Flip Card · Flip']}),
   c('Challenging in Flip!','Both wild draw cards are only allowed when you have no card of the color in play.',['<b>Wild Draw Two:</b> if they cheated, they draw the 2. If they didn’t, you draw 4.','<b>Wild Draw Color:</b> if they cheated, they draw until they get the color. If they didn’t, you draw until you get it, plus 2 more.'],'',{cs:['Wild Draw Two · Flip','Wild Draw Color · Flip']}),
   c('Saying UNO in Flip!','Say it when you play your second-to-last card.',[uno2,'If your last card is a draw card, the next player still draws, and those cards count for points.']),
   c('Flip! scoring','Count only the side the round ended on. First to 500 wins.',['Number cards: their number. Draw One: 10.','Draw Five, Reverse, Skip and Flip: 20. Skip Everyone: 30.','Wild: 40. Wild Draw Two: 50. Wild Draw Color: 60.']),src('Uno Flip! rules','uno-flip-rules')],
   Strategy:[c('Read the backs','You can see the dark side of everyone’s cards, and they can see yours.',['Before you flip, look at what the next player will be holding.','If their dark sides look strong, stay on the light side.']),
    c('Flip when you are behind','The dark side has the big cards.',['Draw Five and Wild Draw Color can undo a leader’s good round.','If you are about to win, a flip can ruin it, so play your last cards fast.'])]},
  'Attack':{Rules:[
   c('Attack setup','2 to 10 players, 112 cards and a battery-powered launcher. 7 cards each.',['Put the rest of the cards inside the launcher and turn one over to start the discard pile.']),
   c('Your turn in Attack','Match the color, number or symbol, or play a Wild.',['If you can’t play, press the launcher button once.','If nothing comes out, you are safe and your turn ends.','If cards shoot out, take them all, even one stuck halfway.']),
   c('Two players in Attack','Reverse works like a Skip, so you go again.',['After a Hit 2, play comes straight back to you.'],'',{cs:['Hit 2 · Attack']}),
   c('Saying UNO in Attack','Say it when you play your second-to-last card.',['If you are caught, you press the launcher button twice.']),
   c('Attack scoring','First to 500 wins.',['Number cards: their number.','Reverse, Skip and Hit 2: 20. Discard All: 30. Wild cards: 50.']),
   c('Older Attack sets','They have a few cards the newer set dropped.',['<b>Trade Hands:</b> swap hands with another player. You can’t go out with it.','<b>Wild All Hit:</b> everyone else presses the button once.','<b>Wild Hit Fire:</b> the next player presses until cards come out.']),src('Uno Attack rules','uno-attack-rules')],
   Strategy:[c('Save Discard All','It is best when your hand is mostly one color.',['Build up that color first, then drop it all at once.'],'',{cs:['Discard All · Attack']}),
    c('A press can miss','The launcher often does nothing.',['If nothing comes out, you lose your turn but gain no cards.'])]},
  'No Mercy':{Rules:[
   c('No Mercy setup','2 to 6 players, 168 cards, 7 cards each.',['If the first card turned over is an action card, skip it and turn over the next one until you get a number.']),
   c('Your turn in No Mercy','Match the color, number or symbol.',['If you can’t play, keep drawing until you get a card you can play.']),
   c('Stacking in No Mercy','Here it is an official rule.',['When a draw card hits you, you can play a draw card of equal or higher value and pass the total on.','<b>Example:</b> a Draw 2, then your Draw 4. The next player takes 6, or passes it on.','The first player who can’t answer draws the whole total.'],'',{cs:['Red Draw Two','Draw Four · No Mercy','Wild Draw Six · No Mercy','Wild Draw Ten · No Mercy']}),
   c('The Mercy Rule','Hold 25 or more cards and you are out of the game.',['Your cards are set aside and go back in when the draw pile runs out.']),
   c('Sevens and zeros','In No Mercy these two numbers move whole hands.',['<b>7:</b> swap hands with a player you choose.','<b>0:</b> everyone passes their hand to the next player.'],'',{cs:['Red 7','Blue 0']}),
   c('Winning No Mercy','Play your last card, or be the only one left.',['For several rounds, play to 1000 points.','Number cards: their number. Color action cards: 20. Wild cards: 50.','Each player knocked out by the Mercy Rule: 250.']),src('Uno Show ’Em No Mercy rules','uno-show-em-no-mercy-rules')],
   Strategy:[c('Keep one draw card','It is your shield against a stack.',['A Wild Draw 10 can answer almost anything.','Without one, you take everything that has piled up.']),
    c('Watch the 25','A player close to 25 cards can be knocked out.',['At 15 or more cards, get rid of cards before you attack.','A 7 lets you give a huge hand to someone else.'])]},
  'All Wild':{Rules:[
   c('All Wild setup','2 to 10 players, 112 cards, 7 cards each.',['Turn one card over to start. If it has an action, ignore it this once.']),
   c('Your turn in All Wild','Play any card. Nothing has to match.',['If the card has an action, do it.','The plain Wild does nothing extra. You can name a color for fun, but it changes nothing.']),
   c('Saying UNO in All Wild','Say it when you are down to one card.',[uno2,'After a Forced Swap, whoever now holds one card has to say it.']),
   c('All Wild scoring','The first player out wins. For several rounds, play to 500.',['Plain Wild: 20. Every other card: 50.']),src('Uno All Wild rules','uno-all-wild-rules')],
   Strategy:[c('Save your swap','Wild Forced Swap is strongest near the end.',['Hold it until someone has one or two cards and you have more.','Don’t play it when your own hand is the smallest.'],'',{cs:['Wild Forced Swap · All Wild']}),
    c('Play plain Wilds first','Everyone plays a card every turn, so the action cards decide the game.',['Keep your skips and draws for when someone is about to go out.'])]},
  'Flex!':{Rules:[
   c('Flex! setup','2 to 8 players, 112 cards, 7 cards each.',['Everyone also gets a Power Card, green side (On) facing them.','If the first card turned over is an action card, put it under and turn over another.']),
   c('Your turn in Flex!','Match the color, number or symbol.',['If you can’t play, draw one card. You may play it if it fits.','Some cards have a second color, the flex side. With your Power Card on green, you can use it to match.','Using the flex side to match doesn’t change the color in play.']),
   c('Your Power Card','It turns to red (Off) each time you use a flex side.',['It turns back when you play a number with the Flip symbol, when someone plays a Wild All Flip, or when everyone’s card is red.','A Flip symbol always turns your card over, so it can also switch a green one off.']),
   c('Challenging in Flex!','Flex Wild Draw Four can be challenged when its normal side is used.',['If they had a card that matched, they draw the 4. If not, you draw 6.','Any Wild in their hand counts as a match.']),
   c('Saying UNO in Flex!','Say it when you are down to one card.',[uno2]),
   c('Flex! scoring','First out wins. For several rounds, play to 500.',['Number cards (1 to 8): their number. Action cards: 20. Wild cards: 50.']),src('Uno Flex! rules','uno-flex-rules')],
   Strategy:[c('Time your Power Card','Use it when it changes the round, not just to get rid of a card.',['Flex Skip gives you another turn. Flex Draw Two hits everyone else.','Keep a number with the Flip symbol to switch it back on.'],'',{cs:['Flex Skip · Flex','Flex Draw Two · Flex']})]}};
 const extra={},byT=Object.fromEntries(GAMES.uno.tabs.Variants.map(x=>[x.t,x]));
 for(const[k,,,t]of L){if(!t)continue;const card=byT[t],E=extra[k]={...(R[k]||{})};
  T[t]=[k];card.x={...card.x,pv:k};
  E.Learn=[{...card,g:'How it is different',x:{...card.x,pv:''}},c('New to Uno?','Learn the classic game first. Most versions use the same turn and add to it.',null,'',{pv:'Classic'})];
  /* Its special cards, one by one, with what each does. Points are left out: they differ between versions. */
  const names=[...new Set([...((card.x.cs||[]).map(n=>Array.isArray(n)?n[0]:n)),...Object.keys(UNOV).filter(n=>n.endsWith(' · '+k.replace('!','')))])];
  if(names.length)E['Card types']=names.map(n=>c(n.split(' · ')[0].replace(/^(Red|Blue|Green|Yellow) (?=Draw|Skip|Reverse)/,''),unoInfo(n)[1].replace(/ Worth \d+ points\./,'').replace(/ It scores its number[^.]*\./,''),null,n.startsWith('Wild')||(UNOV[n]||[])[0]==='Wild'?'Wild card':'Color card',{cs:[n]}))}
 for(const t of ['Uno Disney 100','Nonpartisan Uno','Uno Cowboys','Other themed decks'])T[t]=['Classic'];
 VERS.uno={ask:'Which Uno are you playing?',drop:1,hideEmpty:1,def:['Classic'],list:L,cards:T,decks:{},adecks:{},mixed:[],dup:'Variants',extra}}

/* Vanguard: a version here covers several anime series. eras: the PGEN rows and season tabs in each one.
   Decks from the show are dated by their newest card (release dates are in adecks/vanguard.json); '.' = the deck's own label says it.
   The 2018 cast, the Order rules and the card sets were read on the fan-run Cardfight!! Vanguard Wiki on Dec 22, 2026. */
{const O='Season 1',G='G',R='2018 reboot',D='overDress',K='will+Dress',Z='DivineZ',W={O,G,R,D,K,Z},now=[D,K,Z];
 /* The original series is one version per season too. OA is all of them. */
 const O2='Asia Circuit',O3='Link Joker',O4='Legion Mate',OA=[O,O2,O3,O4];
 const os={'Season 1':O,'Season 2':O2,'Asia Circuit':O2,'Season 3':O3,'Link Joker':O3,'Season 4':O4,'Legion Mate':O4};
 /* G is one version per season. GA is all of them. */
 const G2='G: GIRS Crisis',G3='G: Stride Gate',GN='G: NEXT',GZ='G: Z',GA=[G,G2,G3,GN,GZ],old=[...OA,...GA,R];
 const gs={'Vanguard G':G,'G Season 1':G,'Before G':G,'G era':G,'GIRS Crisis':G2,'G: GIRS Crisis':G2,'G Season 2':G2,'Stride Gate':G3,'G: Stride Gate':G3,'G Season 3':G3,'NEXT':GN,'G: NEXT':GN,'G Season 4':GN,'Z':GZ,'GZ':GZ,'G: Z':GZ,'G Season 5':GZ,'G Season 9':GZ};
 const A={"aichi":"..........OZ","kai":"..........O","ren":"........O","shingo":"OOO","kyou":"..O","ibuki":"O","ryuzu":"GGG","shion":"GGG","morikawa":"OOOO","kumi":"G","gaillard":"OOOO","shouma":"GGG","kazuma":"G","hiroki":"G","mamoru":"GGG","kazumi":"G","verno":"G","jaime":"GGG","rive":"G","tsuneto":"GGG","kei":"GGG","karl":"GG","henri":"GG","noa":"G","kariya":"G","izaki":"OO","mai":"O","gai":"O","lee":"O","jillian":"O","raul":"OOO","philip":"O","rati":"O","yuyu":"DDDDDDDKKKKKKKKKZ","megumi":"DDDKKKZZZ","danji":"DDDDKKKK","tomari":"D","zakusa":"KK","tohya":"DDDDKKK","mirei":"DKZ","haruka":"DDDD","masanori":"DDDKKZZZ","raika":"KKKKZ","urara":"KKK","michiru":"KKZZZZ","taizo":"KZ","akina":"ZZZZZZZZZZZZZ","nao":"ZZZZ","suo":"ZZZZ","shin":"GGRRR"};
 /* 'O*' and 'G*' are decks whose name says no season: it belongs to every G season its owner is in. */
 const adecks={};for(const k in A)[...A[k]].forEach((c,i)=>{if(W[c])adecks[k+':'+i]=c==='G'?'G*':c==='O'?'O*':W[c]});
 const E={G:'gear-chronicle aqua-force-g neo-nectar granblue nubatama',R:'angel-feather tachikaze megacolony great-nature bermuda-triangle',D:'dark-states dragon-empire keter-sanctuary brandt-gate stoicheia lyrical-monasterio',Z:'keter-divinez'};
 const decks={},cards={};
 for(const d of DECKS.vanguard){const w=W[Object.keys(E).find(k=>E[k].split(' ').includes(d.id))||'O'],e=w===D?[D,K]:w===G?GA:w===O?OA:[w];decks[d.id]=cards[d.name]=e;cards[({'aqua-force-g':'Thavas','keter-divinez':'Sarevsael'}[d.id]||d.tag)+' matchups']=e}
 const T=GAMES.vanguard.tabs,put=(v,...t)=>t.forEach(x=>cards[x]=v);
 T.Clans.forEach(x=>cards[x.t]=x.t==='Gear Chronicle'?[...GA,R]:old);T.Nations.forEach(x=>cards[x.t]=now);T.Teams.forEach(x=>cards[x.t]=OA);put(GA,'Team TRY3','Team Demise');put([GN,GZ],'Team Striders');put([...GA,R],'Team Trinity Dragon');put([D,K,Z],'Team Blackout');put([D,K],'Team Daybreak');put([G2,G3,GN],'Rummy Labyrinth');put([GN],'Jaime Flowers');put([G2,G3],'The Company');put([O4],'Quatre Knights');put([...OA,...GA],'Team Dreadnought');
 put(old,'United Sanctuary','Dragon Empire (original)','Star Gate','Dark Zone','Magallanica','Zoo');
 T.Generations.forEach(x=>{const g=x.g||'';if(/^20/.test(g))cards[x.t]=/G era/.test(g)?GA:[/Reboot/.test(g)?R:/will\+Dress/.test(g)?K:/overDress/.test(g)?D:/DivineZ/.test(g)?Z:O];if(cards[x.t][0]===O&&cards[x.t].length===1)cards[x.t]=OA;if(/overDress/.test(g)&&/will\+Dress/.test(g))cards[x.t]=[D,K]});
 put([...OA,...GA,R,D,K],'How matchups work');put(old,'The original six nations');put([O3,O4],'Reverse and the Void');put(now,'New eras, new lore','Standard','Blitz Orders','Set Orders');
 put([R],'V-Premium');put([R,D,K,Z],'Normal Orders');put([...GA,D,K,Z],'Grade 4 and G Units');
 T.Combos.forEach(x=>{if(!(x.x&&x.x.h))cards[x.t]=OA});
 put([D,K],'One-battle refund',"Hexaorb's guaranteed trigger",'Baromagnes refund','Orfist token refund','Free Soul Charge',"Zorga's double order","Loronerol's repeat Songs","Eugene's retire combo");
 put(GA,"Chronojet's guard lock");put([Z],'Swithelm calls a friend','Sarevsael brings back Resurgent Dragon');put([...OA,...GA],'Best refund card for each clan');
 VERS.vanguard={ask:'Which Vanguard are you into?',hideEmpty:1,mixed:['Lore','Formats','Card types','Top Deck'],
  list:[[O,'2011','Original'],[O2,'2012','Original'],[O3,'2013','Original'],[O4,'2014','Original'],[G,'2014 to 2015','G series'],[G2,'2015 to 2016','G series'],[G3,'2016','G series'],[GN,'2016 to 2017','G series'],[GZ,'2017 to 2018','G series'],[R,'2018 to 2020','V series'],[D,'2021 to 2022','Dress series'],[K,'2022 to 2024','Dress series'],[Z,'2024','Divinez series'],['DivineZ Season 2','2024','Divinez series'],['DivineZ Deluxe','2025','Divinez series'],['DivineZ Deluxe Finals','2025','Divinez series'],['DivineZ Parallactic Clash','2026','Divinez series']],
  eras:{[O]:['Season 1'],[O2]:['Season 2','Asia Circuit'],[O3]:['Season 3','Link Joker','Neon Messiah'],[O4]:['Season 4','Legion Mate'],[G]:['Vanguard G','G Season 1','G era','Before G'],[G2]:['G: GIRS Crisis','GIRS Crisis','G Season 2'],[G3]:['G: Stride Gate','Stride Gate','G Season 3'],[GN]:['G: NEXT','NEXT','G Season 4'],[GZ]:['G: Z','Z','GZ','G Season 5','G Season 9'],[R]:[R],[D]:['overDress'],[K]:['will+Dress'],[Z]:[Z],'DivineZ Season 2':['DivineZ Season 2'],'DivineZ Deluxe':['DivineZ Deluxe'],'DivineZ Deluxe Finals':['DivineZ Deluxe Finals'],'DivineZ Parallactic Clash':['DivineZ Parallactic Clash']},
  later:{aichi:GN,kenji:O},label:h=>/^Movie/.test(h)?O3:os[h]||gs[h]||'',cards,decks,adecks}}

/* Yu-Gi-Oh!: every character has a home series, the first PGEN row they are in, and their season tabs are arcs of it (home: 1).
   A deck from the show belongs there too, unless its label names GX. [] = only under All: no series on this site owns it. */
{const Y='Duel Monsters',X='GX',F="5D's",E='ZEXAL',A='ARC-V',V='VRAINS',SV='SEVENS',GR='GO RUSH!!',cards={},decks={},T=GAMES.yugioh.tabs,put=(v,...t)=>t.forEach(x=>cards[x]=v);
 const S={'dark-magician':Y,'blue-eyes':Y,'red-eyes':Y,'elemental-hero':X,'cyber-dragon':X,'evil-hero':X,synchro:F,blackwing:F,utopia:E,pendulum:A,salamangreat:V,cyberse:V};
 for(const d of DECKS.yugioh)decks[d.id]=cards[d.name]=cards[d.name+' matchups']=cards[d.from+' matchups']=S[d.id]?[S[d.id]]:[];
 T.Generations.forEach(x=>{const g=x.g||'';if(/^\d{4}/.test(g)&&g!=='2022')cards[x.t]=/Duel Monsters|Worldwide/.test(g)?[Y]:[X,F,E,A,V].filter(k=>g.includes('\u00b7 '+k))});
 T.Lore.forEach(x=>{if(x.t!=='Each series is its own world')cards[x.t]=[Y]});T['Legendary Moments'].forEach(x=>cards[x.t]=[Y]);
 /* Each new kind of monster arrived with a series, and every later series still has it. */
 put([F,E,A,V],'Tuners');put([E,A,V],'Xyz');put([V],'Link');
 for(const[t,v]of[['Synchro',[F,E,A,V]],['Pendulum',[A,V]]])T['Card types'].filter(x=>x.t===t).forEach(x=>{x.x={...x.x,vk:v}});
 put([Y,X,F,A,V],'How matchups work');
 put([F],'Black Whirlwind search chain','Quillbolt Hedgehog Synchro');put([X],'Miracle Fusion double fuse','Cyberload Fusion recovery','Cyber Dragon Infinity','Adusted Gold HERO search');
 put([Y],'Trade-In draw','Black Stone of Legend loop','Maiden with Eyes of Blue combo','Free Dark Magician','Red-Eyes Fusion from the Deck');
 put([V],"Falco's reusable Traps",'Micro Coder Link Summon');put([],'Gateway of the Six search');put([A],'Monkeyboard Pendulum setup');put([E],'Utopia Double finisher');put([Y,E],'Burn finisher');
 const list=[[Y,'2000 to 2004'],[X,'2004 to 2008'],[F,'2008 to 2011'],[E,'2011 to 2014'],[A,'2014 to 2017'],[V,'2017 to 2019'],[SV,'2020 to 2022'],[GR,'2022 to 2025']];
 VERS.yugioh={ask:'Which Yu-Gi-Oh! series are you into?',hideEmpty:1,home:1,mixed:['Lore','Card types'],list,eras:Object.fromEntries(list.map(([k])=>[k,[k]])),later:{},
  label:(h,id)=>h===A?A:/\bGX$/.test(h)?X:sver('',id),cards,decks,adecks:{}}}

/* Bakugan: the first four series share one toy game (old4); Battle Planet is a different game, so it brings its own lessons and rules.
   Its rules were read on the fan-run Bakugan Wiki's "Trading Card Game/How to Play" page on Dec 22, 2026. span: a season tab that covers several series. */
{const B='Battle Brawlers',N='New Vestroia',G='Gundalian Invaders',M='Mechtanium Surge',P='Battle Planet',old4=[B,N,G,M],cards={},T=GAMES.bakugan.tabs,put=(v,...t)=>t.forEach(x=>cards[x]=v);
 for(const t of ['Learn','Rules','Board','Attributes','Gate Cards','Ability Cards','Strategy','Combos','Top Deck','Lore'])T[t].forEach(x=>cards[x.t]=old4);
 put([N,G,M],'Bakugan Traps');put([G,M],'Battle Gear','How many you can bring');
 put([B],'Series 1 (2006)','Series 2 (2008)','BakuPearl and BakuClear (November 2008)','Naga takes the Silent Core','Six worlds become one');
 put([N],'New Vestroia');put([G],'Gundalian Invaders (2010)');put([M],'Mechtanium Surge (2011)');const RB=[P,'Armored Alliance','Geogan Rising','Evolutions','Legends'];put(RB,'Battle Planet (2019)','Battle Planet (2019 to 2023)');
 put([RB[1]],'Armored Alliance (2020)');put([RB[2]],'Geogan Rising (2021)');put([RB[3]],'Evolutions (2022)');put([RB[4]],'Legends (2023)');
 put(old4,'The Dextra','Original (2007 to 2012)');put([],'Bakugan (2023)');
 const src=()=>c('Where this comes from','These rules were read on the fan-run Bakugan Wiki on Dec 22, 2026. It is a fan wiki, so check the rulebook in your set if something looks different.',['<a href="https://bakugan.wiki/wiki/Trading_Card_Game/How_to_Play" target="_blank" rel="noopener">How to Play on the Bakugan Wiki</a>'],'Source');
 const vids=(T.Learn.find(x=>x.t==='Which set to buy').x||{}).v;
 const fac=(n,el,d,l)=>{const o=T.Attributes.find(x=>x.t===n);return c(n,d,l,el,o?{...o.x}:{sym:'crown'})};
 const extra={[P]:{
  Learn:[HD('Start here','Six lessons, in order. Battle Planet is its own game: its cards and rules do not mix with the first four series.'),
   LS(1,'How to win','Make your rival run out of cards.',['When you lose a brawl, you take Damage: you flip that many cards from your deck into your used pile.','If you must take Damage and your deck is empty, you lose the game.']),
   LS(2,'What you need to play','A deck, three Bakugan and six BakuCores.',['<b>Deck:</b> 40 cards, with up to 3 copies of a card.','<b>Bakugan:</b> 3 different ones, each with its Character Card.','<b>BakuCores:</b> 6 small tiles. Their symbols must match the ones on your Character Cards.','Every card in your deck must share a Faction with one of your Bakugan.']),
   LS(3,'Energy','Cards from your hand pay for your other cards.',['At the start of each turn you draw a card. Then you may put one card from your hand face down as Energy.','Upright Energy is charged. Turn it sideways to pay for a card.','It all charges again at the end of the turn.']),
   LS(4,'How to roll','Both players pick a Bakugan and roll it at the BakuCores.',['Stay at least two card lengths away. Roll it: no bouncing or dropping.','If nobody opens, both roll again.','If only one Bakugan opens and nobody rerolls, it wins the brawl.']),
   LS(5,'How a brawl works','The highest B-Power wins.',['Take turns paying Energy to play cards from your hand.','When both players are done, the higher B-Power wins.','The loser takes the winner\u2019s total Damage.','<b>Example:</b> the winner\u2019s Bakugan has 3 Damage and a card adds 2. The loser flips 5 cards.']),
   LS(6,'Watch it played','These official videos teach the game from start to finish.',['A starter deck is the easiest way in, because it has everything you need.'],{v:vids})],
  Rules:[
   c('Battle Planet setup','Lay out the tiles, then draw five cards.',['Make space for your deck, used pile, Energy, Bakugan and Character Cards, away from the rolling area.','Choose who goes first, such as with a coin toss.','Take turns placing BakuCores in the middle, called the Hide Matrix. Each one must touch a tile already there.','Each player draws 5 cards.']),
   c('A turn has four phases','Start, Roll, Brawl and End. Both players play in each one.',['<b>Start:</b> draw a card, and add one Energy if you like.','<b>Roll:</b> each player rolls one unopened Bakugan.','<b>Brawl:</b> play cards and compare B-Power.','<b>End:</b> play any last cards, then charge all your Energy. Changes to B-Power and Damage wear off.']),
   c('Which Bakugan can roll','Only a closed one.',['A Bakugan that wins a brawl stays open and can\u2019t be rolled until it is closed again, which is called Retract.','The loser\u2019s Bakugan closes and can roll next turn.']),
   c('Ties','Both players flip the top card of their deck.',['The card with the higher Energy cost wins the brawl.']),
   c('Taking Damage','Flip cards from your deck into your used pile.',['Add up the winner\u2019s Damage from its Bakugan, cards and BakuCores.','Only a Flip Card can stop it, and you need enough charged Energy to play it.','No other cards can be played while you take Damage.']),
   c('An empty deck','Having no cards left does not lose the game by itself.',['If you can\u2019t draw, keep playing.','You lose when you take Damage with no cards in your deck.']),
   src()],
  Attributes:[
   fac('Pyrus','Fire','Fire. In this series, attributes are called Factions.',['<b>Famous partner:</b> Drago with Dan Kouzo.']),
   fac('Aquos','Water','Water.',['<b>Famous partner:</b> Hydorous with Shun Kazami.']),
   fac('Ventus','Nature','Nature. It was Wind in the first four series.',['<b>Famous partner:</b> Trox with Wynton Styles.']),
   fac('Haos','Light','Light.',['<b>Famous partner:</b> Pegatrix with Lia Venegas.']),
   fac('Darkus','Darkness','Darkness.',['<b>Famous partner:</b> Nillious with Magnus Black.']),
   c('Aurelus','The golden Faction. It is new here and takes the place of Subterra.',['<b>Famous partner:</b> Pharol with Ajit.','<b>Also Aurelus:</b> Tiko.'],'Creation',{...T.Attributes.find(x=>x.t==='Haos').x,ac:'#eab308'}),
   c('Match your Factions','Your deck follows your Bakugan.',['You can mix Factions on your team of three.','Every card in your deck must match one of them, so fewer Factions means simpler choices.'])],
  Strategy:[HD('Battle Planet tips','Our own advice, worked out from the rules.'),
   c('Add Energy early','More Energy means bigger cards later.',['Put down a card in your first few turns, unless you need it soon.']),
   c('Save Energy for a Flip Card','It is the only thing that stops Damage.',['If you spend all your Energy in the brawl and lose, a Flip Card can\u2019t save you.']),
   c('Your deck is your life','Every point of Damage is one card gone.',['When your deck is thin, drawing extra cards brings you closer to losing.']),
   c('Don\u2019t overspend when you are ahead','You only need the higher B-Power.',['Keep the rest of your hand for the next brawl, or add Damage instead.'])]}};
 extra[P].Rules.splice(6,0,
  c('Kinds of cards','Each one works at a different time.',['<b>Character:</b> belongs to one of your Bakugan and shows its B-Power and Damage. It is not part of your deck.','<b>Action:</b> an effect for this turn.','<b>Hero:</b> stays for the rest of the game, unless it is destroyed.','<b>Evo:</b> goes on top of its own Bakugan\u2019s Character Card and changes its numbers.','<b>Baku-Gear:</b> attaches to a Character Card to make it stronger.','<b>Flip:</b> played only when it is flipped over by Damage.','<b>Geogan:</b> stands in for your Bakugan until the end of the turn. You need the Geogan toy.']));
 const list=[[B,'Season 1'],[N,'Season 2'],[G,'Season 3'],[M,'Season 4'],[P,'Reboot, 1'],[RB[1],'Reboot, 2'],[RB[2],'Reboot, 3'],[RB[3],'Reboot, 4'],[RB[4],'Reboot, 5']];
 /* The five reboot series play the same game; the aliases are hidden from loops so search lists each lesson once. */
 RB.slice(1).forEach(v=>Object.defineProperty(extra,v,{value:extra[P]}));
 VERS.bakugan={ask:'Which Bakugan series are you into?',hideEmpty:1,mixed:[],list,cards,decks:{},adecks:{},later:{},label:()=>'',extra,noquiz:RB,series:RB,span:{'Later seasons':[N,G,M]},
  eras:{[B]:[B,'Season 1'],[N]:[N,'Season 2'],[G]:[G,'Season 3'],[M]:[M,'Season 4','Mechtanium Surge, Arc 1','Mechtanium Surge, Arc 2'],[P]:[P],[RB[1]]:[RB[1]],[RB[2]]:[RB[2],'Bakugan Geogan Rising'],[RB[3]]:[RB[3]],[RB[4]]:[RB[4]]}}}

/* Magic has no seasons, so its versions are eras of sets. A character belongs to the era of their first planeswalker card (PGEN).
   A deck or combo shows from the era when its newest card came out (first printings read on Scryfall, Dec 22, 2026); Caw-Blade and Jund stay in their own time.
   [] = needs a card from after 2018, so only under All. byCard: a character's story, friends and decks reach past their era, so their page is never cut. */
{const L='Lorwyn and Alara',Z='Zendikar and New Phyrexia',I='Innistrad, Ravnica and Theros',T='Commander 2014 and Tarkir',K='Kaladesh and Dominaria',E=[L,Z,I,T,K],from=e=>E.slice(E.indexOf(e)),cards={},decks={},put=(v,...t)=>t.forEach(x=>cards[x]=v);
 const D={affinity:E,jund:[L],'caw-blade':[Z],'splinter-twin':from(I),elves:from(I),'green-ramp':from(I),'izzet-tempo':from(I),tron:[K],'black-green-midrange':[K],'boros-aggro':[K],'mono-black':[K]};
 for(const d of DECKS.magic)decks[d.id]=cards[d.name]=cards[d.name+' matchups']=D[d.id]||[];
 put(from(Z),'Sword of Feast and Famine: double mana',"Urza's lands: seven mana on turn three");
 put(from(I),'Infinite mana with Peregrine Drake','Brainstorm and fetch lands','Dark Ritual fast start','Splinter Twin combo','Infinite life drain','2015: Modern frame');
 put(from(T),"Krenko's Goblin army",'The Gatewatch','Faces of the Gatewatch');put([K],'Niv-Mizzet and Curiosity','Devoted Druid infinite mana');
 put([],'Infinite mana with Isochron Scepter','Heliod and Walking Ballista','Battle','2019: London mulligan','Find your play style');
 const sets=(e,d,l,s)=>[e,{Generations:[c(e+': what was new',d,l,'New in this era'),c(e+': the sets','The main sets, in order, with the month each came out.',Object.entries(s.split('|').reduce((o,x)=>{const[n,m]=x.split('@'),[mo,y]=m.split(' ');(o[y]=o[y]||[]).push(`${n} (${mo})`);return o},{})).map(([y,a])=>`<b>${y}:</b> ${a.join(', ')}`),'Sets')]}];
 const extra=Object.fromEntries([
  sets(L,'Planeswalkers became cards you can play.',['<b>Planeswalker cards:</b> they started in Lorwyn.','<b>Mythic rares:</b> a new rarity above rare, from Shards of Alara on.'],'Lorwyn@October 2007|Morningtide@February 2008|Shadowmoor@May 2008|Eventide@July 2008|Shards of Alara@October 2008|Conflux@February 2009|Alara Reborn@April 2009|Magic 2010@July 2009'),
  sets(Z,'Giant Eldrazi and a machine invasion.',['<b>Eldrazi:</b> huge colorless monsters, from Rise of the Eldrazi on.','<b>Infect:</b> creatures that give players poison counters instead of taking life, from Scars of Mirrodin on.','<b>Phyrexian mana:</b> pay a colored symbol with 2 life instead, from New Phyrexia on.'],'Zendikar@October 2009|Worldwake@February 2010|Rise of the Eldrazi@April 2010|Magic 2011@July 2010|Scars of Mirrodin@October 2010|Mirrodin Besieged@February 2011|New Phyrexia@May 2011|Magic 2012@July 2011'),
  sets(I,'Cards with two faces, and gods.',['<b>Double-faced cards:</b> they turn over in play, like a person into a werewolf. They started in Innistrad.','<b>Devotion:</b> counts the colored symbols on your cards in play, from Theros on.'],"Innistrad@September 2011|Dark Ascension@February 2012|Avacyn Restored@May 2012|Magic 2013@July 2012|Return to Ravnica@October 2012|Gatecrash@February 2013|Dragon's Maze@May 2013|Magic 2014@July 2013|Theros@September 2013|Born of the Gods@February 2014|Journey into Nyx@May 2014|Magic 2015@July 2014"),
  sets(T,'Dragon clans, then the Gatewatch.',['<b>Prowess:</b> a creature grows when you cast a noncreature spell. It came with the clans of Tarkir.','<b>Colorless mana symbol:</b> some costs must be paid with colorless mana, from Oath of the Gatewatch on.'],'Khans of Tarkir@September 2014|Fate Reforged@January 2015|Dragons of Tarkir@March 2015|Magic Origins@July 2015|Battle for Zendikar@October 2015|Oath of the Gatewatch@January 2016|Shadows over Innistrad@April 2016|Eldritch Moon@July 2016'),
  sets(K,'Vehicles, energy and Sagas.',['<b>Vehicles:</b> artifacts that attack when your creatures crew them, from Kaladesh on.','<b>Energy:</b> counters you save up and spend, also from Kaladesh.','<b>Sagas:</b> enchantments that tell a story one chapter a turn, from Dominaria on.'],'Kaladesh@September 2016|Aether Revolt@January 2017|Amonkhet@April 2017|Hour of Devastation@July 2017|Ixalan@September 2017|Rivals of Ixalan@January 2018|Dominaria@April 2018|Core Set 2019@July 2018|Guilds of Ravnica@October 2018')]);
 VERS.magic={ask:'Which Magic era are you into?',hideEmpty:1,byCard:1,mixed:['Lore','Card types','Generations'],list:[[L,'2007 to 2009'],[Z,'2009 to 2011'],[I,'2011 to 2014'],[T,'2014 to 2016'],[K,'2016 to 2018']],cards,decks,adecks:{},extra}}

/* Run again now that the Dress decks know their series, so each gets its own season tab. */
/* The 2018 reboot decks from the show. */
Object.assign(VERS.vanguard.adecks,{"shingo:3":"2018 reboot","misaki:10":"2018 reboot","misaki:11":"2018 reboot","kenji:4":"2018 reboot","kyou:4":"2018 reboot","morikawa:5":"2018 reboot","morikawa:6":"2018 reboot","leon:5":"2018 reboot","leon:6":"2018 reboot","leon:7":"2018 reboot","ren:10":"2018 reboot","ren:11":"2018 reboot","kai:15":"2018 reboot","kai:16":"2018 reboot","kai:17":"2018 reboot","rekka:4":"2018 reboot","kamui:13":"2018 reboot","kamui:14":"2018 reboot","kourin:8":"2018 reboot","miwa:5":"2018 reboot","aichi:12":"2018 reboot","aichi:13":"2018 reboot","naoki:6":"2018 reboot","tetsu:4":"2018 reboot","gouki:3":"2018 reboot","asaka:5":"2018 reboot","asaka:6":"2018 reboot","asaka:7":"2018 reboot","nagisa:5":"2018 reboot","ibuki:7":"2018 reboot","ibuki:8":"2018 reboot","suiko:3":"2018 reboot"});
if(typeof addSeasonTabs==="function"){addSeasonTabs();fillStory()}
