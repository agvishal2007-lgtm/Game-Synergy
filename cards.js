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
/* Tap a part of the card picture and it explains that part, using this card's own values. */
function partsOf(g,c){
 if(c[3]&&c[3].an)return[];
 const T=c[0]||[],text=c[1]||'',find=re=>T.find(x=>re.test(x)),num=x=>x?x.replace(/^\D+/,''):'',P=[],add=(rect,title,body,round)=>P.push({rect,title,body,round});
 if(g==='vanguard'){
  const gr=find(/^Grade /),n=gr?+num(gr):null,trg=find(/Trigger$/),pw=find(/^Power /),sh=find(/^Shield /),clan=T.filter(x=>!/^(Grade|Power|Shield) |Trigger$/.test(x));
  const GR=['Your starting vanguard is grade 0, and most triggers are too.','It can boost from the back row, and most perfect guards are grade 1.','An early attacker that can intercept from the front row.','A big unit. As your vanguard it makes two drive checks.','Used from the G zone or as a newer top unit. It makes three drive checks.'];
  const SK=['Boost','Boost','Intercept','Twin Drive','Triple Drive'];
  const SKT={Boost:'From the back row, rest it to add its power to the unit in front.',Intercept:'A front row rear-guard that is not being attacked can jump in to guard.','Twin Drive':'As your vanguard, it makes two drive checks when it attacks.','Triple Drive':'As your vanguard, it makes three drive checks.'};
  if(gr)add([1,.6,12,9.6],gr,GR[n]||'');
  if(SK[n])add([1.4,9.9,11.8,6.4],SK[n],SKT[SK[n]]);
  if(sh){add([0,23,10.8,26.6],'Shield '+num(sh),`Throw this card from your hand to guard and it adds ${num(sh)} to the unit being attacked.`);P[P.length-1].turn=-90}
  if(trg){const k=trg.split(' ')[0],W={Critical:'one of your units deals 1 more damage this turn',Draw:'you draw a card',Heal:'you heal 1 damage if you have at least as much damage as your opponent',Stand:'you stand one of your rear-guards again',Front:'your whole front row gets the power',Over:'you remove it from the game, draw a card and give a unit +100 Million'};
   add([78.6,.5,21,15.8],trg,`Found on a drive or damage check, it gives power and ${W[k]||'its bonus'}.`)}
  if(pw)add([1.8,88.9,40.6,7.3],pw,`This unit attacks and defends with ${num(pw)}. An attack hits when the attacker's power is at least the defender's.`);
  add([41.4,88.9,13.4,7.3],'Critical','The damage dealt when this unit hits the vanguard. It is 1 unless something raises it.');
  if(clan.length)add([53,88.9,44.8,7.3],clan.join(', '),'The clan or nation and the race. Many abilities only work with a matching name here.');
  if(text)add(text.length>200?[1.2,62.5,97.4,22]:[1.2,73.4,97.4,10.6],'Ability',text);
 }else if(g==='yugioh'){
  const lv=find(/^Level /),rk=find(/^Rank /),ad=find(/^ATK/),at=T.find(x=>/^(DARK|LIGHT|EARTH|WATER|FIRE|WIND|DIVINE)$/.test(x)),ty=T.find(x=>x.includes('/')&&!/^ATK/.test(x));
  if(at)add([82,4,13,8],at+' attribute','The element of the monster. Some effects only work on certain attributes.');
  if(lv){const n=+num(lv);add([9,12,83,6],lv,n<5?'Normal Summon it with no Tribute.':n<7?'It needs one Tribute to Normal Summon.':'It needs two Tributes to Normal Summon.')}
  if(rk)add([9,12,83,6],rk,`An Xyz monster. Stack monsters of Level ${num(rk)} to Summon it.`);
  if(ty)add([5,74,60,4.5],ty,'The monster type and what kind of card it is.');
  if(ad)add([48,90,49,5.5],ad,'ATK is used when it attacks or sits in attack position. DEF is used in defense position.');
  if(!lv&&!rk&&!ad&&T.some(x=>/Spell|Trap/.test(x))){const k=T.join(' ');add([36,11.5,59,6],k,/Trap/.test(k)?'A Trap card. Set it face down first, then flip it when the moment is right.':'A Spell card. You play it from your hand on your turn.')}
  if(text)add([7,lv||rk?78:76,86,lv||rk?11:16],'Effect',text);
 }else if(g==='buddyfight'){
  const v=k=>find(new RegExp('^'+k+' '));
  const M=[['Size',[7.5,5.5,9,7],'How much of your field it takes up. Your monsters can add up to 3.'],['Defense',[3,23,10,15],'An attack destroys it when the attacking power reaches this number.'],['Critical',[3,38.5,10,9],'The damage it deals to the opponent\'s life when its attack gets through.'],['Power',[3,48,10,12],'How strong its attack is.']];
  if(T.includes('Item')){M[2][1]=[3,32.5,10,7];M[3][1]=[3,40,10,12]}
  for(const [k,r,b] of M)if(v(k))add(r,v(k),b);
  const w=find(/World$/);if(w)add([2,88,32,5.5],w,'The world the card belongs to. It has to fit your flag.');
  if(text)add([14,64,80,20],'Ability',text);
 }else if(g==='magic'){
  const cost=find(/^Cost /),pt=find(/^[\d*X+]+\/[\d*X+]+$/),rest=T.filter(x=>x!==cost&&x!==pt),type=rest[0]||'',rare=rest[1];
  if(!/Land/.test(type))add([66,4.5,29,6],cost?'Mana cost '+cost.slice(5):'Mana cost','What you pay to cast it. A number can be any color, and each symbol needs that color.');
  add([6,56.5,68,5],type,'The type line. It says what the card is and when you can cast it.');
  add([83,56,13,6],rare?rare+' set symbol':'Set symbol','It shows which set the card is from, and its color shows the rarity.');
  if(pt)add([75,89,21,7],'Power and toughness '+pt,'The first number is the damage it deals, the second is the damage it can take.');
  if(text)add([7,63,86,24],'Rules text',text);
 }
 else if(g==='onepiece'){
  const cost=find(/^Cost /),life=find(/^Life /),pw=find(/^Power /),ctr=find(/^Counter /),at=T.find(x=>/^(Slash|Strike|Ranged|Special|Wisdom)$/.test(x)),kind=T[0]||'';
  if(cost)add([3,2.5,11,8],cost,`Rest ${num(cost)} of your active DON!! to play this card.`,true);
  if(pw)add([66,2,21,6.5],pw,'This card attacks and defends with it. An attack wins if its power is equal or higher.');
  if(at)add([87,1.5,11,8],at+' attribute','How the card fights. Some effects look for it.',true);
  if(ctr)add([2,35,6,24],ctr,`Trash this card from your hand while defending to add ${num(ctr)} power for that battle.`);
  if(P.length&&ctr)P[P.length-1].turn=90;
  if(life)add([84,84,11,10],life,`You start with ${num(life)} Life cards.`,true);
  add([25,83.5,50,3.5],kind+' card',{Leader:'Your Leader. It starts face up and stays on the table.',Character:'It goes to your Character area and can attack and block.',Event:'You use it once, then it goes to the trash.',Stage:'It stays beside your Leader. Only 1 at a time.'}[kind]||'');
  add([12,87.3,75,5],'Name','The card\'s name. Your deck may hold up to 4 cards with the same card number.');
  add([20,92.5,60,4],'Type: '+(T[T.length-2]||''),'The group the card belongs to. Other cards often ask for it.');
  add([3,90,10,8],'Color','Red. Your deck may only use your Leader\'s colors.',true);
  if(text)add([5,61,90,21],'Card text',text);
 }else if(g==='bakugan'){
  // Bakugan cards come in several layouts, so one box covers the whole column of G-Power numbers.
  const G=['Pyrus','Aquos','Subterra','Haos','Darkus','Ventus'].map(a=>find(new RegExp('^'+a+' '))).filter(Boolean);
  if(G.length)add([2,3,19,69],'G-Power by attribute','Find your Bakugan\'s attribute. It gets that many extra G-Power.\n'+G.join('\n'));
  if(text)add([4,71,92,22],'Ability',text);
 }else if(g==='uno'){
  const v=T.join(' · ');
  add([3,3,32,22],'Corner mark',v+'. The small mark in the corner shows the card while you hold a fan of cards.');
  add([18,28,64,44],'Center',text||v);
 }
 return P;
}
/* The explorer asks for the biggest picture there is (sharp.js for wiki art, Scryfall for Magic). */
async function sharpPic(g,c,im){
 if(g!=='magic')return sharpen(im,0);
 const u=((c[3]||{}).u||'').replace('/normal/','/png/').replace('.jpg','.png');if(!u)return 0;
 const big=new Image();big.src=u;try{await big.decode()}catch(e){return 0}
 im.src=u;return big.naturalWidth;
}
/* A close-up of one part of the card: cut out, turned upright if it is printed sideways, and sharpened. */
async function closeUp(cv,pic,[x,y,w,h],turn){
 let im=new Image();im.crossOrigin='anonymous';im.referrerPolicy='no-referrer';
 im.src=/^https?:/.test(pic.src)&&!pic.src.startsWith(location.origin)?pic.src+(pic.src.includes('?')?'&':'?')+'cu=1':pic.src;
 try{await im.decode()}catch(e){im=pic}
 const sw=w*im.naturalWidth/100,sh=h*im.naturalHeight/100,side=turn%180!==0,ow=side?sh:sw,oh=side?sw:sh;
 // Never blown up past the detail the picture holds, so small symbols stay clean.
 let H=Math.min(110,Math.max(side?42:50,oh*.95)),W=H*ow/oh;if(W>300){W=300;H=W*oh/ow}
 const k=W*Math.min(3,window.devicePixelRatio||2)/ow;cv.width=Math.round(ow*k);cv.height=Math.round(oh*k);cv.style.width=Math.round(W)+'px';
 const q=cv.getContext('2d',{willReadFrequently:true});q.imageSmoothingQuality='high';
 q.translate(cv.width/2,cv.height/2);q.rotate(turn*Math.PI/180);
 q.drawImage(im,x*im.naturalWidth/100,y*im.naturalHeight/100,sw,sh,-sw*k/2,-sh*k/2,sw*k,sh*k);
 try{ // unsharp mask: firms up edges and lettering
  const D=q.getImageData(0,0,cv.width,cv.height),a=D.data,o=a.slice(),R=cv.width*4,s=Math.max(2,Math.round(k*.6))*4,v=s/4*R,A=.32;
  for(let i=v;i<a.length-v;i+=4)for(let j=0;j<3;j++){const n=i+j;a[n]=o[n]+A*(4*o[n]-o[n-s]-o[n+s]-o[n-v]-o[n+v])/1.6}
  q.putImageData(D,0,0)}catch(e){}
}
function cardSpots(art,g,c,n,opt){
 const P=partsOf(g,c),im=art.querySelector('img')||art.querySelector('.ucard');if(g==='buddyfight')P.forEach(p=>{if(/^(Power|Defense) /.test(p.title))p.turn=90});if(!P.length||!im)return false;
 const wrap=el('span','cv-wrap'),why=el('div','cv-why');why.setAttribute('aria-live','polite');why.hidden=true;
 // With nothing picked: how to explore, plus the card's own words when no part holds them.
 const tip=()=>{const L=[el('p','muted','Pick a part below, or tap it on the card.')];
  if(!P.some(p=>/^(Ability|Effect|Rules text)$/.test(p.title))){if(c[1])L.push(symbolize(abilityView(c[1],g),g));else L.push(el('p','muted','No ability. It is all about its stats.'))}
  why.replaceChildren(...L)};
 tip();wrap.classList.add('explore');why.hidden=false;art.closest('.cardv').classList.add('full');
 const zoom=el('span','cv-zoom');im.replaceWith(wrap);wrap.append(zoom);zoom.append(im);
 // The card itself is never marked up: picking a part shows a close-up of just that piece below it.
 const chips=el('div','cv-chips');
 let at=-1;
 const pick=(k,quiet)=>{at=k===at?-1:k;const p=P[at];
  [...chips.children].forEach((c,j)=>c.setAttribute('aria-pressed',String(j===at)));
  if(!p&&EX[at-P.length]){why.replaceChildren(EX[at-P.length][1]());if(!quiet)why.scrollIntoView({behavior:'smooth',block:'nearest'});return}
  if(!p){tip();return}
  why.replaceChildren(panel(p));if(!quiet)why.scrollIntoView({behavior:'smooth',block:'nearest'})};
 // Flavor text has its own button, so story words are never mistaken for rules or key terms.
 const flavor=()=>{const d=el('div','cv-panel cv-story'),body=el('div','cv-body');d.style.setProperty('--k','#7c3aed');
  body.append(el('blockquote','cv-quote',c[2]),el('p','muted','Story words printed on the card. They do nothing in a game.'));d.append(body);return d};
 const kindOf=p=>{const t=p.title;
  if(/Trigger$/.test(t))return['Trigger',{Critical:'#c026d3',Draw:'#e11d48',Heal:'#16a34a',Stand:'#0891b2',Front:'#db2777',Over:'#7c3aed'}[t.split(' ')[0]]||'#e11d48'];
  for(const[re,k,col]of[[/^Grade /,'Grade','#8e44d6'],[/^(Boost|Intercept|Twin Drive|Triple Drive)$/,'Skill','#0d9488'],[/^Shield /,'Guard','#15803d'],[/^(Power|ATK|G-Power)/,'Attack','#dc2626'],[/^Critical/,'Damage','#db2777'],[/^Defense /,'Guard','#15803d'],
   [/^(Level|Rank|Size) /,p.title.split(' ')[0],'#8e44d6'],[/attribute$/,'Element','#0d9488'],[/^(Mana cost|Cost)/,'Cost','#0891b2'],[/set symbol$/,'Set','#64748b'],[/^(Ability|Effect|Rules text)$/,'','#7c3aed']])if(re.test(t))return[k,col];
  const clan=typeof CLANC!=='undefined'&&CLANC[t.split(', ')[0]];return clan?['Clan and race',clan]:['On this card','#e0245e']};
 // A few words after the name, only where the name alone doesn't say what it is.
 const note=t=>(([[/^(Ability|Effect|Rules text)$/,'what the card does'],[/^Critical( \d+)?$/,'damage it deals'],[/^Defense /,'power needed to destroy it'],
  [/^ATK /,'attack and defense'],[/^Mana cost/,'what you pay to play it']].find(([re])=>re.test(t))||[])[1])||(typeof CLANC!=='undefined'&&CLANC[t.split(', ')[0]]?'clan and race':'');
 // How the number is actually used, with an example made from this card's own value.
 const how=t=>{const n=+((t.match(/\d+/)||[])[0]||0),num=x=>String(x);
  if(g==='vanguard'){
   if(t==='Boost')return[['When you can','It must be standing in the back row, directly behind the unit that attacks.'],['What it costs','Rest it, turning it sideways. It stands again on your next turn.']];
   if(t==='Intercept')return[['When you can','It must be in the front row, and not the unit being attacked.'],['What happens','It moves to the guardian circle and adds its shield, then goes to the drop zone.']];
   if(/Drive$/.test(t))return[['When you check','Each time your vanguard attacks, after your opponent has guarded.'],['What you keep','Every checked card goes to your hand, and any trigger works at once.']];
   if(/^Critical/.test(t))return[['When it matters','Only when this unit hits a vanguard.'],['Raising it','A Critical trigger adds 1, so one hit can deal two damage.']];
   if(/ Trigger$/.test(t))return[['How you get it','You turn it over during a drive check or a damage check.'],['Deck limit','A deck holds 16 triggers.']];
   if(/^Grade /.test(t))return[['What grade is','The size of a unit, from 0 up. Bigger grades are stronger but come out later.'],
    ['Riding','On your turn you may put one vanguard on top of the last, usually one grade higher: 0, then 1, 2 and 3.'],
    ['Calling','You can only call rear-guards of your vanguard\u2019s grade or lower.'],
    ['Skill by grade','Grades 0 and 1 boost, grade 2 intercepts, grade 3 has Twin Drive, and G units have Triple Drive.'],
    ['A grade '+n+' card',n===0?'You start the game with one as your first vanguard, and most triggers are this grade.':n===1?'Your first ride. It can sit in the back row and boost.':n===2?'Your second ride. In the front row it can intercept an attack.':'Your main attacker. As vanguard it checks more cards when it attacks.']];
   if(/^Shield /.test(t)&&n)return[['How guarding works','When your unit is attacked, throw cards from your hand onto the guardian circle. Each adds its shield to your unit\u2019s power.'],
    ['Does the attack hit?','It hits if the attacker\u2019s power is equal to or higher than your total.'],
    ['Example',{sum:`10000 + ${n} = ${10000+n}`,lead:'Your 10000 vanguard, guarded with this card:',end:[[`${10000+n-2000} attack`,'misses'],[`${10000+n} attack`,'hits']]}]];
   if(/^Power /.test(t)&&n)return[['Attacking',`It hits a unit with ${num(n)} power or less, counting any shields added to it.`],['With a boost','A unit behind it can add its own power to the attack.']]}
  if(g==='yugioh'&&/^ATK /.test(t))return[['Against Attack Position','Higher ATK wins. The loser is destroyed and its owner takes the difference.'],['Against Defense Position','Your ATK must be higher than its DEF to destroy it. If it is lower, you take the difference.']];
  if(g==='buddyfight'&&/^(Defense|Power) /.test(t))return[['Who gets destroyed','A monster is destroyed if the attack\u2019s power is equal to or higher than its defense.'],['Attacking together','In a link attack the attackers add their power.']];
  if(g==='magic'&&/^Power and toughness/.test(t))return[['In a fight','Each creature deals damage equal to its power. One is destroyed if it takes damage equal to its toughness or more.']];
  return[]};
 // The fuller explanation stays folded until someone asks for it.
 const explain=body=>{const d=el('details','fold cv-explain');d.append(el('summary',null,'How it works'),body);return d};
 const panel=p=>{const[,col]=kindOf(p),d=el('div','cv-panel'),head=el('div','cv-head2');d.style.setProperty('--k',col);if(/^(Ability|Effect|Rules text)$/.test(p.title))d.classList.add('cv-abil');
  const pic=wrap.querySelector('img'),[x,y,w,h0]=p.rect,h=h0||w*(pic?pic.naturalWidth/pic.naturalHeight:.69);
  if(pic&&!/^(Ability|Effect|Rules text)$/.test(p.title)){const view=el('div','cv-view'),cv=el('canvas','cv-cut');view.append(cv);d.append(view);closeUp(cv,pic,[x,y,w,h],p.turn||0)}
  const t=el('span','cv-name');t.append(el('b',null,p.title));const nt=note(p.title);if(nt)t.append(el('em',null,nt.charAt(0).toUpperCase()+nt.slice(1)));head.append(t);
  const body=el('div','cv-body');body.append(...say(p));d.prepend(head);d.append(body);return d};
 // The same words as the panel beside the card, so nothing is explained two different ways.
 const say=p=>{
  if(g!=='uno'&&c[1]&&['Ability','Effect','Rules text','Ability'].includes(p.title)){return[symbolize(abilityView(c[1],g),g)]}
  const L=c[0]||[],own=L.filter(s=>p.title===s||p.title.split(', ').includes(s)).map(s=>explainStat(g,s,L)[2]).filter(Boolean);
  const out=own.length?own.map(t=>el('p',null,t)):[el('p',null,p.body)];
  if(g==='vanguard'&&/Trigger$|Drive$/.test(p.title)){const dl=el('dl','cv-checks'),row=(k,w)=>{const r=el('div');r.append(el('dt',null,k),el('dd',null,w));dl.append(r)};
   row('Drive check','When your vanguard attacks, turn over the top card of your deck. If it is a trigger you get its bonus. The card then goes to your hand.');
   if(/Trigger$/.test(p.title))row('Damage check','When you take damage, turn over the top card of your deck. A trigger works here too. The card then goes to your damage zone.');
   out.push(dl)}
  const more_=how(p.title);if(more_.length){const dl=el('dl','cv-checks');more_.forEach(([k,w])=>{const r=el('div');r.append(el('dt',null,k));const dd=el('dd');
    if(typeof w==='string')dd.textContent=w;else{r.className='cv-ex';dd.append(el('p',null,w.lead),el('strong','cv-sum',w.sum));w.end.forEach(([x,y])=>{const q=el('p','cv-end '+y);q.append(el('span',null,x),el('b',null,y));dd.append(q)})}
    r.append(dd);dl.append(r)});out.push(dl)}
  // Everything in "How it works" is one list of titled sections under this part's own diagram.
  const list=el('dl','cv-checks'),add=(k,w)=>{const r=el('div');r.append(el('dt',null,k),el('dd',null,w));list.append(r)};
  const clanName=g==='vanguard'&&typeof CLANC!=='undefined'&&CLANC[p.title.split(', ')[0]]?p.title.split(', ')[0]:'';
  if(clanName){
   const race=p.title.split(', ').slice(1).join(', '),card=Object.values(GAMES.vanguard.tabs).flat().find(x=>x&&x.t===clanName),
    plays=card?String(card.d||'').replace(/<[^>]+>/g,'').split(/(?<=[.!?])\s/).slice(0,2).join(' '):'';
   add(`Clan: ${clanName}`,'The clan is the card\u2019s team. You can mix clans, but most decks stick to one, because many abilities only work with cards of their own clan.'+(plays?' '+plays:''));
   // The clan page's own lines: what it specialises in, what it is good at and where it struggles.
   ((card&&card.l)||[]).forEach(line=>{const m=String(line).replace(/<[^>]+>/g,'').match(/^(Specialty|Good at|Not so good at):\s*(.+)$/);if(m)add(m[1]==='Specialty'?`${clanName}'s specialty`:m[1],m[2].charAt(0).toUpperCase()+m[2].slice(1))});
   if(race){const why=(explainStat(g,race,c[0])||[])[2]||'';add(`Race: ${race}`,'The race is what kind of being the unit is. '+why)}
   add('Telling them apart','On the card, the clan is the upper, bigger name and the race is the smaller word under it. Build your deck by clan. Race only matters when an ability names it.')}
  else out.filter(x=>x.tagName==='P').forEach((x,i)=>add(i?'Also':'What it is',x.textContent));
  const all=el('div'),pic=partVisual(g,p.title,c[0]);if(pic)all.append(pic);all.append(list);
  return[explain(all)]};
 // Every word worth looking up on this card, once each.
 const cardTerms=()=>{const wants=title=>{
 return ((g==='vanguard'?[[/^Boost$/,['Rest']],[/^Intercept$/,['Drop zone']],[/Drive$/,['Drive check']],[/ Trigger$/,['Drive check','Damage check']],[/^Critical/,['Damage zone']]]
   :g==='yugioh'?[[/^(Level|Rank) /,['Tribute','Tuner']]]:g==='magic'?[[/^Mana cost/,['Mana','Land']]]:g==='buddyfight'?[[/^Critical /,['Impact']]]:[]).concat(g==='vanguard'?[[/^Shield /,['Guard','Shield']]]:[]).find(([re])=>re.test(title))||[])[1]||[];};
 const linked={Guard:'The action: you block an attack by throwing cards from your hand.',Shield:'The number: what each of those cards adds to your unit while it guards.'};
  const L=g!=='uno'&&c[1]?(WORDS[g]||[]).filter(([re])=>re.test(c[1])).map(([,k,w])=>[k,w]):[];
  P.forEach(p=>wants(p.title).forEach(k=>{const f=g==='vanguard'&&linked[k]?[k,linked[k]]:allWords(g).find(x=>x[0]===k);if(f)L.push(f)}));
  return L.filter(([k],i)=>specialWord(g,k)&&L.findIndex(x=>x[0]===k)===i)};
 // What each word does on this very card: when the ability works, and when its cost is paid.
 const onCard=()=>{const lines=g==='vanguard'&&c[1]?ruleLines(c[1],g).map(p=>p.match(VRULE)).filter(Boolean):[];
  const lead={AUTO:'It starts by itself at that moment, because AUTO means it happens on its own when its moment comes.',ACT:'You decide when to use it, because ACT means you start it yourself in your main phase.',CONT:'It stays that way, because CONT means always on while the unit is in that place.'};
  const circles=t=>t.replace(/\(VC\/RC\)/g,'the vanguard or a rear-guard circle').replace(/\(VC\)/g,'the vanguard circle').replace(/\(RC\)/g,'a rear-guard circle').replace(/\(GC\)/g,'the guardian circle');
  const read=m=>{const[cost,rest]=cutCost(m[6]),text=circles(airy(rest||''));return{raw:airy(rest||''),kind:m[2],where:(m[3]||'').split('/').filter(Boolean).map(x=>CIR[x]||x).join(' or ').toLowerCase(),once:!!m[4],cost:airy(cost),text,when:((text.match(/^(?:At [^,]+|When [^,]+|If [^,]+|During [^,]+)/i)||[])[0]||'')}};
  const A=lines.map(read);
  const kinds=A.map(a=>[a.kind,lead[a.kind],[a.where?`Works from the ${a.where}.`:'',a.once?'Only once each turn.':'',a.text,a.cost?`The cost is ${a.cost}.`:''].filter(Boolean).join(' ')]);
  const rest=cardTerms().map(([k,w])=>{const hit=(WORDS[g]||[]).find(x=>x[1]===k),re=hit?hit[0]:new RegExp(k.replace(/[^a-z0-9 ]/gi,'.'),'i');
   if(g==='vanguard'){const a=A.find(x=>re.test(x.cost))||A.find(x=>re.test(x.text));if(a)return[k,w,re.test(a.cost)?`On this card you pay it to use the ${a.kind} ability${a.when?', '+a.when.charAt(0).toLowerCase()+a.when.slice(1):''}.`:`Part of the ${a.kind} ability: ${a.text}`]}
   const line=c[1]?airy(c[1]).split(/(?<=[.!])\s+|\n+/).find(x=>re.test(x)):'';return[k,w,line||'']});
  // Skills and triggers are printed as symbols, not written in the ability, so they come from the card's parts.
  const SKILL={Boost:['You can do this because Boost is a skill that adds this unit\u2019s power to the attack in front of it.','From the back row, when the unit directly in front attacks. Rest this card and its power is added for that battle.'],
   Intercept:['You can do this because Intercept is a skill that lets this unit jump in to guard.','From the front row, when another of your units is attacked. It adds its shield, then goes to the drop zone.'],
   'Twin Drive':['You get this because Twin Drive means two drive checks instead of one.','Each time this card attacks as your vanguard.'],'Triple Drive':['You get this because Triple Drive means three drive checks.','Each time this card attacks as your vanguard.']};
  const skills=g!=='vanguard'?[]:P.map(p=>SKILL[p.title]?[p.title,...SKILL[p.title]]:/ Trigger$/.test(p.title)?[p.title,p.body,'When this card is turned over in a drive check or a damage check.']:null).filter(Boolean);
  // The other games print their ability types in the wording itself.
  const types=[],add=(k,w,x)=>types.push([k,w,x]),facts=(c[0]||[]).join(' ');
  if(c[1]&&g==='magic')c[1].split('\n').forEach(x=>{const t=x.trim();if(!t||/^\(.*\)$/.test(t))return;
   if(/^(When|Whenever|At )/.test(t))add('Triggered ability','Happens by itself when its moment comes.',t);
   else if(/^[^."]*(\{[^}]+\}|Sacrifice|Discard|Pay|[+\u2212-]\d)[^."]*:/.test(t))add('Activated ability','You choose when to use it. Pay what comes before the colon to get what comes after.',t);
   else if(/Creature|Enchantment|Artifact|Land/.test(facts)&&/\b(get|gets|have|has|can't|cost)\b/.test(t))add('Static ability','Always on while the card is on the battlefield.',t)});
  if(c[1]&&g==='yugioh'&&!/Spell|Trap/.test(facts))(c[1].match(/[^.]+\.(?:")?/g)||[]).forEach(x=>{const t=x.trim();
   if(/^(When|If) [^:]*:/.test(t))add('Trigger Effect','Happens when its moment comes.',t);
   else if(/^Once per turn[^:;]*:|^You can [^.]*;/.test(t)&&!/Quick Effect/.test(t))add('Ignition Effect','You choose to use it during your Main Phase.',t)});
  if(c[1]&&g==='buddyfight')c[1].split('\n').forEach(x=>{const t=x.replace(/^[\s\u25a0\u2022·]+/,'').trim();
   if(/\[?\bAct\b\]?/.test(t.slice(0,12)))add('Act ability','You choose when to use it.',t);
   else if(/^(When|Whenever|At )/.test(t))add('Triggered ability','Happens when its moment comes.',t)});
  return[...skills,...kinds,...types,...rest]};
 const keys=T=>{const d=el('div','cv-panel'),o=el('dl','cv-keys');d.style.setProperty('--k','#7c3aed');T.forEach(([k,w,here])=>{const r=el('div');const dd=el('dd'),sy=symRow(g,k);if(sy)dd.append(sy);
  if(here){const why=/^(Because|It |You )/.test(w)?w:`Because ${k} means: ${w.charAt(0).toLowerCase()+w.slice(1)}`;dd.append(symbolize(el('p','cv-here',here),g),el('p','cv-why-line',why))}else dd.append(w);r.append(el('dt',null,k),dd);o.append(r)});d.append(o);return d};
 const terms=onCard(),EX=[...(c[2]?[['Flavor text',flavor]]:[]),...(terms.length?[['Key terms',()=>keys(terms)]]:[])];
 P.forEach((p,k)=>{
  const b=el('button','cv-spot');b.type='button';b.setAttribute('aria-label','What is this: '+p.title);
  const[x,y,w,h]=p.rect;Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%'},p.round?{aspectRatio:'1'}:{height:h+'%'});
  b.addEventListener('click',()=>pick(k));zoom.append(b);
  const c=el('button','cv-chip',p.title);c.type='button';c.setAttribute('aria-pressed','false');c.addEventListener('click',()=>pick(k));chips.append(c);
 });
 EX.forEach(([name],k)=>{const b=el('button','cv-chip',name);b.type='button';b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>pick(P.length+k));chips.append(b)});
 art.append(chips,why,...((opt&&opt.extra)||[]));
 // What the card does is shown first; every other part is one tap away.
 const first=P.findIndex(p=>/^(Ability|Effect|Rules text)$/.test(p.title));
 const start=()=>{if(at<0&&first>=0&&wrap.isConnected)pick(first,true)};
 if(im.tagName!=='IMG')start();else{im.decode().then(start,()=>{});sharpPic(g,c,im).then(ok=>{if(ok&&at>=0){const k=at;at=-1;pick(k,true)}},()=>{})}
 im.addEventListener('error',()=>{chips.remove();why.remove();art.closest('.cardv')?.classList.remove('full');opt&&opt.fail&&opt.fail()});
 return true}
// The month each Vanguard card came out, so every card can show it.
let VGREL=null,VGRELM={};const vgRel=()=>VGREL||(VGREL=fetch(iv('cards/vg-released.json')).then(r=>r.json()).then(m=>VGRELM=m).catch(()=>({})));
function openCard(name,list,opt){
 const g=(opt&&opt.g)||game,L=(list&&list.length?list:[name]).filter((x,i,a)=>a.indexOf(x)===i);let i=Math.max(0,L.indexOf(name));
 const{box}=openOverlay();box.classList.add('cardv');box.setAttribute('aria-label','Card');
 const art=el('div','cv-art'),txt=el('div','cv-text');txt.setAttribute('aria-live','polite');box.append(art,txt);
 let nav=null;
 if(L.length>1){nav=el('div','cv-nav');const mk=(t,d,lbl)=>{const b=el('button','btn',t);b.type='button';b.setAttribute('aria-label',lbl);b.addEventListener('click',()=>{i=(i+d+L.length)%L.length;show()});return b};
  const c=el('span','muted');nav.append(mk('‹ Previous',-1,'Previous card'),c,mk('Next ›',1,'Next card'));nav.c=c;box.append(nav);
  box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();i=(i+(e.key==='ArrowLeft'?-1:1)+L.length)%L.length;show()}})}
 const load=g==='uno'?Promise.resolve(null):g==='vanguard'?Promise.all([cardText(g),vgRel()]).then(x=>x[0]):cardText(g);
 function show(){
  const n=L[i],cur=n,meta=opt&&opt.meta&&opt.meta[n];if(nav)nav.c.textContent=(i+1)+' of '+L.length;
  box.scrollTop=0;box.classList.remove('full');art.replaceChildren();txt.replaceChildren(el('h2',null,n));
  if(g==='uno')art.innerHTML=unoCard(n);
  const pic=u=>{if(!u||art.querySelector('img'))return;const im=el('img');im.alt='';im.src=u;im.addEventListener('error',()=>{im.remove();art.replaceChildren(el('div','cv-none',n))});art.append(im)};
  if(g!=='uno')pic(shotSrc(g,n));
  load.then(C=>{
   if(L[i]!==cur)return;const c=g==='uno'?unoInfo(n):C[n];
   if(!c){if(!art.firstChild)art.append(el('div','cv-none',n));txt.append(el('p','muted','No text is saved for this card yet.'));return}
   const x=c[3]||{};if(g==='magic')pic(x.u);if(!art.firstChild)art.append(el('div','cv-none',n));
   const facts=()=>{const L=[];if(meta&&meta.c)L.push(el('p','dv-copies','×'+meta.c+' in this deck'));const w=meta&&meta.w,rel=g==='vanguard'&&(typeof w==='string'&&w||VGRELM[n]);if(opt&&opt.anime&&Array.isArray(w))L.push(epBox(w,opt.ser,g));else if(!rel&&opt&&opt.anime)L.push(epBox(w,opt.ser,g));
    if(rel)L.push(epBox(rel));
    if(meta&&meta.n){const q=Object.assign(el('p','cv-short'),{innerHTML:'<b>In short:</b> '});q.append(meta.n);L.push(q)}return L};
   const after=()=>{const L=[];if(g==='uno')L.push(statRows(g,c[0]));if(c[2])L.push(el('h3','cv-flavor-h','Flavor text'),el('p','cv-flavor',c[2]));if(x.an)L.push(el('p','muted','This card was only in the anime or manga, so there is no real card to buy.'));return L};
   const written=()=>{txt.append(...facts(),statRows(g,c[0]),el('h3',null,'Ability'));
    if(c[1]){txt.append(symbolize(ruleText(c[1],g),g));const wl=wordList(g,c[1]);if(wl)txt.append(wl)}else txt.append(el('p','muted','No ability. It is all about its stats.'));txt.append(...after())};
   if(!cardSpots(art,g,c,cur,{extra:after().filter(x=>!x.className.startsWith('cv-flavor')),fail:written})){written();return}
   const top=el('div','cv-top');top.append(el('h2',null,n),...facts());art.prepend(top);
  }).catch(()=>{if(L[i]===cur)txt.append(el('p','muted','The card text could not load. You may be offline.'))})}
 show()}

/* ---- The real decks from the show ---- */
// Vanguard only: the four cards you ride in order, grade 0 up to grade 3. No other game here has a ride deck.
const rideOf=(g,d)=>g!=='vanguard'?null:d.anime?d.ride:typeof DRIDE!=='undefined'&&DRIDE[d.id]?[...DRIDE[d.id],2]:null;
const RIDEN=['We picked one card per grade from this deck. In the show, the ride changes from fight to fight.','This is the ride deck from the show.','Ride these in order: start on grade 0 and go up one grade each turn.'];
function rideStrip(line,opt){
 const c=line.slice(0,4),w=el('section','ride');w.append(el('h3',null,'Ride line'));const o=el('ol','ride-l');
 c.forEach((n,i)=>{if(!n)return;const li=el('li'),b=el('button','ride-c');b.type='button';b.setAttribute('aria-label','Grade '+i+': '+n+'. Open the card');
  const im=el('img');im.alt='';im.src=vgImg(n);im.addEventListener('error',()=>im.remove());b.append(im,el('b',null,'Grade '+i),el('span',null,n));if(!opt||opt.g==='vanguard'){const e=el('span','ct-e out');e.dataset.rel=n;const m=opt&&opt.meta&&opt.meta[n];if(m&&typeof m.w==='string')e.dataset.w=m.w;b.append(e)}b.addEventListener('click',()=>openCard(n,c.filter(Boolean),opt||{g:'vanguard'}));li.append(b);o.append(li)});
 w.append(o);return w}
/* Deck boxes: the real boxes Bushiroad made, by the card or character on them, and each clan's colour. */
const BOXC={"Kai and Thunder Break Dragon Deck Box":"kai-and-thunder-break-dragon-deck-box","Aichi and Garmore Deck Box":"aichi-and-garmore-deck-box","Season 1 Characters Deck Box":"season-1-characters-deck-box","Ren and Phantom Blaster Overlord Deck Box":"ren-and-phantom-blaster-overlord-deck-box","Aichi and Majesty Lord Blaster Deck Box":"aichi-and-majesty-lord-blaster-deck-box","Blue Vanguard Log Deck Box":"blue-vanguard-log-deck-box","Kai and Dragonic Overlord the End Deck Box":"kai-and-dragonic-overlord-the-end-deck-box","Taiyou Asukawa":"taiyou-asukawa","Cheer Girl, Adalaide":"cheer-girl-adalaide","Steam Maiden, Uluru":"steam-maiden-uluru","Black Shiver, Gavrail":"black-shiver-gavrail","Blade Wing Reijy":"blade-wing-reijy","Cosmetic Snowfall, Shirayuki":"cosmetic-snowfall-shirayuki","Unrivaled Blade Rogue, Cyclomatooth":"unrivaled-blade-rogue-cyclomatooth","Crayon Tiger":"crayon-tiger","Stealth Fiend, Zashikihime":"stealth-fiend-zashikihime","Ultimate Beast Deity, Ethics Buster Catastrophe":"ultimate-beast-deity-ethics-buster-catastrophe","Rain Element, Madew":"rain-element-madew","Ravenous Dragon, Gigarex":"ravenous-dragon-gigarex","Darkness Maiden, Macha":"darkness-maiden-macha","Scarlet Witch, CoCo":"scarlet-witch-coco","Golden Holy Sword, Gurguit":"golden-holy-sword-gurguit","Masked Phantom, Harri":"masked-phantom-harri","Vampire Princess of Starlight, Nightrose":"vampire-princess-of-starlight-nightrose","Silver Thorn Dragon Tamer, Luquier":"silver-thorn-dragon-tamer-luquier","Kazumi Onimaru":"kazumi-onimaru","Perfect Performance, Ange":"perfect-performance-ange","Chouchou Debut Stage, Tirua":"chouchou-debut-stage-tirua","Fantastic Passion☆, Pacifica":"fantastic-passion-pacifica","Duo Temptation, Reit":"duo-temptation-reit","Legendary Idol, Riviere":"legendary-idol-riviere","Chouchou Headliner, Lapria":"chouchou-headliner-lapria","Love Collect, Eleanor":"love-collect-eleanor","Kouji Ibuki & Messiah":"kouji-ibuki-messiah","Noa Hoshizaki & Chaos Breaker":"noa-hoshizaki-chaos-breaker","Rin Hashima":"rin-hashima","Blaster Blade":"blaster-blade","Dragonic Overlord":"dragonic-overlord","Marine General of the Restless Tides, Algos":"marine-general-of-the-restless-tides-algos","Blaster Dark":"blaster-dark","Aichi and Kai Mini-Vanguard Deck Box":"aichi-and-kai-mini-vanguard-deck-box","Starter Set Blue Deck Box":"starter-set-blue-deck-box","Starter Set Red Deck Box":"starter-set-red-deck-box","Starter Set Blue 2012 Deck Box":"starter-set-blue-2012-deck-box","Starter Set Red 2012 Deck Box":"starter-set-red-2012-deck-box","Starter Set: Liberator of the Sanctuary Deck Box":"starter-set-liberator-of-the-sanctuary-deck-box","Starter Set: Purgatory Revenger Deck Box":"starter-set-purgatory-revenger-deck-box","Starter Set: Star-vader Invasion Deck Box":"starter-set-star-vader-invasion-deck-box","Starter Set: Dimensional Brave Kaiser Deck Box":"starter-set-dimensional-brave-kaiser-deck-box","BT10 Sneak Peek Deck Box: Dragonic Descendent":"bt10-sneak-peek-deck-box-dragonic-descendent","Goddess of the Full Moon, Tsukuyomi":"goddess-of-the-full-moon-tsukuyomi","Blazing Lion, Platina Ezel":"blazing-lion-platina-ezel","Solidify Celestial, Zerachiel":"solidify-celestial-zerachiel","Eradicator, Sweep Command Dragon":"eradicator-sweep-command-dragon","Blue Flight Dragon, Trans-core Dragon":"blue-flight-dragon-trans-core-dragon","Armor Break Dragon":"armor-break-dragon","Ren and Spectral Duke Dragon Deck Box":"ren-and-spectral-duke-dragon-deck-box","Cardfight!! Vanguard World Championship 2012":"cardfight-vanguard-world-championship-2012","Bermuda Triangle Deck Box":"bermuda-triangle-deck-box","Tear Knight, Theo Deck Box":"tear-knight-theo-deck-box","Aichi and Kai Deck Box":"aichi-and-kai-deck-box","Aichi Deck Box With Clear Back":"aichi-deck-box-with-clear-back","Kai Deck Box With Clear Back":"kai-deck-box-with-clear-back","Aichi Promo Deck Box":"aichi-promo-deck-box","Kai Promo Deck Box":"kai-promo-deck-box","Goddess of Good Luck, Fortuna":"goddess-of-good-luck-fortuna-japan","Dauntless Drive Dragon":"dauntless-drive-dragon-japan","Hellfire Seal Dragon, Blockade Inferno":"hellfire-seal-dragon-blockade-inferno-japan","Last Card, Revonn":"last-card-revonn-japan","Starter Set: Seeker of Hope":"starter-set-seeker-of-hope","Starter Set: Brawler of Friendship":"starter-set-brawler-of-friendship","Starter Set: Divine Judgment of the Bluish Flames":"starter-set-divine-judgment-of-the-bluish-flames","Starter Set: Will of the Locked Dragon":"starter-set-will-of-the-locked-dragon","G Starter Set: Awakening of the Interdimensional Dragon":"g-starter-set-awakening-of-the-interdimensional-dragon","G Starter Set: Divine Swordsman of the Shiny Star":"g-starter-set-divine-swordsman-of-the-shiny-star","G Starter Set: Flower Maiden of Purity":"g-starter-set-flower-maiden-of-purity","G Starter Set: Blue Cavalry of the Divine Marine Spirits":"g-starter-set-blue-cavalry-of-the-divine-marine-spirits","Duo Everlasting, Reit":"duo-everlasting-reit","Ultra Pro Vanguard Logo Deck Box":"ultra-pro-vanguard-logo-deck-box","Team League Tournament 2013":"team-league-tournament-2013","Magazine Promo Kai and Star-vader, Chaos Breaker Dragon Deck Box":"magazine-promo-kai-and-star-vader-chaos-breaker-dragon-deck-box","Bushiroad Championship Series 2018 Premium":"bushiroad-championship-series-2018-premium","Bushiroad Championship Series 2018 Standard":"bushiroad-championship-series-2018-standard","Majesty Lord Blaster":"aichi-and-majesty-lord-blaster-deck-box","Fang of Light, Garmore":"aichi-and-garmore-deck-box","Dragonic Overlord the End":"kai-and-dragonic-overlord-the-end-deck-box","Dragonic Kaiser Vermillion":"kai-and-thunder-break-dragon-deck-box","Thunder Break Dragon":"kai-and-thunder-break-dragon-deck-box","Phantom Blaster Overlord":"ren-and-phantom-blaster-overlord-deck-box","Spectral Duke Dragon":"ren-and-spectral-duke-dragon-deck-box","Star-vader, Chaos Breaker Dragon":"magazine-promo-kai-and-star-vader-chaos-breaker-dragon-deck-box"};
/* Where the box sits in each photo (size and offset, in % of the frame), so it fills the frame with no white strip. */
const BOXR={"kai-and-thunder-break-dragon-deck-box":[164.8,116.1,31.9,8.1],"aichi-and-garmore-deck-box":[317.8,102.2,5.3,0.7],"season-1-characters-deck-box":[190.9,122,15.3,10.8],"ren-and-phantom-blaster-overlord-deck-box":[348.2,245.3,0,73.3],"aichi-and-majesty-lord-blaster-deck-box":[164.2,115.7,29.2,7.6],"blue-vanguard-log-deck-box":[201.8,119.5,17.6,11.9],"kai-and-dragonic-overlord-the-end-deck-box":[310.8,100,0,0],"taiyou-asukawa":[179.7,116,4.8,8.9],"cheer-girl-adalaide":[179.7,116,6,8.4],"steam-maiden-uluru":[178.9,115.5,6,8.4],"black-shiver-gavrail":[179.7,116,5.4,8.4],"blade-wing-reijy":[178.9,115.5,6,8.4],"cosmetic-snowfall-shirayuki":[180.4,127.1,4.2,16.9],"unrivaled-blade-rogue-cyclomatooth":[179.7,126.6,4.2,16.5],"crayon-tiger":[180.4,127.1,4.2,16.9],"stealth-fiend-zashikihime":[179.7,126.6,4.8,16.9],"ultimate-beast-deity-ethics-buster-catastrophe":[179.7,126.6,4.8,16.9],"rain-element-madew":[180.4,127.1,4.8,16.9],"ravenous-dragon-gigarex":[178.9,126.1,5.4,16.4],"darkness-maiden-macha":[179.7,126.6,6,16.5],"scarlet-witch-coco":[179.7,126.6,6,16.5],"golden-holy-sword-gurguit":[178.9,126.1,5.4,16.4],"masked-phantom-harri":[178.9,126.1,4.8,16.4],"vampire-princess-of-starlight-nightrose":[178.9,126.1,4.8,16.4],"silver-thorn-dragon-tamer-luquier":[178.9,126.1,4.8,16.4],"kazumi-onimaru":[185.1,105.7,8,3],"perfect-performance-ange":[183.5,129.3,3.7,17.2],"chouchou-debut-stage-tirua":[183.5,129.3,3.1,17.2],"fantastic-passion-pacifica":[224.5,104,0,2.8],"duo-temptation-reit":[183.5,129.3,3.7,17.2],"legendary-idol-riviere":[224.5,104,0,2.8],"chouchou-headliner-lapria":[183.5,129.3,3.7,17.2],"love-collect-eleanor":[182,128.2,3,16.7],"kouji-ibuki-messiah":[194.4,102.3,9.7,0.9],"noa-hoshizaki-chaos-breaker":[194.4,102.3,9.7,0.9],"rin-hashima":[192.7,124.4,4.5,11.8],"blaster-blade":[273,128.2,14.6,14.7],"dragonic-overlord":[271.2,127.4,14.5,14],"marine-general-of-the-restless-tides-algos":[258.1,130.3,7.7,13.9],"blaster-dark":[295.7,137.5,15.8,18.8],"aichi-and-kai-mini-vanguard-deck-box":[384.2,118.2,0,8.1],"starter-set-blue-deck-box":[190.8,100,0,0],"starter-set-red-deck-box":[184.7,100,0,0],"starter-set-blue-2012-deck-box":[178.6,100,0,0],"starter-set-red-2012-deck-box":[164.8,100,0,0],"starter-set-liberator-of-the-sanctuary-deck-box":[204.2,100,0,0],"starter-set-purgatory-revenger-deck-box":[197.9,100,0,0],"starter-set-star-vader-invasion-deck-box":[205.2,100,0,0],"starter-set-dimensional-brave-kaiser-deck-box":[182.8,100,0,0],"bt10-sneak-peek-deck-box-dragonic-descendent":[123.6,100,0,0],"goddess-of-the-full-moon-tsukuyomi":[259.6,100,0.9,0],"blazing-lion-platina-ezel":[184.3,106.1,0.6,6.1],"solidify-celestial-zerachiel":[185.9,118.8,13.6,9.6],"eradicator-sweep-command-dragon":[186.8,119.3,13.7,9.6],"blue-flight-dragon-trans-core-dragon":[182.7,118.9,13.4,9.4],"armor-break-dragon":[185.1,119.1,13.6,9.6],"ren-and-spectral-duke-dragon-deck-box":[317.8,101.5,0,0.7],"cardfight-vanguard-world-championship-2012":[126.7,100,0,0],"bermuda-triangle-deck-box":[151.5,111.4,6.6,5.7],"tear-knight-theo-deck-box":[158.3,106.7,9,3.3],"aichi-and-kai-deck-box":[106.5,100,0,0],"aichi-deck-box-with-clear-back":[189.2,100,0,0],"kai-deck-box-with-clear-back":[189.2,100,0,0],"aichi-promo-deck-box":[192.7,100,0,0],"kai-promo-deck-box":[190.1,100,0,0],"goddess-of-good-luck-fortuna-japan":[229.4,124.4,29.7,8.1],"dauntless-drive-dragon-japan":[251.5,117.3,33.3,11.7],"hellfire-seal-dragon-blockade-inferno-japan":[224.4,109,29.7,7.8],"last-card-revonn-japan":[233.5,125.4,28.6,13.6],"starter-set-seeker-of-hope":[199,100,0,0],"starter-set-brawler-of-friendship":[199,100,0,0],"starter-set-divine-judgment-of-the-bluish-flames":[199,100,0,0],"starter-set-will-of-the-locked-dragon":[199,100,0,0],"g-starter-set-awakening-of-the-interdimensional-dragon":[199,100,0,0],"g-starter-set-divine-swordsman-of-the-shiny-star":[199,100,0,0],"g-starter-set-flower-maiden-of-purity":[199,100,0,0],"g-starter-set-blue-cavalry-of-the-divine-marine-spirits":[199,100,0,0],"duo-everlasting-reit":[224.5,104,0,2.8],"ultra-pro-vanguard-logo-deck-box":[219.5,154.6,11,26.8],"team-league-tournament-2013":[182.8,107.3,11.9,4.2],"magazine-promo-kai-and-star-vader-chaos-breaker-dragon-deck-box":[173.6,100,0,0],"bushiroad-championship-series-2018-premium":[108.1,100,0,0],"bushiroad-championship-series-2018-standard":[108.9,100,0,0]};
const BOXW={"ibuki":["Messiah","kouji-ibuki-messiah"],"noa":["Link Joker","noa-hoshizaki-chaos-breaker"],"rin":["Angel Feather","rin-hashima"],"taiyou":["Gold Paladin","taiyou-asukawa"],"kazumi":["","kazumi-onimaru"]};
const CLANC={"Royal Paladin":"#0f9d8a","Gold Paladin":"#e8590c","Shadow Paladin":"#7b45b8","Kagero":"#d62828","Narukami":"#ff5a36","Nubatama":"#7a559c","Tachikaze":"#b5651d","Murakumo":"#6f8a2f","Oracle Think Tank":"#e4572e","Angel Feather":"#f06595","Genesis":"#9b3fd6","Spike Brothers":"#c2185b","Dark Irregulars":"#8e3aa3","Pale Moon":"#c23a86","Nova Grappler":"#f77f00","Dimension Police":"#1e88c9","Link Joker":"#c1121f","Messiah":"#7c4dff","Deletor":"#7b5ea7","Neo Nectar":"#3a9d23","Great Nature":"#5fae3b","Megacolony":"#86a81f","Bermuda Triangle":"#ef5da8","Aqua Force":"#149fc4","Granblue":"#279e8e","Dragon Empire":"#d62828","Dark States":"#7b3aa8","Brandt Gate":"#4a7fbd","Keter Sanctuary":"#12a5b5","Stoicheia":"#2f9e44","Lyrical Monasterio":"#e75480"};
// The front of the box for one deck: a real box photo when one exists, else the deck's ace card on a box in the clan's colour.
const boxArt=(id,n,names,ace)=>{if(game==='vanguard'){const w=BOXW[id],real=names.map(x=>BOXC[x]).reverse().find(Boolean)||(w&&n.includes(w[0])?w[1]:'');if(real){const r=BOXR[real];return{real:true,src:iv('images/box/'+real+'.webp'),css:r?`width:${r[0]}%;height:${r[1]}%;left:-${r[2]}%;top:-${r[3]}%`:''}}}return{real:false,src:ace?shotSrc(game,ace):''}};
// No gold boxes or banners: gold and yellow team colours become violet.
const noGold=c=>({'#f5b700':'#8e44d6','#facc15':'#8e44d6','#eab308':'#8e44d6','#f59e0b':'#e8590c','#f2c14e':'#8e44d6','#fbbf24':'#e8590c'}[String(c).toLowerCase()]||c);
// A deck built on this site, shown as the same kind of box as the show decks.
const dbBtn=d=>{const G=d.groups||[],ace=((game==='vanguard'?G[G.length-1]:G[0])||[])[1],card=(d.key||[])[0]||(ace&&ace[0]&&ace[0][1])||'',c=noGold((game==='vanguard'&&CLANC[d.tag])||d.color||(app.querySelector('.profile')?.style.getPropertyValue('--team'))||'#e0245e');return `<button type="button" data-g="${game}" class="dbox dbtn" data-deck="${d.id}" style="--team:${c}"><span class="dbox-box"><span class="dbox-front">${card?`<img loading="lazy" alt="" src="${shotSrc(game,card)}" onerror="this.remove()">`:''}</span></span><span class="dbox-name"><b>${d.name}</b></span></button>`};
const boxColor=(id,n)=>game==='vanguard'&&Object.entries(CLANC).find(([k])=>n.includes(k))?.[1]||((PEOPLE[game].list.find(p=>charId(p.name)===id||p.id===id)||{}).x||{}).p?.[1]||'#e0245e';
// Two decks can share a name; show the name alone and tell them apart by the card that leads each.
const deckName=n=>n.replace(/\s*\(version \d+\)/i,'');
// A card this deck has that the other decks with the same name don't, so the boxes can be told apart.
const ownCard=(id,i)=>{const L=ADK[game][id],pool=j=>[...((game==='vanguard'&&ARIDE[id]&&ARIDE[id][j])||[]).filter(Boolean).reverse(),L[j][1],...(L[j][3]||[])].filter(Boolean),same=new Set(L.map((d,j)=>j).filter(j=>j!==i&&deckName(L[j][0])===deckName(L[i][0])).flatMap(pool)),x=pool(i).find(c=>!same.has(c));return x?`This version includes ${x}`:''};
const adeckBtn=(id,i,season)=>{const[full,ace,c,,,d5]=ADK[game][id][i],n=deckName(season&&full.startsWith(season+' · ')?full.slice(season.length+3):full),rl=game==='vanguard'&&ARIDE[id]&&ARIDE[id][i];
 const av=rl?rl.slice(0,4).map((x,g)=>x&&[x,'Grade '+g]).filter(Boolean):ace?[[ace.replace(/\s*(\(Eps?\.[^)]*\)|x\d+)$/,''),'Ace']]:[];
 const sub=[c+(ADK[game][id][i][4]==='V'?' cards in the list':' cards shown on screen'),d5?'Seen across '+d5+(d5>1?' episodes':' episode'):''].filter(Boolean).join(' · ');
 const arc=game!=='vanguard'&&n.includes(' · ')&&arcOf(game,full)===n.split(' · ')[0];
 const bits=n.split(' · '),clan=game==='vanguard'&&bits.length>1?bits.pop():'',title=clan?`<b>Season: ${bits.join(' · ')}</b><em>Clan: ${clan}</em>`:arc?`<b>From: ${bits[0]}</b><em>Deck: ${bits.slice(1).join(' · ')}</em>`:`<b>${n}</b>`;
 const names=av.map(x=>x[0]),top=names[names.length-1],art=boxArt(id,full,names,top||(typeof BOXF!=='undefined'&&((BOXF[game]||{})[id]||{})[i])),lead=deckName(full)!==full?ownCard(id,i):'';
 return `<div class="adk-dd dbox" style="--team:${noGold(boxColor(id,full))}"><button type="button" class="dbox-go" data-adeck="${id}:${i}"><span class="dbox-box${art.real?' real':''}"><span class="dbox-front">${art.src?`<img loading="lazy" alt="" src="${art.src}"${art.css?` style="${art.css}"`:''} onerror="this.remove()">`:''}</span></span><span class="dbox-name">${title}${lead?`<em class="dbox-lead">${lead}</em>`:''}<em>${sub}</em></span></button></div>`};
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
const vtab=(id,i)=>{const v=((typeof VERS!=='undefined'&&VERS.vanguard)||{}).adecks||{},d=v[id+':'+i];return VTAB[id+':'+i]||(/^(2018 reboot|overDress|will\+Dress|DivineZ)$/.test(d)?d:'')};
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
  openDeck({id:'anime',anime:1,ser:d[4],eps:d[5],name:p.name+': '+deckName(d[0]),tag:d[1]?'Ace: '+d[1]:'From the show',color:(p.x&&p.x.p&&p.x.p[1])||'',note:d[4]==='V'?'This is the deck list the fan-run Cardfight!! Vanguard Wiki gives for this part of the 2018 reboot.':'',groups,ride:g==='vanguard'?ARIDE[id][i]:null})
 }catch(e){const{box}=openOverlay();box.append(el('h2',null,'This deck could not load'),el('p','muted','You may be offline. Try again in a moment.'))}}
