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
