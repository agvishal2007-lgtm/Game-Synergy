// The card viewer (picture on one side, the exact card text on the other), the real anime decks, and page sections.
/* ---- Card text: cards/<game>.json holds [[stats], ability, flavor text, extra] for every card on the site ---- */
const CTX={},ADX={};
const getJson=(store,g,dir)=>store[g]||(store[g]=fetch(iv(`${dir}/${g}.json`)).then(r=>{if(!r.ok)throw new Error(dir+' '+r.status);return r.json()}).catch(e=>{delete store[g];throw e}));
const cardText=g=>getJson(CTX,g,'cards');
const UNOT={'Wild Customizable':'The blank card. Before the game, everyone agrees on a rule and writes it on the card in pencil. Play it on anything, pick the next color, then everyone follows the written rule. Newer decks have 3. Its points differ between editions, so check your rule sheet.',Number:'Play it on the same color or the same number. It scores its number when someone else goes out.',Skip:'The next player loses their turn. Worth 20 points.',Reverse:'Play goes the other way. With two players it works like a Skip. Worth 20 points.','Draw Two':'The next player draws 2 cards and loses their turn. Worth 20 points.',Wild:'Play it on anything, then name the next color. Worth 50 points.','Wild Draw Four':'Name the next color. The next player draws 4 and loses their turn. Only allowed when you have no card of the color in play. Worth 50 points.'};
// Special cards of other Uno versions: name -> [color, symbol, what it does]
const UNOV={
 "Wild Shuffle Hands · Classic":["Wild", "swap", "Gather every hand, shuffle, and deal them back out from your left. Then you pick the color."],
 "Wild Mickey Movie Madness · Disney":["Wild", "4?", "Pick a player and a Disney movie. If they cannot name 4 characters from it, they draw 4. You pick the color."],
 "VETO · Nonpartisan":["Wild", "VETO", "Slap it on anyone who starts talking politics. They stop and skip their next turn."],
 "Wild Hail Mary · Cowboys":["Wild", "star", "When someone yells UNO, play it right away and name a color. If it is the color of their last card, you discard down to 1."],
 "Draw One · Flip":["Red", "+1", "Light side. The next player draws 1 card and loses their turn."],
 "Flip Card · Flip":["Blue", "flip", "Turns every hand and both piles over to the other side."],
 "Wild Draw Two · Flip":["Wild", "+2", "Light side. Pick the color. The next player draws 2."],
 "Draw Five · Flip":["Pink", "+5", "Dark side. The next player draws 5 cards and loses their turn."],
 "Skip Everyone · Flip":["Teal", "skipall", "Dark side. Everyone else is skipped, so you go again."],
 "Wild Draw Color · Flip":["Wild", "color?", "Dark side. Pick a color. The next player draws until they get it."],
 "Hit 2 · Attack":["Red", "x2", "The next player presses the launcher button twice."],
 "Discard All · Attack":["Blue", "ALL", "Throw away every card of that color in your hand."],
 "Wild Attack-Attack · Attack":["Wild", "x2", "Pick the color and a player. That player presses the button twice."],
 "Spin Card · Spin":["Green", "spin", "The next player spins the wheel and does what it lands on."],
 "Wild Downpour · H2O":["Wild", "drop", "Everyone else draws 1 or 2 cards, and you pick the color."],
 "Draw Four · No Mercy":["Red", "+4", "The next player draws 4. Draw cards can be stacked."],
 "Skip Everyone · No Mercy":["Yellow", "skipall", "Everyone else is skipped, so you go again."],
 "Discard All · No Mercy":["Green", "ALL", "Throw away every card of that color in your hand."],
 "Wild Draw Six · No Mercy":["Wild", "+6", "Pick the color. The next player draws 6."],
 "Wild Draw Ten · No Mercy":["Wild", "+10", "Pick the color. The next player draws 10."],
 "Wild Reverse Draw Four · No Mercy":["Wild", "rev+4", "Turn play around. The next player in the new direction draws 4."],
 "Wild Color Roulette · No Mercy":["Wild", "color?", "The next player picks a color and draws until they get it."],
 "Wild Skip · All Wild":["Wild", "skip", "Skips the next player."],
 "Wild Skip Two · All Wild":["Wild", "skipall", "Skips the next two players."],
 "Wild Reverse · All Wild":["Wild", "rev", "Changes the direction of play."],
 "Wild Targeted Draw Two · All Wild":["Wild", "target", "Pick any player. They draw 2."],
 "Wild Forced Swap · All Wild":["Wild", "swap", "Swap hands with a player you pick."],
 "Flex Skip · Flex":["Red", "skip", "Use the Flex side and you go again."],
 "Flex Draw Two · Flex":["Blue", "+2", "Use the Flex side and everyone else draws 1."],
 "Flex Wild All Draw · Flex":["Wild", "ALL+2", "Use the Flex side and everyone draws 2."],
 "Dare · Dare":["Red", "DARE", "The next player draws 2 or does the dare."],
 "Wild Dare · Dare":["Wild", "DARE", "Pick the color. The next player draws 2 or does the dare."],
 "Discard Two · Triple Play":["Green", "x2", "Throw two cards of one color at once."],
 "Wild Clear · Triple Play":["Wild", "CLEAR", "Resets a pile."],
 "Wild Give Away · Triple Play":["Wild", "gift", "Hand your penalty cards to other players."],
 "Draw One · Junior":["Yellow", "+1", "The next player draws 1. Junior cards also show an animal you can match."],
 "Draw One · Blast":["Blue", "+1", "A card for the Card Blaster: the next player draws 1."],
 "Discard Color · Blast":["Green", "ALL", "Throw away the cards of one color."],
 "Wild Blast · Blast":["Wild", "burst", "The next player feeds the Blaster until it fires."],
 "Power Icon · Power Grab":["Red", "U", "A number with a U, N, O or ! that lets you grab that Power Tower."],
 "Grab-2-Towers · Power Grab":["Blue", "two", "Grab two Power Towers."],
 "Wild Grab-A-Tower · Power Grab":["Wild", "tower", "Pick the color and grab one tower."],
 "SLAP · Flash":["Red", "hand", "Press the SLAP button. The last opponent to hit their button draws 2."],
 "Jackpot · Wild Jackpot":["Green", "JACK", "Pull the lever on the spinner and follow the result."],
 "Wild Jackpot · Wild Jackpot":["Wild", "JACK", "Pick the color, then pull the lever."],
 "Customizable Rule · Wild Jackpot":["Wild", "lines", "A blank card for your own house rule."],
 "Wild Team Play · Teams":["Wild", "team", "Pick a color, then play jumps to your partner. If they cannot play, you draw 2."],
 "Wild Team Draw Four · Teams":["Wild", "team+2", "Pick the color. The next player draws 2 and is skipped, and their partner also draws 2."],
 "Passing Symbol · Teams":["Green", "pass", "Some cards carry this. You and your partner each pass the other 1 card."],
 "King’s Choice · Royal Revenge":["Red", "crown", "The King picks any player to draw 1 card."],
 "Jester · Royal Revenge":["Blue", "jester", "Whoever wears the Jester hat draws 1 card."],
 "Royal Wild · Royal Revenge":["Wild", "crown", "The King, not you, picks the color."],
 "Point Taken · Party":["Yellow", "point", "Everyone points at one player. You draw 1 card for each finger on you, up to 5."],
 "Wild Pile Up · Party":["Wild", "pile", "Starts a small pile that passes around. The first player who cannot match the color takes it all."],
 "Wild Drawn Together · Party":["Wild", "link", "Link two players: when one draws, the other draws the same."],
 "Plus Card · Remix":["Green", "tally", "The next player draws one card for each tally mark, and is skipped."],
 "Wild + Name · Remix":["Wild", "name", "The player named on the card picks the color."],
 "Skip-To · Remix":["Yellow", "skipto", "Play jumps straight to the player named on the card."],
 "Giving Card · Remix":["Red", "gift", "When drawn, it goes straight to the named opponent. A Shield cannot block it."],
 "Shield + Name · Remix":["Blue", "shield", "Blocks a penalty card. With your name on it, it blocks any color."],
 "Draw 2 + Name · Remix":["Red", "+2name", "The named player draws 2."],
 "Wild Draw 4 + Name · Remix":["Wild", "+4name", "The named player draws 4."],
 "Add a Mark · Remix":["Wild", "mark", "Add a tally mark to a Plus Card, then destroy this card."],
 "Add a Name · Remix":["Wild", "pen", "Add a second name to a Draw 2 or Draw 4, then destroy this card."],
 "Elite Card · Elite":["Red", "star", "A number with the Elite icon lets you use a player card of the same color."],
 "Elite Wild · Elite":["Wild", "star", "Pick the color, and you may use a matching player card."],
 "Wild Recover · Elite":["Wild", "recover3", "Put up to 3 used player cards back under your Player Deck."],
 "Recover · Elite":["Blue", "recover", "Put 1 used player card back under your Player Deck."],
 "Heart · Hearts":["Red", "heart", "A heart card. Each one you take is 1 point, and points are bad."],
 "Yellow 13 · Hearts":["Yellow", "13", "Worth 13 points to whoever takes it."],
 "Green 8 · Hearts":["Green", "pass8", "Pass your hand: whoever wins the trick chooses left or right."],
 "Purple 8 · Hearts":["Purple", "pass8", "The same pass-your-hand power as the Green 8."],
 "Wild Draw · Hearts":["Wild", "DRAW", "Numbered 1 to 10. The trick winner draws that many cards into their trick pile."],
 "Wild DOS · DOS":["Wild", "2", "Counts as a 2 of any color."],
 "Wild Play Two · DOS":["Wild", "two", "The next player must play at least two cards, or draw 2 and be skipped."]};
