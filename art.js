// Original illustrations drawn in code. No official art is copied.
const MOTIF={
 flame:"M60 8 C70 30 90 40 84 64 C80 84 40 84 36 64 C32 44 52 34 60 8Z",
 blade:"M58 6 L62 6 L67 76 L53 76Z M42 76 L78 76 L78 83 L42 83Z M56 83 L64 83 L64 108 L56 108Z",
 star:"M60 8 L72 44 L110 44 L80 66 L91 102 L60 80 L29 102 L40 66 L10 44 L48 44Z",
 moon:"M80 14 A46 46 0 1 0 100 90 A38 38 0 1 1 80 14Z",
 wing:"M60 90 C30 80 10 50 8 20 C30 30 45 40 60 60 C75 40 90 30 112 20 C110 50 90 80 60 90Z",
 gear:"M52 14 H68 L70 26 L82 31 L91 22 L102 33 L93 42 L98 54 L110 56 V72 L98 74 L93 86 L102 95 L91 106 L82 97 L70 102 L68 114 H52 L50 102 L38 97 L29 106 L18 95 L27 86 L22 74 L10 72 V56 L22 54 L27 42 L18 33 L29 22 L38 31 L50 26Z",
 book:"M16 26 L60 18 L104 26 V96 L60 88 L16 96Z",
 eye:"M6 60 Q60 8 114 60 Q60 112 6 60Z M60 44 A16 16 0 1 0 60.1 44Z",
 bolt:"M72 6 L28 66 L54 66 L44 114 L94 50 L66 50Z",
 crown:"M14 92 L22 36 L44 62 L60 28 L76 62 L98 36 L106 92Z",
 drop:"M60 8 C84 40 96 58 96 76 A36 36 0 0 1 24 76 C24 58 36 40 60 8Z",
 leaf:"M16 100 C16 40 54 12 104 14 C106 64 80 100 16 100Z",
 skull:"M60 12 C32 12 18 34 22 58 C24 70 30 76 34 80 V98 H86 V80 C90 76 96 70 98 58 C102 34 88 12 60 12Z"
};
const mot=(m,fill,extra='')=>`<path d="${MOTIF[m]||MOTIF.star}" fill="${fill}" ${extra}/>`;
const svg=(vb,inner,label,cls='')=>`<svg class="art ${cls}" viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
let _gid=0;
function portrait(name,color,m){
 const id='g'+(++_gid);
 return svg('0 0 120 120',`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="#0b1026"/></linearGradient></defs>
 <rect width="120" height="120" rx="18" fill="url(#${id})"/>
 <g transform="translate(10 6) scale(.83)" opacity=".28">${mot(m,'#fff')}</g>
 <circle cx="60" cy="52" r="19" fill="#0b1026" opacity=".88"/>
 <path d="M18 118 Q18 80 60 80 Q102 80 102 118Z" fill="#0b1026" opacity=".88"/>
 <g transform="translate(78 8) scale(.28)">${mot(m,'#fff')}</g>`,name+' portrait (original illustration)','portrait');
}
function crest(name,color,m){
 return svg('0 0 100 120',`<path d="M8 8 H92 V62 Q92 102 50 116 Q8 102 8 62Z" fill="${color}" stroke="#eef1ff" stroke-width="3" opacity=".95"/>
 <g transform="translate(22 22) scale(.5)">${mot(m,'#0b1026')}</g>`,name+' crest (original illustration)','crest');
}
const ci=(cx,cy,r,l,st='#3b4a9c',sub)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1b255a" stroke="${st}" stroke-width="2.5"/><text x="${cx}" y="${cy+4}" text-anchor="middle" fill="#eef1ff" font-size="12" font-weight="700">${l}</text>${sub?`<text x="${cx}" y="${cy+r+13}" text-anchor="middle" fill="#aab4dd" font-size="10">${sub}</text>`:''}`;
const bx=(x,y,w,h,l,st='#3b4a9c',fs=11)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#1b255a" stroke="${st}" stroke-width="2.5"/><text x="${x+w/2}" y="${y+h/2+4}" text-anchor="middle" fill="#eef1ff" font-size="${fs}" font-weight="700">${l}</text>`;
function boardVanguard(){
 return svg('0 0 400 290',`<rect width="400" height="290" rx="16" fill="#080c1f"/>
 <text x="200" y="22" text-anchor="middle" fill="#aab4dd" font-size="12">Your side of the field</text>
 ${bx(14,70,56,100,'Damage','#ff6b6b')}
 ${ci(130,95,26,'R')}${ci(200,95,32,'V','#f2c14e')}${ci(270,95,26,'R')}
 ${ci(130,195,26,'R')}${ci(200,195,26,'R')}${ci(270,195,26,'R')}
 <text x="150" y="142" text-anchor="middle" fill="#f2c14e" font-size="10">Soul sits under V</text>
 <line x1="200" y1="169" x2="200" y2="131" stroke="#4cc9f0" stroke-width="3" stroke-dasharray="5 4"/><text x="222" y="152" fill="#4cc9f0" font-size="10">boost</text>
 ${bx(330,70,56,48,'Guard')}${bx(330,126,56,44,'Order')}${bx(330,178,56,52,'Deck')}${bx(14,178,56,52,'Drop')}
 <text x="200" y="250" text-anchor="middle" fill="#aab4dd" font-size="11">Front row: R V R. Back row: R R R.</text>
 <text x="200" y="268" text-anchor="middle" fill="#aab4dd" font-size="11">V = vanguard, R = rear-guard</text>`,'Vanguard field diagram (original illustration)','board');
}
function boardYugioh(){
 const mz=[0,1,2,3,4].map(i=>bx(74+i*52,70,46,58,'M'+(i+1))).join('');
 const st=[0,1,2,3,4].map(i=>bx(74+i*52,134,46,58,'S/T')).join('');
 return svg('0 0 400 270',`<rect width="400" height="270" rx="16" fill="#080c1f"/>
 <text x="200" y="22" text-anchor="middle" fill="#aab4dd" font-size="12">Your side of the field</text>
 ${bx(126,34,46,30,'EMZ','#f2c14e',10)}${bx(230,34,46,30,'EMZ','#f2c14e',10)}
 ${bx(14,70,52,58,'Field')}${mz}${bx(338,70,50,58,'Grave')}
 ${bx(14,134,52,58,'Extra Deck')}${st}${bx(338,134,50,58,'Deck')}
 <text x="200" y="216" text-anchor="middle" fill="#aab4dd" font-size="11">Monsters go in the top row, Spells and Traps below.</text>
 <text x="200" y="234" text-anchor="middle" fill="#aab4dd" font-size="11">EMZ = Extra Monster Zones, shared by both players.</text>
 <text x="200" y="252" text-anchor="middle" fill="#aab4dd" font-size="11">Banished cards sit off to the side.</text>`,'Yu-Gi-Oh! field diagram (original illustration)','board');
}
function boardMagic(){
 return svg('0 0 400 270',`<rect width="400" height="270" rx="16" fill="#080c1f"/>
 <text x="200" y="22" text-anchor="middle" fill="#aab4dd" font-size="12">Your side of the table</text>
 ${bx(14,34,372,64,'Battlefield: creatures, planeswalkers, enchantments','#f2c14e')}
 ${bx(14,104,372,52,'Battlefield: your lands (tap them for mana)','#3b4a9c')}
 ${bx(14,164,84,56,'Library')}${bx(106,164,84,56,'Hand')}${bx(198,164,84,56,'Graveyard')}${bx(290,164,96,56,'Exile')}
 <text x="200" y="244" text-anchor="middle" fill="#aab4dd" font-size="11">Spells wait on the stack in the middle before they resolve.</text>
 <text x="200" y="260" text-anchor="middle" fill="#aab4dd" font-size="11">Commander games add a command zone.</text>`,'Magic table diagram (original illustration)','board');
}
function boardBakugan(){
 const gate=(x,c,l)=>`<rect x="${x}" y="46" width="86" height="86" rx="10" fill="#1b255a" stroke="${c}" stroke-width="3"/><rect x="${x+30}" y="76" width="26" height="26" rx="5" fill="${c}" fill-opacity=".35"/><text x="${x+43}" y="124" text-anchor="middle" fill="#eef1ff" font-size="11" font-weight="700">${l}</text>`;
 const ball=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="15" fill="${c}" stroke="#eef1ff" stroke-width="2"/><path d="M${x-12} ${y-3} Q${x} ${y-11} ${x+12} ${y-3}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
 return svg('0 0 400 270',`<rect width="400" height="270" rx="16" fill="#080c1f"/>
 <text x="200" y="22" text-anchor="middle" fill="#aab4dd" font-size="12">The play surface</text>
 ${gate(22,'#f2c14e','Gold Gate')}${gate(157,'#cbd5e1','Silver Gate')}${gate(292,'#c2773a','Bronze Gate')}
 ${ball(53,89,'#22c55e')}${ball(187,86,'#ef4444')}${ball(214,94,'#3b82f6')}
 <path d="M335 148 Q346 142 335 136" fill="none" stroke="#aab4dd" stroke-width="2" stroke-dasharray="4 4"/>${ball(335,162,'#facc15')}
 <text x="200" y="196" text-anchor="middle" fill="#aab4dd" font-size="11">Two opposing Bakugan on one Gate Card start a battle.</text>
 <text x="200" y="214" text-anchor="middle" fill="#aab4dd" font-size="11">Highest G-Power wins the Gate Card.</text>
 <text x="200" y="232" text-anchor="middle" fill="#aab4dd" font-size="11">A Bakugan that does not stand is a miss.</text>
 <text x="200" y="250" text-anchor="middle" fill="#aab4dd" font-size="11">First to capture three Gate Cards wins.</text>`,'Bakugan play surface diagram (original illustration)','board');
}
function boardBuddyfight(){
 const z=(x,y,w,l,c='#14b8a6')=>`<rect x="${x}" y="${y}" width="${w}" height="70" rx="9" fill="#0d2a2b" stroke="${c}" stroke-width="2.5"/><text x="${x+w/2}" y="${y+40}" text-anchor="middle" fill="#e6fffb" font-size="11" font-weight="700">${l}</text>`;
 return svg('0 0 400 270',`<rect width="400" height="270" rx="16" fill="#071a1b"/>
 <text x="200" y="22" text-anchor="middle" fill="#8fd9cf" font-size="12">One player's side of the table</text>
 ${z(20,34,72,'Flag','#f2c14e')}${z(112,34,72,'Left')}${z(196,34,72,'Center')}${z(280,34,72,'Right')}
 ${z(20,114,72,'Buddy','#f2c14e')}${z(112,114,72,'Gauge','#7dd3fc')}${z(196,114,72,'Deck','#7dd3fc')}${z(280,114,72,'Drop zone','#7dd3fc')}
 <text x="200" y="208" text-anchor="middle" fill="#8fd9cf" font-size="11">Total size of your monsters can't be more than 3.</text>
 <text x="200" y="226" text-anchor="middle" fill="#8fd9cf" font-size="11">An item is equipped to your Flag.</text>
 <text x="200" y="244" text-anchor="middle" fill="#8fd9cf" font-size="11">You start with 10 life. Reach 0 and you lose.</text>`,'Buddyfight table diagram (original illustration)','board');
}
function boardOnepiece(){
 const z=(x,y,w,h,l,c='#d9b45a')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#151c4a" stroke="${c}" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2+4}" text-anchor="middle" fill="#fdf6e3" font-size="11" font-weight="700">${l}</text>`;
 return svg('0 0 400 270',`<rect width="400" height="270" rx="16" fill="#0b1030"/>
 <text x="200" y="22" text-anchor="middle" fill="#c9bf9b" font-size="12">One player's side of the table</text>
 ${z(16,34,56,132,'Life','#8fa0e8')}${z(82,34,302,62,'Character area (up to 5)')}
 ${z(154,104,70,62,'Leader')}${z(234,104,70,62,'Stage')}${z(314,104,70,62,'Deck','#8fa0e8')}
 ${z(16,176,70,58,'DON!! deck','#8fa0e8')}${z(96,176,208,58,'Cost area (DON!!)')}${z(314,176,70,58,'Trash','#8fa0e8')}
 <text x="200" y="256" text-anchor="middle" fill="#c9bf9b" font-size="11">Your opponent's side faces yours, above the Character area.</text>`,'One Piece Card Game table diagram (original illustration)','board');
}
const BOARDS={onepiece:boardOnepiece,buddyfight:boardBuddyfight,vanguard:boardVanguard,yugioh:boardYugioh,magic:boardMagic,bakugan:boardBakugan};
// x: {f:'vanguard'} board | {p:[name,color,motif]} portrait | {k:[name,color,motif]} crest | {m:[card names]} Magic card pictures | {img:'images/x.jpg'} optional real picture
function figure(x){
 if(!x)return'';
 if(x.em)return `<div class="fig tm${/blackout|daybreak|rummy|yg-5ds/.test(x.em)?' mark':''}"><img loading="lazy" alt="team emblem or picture" src="${x.em}"></div>`;
 if(x.f&&BOARDS[x.f])return `<div class="fig wide">${BOARDS[x.f]()}</div>`;
 if(x.m)return `<div class="mc">${x.m.map(n=>`<img loading="lazy" alt="${n}" title="${n}" src="https://api.scryfall.com/cards/named?exact=${encodeURIComponent(n)}&format=image&version=small" onerror="this.style.display='none'">`).join('')}</div>`;
 const a=x.p?portrait(...x.p):x.k?crest(...x.k):'';
 const im=x.img?`<img class="photo${/-wide\.|art_crop/.test(x.img)?' wide':''}" loading="lazy" alt="${(x.p||x.k||[''])[0]}" src="${x.img}" onerror="this.parentNode.classList.remove('hasimg');this.remove()">`:'';
 return a?`<div class="fig ${x.p?'pt':'ct'}${x.img?' hasimg':''}${x.img&&/images\/era\//.test(x.img)?' logo':''}">${a}${im}</div>`:'';
}

