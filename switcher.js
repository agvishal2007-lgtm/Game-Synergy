/* On phones the game switcher folds into one drop-down, so the page starts higher. */
(()=>{
 const nav=document.getElementById('nav'),bar=nav&&nav.parentElement;if(!bar)return;
 const b=document.createElement('button');b.type='button';b.className='nav-pick';b.setAttribute('aria-controls','nav');
 const shut=()=>{bar.classList.remove('open');b.setAttribute('aria-expanded','false')};
 const paint=()=>{const on=nav.querySelector('[aria-current=page]')||nav.querySelector('a');if(!on)return;
  b.replaceChildren(...[on.querySelector('svg'),on.querySelector('span')].filter(Boolean).map(x=>x.cloneNode(true)));
  const c=document.createElement('i');c.textContent='▾';c.setAttribute('aria-hidden','true');b.append(c);b.setAttribute('aria-label','Switch game, now '+on.textContent.trim())};
 b.addEventListener('click',()=>b.setAttribute('aria-expanded',String(bar.classList.toggle('open'))));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
 addEventListener('hashchange',shut);
 new MutationObserver(paint).observe(nav,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-current']});
 bar.insertBefore(b,nav);shut();paint();
})();

/* ---- The "Show" filter as a row of slanted banners: the plain select stays underneath and does the work. ---- */
(()=>{
 const HUES=['#e0245e','#7c3aed','#0d9488','#db2777','#4f46e5','#e8590c','#15803d','#9333ea','#0891b2','#c026d3'];
 const seen={};
 // Counts come from the headings on the page while everyone is showing.
 function counts(){const k=location.hash;const m=seen[k]||(seen[k]={});document.querySelectorAll('main h2,main h3').forEach(h=>{const n=h.querySelector('span,small');if(n&&/^\d+$/.test(n.textContent.trim()))m[h.firstChild.textContent.trim()]=n.textContent.trim()});return m}
 function dress(sel){
  const N=sel.id==='pshow'?counts():{};
  const lab=sel.closest('.psel');if(!lab)return;
  const sig=[...sel.options].map(o=>o.value+o.text+(N[o.value]||'')).join('|')+'#'+sel.value;
  let w=lab.nextElementSibling;if(!w||!w.classList.contains('funk'))w=null;
  if(w&&w.dataset.sig===sig)return;
  const open=w&&w.classList.contains('open');if(w)w.remove();
  w=document.createElement('div');w.className='funk'+(open?' open':'');w.dataset.sig=sig;lab.classList.add('funked');
  const head=lab.querySelector('span').textContent,opts=[...sel.options],at=Math.max(0,sel.selectedIndex);
  const now=document.createElement('button');now.type='button';now.className='funk-now';now.setAttribute('aria-expanded',String(!!open));now.style.setProperty('--h',HUES[at%HUES.length]);
  const small=document.createElement('small');small.textContent=head;const big=document.createElement('b');big.textContent=opts[at]?opts[at].text:'';now.append(small,big);
  const list=document.createElement('div');list.className='funk-list';list.setAttribute('role','group');list.setAttribute('aria-label',head);
  opts.forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.textContent=o.text;if(N[o.value]){const c=document.createElement('span');c.className='funk-n';c.textContent=N[o.value];b.append(c)}b.style.setProperty('--h',HUES[i%HUES.length]);b.setAttribute('aria-pressed',String(i===at));
   b.addEventListener('click',()=>{w.classList.remove('open');if(sel.value!==o.value){sel.value=o.value;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}))}else now.setAttribute('aria-expanded','false');setTimeout(()=>dress(sel))});list.append(b)});
  now.addEventListener('click',()=>now.setAttribute('aria-expanded',String(w.classList.toggle('open'))));
  w.append(now,list);lab.after(w)}
 const all=()=>document.querySelectorAll('.psel select').forEach(dress);
 new MutationObserver(all).observe(document.body,{childList:true,subtree:true});
 document.addEventListener('click',e=>{document.querySelectorAll('.funk.open').forEach(w=>{if(!w.contains(e.target)){w.classList.remove('open');w.firstChild.setAttribute('aria-expanded','false')}})});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.funk.open').forEach(w=>{w.classList.remove('open');w.firstChild.setAttribute('aria-expanded','false');w.firstChild.focus()})});
 all()})();

/* Drop-downs, buttons and search stripes take the colours of each game's own card back: main, accent, dark. */
(()=>{const C={vanguard:['#1668c4','#5cc8ff','#050d1a'],magic:['#80522a','#c99a5b','#22150a'],yugioh:['#a94f12','#f0a23c','#160903'],uno:['#cf1b25','#ffd400','#111111'],bakugan:['#d2430d','#ffc233','#3a0d02'],buddyfight:['#c10f2c','#ffffff','#121212'],onepiece:['#26307a','#d9b45a','#0b1030'],onepiece:['#263573','#d6b25e','#0e1233']};
 const paint=()=>{const g=(location.hash.match(/^#\/([a-z]+)/)||[])[1],c=C[g]||(typeof game!=='undefined'&&C[game])||['#7c3aed','#c4b5fd','#2a0f4d'],r=document.documentElement.style;['--pg','--pa','--pd'].forEach((k,i)=>r.setProperty(k,c[i]))};
 addEventListener('hashchange',paint);paint()})();