const unoInfo=n=>{if(UNOV[n])return[[UNOV[n][0]==='Wild'?'Wild card':UNOV[n][0],n.split(' · ')[1]+' card'],UNOV[n][2],''];if(n.startsWith('Wild'))return[['Wild card',n==='Wild Customizable'?'40 points':'50 points'],UNOT[n],''];const[c,...k]=n.split(' '),v=k.join(' '),num=/^\d$/.test(v);return[[c,num?'Number card':'Action card',num?(v==='1'?'1 point':v+' points'):'20 points'],UNOT[num?'Number':v],'']};
function openCard(name,list,opt){
 const g=(opt&&opt.g)||game,L=(list&&list.length?list:[name]).filter((x,i,a)=>a.indexOf(x)===i);let i=Math.max(0,L.indexOf(name));
 const{box}=openOverlay();box.classList.add('cardv');box.setAttribute('aria-label','Card');
 const art=el('div','cv-art'),txt=el('div','cv-text');txt.setAttribute('aria-live','polite');box.append(art,txt);
 let nav=null;
 if(L.length>1){nav=el('div','cv-nav');const mk=(t,d,lbl)=>{const b=el('button','btn',t);b.type='button';b.setAttribute('aria-label',lbl);b.addEventListener('click',()=>{i=(i+d+L.length)%L.length;show()});return b};
  const c=el('span','muted');nav.append(mk('‹ Previous',-1,'Previous card'),c,mk('Next ›',1,'Next card'));nav.c=c;box.append(nav);
  box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();i=(i+(e.key==='ArrowLeft'?-1:1)+L.length)%L.length;show()}})}
 const load=g==='uno'?Promise.resolve(null):cardText(g);
 function show(){
  const n=L[i],cur=n,meta=opt&&opt.meta&&opt.meta[n];if(nav)nav.c.textContent=(i+1)+' of '+L.length;
  box.scrollTop=0;art.replaceChildren();txt.replaceChildren(el('h2',null,n));
  if(g==='uno')art.innerHTML=unoCard(n);
  const pic=u=>{if(!u||art.querySelector('img'))return;const im=el('img');im.alt='';im.src=u;im.addEventListener('error',()=>{im.remove();art.replaceChildren(el('div','cv-none',n))});art.append(im)};
  if(g!=='uno')pic(shotSrc(g,n));
  load.then(C=>{
   if(L[i]!==cur)return;const c=g==='uno'?unoInfo(n):C[n];
   if(!c){if(!art.firstChild)art.append(el('div','cv-none',n));txt.append(el('p','muted','No text is saved for this card yet.'));return}
   const x=c[3]||{};if(g==='magic')pic(x.u);if(!art.firstChild)art.append(el('div','cv-none',n));
   if(meta&&meta.c)txt.append(el('p','dv-copies','×'+meta.c+' in this deck'));
   if(opt&&opt.anime)txt.append(epBox(meta&&meta.w,opt.ser,g));
   txt.append(statRows(g,c[0]));
   if(meta&&meta.n)txt.append(Object.assign(el('p','cv-short'),{innerHTML:'<b>In short:</b> '}));
   if(meta&&meta.n)txt.lastChild.append(meta.n);
   txt.append(el('h3',null,g==='uno'?'What it does':'Ability'));
   if(c[1]){txt.append(ruleText(c[1],g));const wl=wordList(g,c[1]);if(wl)txt.append(wl)}else txt.append(el('p','muted','No ability. It is all about its stats.'));
   if(c[2]){txt.append(el('h3',null,'Flavor text'),el('p','cv-flavor',c[2]))}
   if(x.an)txt.append(el('p','muted','This card was only in the anime or manga, so there is no real card to buy.'));
   
  }).catch(()=>{if(L[i]===cur)txt.append(el('p','muted','The card text could not load. You may be offline.'))})}
 show()}