// Decks that no season tab already shows
function adeckRest(id,seasons,ok){
 const L=(typeof ADK!=='undefined'&&ADK[game]&&ADK[game][id])||[];if(!L.length)return'';
 const used=new Set((seasons||[]).filter(s=>!/^(SEVENS|GO RUSH)/.test(s.n)).flatMap(s=>adeckFor(id,s.n))),r=L.map((_,i)=>i).filter(i=>!used.has(i)&&(!ok||ok(i)));if(!r.length)return'';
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
 const lbl='Pick '+(({"Learn": "a lesson", "Rules": "a rule topic", "Generations": "a generation", "Lore": "a story topic", "History": "a part of the history", "Characters": "a character", "Planeswalkers": "a planeswalker", "Brawlers": "a brawler", "Teams": "a team", "Clans": "a clan", "Nations": "a nation", "Colors": "a color", "Attributes": "an attribute", "Worlds": "a world", "Card types": "a card type", "Cards": "a card", "Gate Cards": "a gate card", "Ability Cards": "an ability card", "Traps and Gear": "a trap or gear card", "Keywords": "a keyword", "Decks": "a deck", "Famous Decks": "a famous deck", "Top Deck": "a top deck", "Matchups": "a matchup", "Combos": "a combo", "Formats": "a format", "Variants": "a variant", "House Rules": "a house rule", "Strategy": "a strategy tip"})[t]||'a topic');
 const extra=s.top.filter(c=>c.t==='More guides'),first=s.top.filter(c=>!extra.includes(c));
 return `${first.length?cards(first):''}<div class="psecs" data-k="${k}"><p class="psec-h" id="psec-h">${lbl}</p>${picker(s.secs.map(([n],i)=>`<button type="button" class="stab" data-ps="${i}" aria-pressed="${i===j}">${n}</button>`),j,s.secs[j][0],'psec-b','role="group" aria-labelledby="psec-h"')}${s.secs.map(([n,c],i)=>`<div class="psx" data-sx="${i}"${i===j?'':' hidden'}>${cards(c)}${s.next?`<div class="psec-n">${i?`<button type="button" class="btn" data-ps="${i-1}">‹ ${s.secs[i-1][0]}</button>`:'<span></span>'}${i<s.secs.length-1?`<button type="button" class="primary" data-ps="${i+1}">Next: ${s.secs[i+1][0].replace(/^\d+\. /,'')} ›</button>`:''}</div>`:''}</div>`).join('')}</div>${s.end.length?`<details class="fold src"><summary>Sources</summary>${cards(s.end)}</details>`:''}${extra.length?cards(extra):''}`}