// Game icons: original badges drawn in code
const GLYPH={
 magic:c=>`<path d="M24 7 L38 19 L24 41 L10 19Z" fill="#fff" fill-opacity=".96"/><path d="M10 19 H38 M18 19 L24 7 L30 19 M18 19 L24 41 M30 19 L24 41" fill="none" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>`,
 vanguard:c=>`<path d="M24 6 L39 11 V24 Q39 36 24 43 Q9 36 9 24 V11Z" fill="#fff" fill-opacity=".96"/><circle cx="24" cy="23" r="8" fill="none" stroke="${c}" stroke-width="3.2"/><circle cx="24" cy="23" r="2.6" fill="${c}"/>`,
 uno:c=>`<g transform="rotate(-14 24 24)"><rect x="12" y="8" width="22" height="31" rx="4.5" fill="#fff" fill-opacity=".55"/></g><g transform="rotate(10 24 24)"><rect x="14" y="8" width="22" height="31" rx="4.5" fill="#fff"/><ellipse cx="25" cy="23.5" rx="6" ry="10" transform="rotate(30 25 23.5)" fill="${c}"/></g>`,
 yugioh:c=>`<path d="M24 6 L43 39 H5Z" fill="#fff" fill-opacity=".96" stroke-linejoin="round"/><path d="M13.5 31 Q24 21 34.5 31 Q24 40.5 13.5 31Z" fill="${c}"/><circle cx="24" cy="31" r="3.6" fill="#fff"/>`,
 buddyfight:c=>`<path d="M13 7 V42" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M15 9 H38 L31 17 L38 25 H15Z" fill="#fff" fill-opacity=".96"/><circle cx="25" cy="17" r="3.2" fill="${c}"/>`,
 bakugan:c=>`<circle cx="24" cy="24" r="14" fill="#fff" fill-opacity=".96"/><path d="M10.5 22 Q24 12 37.5 22" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M12 30 Q24 38 36 30" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="24" r="3.4" fill="${c}"/>`,
 all:c=>`<rect x="9" y="9" width="13" height="13" rx="3.5" fill="#fff"/><rect x="26" y="9" width="13" height="13" rx="3.5" fill="#fff" fill-opacity=".7"/><rect x="9" y="26" width="13" height="13" rx="3.5" fill="#fff" fill-opacity=".7"/><rect x="26" y="26" width="13" height="13" rx="3.5" fill="#fff"/>`,
 onepiece:c=>`<circle cx="24" cy="24" r="15" fill="none" stroke="#1b2450" stroke-width="3"/><path d="M36 9 L27 27 L12 39 L21 21Z" fill="#fff" stroke="#1b2450" stroke-width="2"/><circle cx="24" cy="24" r="3" fill="#1b2450"/>`,
 soon:c=>`<circle cx="14" cy="24" r="3.4" fill="#aab4dd"/><circle cx="24" cy="24" r="3.4" fill="#aab4dd"/><circle cx="34" cy="24" r="3.4" fill="#aab4dd"/>`
};
/* Each game's logo is the back of its own card. */
const CARDBACK={magic:'magic.webp',vanguard:'vanguard.jpg',uno:'uno.jpg',yugioh:'yugioh.webp',bakugan:'bakugan.webp',buddyfight:'buddyfight.webp'};
function gameIcon(key,px=32){
 if(CARDBACK[key]){const h=Math.round(px*(px>50?1.6:1.4));return `<img class="gback" src="images/back/${CARDBACK[key]}" alt="" style="height:${h}px;width:${Math.round(h*.69)}px">`}
 const col=key=='all'?ALLC:key=='soon'?'#2b376f':GAMES[key].color,id='i'+(++_gid);
 return `<svg class="gi" width="${px}" height="${px}" viewBox="0 0 48 48" role="img" aria-label="${key} icon (original illustration)" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${col}"/><stop offset="1" stop-color="#0b1026" stop-opacity=".55"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="${col}"/><rect width="48" height="48" rx="13" fill="url(#${id})"/>${GLYPH[key](col)}</svg>`;
}
const TABM={Learn:'book',Rules:'gear','Card types':'star',Board:'star',Field:'star',Generations:'moon',History:'moon',Lore:'eye',Characters:'crown',Teams:'star',Matchups:'star',Attributes:'drop','Gate Cards':'star','Ability Cards':'bolt','Traps and Gear':'gear',Brawlers:'crown',Worlds:'flame',Keywords:'bolt',Planeswalkers:'crown',Clans:'wing',Nations:'moon',Decks:'blade','Anime Decks':'bolt','Famous Decks':'flame',Colors:'drop','The Stack':'gear',Combos:'bolt',Cards:'eye','Top Deck':'star','Legendary Moments':'crown',Strategy:'blade','House Rules':'flame',Variants:'moon'};
const tabIcon=n=>`<svg viewBox="0 0 120 120" width="18" height="18" aria-hidden="true">${mot(TABM[n]||'star','currentColor')}</svg>`;
const logoMark=()=>`<svg class="mark" viewBox="0 0 80 64" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${[['#ff9f43',-30,16],['#4cc9f0',-10,6],['#ff5a5f',10,6],['#a78bfa',30,16]].map(([c,r,y])=>`<g transform="rotate(${r} 40 62)"><rect x="28" y="${y-6}" width="24" height="38" rx="5" fill="${c}" stroke="#0b1026" stroke-width="2"/></g>`).join('')}</svg>`;