/* ---- The real decks from the show ---- */
// Vanguard only: the four cards you ride in order, grade 0 up to grade 3. No other game here has a ride deck.
const rideOf=(g,d)=>g!=='vanguard'?null:d.anime?d.ride:typeof DRIDE!=='undefined'&&DRIDE[d.id]?[...DRIDE[d.id],2]:null;
const RIDEN=['We picked one card per grade from this deck. In the show, the ride changes from fight to fight.','This is the ride deck from the show.','Ride these in order: start on grade 0 and go up one grade each turn.'];
function rideStrip(line){
 const c=line.slice(0,4),w=el('section','ride');w.append(el('h3',null,'Ride line'));const o=el('ol','ride-l');
 c.forEach((n,i)=>{if(!n)return;const li=el('li'),b=el('button','ride-c');b.type='button';b.setAttribute('aria-label','Grade '+i+': '+n+'. Open the card');
  const im=el('img');im.alt='';im.src=vgImg(n);im.addEventListener('error',()=>im.remove());b.append(im,el('b',null,'Grade '+i),el('span',null,n));b.addEventListener('click',()=>openCard(n,c.filter(Boolean),{g:'vanguard'}));li.append(b);o.append(li)});
 w.append(o,el('p','muted',RIDEN[line[4]]));return w}