let pendingCard=null;
// One picker for any long row of choices: tiles on wide screens; on phones, a stepper that opens a list.
function picker(btns,j,label,cls,attrs){
 // The section switcher is a drop-down in every game, even with only two sections.
 const many=btns.length>2||/\bsubtabs\b/.test(cls),n=btns.length;
 return `<div class="pick${many?' many':''}">${many?`<div class="pick-bar"><button type="button" class="pick-step" data-step="-1" aria-label="Previous choice">\u2039</button><button type="button" class="pick-now" aria-expanded="false"><span>${label}</span><small>${j+1} of ${n}</small></button><button type="button" class="pick-step" data-step="1" aria-label="Next choice">\u203a</button></div>`:''}<div class="pick-list ${cls}" ${attrs}>${btns.join('')}</div></div>`}
function paintPick(b){
 const w=b.closest('.pick'),now=w&&w.querySelector('.pick-now');if(!now)return;
 const L=[...w.querySelector('.pick-list').children].filter(x=>!x.hidden),i=L.indexOf(b);
 now.querySelector('span').textContent=b.textContent;now.querySelector('small').textContent=(i+1)+' of '+L.length;
 w.classList.remove('open');now.setAttribute('aria-expanded','false')}
function pickSection(b){
 const w=b.closest('.psecs'),j=b.dataset.ps;SECM[w.dataset.k]=+j;
 w.querySelectorAll('.psec-b .stab').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.ps===j)));
 const cur=w.querySelector(`.psec-b [data-ps="${j}"]`);paintPick(cur);
 w.querySelectorAll('.psx').forEach(x=>{x.hidden=x.dataset.sx!==j;if(x.hidden)x.querySelectorAll('iframe').forEach(f=>{const s=f.src;f.src='about:blank';f.src=s.replace('autoplay=1','autoplay=0')})});
 if(!b.classList.contains('stab')){const now=w.querySelector('.pick-now'),t=now&&now.offsetParent?now:cur;t.focus({preventScroll:true});w.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}}
