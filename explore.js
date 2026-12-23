/* Card explorer pictures: every part of a card gets its own small diagram, drawn from that card's values.
   partVisual(game, part title, card stats) returns an element, or null when there is nothing to draw. */
function partVisual(g,t,stats){
 const E=(tag,cls,text)=>{const x=el(tag,cls,text);return x},stat=re=>+(((stats||[]).find(s=>re.test(s))||'').match(/\d+/)||[0])[0],
  n=+((t.match(/\d+/)||[])[0]||0),box=cls=>E('div','xv '+cls),
  tile=(big,small,on)=>{const d=E('div','xv-tile'+(on?' on':''));d.append(E('b',null,String(big)));if(small)d.append(E('span',null,small));return d},
  flow=(...items)=>{const d=box('xv-flow');items.forEach(i=>d.append(typeof i==='string'?E('i','xv-op',i):tile(...i)));return d},
  row=(cls,items)=>{const d=box(cls);items.forEach(i=>d.append(tile(...i)));return d};
 if(g==='vanguard'){
  const pw=stat(/^Power /);
  if(/^Grade /.test(t))return row('xv-ladder',[0,1,2,3,4].slice(0,n>3?5:4).map(k=>[k,['Start','Boost','Intercept','Twin Drive','Triple'][k],k===Math.min(n,4)]));
  if(t==='Boost'&&pw)return flow([pw,'This card, behind',true],'+',[9000,'Unit in front'],'=',[pw+9000,'One attack']);
  if(t==='Intercept')return flow(['Front row','This card waits',true],'→',['Jumps in','When an ally is attacked'],'→',['Blocks','It takes the hit']);
  if(/Drive$/.test(t))return row('xv-flips',Array.from({length:/Triple/.test(t)?3:2},(_,i)=>['?','Drive check '+(i+1),true]));
  if(/^Power /.test(t))return flow([n,'This card attacks',true],n>=10000?'≥':'<',[10000,'A vanguard'],'→',[n>=10000?'Hits':'Misses',n>=10000?'No guard needed to stop it':'Boost it first']);
  if(/^Critical/.test(t)){const c=stat(/^Critical /)||1,d=box('xv-damage');for(let i=0;i<6;i++)d.append(E('i',i<c?'on':'',i<c?'✦':''));d.append(E('span',null,`One hit fills ${c} of 6 damage. Six and you lose.`));return d}
  if(/ Trigger$/.test(t)){const k=t.split(' ')[0],w={Critical:['+1','Critical'],Draw:['+1','Card drawn'],Heal:['−1','Damage healed'],Stand:['↻','A unit stands again'],Front:['All','Front row gets power'],Over:['100M','Huge power boost']}[k];
   return w&&flow(['+power','To one unit',true],'+',[w[0],w[1],true])}
  if(typeof CLANC!=='undefined'&&CLANC[t.split(', ')[0]]){const d=box('xv-clan');const[clan,...race]=t.split(', ');d.append(E('small',null,'Clan'),E('b',null,clan));if(race.length)d.append(E('small',null,'Race'),E('span',null,race.join(', ')));return d}
  return null}
 if(g==='yugioh'){
  if(/^(Level|Rank) /.test(t)){const d=box('xv-stars');for(let i=0;i<n;i++)d.append(E('i',null,'★'));return d}
  if(/^ATK /.test(t)){const a=t.match(/\d+|\?/g)||[];return flow([a[0],'Attack',true],'/',[a[1]||'—','Defense'])}
  return null}
 if(g==='magic'){
  if(/^Power and toughness/.test(t)){const a=t.match(/[\d*]+/g)||[];return flow([a[0],'Damage it deals',true],'/',[a[1],'Damage it can take'])}
  return null}
 if(g==='buddyfight'){
  if(/^Size /.test(t))return row('xv-ladder',[1,2,3].map(k=>[k,k<=n?'Used':'Free',k<=n]));
  if(/^Defense /.test(t))return flow(['Attack '+n,'or more',true],'→',['Destroyed','Less and it survives']);
  if(/^Power /.test(t))return flow([n,'Its attack',true],'vs',['Defense','Equal or higher destroys']);
  if(/^Critical /.test(t))return flow([n,'Damage per hit',true],'→',['Life','Goes down by '+n]);
  return null}
 if(g==='bakugan'&&/^G-Power/.test(t))return flow(['Your G','Bakugan + gate',true],'vs',['Their G','Higher one wins']);
 return null}