/* Deck boxes: the real boxes Bushiroad made, by the card or character on them, and each clan's colour. */
const BOXC={"Kai and Thunder Break Dragon Deck Box":"kai-and-thunder-break-dragon-deck-box","Aichi and Garmore Deck Box":"aichi-and-garmore-deck-box","Season 1 Characters Deck Box":"season-1-characters-deck-box","Ren and Phantom Blaster Overlord Deck Box":"ren-and-phantom-blaster-overlord-deck-box","Aichi and Majesty Lord Blaster Deck Box":"aichi-and-majesty-lord-blaster-deck-box","Blue Vanguard Log Deck Box":"blue-vanguard-log-deck-box","Kai and Dragonic Overlord the End Deck Box":"kai-and-dragonic-overlord-the-end-deck-box","Taiyou Asukawa":"taiyou-asukawa","Cheer Girl, Adalaide":"cheer-girl-adalaide","Steam Maiden, Uluru":"steam-maiden-uluru","Black Shiver, Gavrail":"black-shiver-gavrail","Blade Wing Reijy":"blade-wing-reijy","Cosmetic Snowfall, Shirayuki":"cosmetic-snowfall-shirayuki","Unrivaled Blade Rogue, Cyclomatooth":"unrivaled-blade-rogue-cyclomatooth","Crayon Tiger":"crayon-tiger","Stealth Fiend, Zashikihime":"stealth-fiend-zashikihime","Ultimate Beast Deity, Ethics Buster Catastrophe":"ultimate-beast-deity-ethics-buster-catastrophe","Rain Element, Madew":"rain-element-madew","Ravenous Dragon, Gigarex":"ravenous-dragon-gigarex","Darkness Maiden, Macha":"darkness-maiden-macha","Scarlet Witch, CoCo":"scarlet-witch-coco","Golden Holy Sword, Gurguit":"golden-holy-sword-gurguit","Masked Phantom, Harri":"masked-phantom-harri","Vampire Princess of Starlight, Nightrose":"vampire-princess-of-starlight-nightrose","Silver Thorn Dragon Tamer, Luquier":"silver-thorn-dragon-tamer-luquier","Kazumi Onimaru":"kazumi-onimaru","Perfect Performance, Ange":"perfect-performance-ange","Chouchou Debut Stage, Tirua":"chouchou-debut-stage-tirua","Fantastic Passion☆, Pacifica":"fantastic-passion-pacifica","Duo Temptation, Reit":"duo-temptation-reit","Legendary Idol, Riviere":"legendary-idol-riviere","Chouchou Headliner, Lapria":"chouchou-headliner-lapria","Love Collect, Eleanor":"love-collect-eleanor","Kouji Ibuki & Messiah":"kouji-ibuki-messiah","Noa Hoshizaki & Chaos Breaker":"noa-hoshizaki-chaos-breaker","Rin Hashima":"rin-hashima","Blaster Blade":"blaster-blade","Dragonic Overlord":"dragonic-overlord","Marine General of the Restless Tides, Algos":"marine-general-of-the-restless-tides-algos","Blaster Dark":"blaster-dark","Aichi and Kai Mini-Vanguard Deck Box":"aichi-and-kai-mini-vanguard-deck-box","Starter Set Blue Deck Box":"starter-set-blue-deck-box","Starter Set Red Deck Box":"starter-set-red-deck-box","Starter Set Blue 2012 Deck Box":"starter-set-blue-2012-deck-box","Starter Set Red 2012 Deck Box":"starter-set-red-2012-deck-box","Starter Set: Liberator of the Sanctuary Deck Box":"starter-set-liberator-of-the-sanctuary-deck-box","Starter Set: Purgatory Revenger Deck Box":"starter-set-purgatory-revenger-deck-box","Starter Set: Star-vader Invasion Deck Box":"starter-set-star-vader-invasion-deck-box","Starter Set: Dimensional Brave Kaiser Deck Box":"starter-set-dimensional-brave-kaiser-deck-box","BT10 Sneak Peek Deck Box: Dragonic Descendent":"bt10-sneak-peek-deck-box-dragonic-descendent","Goddess of the Full Moon, Tsukuyomi":"goddess-of-the-full-moon-tsukuyomi","Blazing Lion, Platina Ezel":"blazing-lion-platina-ezel","Solidify Celestial, Zerachiel":"solidify-celestial-zerachiel","Eradicator, Sweep Command Dragon":"eradicator-sweep-command-dragon","Blue Flight Dragon, Trans-core Dragon":"blue-flight-dragon-trans-core-dragon","Armor Break Dragon":"armor-break-dragon","Ren and Spectral Duke Dragon Deck Box":"ren-and-spectral-duke-dragon-deck-box","Cardfight!! Vanguard World Championship 2012":"cardfight-vanguard-world-championship-2012","Bermuda Triangle Deck Box":"bermuda-triangle-deck-box","Tear Knight, Theo Deck Box":"tear-knight-theo-deck-box","Aichi and Kai Deck Box":"aichi-and-kai-deck-box","Aichi Deck Box With Clear Back":"aichi-deck-box-with-clear-back","Kai Deck Box With Clear Back":"kai-deck-box-with-clear-back","Aichi Promo Deck Box":"aichi-promo-deck-box","Kai Promo Deck Box":"kai-promo-deck-box","Goddess of Good Luck, Fortuna":"goddess-of-good-luck-fortuna-japan","Dauntless Drive Dragon":"dauntless-drive-dragon-japan","Hellfire Seal Dragon, Blockade Inferno":"hellfire-seal-dragon-blockade-inferno-japan","Last Card, Revonn":"last-card-revonn-japan","Starter Set: Seeker of Hope":"starter-set-seeker-of-hope","Starter Set: Brawler of Friendship":"starter-set-brawler-of-friendship","Starter Set: Divine Judgment of the Bluish Flames":"starter-set-divine-judgment-of-the-bluish-flames","Starter Set: Will of the Locked Dragon":"starter-set-will-of-the-locked-dragon","G Starter Set: Awakening of the Interdimensional Dragon":"g-starter-set-awakening-of-the-interdimensional-dragon","G Starter Set: Divine Swordsman of the Shiny Star":"g-starter-set-divine-swordsman-of-the-shiny-star","G Starter Set: Flower Maiden of Purity":"g-starter-set-flower-maiden-of-purity","G Starter Set: Blue Cavalry of the Divine Marine Spirits":"g-starter-set-blue-cavalry-of-the-divine-marine-spirits","Duo Everlasting, Reit":"duo-everlasting-reit","Ultra Pro Vanguard Logo Deck Box":"ultra-pro-vanguard-logo-deck-box","Team League Tournament 2013":"team-league-tournament-2013","Magazine Promo Kai and Star-vader, Chaos Breaker Dragon Deck Box":"magazine-promo-kai-and-star-vader-chaos-breaker-dragon-deck-box","Bushiroad Championship Series 2018 Premium":"bushiroad-championship-series-2018-premium","Bushiroad Championship Series 2018 Standard":"bushiroad-championship-series-2018-standard","Majesty Lord Blaster":"aichi-and-majesty-lord-blaster-deck-box","Fang of Light, Garmore":"aichi-and-garmore-deck-box","Dragonic Overlord the End":"kai-and-dragonic-overlord-the-end-deck-box","Dragonic Kaiser Vermillion":"kai-and-thunder-break-dragon-deck-box","Thunder Break Dragon":"kai-and-thunder-break-dragon-deck-box","Phantom Blaster Overlord":"ren-and-phantom-blaster-overlord-deck-box","Spectral Duke Dragon":"ren-and-spectral-duke-dragon-deck-box","Star-vader, Chaos Breaker Dragon":"magazine-promo-kai-and-star-vader-chaos-breaker-dragon-deck-box"};
/* Where the box sits in each photo (size and offset, in % of the frame), so it fills the frame with no white strip. */
const BOXR={"kai-and-thunder-break-dragon-deck-box":[164.8,116.1,31.9,8.1],"aichi-and-garmore-deck-box":[317.8,102.2,5.3,0.7],"season-1-characters-deck-box":[190.9,122,15.3,10.8],"ren-and-phantom-blaster-overlord-deck-box":[348.2,245.3,0,73.3],"aichi-and-majesty-lord-blaster-deck-box":[164.2,115.7,29.2,7.6],"blue-vanguard-log-deck-box":[201.8,119.5,17.6,11.9],"kai-and-dragonic-overlord-the-end-deck-box":[310.8,100,0,0],"taiyou-asukawa":[179.7,116,4.8,8.9],"cheer-girl-adalaide":[179.7,116,6,8.4],"steam-maiden-uluru":[178.9,115.5,6,8.4],"black-shiver-gavrail":[179.7,116,5.4,8.4],"blade-wing-reijy":[178.9,115.5,6,8.4],"cosmetic-snowfall-shirayuki":[180.4,127.1,4.2,16.9],"unrivaled-blade-rogue-cyclomatooth":[179.7,126.6,4.2,16.5],"crayon-tiger":[180.4,127.1,4.2,16.9],"stealth-fiend-zashikihime":[179.7,126.6,4.8,16.9],"ultimate-beast-deity-ethics-buster-catastrophe":[179.7,126.6,4.8,16.9],"rain-element-madew":[180.4,127.1,4.8,16.9],"ravenous-dragon-gigarex":[178.9,126.1,5.4,16.4],"darkness-maiden-macha":[179.7,126.6,6,16.5],"scarlet-witch-coco":[179.7,126.6,6,16.5],"golden-holy-sword-gurguit":[178.9,126.1,5.4,16.4],"masked-phantom-harri":[178.9,126.1,4.8,16.4],"vampire-princess-of-starlight-nightrose":[178.9,126.1,4.8,16.4],"silver-thorn-dragon-tamer-luquier":[178.9,126.1,4.8,16.4],"kazumi-onimaru":[185.1,105.7,8,3],"perfect-performance-ange":[183.5,129.3,3.7,17.2],"chouchou-debut-stage-tirua":[183.5,129.3,3.1,17.2],"fantastic-passion-pacifica":[224.5,104,0,2.8],"duo-temptation-reit":[183.5,129.3,3.7,17.2],"legendary-idol-riviere":[224.5,104,0,2.8],"chouchou-headliner-lapria":[183.5,129.3,3.7,17.2],"love-collect-eleanor":[182,128.2,3,16.7],"kouji-ibuki-messiah":[194.4,102.3,9.7,0.9],"noa-hoshizaki-chaos-breaker":[194.4,102.3,9.7,0.9],"rin-hashima":[192.7,124.4,4.5,11.8],"blaster-blade":[273,128.2,14.6,14.7],"dragonic-overlord":[271.2,127.4,14.5,14],"marine-general-of-the-restless-tides-algos":[258.1,130.3,7.7,13.9],"blaster-dark":[295.7,137.5,15.8,18.8],"aichi-and-kai-mini-vanguard-deck-box":[384.2,118.2,0,8.1],"starter-set-blue-deck-box":[190.8,100,0,0],"starter-set-red-deck-box":[184.7,100,0,0],"starter-set-blue-2012-deck-box":[178.6,100,0,0],"starter-set-red-2012-deck-box":[164.8,100,0,0],"starter-set-liberator-of-the-sanctuary-deck-box":[204.2,100,0,0],"starter-set-purgatory-revenger-deck-box":[197.9,100,0,0],"starter-set-star-vader-invasion-deck-box":[205.2,100,0,0],"starter-set-dimensional-brave-kaiser-deck-box":[182.8,100,0,0],"bt10-sneak-peek-deck-box-dragonic-descendent":[123.6,100,0,0],"goddess-of-the-full-moon-tsukuyomi":[259.6,100,0.9,0],"blazing-lion-platina-ezel":[184.3,106.1,0.6,6.1],"solidify-celestial-zerachiel":[185.9,118.8,13.6,9.6],"eradicator-sweep-command-dragon":[186.8,119.3,13.7,9.6],"blue-flight-dragon-trans-core-dragon":[182.7,118.9,13.4,9.4],"armor-break-dragon":[185.1,119.1,13.6,9.6],"ren-and-spectral-duke-dragon-deck-box":[317.8,101.5,0,0.7],"cardfight-vanguard-world-championship-2012":[126.7,100,0,0],"bermuda-triangle-deck-box":[151.5,111.4,6.6,5.7],"tear-knight-theo-deck-box":[158.3,106.7,9,3.3],"aichi-and-kai-deck-box":[106.5,100,0,0],"aichi-deck-box-with-clear-back":[189.2,100,0,0],"kai-deck-box-with-clear-back":[189.2,100,0,0],"aichi-promo-deck-box":[192.7,100,0,0],"kai-promo-deck-box":[190.1,100,0,0],"goddess-of-good-luck-fortuna-japan":[229.4,124.4,29.7,8.1],"dauntless-drive-dragon-japan":[251.5,117.3,33.3,11.7],"hellfire-seal-dragon-blockade-inferno-japan":[224.4,109,29.7,7.8],"last-card-revonn-japan":[233.5,125.4,28.6,13.6],"starter-set-seeker-of-hope":[199,100,0,0],"starter-set-brawler-of-friendship":[199,100,0,0],"starter-set-divine-judgment-of-the-bluish-flames":[199,100,0,0],"starter-set-will-of-the-locked-dragon":[199,100,0,0],"g-starter-set-awakening-of-the-interdimensional-dragon":[199,100,0,0],"g-starter-set-divine-swordsman-of-the-shiny-star":[199,100,0,0],"g-starter-set-flower-maiden-of-purity":[199,100,0,0],"g-starter-set-blue-cavalry-of-the-divine-marine-spirits":[199,100,0,0],"duo-everlasting-reit":[224.5,104,0,2.8],"ultra-pro-vanguard-logo-deck-box":[219.5,154.6,11,26.8],"team-league-tournament-2013":[182.8,107.3,11.9,4.2],"magazine-promo-kai-and-star-vader-chaos-breaker-dragon-deck-box":[173.6,100,0,0],"bushiroad-championship-series-2018-premium":[108.1,100,0,0],"bushiroad-championship-series-2018-standard":[108.9,100,0,0]};
const BOXW={"ibuki":["Messiah","kouji-ibuki-messiah"],"noa":["Link Joker","noa-hoshizaki-chaos-breaker"],"rin":["Angel Feather","rin-hashima"],"taiyou":["Gold Paladin","taiyou-asukawa"],"kazumi":["","kazumi-onimaru"]};
const CLANC={"Royal Paladin":"#0f9d8a","Gold Paladin":"#e8590c","Shadow Paladin":"#7b45b8","Kagero":"#d62828","Narukami":"#ff5a36","Nubatama":"#7a559c","Tachikaze":"#b5651d","Murakumo":"#6f8a2f","Oracle Think Tank":"#e4572e","Angel Feather":"#f06595","Genesis":"#9b3fd6","Spike Brothers":"#c2185b","Dark Irregulars":"#8e3aa3","Pale Moon":"#c23a86","Nova Grappler":"#f77f00","Dimension Police":"#1e88c9","Link Joker":"#c1121f","Messiah":"#7c4dff","Deletor":"#7b5ea7","Neo Nectar":"#3a9d23","Great Nature":"#5fae3b","Megacolony":"#86a81f","Bermuda Triangle":"#ef5da8","Aqua Force":"#149fc4","Granblue":"#279e8e","Dragon Empire":"#d62828","Dark States":"#7b3aa8","Brandt Gate":"#4a7fbd","Keter Sanctuary":"#12a5b5","Stoicheia":"#2f9e44","Lyrical Monasterio":"#e75480"};
// The front of the box for one deck: a real box photo when one exists, else the deck's ace card on a box in the clan's colour.
const boxArt=(id,n,names,ace)=>{if(game==='vanguard'){const w=BOXW[id],real=names.map(x=>BOXC[x]).reverse().find(Boolean)||(w&&n.includes(w[0])?w[1]:'');if(real){const r=BOXR[real];return{real:true,src:iv('images/box/'+real+'.webp'),css:r?`width:${r[0]}%;height:${r[1]}%;left:-${r[2]}%;top:-${r[3]}%`:''}}}return{real:false,src:ace?shotSrc(game,ace):''}};
// No gold boxes or banners: gold and yellow team colours become violet.
const noGold=c=>({'#f5b700':'#8e44d6','#facc15':'#8e44d6','#eab308':'#8e44d6','#f59e0b':'#e8590c','#fbbf24':'#e8590c'}[String(c).toLowerCase()]||c);
// A deck built on this site, shown as the same kind of box as the show decks.
const dbBtn=d=>{const card=(d.key||[])[0]||'',c=noGold(d.color||(app.querySelector('.profile')?.style.getPropertyValue('--team'))||'#e0245e');return `<button type="button" class="dbox dbtn" data-deck="${d.id}" style="--team:${c}"><span class="dbox-box"><span class="dbox-front">${card?`<img loading="lazy" alt="" src="${shotSrc(game,card)}" onerror="this.remove()">`:''}</span></span><span class="dbox-name"><b>${d.name}</b><i>Open the deck</i></span></button>`};
const boxColor=(id,n)=>game==='vanguard'&&Object.entries(CLANC).find(([k])=>n.includes(k))?.[1]||((PEOPLE[game].list.find(p=>charId(p.name)===id||p.id===id)||{}).x||{}).p?.[1]||'#e0245e';
// Two decks can share a name; show the name alone and tell them apart by the card that leads each.
const deckName=n=>n.replace(/\s*\(version \d+\)/i,'');
// A card this deck has that the other decks with the same name don't, so the boxes can be told apart.
const ownCard=(id,i)=>{const L=ADK[game][id],pool=j=>[...((game==='vanguard'&&ARIDE[id]&&ARIDE[id][j])||[]).filter(Boolean).reverse(),L[j][1],...(L[j][3]||[])].filter(Boolean),same=new Set(L.map((d,j)=>j).filter(j=>j!==i&&deckName(L[j][0])===deckName(L[i][0])).flatMap(pool)),x=pool(i).find(c=>!same.has(c));return x?`With ${x}`:''};
const adeckBtn=(id,i,season)=>{const[full,ace,c,,,d5]=ADK[game][id][i],n=deckName(season&&full.startsWith(season+' · ')?full.slice(season.length+3):full),rl=game==='vanguard'&&ARIDE[id]&&ARIDE[id][i];
 const av=rl?rl.slice(0,4).map((x,g)=>x&&[x,'Grade '+g]).filter(Boolean):ace?[[ace.replace(/\s*(\(Eps?\.[^)]*\)|x\d+)$/,''),'Ace']]:[];
 const sub=[c+' cards seen',d5?'From '+d5+(d5>1?' episodes':' episode'):''].filter(Boolean).join(' · ');
 const names=av.map(x=>x[0]),top=names[names.length-1],art=boxArt(id,full,names,top),lead=deckName(full)!==full?ownCard(id,i):'';
 return `<details class="adk-dd dbox" style="--team:${noGold(boxColor(id,full))}"><summary><span class="dbox-box${art.real?' real':''}"><span class="dbox-front">${art.src?`<img loading="lazy" alt="" src="${art.src}"${art.css?` style="${art.css}"`:''} onerror="this.remove()">`:''}</span></span><span class="dbox-name"><b>${n}</b>${lead?`<em class="dbox-lead">${lead}</em>`:''}<em>${sub}</em><i>Open the deck</i></span></summary><div class="dbox-in">${av.length?shotRow(av):''}<button type="button" class="adk-full" data-adeck="${id}:${i}">See the whole deck &rsaquo;</button></div></details>`};