// A card split into small parts (the first-deck guides)
const withAll=x=>x.sec.some(s=>s[4].length)?{...x,sec:[...x.sec,['Every deck','Every deck on the site, in one list.','',[],[]]]}:x;
const secCard=x0=>{const x=withAll(x0);return `${picker(x.sec.map((s,j)=>`<button type="button" role="tab" class="stab" data-st="${j}" aria-selected="${j==0}">${s[0]}</button>`),0,x.sec[0][0],'gsec','role="tablist"')}${x.sec.map((s,j)=>`<div class="spanel" role="tabpanel" data-sp="${j}"${j?' hidden':''}><p>${s[1]}</p><p>${s[2]}</p>${s[3].length?shotRow(s[3]):''}${s[4].length?`<div class="pdecks">${s[4].map(id=>{const d=(DECKS[game]||[]).find(z=>z.id===id);return d?dbBtn(d):''}).join('')}</div>`:''}</div>`).join('')}${x.tip2?`<p class="tipline"><b>Then:</b> ${x.tip2}</p>`:''}`};

addSeasonTabs();
addArcTabs();
fillStory();

// "Pick a deck" follows the guide above it: it lists only the decks for the style being shown.
function linkDecks(){
 const low=app.querySelector('.psecs'),pd=app.querySelector('.card .spanel:not([hidden]) .pdecks');
 if(!low)return;
 const list=low.querySelector('.psec-b'),stabs=[...low.querySelectorAll('.psec-b .stab')];
 const want=pd?[...pd.querySelectorAll('[data-deck]')].map(b=>b.dataset.deck):[];
 const idOf=s=>low.querySelector(`.psx[data-sx="${s.dataset.ps}"] [data-deck]`)?.dataset.deck;
 const match=stabs.filter(s=>want.includes(idOf(s))),linked=match.length>0&&match.length===want.length;
 app.querySelectorAll('.card .pdecks').forEach(x=>{if(x.hidden!==linked)x.hidden=linked});
 const only=linked;
 stabs.forEach(s=>{const h=only&&!match.includes(s);if(s.hidden!==h)s.hidden=h});
 low.querySelectorAll('.psec-n').forEach(x=>{if(x.hidden!==only)x.hidden=only});
 const cur=stabs.find(s=>s.getAttribute('aria-pressed')==='true');
 if(only&&cur&&cur.hidden)return pickSection(match[0]);
 const now=list.closest('.pick').querySelector('.pick-now small'),shown=stabs.filter(s=>!s.hidden),text=(shown.indexOf(cur)+1)+' of '+shown.length;
 if(now&&cur&&now.textContent!==text)now.textContent=text}
