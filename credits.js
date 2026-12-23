// The Credits page. Source notes stay next to the facts they cover in data.js (group "Source"). This file lifts them off the
// game pages and shows them all in one place, at #/credits. It must load after the game data and before people.js.
const CREDITS={};
for(const k in GAMES){const T=GAMES[k].tabs,out=CREDITS[k]=[];
 for(const t in T){if(!Array.isArray(T[t]))continue;
  T[t]=T[t].filter(c=>{if(c.g==='Source'){out.push([t,c.d||'',c.l||[]]);return false}
   if(c.l){const a=c.l.find(x=>/^<b>Art:<\/b>/.test(x));if(a){c.l=c.l.filter(x=>x!==a);out.art=out.art||[];out.art.push([c.t,a.replace(/^<b>Art:<\/b> /,'')])}}
   return true})}}
const CREDITG={
 magic:['Magic: The Gathering is owned by Wizards of the Coast.','Card pictures, card text and planeswalker art come from Scryfall. Every card in the decks, combos and matchups was checked there in December 2026. The story notes were checked against the fan-run Magic wiki.'],
 vanguard:['Cardfight!! Vanguard is owned by Bushiroad.','Card pictures, stats and skill text, the symbols and logos, and the character pictures (official art from the anime) come from the fan-run Cardfight!! Vanguard Wiki. So do the show decks, the ride lines it lists and the episode numbers. Every card named in the matchups was checked again in December 2026.'],
 uno:['UNO is owned by Mattel.','The cards are drawn for this site, with the rules in our own words.'],
 yugioh:['Yu-Gi-Oh! is owned by Konami.','Card pictures and text come from YGOPRODeck and the fan-run Yu-Gi-Oh! Wiki. The character pictures (official art), show decks and episode numbers come from the wiki. Every card named in the matchups was checked again in December 2026.'],
 bakugan:['Bakugan is owned by Spin Master.','Card text, character facts and character pictures (official art from the anime) come from the fan-run Bakugan Wiki.'],
 buddyfight:['Future Card Buddyfight is owned by Bushiroad.','Card pictures and text, character facts, character pictures (official art from the anime), show decks and episode numbers come from the fan-run Future Card Buddyfight Wiki. Every card named in the matchups was checked again in December 2026.']};
function creditsView(){
 const s=document.createElement('section');s.className='page-narrow enter credits';
 s.innerHTML=`<h1>Credits</h1>
 <p class="mut">Where the pictures, card text and facts on this site come from.</p>
 <h2>Who owns what</h2>
 <p>Game Synergy is a free, fan-made learning site. It is not affiliated with or endorsed by Wizards of the Coast, Bushiroad, Konami, Spin Master or Mattel. Game names, card names, characters, card art, symbols and logos belong to their owners and are shown so you can recognise them. Each game’s logo is a picture of its own card back, saved from that game’s fan-run wiki; the Uno card back is a fan recreation of Mattel’s design by WackoSamurai on DeviantArt. The other drawings are original.</p>
 <h2>Good to know</h2>
 <p>Fan wikis are written by fans, so details can be wrong or change. When this site and an official rulebook or a card disagree, the rulebook or card wins. The beginner decks, card counts, plans and tips are our own advice, not tournament lists.</p>
 <h2>By game</h2>
 ${Object.keys(CREDITG).filter(k=>GAMES[k]).map(k=>{const c=CREDITS[k]||[],by=new Map();c.forEach(([t,d,l])=>{if(!by.has(t))by.set(t,[]);by.get(t).push(`<p>${d}</p>${l.length?`<ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}`)});
  return `<details class="card cred"><summary>${GAMES[k].name}</summary><p><b>${CREDITG[k][0]}</b> ${CREDITG[k][1]}</p>${[...by].map(([t,h])=>`<h3>${t}</h3>${h.join('')}`).join('')}${c.art?`<h3>Planeswalker artists</h3><ul>${c.art.map(([n,a])=>`<li><b>${n}:</b> ${a}</li>`).join('')}</ul>`:''}</details>`}).join('')}`;
 return s}