const sKey=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').replace(/s\b/g,'').trim();
// Some Vanguard tabs are named after the arc instead of the season number.
const VGARC={'Asia Circuit':'Season 2','Link Joker':'Season 3','Legion Mate':'Season 4'};
// A character with a deck from a series and no tab for it gets one, so the deck sits under its own series.
const VGORDER=['Season 1','Asia Circuit','Season 2','Link Joker','Season 3','Legion Mate','Season 4','Neon Messiah','Later','Before G','Vanguard G','G era','GIRS Crisis','Stride Gate','NEXT','Z','2018 reboot','overDress','will+Dress','DivineZ'];
function fillStory(){if(typeof VSTORY==="undefined")return;for(const p of PEOPLE.vanguard.list){const M=VSTORY[p.name];if(M&&p.seasons)p.seasons=p.seasons.map(s=>!s.t&&!(s.l&&s.l.length)&&M[s.n]?Object.assign({},s,{t:M[s.n]}):s)}}
function addSeasonTabs(){
 const A=(typeof ADK!=='undefined'&&ADK.vanguard)||{},no=n=>{const i=VGORDER.indexOf(n);return i<0?99:i};
 for(const p of PEOPLE.vanguard.list){if(!p.seasons||!A[p.id])continue;
  A[p.id].forEach((d,i)=>{const t=vtab(p.id,i)||(/^Season [1-4]$/.test(d[0].split(' · ')[0])?d[0].split(' · ')[0]:'');
   if(!t||p.seasons.some(s=>s.n===t||VGARC[s.n]===t))return;
   const j=p.seasons.findIndex(s=>no(s.n)>no(t));p.seasons.splice(j<0?p.seasons.length:j,0,{n:t})})}}