new MutationObserver(()=>linkDecks()).observe(app,{childList:true,subtree:true});

// One block per ability: when it works, where, what it costs and what happens.
const ABWHEN={AUTO:'Happens by itself',ACT:'You choose to use it',CONT:'Always on'};
function abilityView(t,g){
 const box=el('div','ab-list'),lines=ruleLines(t,g);
 lines.forEach((p,i)=>{
  const card=el('section','ab'),head=el('div','ab-head'),dl=el('dl');card.append(head,dl);box.append(card);
  const row=(k,v)=>{if(!v)return;const r=el('div');r.append(el('dt',null,k),el('dd',null,v));dl.append(r)};
  const does=text=>{const parts=String(text||'').split(/(?<=[.!?])\s+(?=[A-Z\[(«])/).filter(Boolean);if(!parts.length)return;
   const r=el('div'),dd=el('dd');if(parts.length>1){const ol=el('ol');parts.forEach(x=>ol.append(el('li',null,airy(x))));dd.append(ol)}else dd.textContent=airy(parts[0]);r.append(el('dt',null,'What happens'),dd);dl.append(r)};
  const m=g==='vanguard'&&p.match(VRULE);
  if(m){
   head.append(el('b',null,m[2]),el('span',null,ABWHEN[m[2]]||''));
   const c=(m[5]||'').match(/^([^(]*)(\(.*\))?(.*)$/s),[cost,rest]=cutCost(m[6]);
   row('Skill',[m[1],c&&c[1].trim()].filter(Boolean).join(' · '));
   row('Works from',m[3]&&m[3].split('/').map(x=>CIR[x]||x).join(' or '));
   row('Limit',m[4]&&'Once per turn');
   row('Cost',cost&&airy(cost));
   does(rest);
   if(c&&c[2])card.append(el('p','ab-note',airy(c[2].slice(1,-1))+(c[3]||'')));return}
  const b=p.match(/^\[([^\]]{2,24})\]\s*(.*)$/s);
  const needs=l=>g==='yugioh'&&!/[.!?)\u201d"]$/.test(l.trim());
  if(!b&&needs(p)){head.append(el('b',null,'Summoning'));row('You need',airy(p));return}
  const fx=lines.filter(l=>!needs(l));
  head.append(el('b',null,b?b[1]:'Effect'),el('span',null,fx.length>1?(fx.indexOf(p)+1)+' of '+fx.length:''));
  does(b?b[2]:p)});
 return box}