// The season tab for each Vanguard deck whose name does not say it (read from the Cardfight wiki's deck pages, Dec 22, 2026).
const VTAB={"aichi:0":"Season 1","aichi:1":"Season 1","aichi:2":"Season 2","aichi:3":"Season 3","aichi:4":"Season 3","aichi:5":"Season 3","aichi:6":"Season 3","aichi:7":"Season 4","aichi:8":"Season 4","aichi:9":"Later","aichi:10":"Later","kai:0":"Season 1","kai:1":"Season 1","kai:2":"Season 2","kai:3":"Season 3","kai:4":"Season 3","kai:5":"Season 3","kai:6":"Season 3","kai:7":"Season 4","kai:8":"Season 4","kai:9":"Season 4","kai:11":"G era","kai:12":"G era","kai:13":"G era","kamui:0":"Season 1","kamui:1":"Season 2","kamui:2":"Season 2","kamui:3":"Season 2","kamui:4":"Season 3","kamui:5":"Season 3","kamui:6":"Season 3","kamui:7":"Season 4","kamui:8":"G era","kamui:9":"G era","kamui:10":"G era","kamui:11":"G era","kamui:12":"G era","ren:0":"Season 1","ren:1":"Season 1","ren:2":"Season 2","ren:3":"Season 3","ren:4":"Season 3","ren:5":"Season 3","ren:6":"Season 3","ren:7":"Season 4","ren:9":"G era","tokoha:0":"Vanguard G","tokoha:1":"Vanguard G","tokoha:2":"Vanguard G","tokoha:3":"GIRS Crisis","tokoha:4":"GIRS Crisis","tokoha:5":"GIRS Crisis","tokoha:6":"Stride Gate","tokoha:7":"NEXT","tokoha:8":"NEXT","tokoha:9":"Z","shion:3":"GIRS Crisis","shion:4":"GIRS Crisis","shion:5":"GIRS Crisis","shion:6":"GIRS Crisis","shion:7":"Stride Gate","shion:8":"NEXT","shion:9":"Z","emi:0":"Season 1","emi:1":"Season 3","emi:2":"GIRS Crisis","miwa:0":"Season 1","miwa:1":"Season 3","miwa:2":"Season 3","miwa:3":"Season 3","miwa:4":"GIRS Crisis","morikawa:4":"GIRS Crisis","asaka:0":"Season 1","asaka:1":"Season 2","asaka:2":"Season 3","asaka:3":"Season 3","asaka:4":"GIRS Crisis","kyou:0":"Season 1","kyou:1":"Season 2","kyou:2":"Season 2","kyou:3":"GIRS Crisis","leon:0":"Season 2","leon:1":"Season 3","leon:2":"Season 3","leon:3":"Season 3","leon:4":"GIRS Crisis","ibuki:0":"Neon Messiah","ibuki:1":"Vanguard G","ibuki:2":"Vanguard G","ibuki:3":"Vanguard G","ibuki:4":"GIRS Crisis","ibuki:5":"Stride Gate","ibuki:6":"NEXT","christopher:0":"Asia Circuit","christopher:1":"Season 3","christopher:2":"GIRS Crisis","sharlene:0":"Asia Circuit","sharlene:1":"Season 3","sharlene:2":"GIRS Crisis","shin:0":"Vanguard G","shin:1":"Vanguard G","am:0":"GIRS Crisis","am:1":"GIRS Crisis","am:2":"Stride Gate","am:3":"NEXT","luna:0":"GIRS Crisis","luna:1":"GIRS Crisis","luna:2":"Stride Gate","luna:3":"NEXT","taiyou:0":"Vanguard G","taiyou:1":"Stride Gate","taiyou:2":"Stride Gate","taiyou:3":"NEXT","taiyou:4":"NEXT","taiyou:5":"Z","satoru:0":"Stride Gate","satoru:1":"Stride Gate","satoru:2":"NEXT","saya:0":"Vanguard G","saya:1":"Stride Gate","saya:2":"NEXT","rin:0":"Vanguard G","rin:1":"Vanguard G","rin:2":"Stride Gate","rin:3":"NEXT","kanzaki:0":"Vanguard G","kanzaki:1":"Vanguard G","kanzaki:2":"NEXT","kazumi:1":"Z"};
const vtab=(id,i)=>{const v=((typeof VERS!=='undefined'&&VERS.vanguard)||{}).adecks||{},d=v[id+':'+i];return VTAB[id+':'+i]||(/^(overDress|will\+Dress|DivineZ)$/.test(d)?d:'')};
// Yu-Gi-Oh! and Buddyfight: a deck's own name says where it is from. One that no tab picks up gets a tab for that arc or series.
const natTab=(d,season)=>{const k=sKey(season);return k.length>3&&sKey(d).includes(k)};
const MOVIE=['Pyramid of Light','3D Bonds Beyond Time','The Dark Side of Dimensions'];
function arcOf(game_,d){
 const s=d.split(' · ');
 if(game_==='buddyfight')return s.length>1&&/^(Hundred|Triple D|X|DDD|Ace)$/.test(s[0])?s[0]:'';
 if(s.includes('ARC-V'))return 'ARC-V';
 if(s[0]==='GX')return 'GX';
 if(s.some(x=>MOVIE.includes(x)))return 'Movies';
 if(s.includes('Pre-World Racing Grand Prix'))return 'Pre-WRGP';
 if(s.includes('World Racing Grand Prix'))return 'WRGP';
 if(s.includes('Mythyrian Numbers War'))return 'Numbers War';
 if(s[0]==='Amateur')return 'Amateur Deck';
 if(/^Memory World/.test(s[0]))return 'Dawn of the Duel';
 if(s[0]==='First season')return 'VRAINS Season 1';
 if(/^(Second|Third) season$/.test(s[0]))return 'Seasons 2 and 3';
 if(/^Friendship Cup/.test(s[0]))return 'Friendship Cup';
 if(/^(Pre-)?Arc League/.test(s[0]))return 'Arc League';
 if(s[0]==='Heartland City')return 'Heartland City';
 return ['Duelist Kingdom','Battle City','Virtual World','Waking the Dragons','Grand Championship','Dawn of the Duel','Dimension World'].includes(s[0])?s[0]:''}
const DTAB={};
const ARCORDER=['Amateur Deck','Duelist Kingdom','Battle City','Virtual World','Waking the Dragons','Grand Championship','Dawn of the Duel','Fortune Cup','Dark Signers','Pre-WRGP','WRGP','Ark Cradle','Barian Invasion','Numbers War','Barian Emperors','Pendulum','Arc League','Friendship Cup','Heartland City','Xyz and Darkness','Society of Light','Dimension World','Season 1','Ace','Hundred','Triple D','X','Movies','GX','ARC-V'];
function addArcTabs(){
 for(const g of ['yugioh','buddyfight']){const A=(typeof ADK!=='undefined'&&ADK[g])||{};
  for(const p of PEOPLE[g].list){if(!p.seasons||!A[p.id])continue;
   const own=p.seasons.map(s=>s.n);
   A[p.id].forEach((d,i)=>{const t=arcOf(g,d[0]);if(!t||own.some(n=>natTab(d[0],n)))return;
    DTAB[g+':'+p.id+':'+i]=t;
    if(p.seasons.some(s=>s.n===t))return;
    const at=ARCORDER.indexOf(t),j=p.seasons.findIndex(s=>ARCORDER.indexOf(s.n)>at);
    p.seasons.splice(j<0?p.seasons.length:j,0,{n:t,...(t==='GX'||t==='ARC-V'?{v:t}:{})})})}}}
// Which of a character's real decks belong to one season tab
function adeckFor(id,season){
 const L=(typeof ADK!=='undefined'&&ADK[game]&&ADK[game][id])||[],out=[];
 L.forEach((d,i)=>{const h=d[0].split(' · ')[0],k=sKey(season);if(ver&&(VERS[game]||{}).eras&&!isV(adver(id,i),ver))return;
  if(game==='vanguard'){const t=vtab(id,i);if(t){if(t===season||VGARC[season]===t)out.push(i);return}}
  if(DTAB[game+':'+id+':'+i]){if(DTAB[game+':'+id+':'+i]===season)out.push(i);return}
  if(game==='vanguard'?h===season||VGARC[season]===h||(season==='G era'&&/^(G |Z$|Stride)/.test(h))||(season==='Later'&&/^(NEXT|Movie)/.test(h)):k.length>3&&sKey(d[0]).includes(k))out.push(i)});
 return out}
const ADNOTE='These are the exact cards each character played. The show never reveals a whole deck, so some lists are short and some are over the usual size.';
async function openAdeck(ref){
 const[id,j]=ref.split(':'),i=+j,g=game,p=PEOPLE[g].list.find(x=>x.id===id),d=ADK[g][id][i];
 try{
  const[A,C]=await Promise.all([getJson(ADX,g,'adecks'),cardText(g)]);
  const groups=A[id][i].map(([n,l])=>[n,l.map(([c,name,w])=>{const s=(C[name]||[[]])[0],f=k=>(s.find(x=>x.startsWith(k))||'').slice(k.length);return[c,name,{...(g==='vanguard'?{g:f('Grade '),p:f('Power ')}:{}),w}]})]);
  openDeck({id:'anime',anime:1,ser:d[4],eps:d[5],name:p.name+': '+deckName(d[0]),tag:d[1]?'Ace: '+d[1]:'From the show',color:(p.x&&p.x.p&&p.x.p[1])||'',note:ADNOTE,groups,ride:g==='vanguard'?ARIDE[id][i]:null})
 }catch(e){const{box}=openOverlay();box.append(el('h2',null,'This deck could not load'),el('p','muted','You may be offline. Try again in a moment.'))}}
// Decks that no season tab already shows
function adeckRest(id,seasons,ok){
 const L=(typeof ADK!=='undefined'&&ADK[game]&&ADK[game][id])||[];if(!L.length)return'';
 const used=new Set((seasons||[]).flatMap(s=>adeckFor(id,s.n))),r=L.map((_,i)=>i).filter(i=>!used.has(i)&&(!ok||ok(i)));if(!r.length)return'';
 const b=r.map(i=>adeckBtn(id,i)),few=b.slice(0,6).join(''),rest=b.slice(6).join('');
 return `<div class="adks">${few}</div>${rest?`<details class="fold"><summary>Show ${b.length-6} more</summary><div class="adks">${rest}</div></details>`:''}`}

/* ---- Page sections: long pages show one part at a time, picked with buttons ---- */
const ONEBY=['Rules','Generations','History','Variants','House Rules','Keywords','Lore','Traps and Gear','Planeswalkers','Matchups','Anime Decks','Decks','Famous Decks','Card types','Colors','Attributes','Worlds','Nations','Gate Cards','Ability Cards'];
const SECM={};
function splitPage(t,l){
 const src=x=>x.g==='Source'||/^(Where|Sources|Symbol sources|Logo sources|About these|Are house rules)/.test(x.t),end=l.filter(src),b=l.filter(x=>!src(x));
 const lessons=b.filter(x=>x.x&&x.x.lv),heads=b.filter(x=>x.x&&x.x.h);
 if(lessons.length>=5)return{top:b.filter(x=>!(x.x&&(x.x.lv||x.x.h))),secs:lessons.map(x=>[x.x.lv+'. '+x.t,[x]]),end,next:1};
 if(heads.length>=2){const top=[],secs=[];b.forEach(x=>{if(x.x&&x.x.h)secs.push([x.t,[x]]);else if(secs.length)secs[secs.length-1][1].push(x);else top.push(x)});return{top,secs,end}}
 if(t==='Clans'){const top=[],m=new Map();b.forEach(x=>{if(!x.g||x.g==='Start here')top.push(x);else{if(!m.has(x.g))m.set(x.g,[]);m.get(x.g).push(x)}});return{top,secs:[...m],end}}
 if(ONEBY.includes(t)&&b.length>=6){const top=b.filter(x=>x.x&&x.x.sec);return{top,secs:b.filter(x=>!top.includes(x)).map(x=>[x.t.replace(/ matchups$/,''),[x]]),end}}
 return null}
function sectioned(t,l,tl){
 const s=tl?null:splitPage(t,l);if(!s)return cards(l,tl);
 const k=game+'/'+t;let j=SECM[k]||0;
 if(pendingCard){const f=s.secs.findIndex(x=>x[1].some(c=>strip(c.t)===pendingCard));if(f>-1)j=f;pendingCard=null}
 if(j>=s.secs.length)j=0;
 const lbl=t==='Learn'?'Pick a lesson':'Pick one to read';
 return `${s.top.length?cards(s.top):''}<div class="psecs" data-k="${k}"><p class="psec-h" id="psec-h">${lbl}</p>${picker(s.secs.map(([n],i)=>`<button type="button" class="stab" data-ps="${i}" aria-pressed="${i===j}">${n}</button>`),j,s.secs[j][0],'psec-b','role="group" aria-labelledby="psec-h"')}${s.secs.map(([n,c],i)=>`<div class="psx" data-sx="${i}"${i===j?'':' hidden'}>${cards(c)}${s.next?`<div class="psec-n">${i?`<button type="button" class="btn" data-ps="${i-1}">‹ ${s.secs[i-1][0]}</button>`:'<span></span>'}${i<s.secs.length-1?`<button type="button" class="primary" data-ps="${i+1}">Next: ${s.secs[i+1][0].replace(/^\d+\. /,'')} ›</button>`:''}</div>`:''}</div>`).join('')}</div>${s.end.length?`<details class="fold src"><summary>Sources</summary>${cards(s.end)}</details>`:''}`}
let pendingCard=null;
// One picker for any long row of choices: tiles on wide screens; on phones, a stepper that opens a list.
function picker(btns,j,label,cls,attrs){
 const many=btns.length>2,n=btns.length;
 return `<div class="pick${many?' many':''}">${many?`<div class="pick-bar"><button type="button" class="pick-step" data-step="-1" aria-label="Previous choice">\u2039</button><button type="button" class="pick-now" aria-expanded="false"><span>${label}</span><small>${j+1} of ${n}</small></button><button type="button" class="pick-step" data-step="1" aria-label="Next choice">\u203a</button></div>`:''}<div class="pick-list ${cls}" ${attrs}>${btns.join('')}</div></div>`}
function paintPick(b){
 const w=b.closest('.pick'),now=w&&w.querySelector('.pick-now');if(!now)return;
 const L=[...w.querySelector('.pick-list').children],i=L.indexOf(b);
 now.querySelector('span').textContent=b.textContent;now.querySelector('small').textContent=(i+1)+' of '+L.length;
 w.classList.remove('open');now.setAttribute('aria-expanded','false')}
function pickSection(b){
 const w=b.closest('.psecs'),j=b.dataset.ps;SECM[w.dataset.k]=+j;
 w.querySelectorAll('.psec-b .stab').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.ps===j)));
 const cur=w.querySelector(`.psec-b [data-ps="${j}"]`);paintPick(cur);
 w.querySelectorAll('.psx').forEach(x=>{x.hidden=x.dataset.sx!==j;if(x.hidden)x.querySelectorAll('iframe').forEach(f=>{const s=f.src;f.src='about:blank';f.src=s.replace('autoplay=1','autoplay=0')})});
 if(!b.classList.contains('stab')){const now=w.querySelector('.pick-now'),t=now&&now.offsetParent?now:cur;t.focus({preventScroll:true});w.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}}
// A card split into small parts (the first-deck guides)
const secCard=x=>`${picker(x.sec.map((s,j)=>`<button type="button" role="tab" class="stab" data-st="${j}" aria-selected="${j==0}">${s[0]}</button>`),0,x.sec[0][0],'gsec','role="tablist"')}${x.sec.map((s,j)=>`<div class="spanel" role="tabpanel" data-sp="${j}"${j?' hidden':''}><p>${s[1]}</p><p>${s[2]}</p>${s[3].length?shotRow(s[3]):''}${s[4].length?`<div class="pdecks">${s[4].map(id=>{const d=(DECKS[game]||[]).find(z=>z.id===id);return d?`<button type="button" class="deck-btn" data-deck="${id}">See the ${d.name} deck ›</button>`:''}).join('')}</div>`:''}</div>`).join('')}${x.tip2?`<p class="tipline"><b>Then:</b> ${x.tip2}</p>`:''}`;

addSeasonTabs();
addArcTabs();
fillStory();
