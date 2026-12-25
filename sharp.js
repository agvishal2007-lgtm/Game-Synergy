/* Sharp card pictures. The small local copy shows first; the same artwork in a bigger size then replaces it,
   from the game's own wiki. hires/<game>.json lists only pictures checked to match the local one. */
const HIWIKI={vg:['cardfight','vanguard'],ygo:['yugioh','yugioh'],bf:['buddyfight','buddyfight'],bk:['bakugan','bakugan']};
const HIMAP={},hiMap=dir=>HIMAP[dir]||(HIMAP[dir]=fetch(`hires/${HIWIKI[dir][1]}.json`).then(r=>r.ok?r.json():{}).catch(()=>({})));
const LOCAL=/images\/(vg|ygo|bf|bk)\/([^/?]+)\.webp/;
// width: how many real pixels are needed. 0 asks for the full original.
async function sharpen(im,width){
 const m=LOCAL.exec(im.dataset.local||im.getAttribute('src')||'');if(!m)return 0;
 const path=(await hiMap(m[1]))[m[2]];
 if(!path){im.classList.add('crisp');return 0}
 const url=`https://static.wikia.nocookie.net/${HIWIKI[m[1]][0]}/images/${path}/revision/latest${width?'/scale-to-width-down/'+width:''}?cb=gs`;
 if(+im.dataset.sharp>=(width||9999))return im.naturalWidth;
 const big=new Image();big.referrerPolicy='no-referrer';big.src=url;
 try{await big.decode()}catch(e){im.classList.add('crisp');return 0}
 if(big.naturalWidth>=big.naturalHeight)return 0; // a "not available" picture, not a card
 im.dataset.local=im.dataset.local||im.getAttribute('src');im.dataset.sharp=width||9999;
 im.referrerPolicy='no-referrer';im.src=url;return big.naturalWidth;
}
(()=>{
 const seen=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||!e.target.clientWidth)return;seen.unobserve(e.target);
  const need=e.target.clientWidth*(window.devicePixelRatio||1);sharpen(e.target,need>380?700:400)}),{rootMargin:'300px'});
 const watch=n=>{if(n.nodeType!==1)return;const L=n.tagName==='IMG'?[n]:n.querySelectorAll('img');
  // The wiki only hands out pictures to a request that does not say which site it came from.
  for(const i of L)if((i.getAttribute('src')||'').includes('static.wikia.nocookie.net'))i.referrerPolicy='no-referrer';
  for(const i of L)if(LOCAL.test(i.getAttribute('src')||'')&&!i.dataset.sharp){const go=()=>seen.observe(i);i.complete?go():i.addEventListener('load',go,{once:true})}};
 new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(watch))).observe(document.documentElement,{childList:true,subtree:true});
 watch(document.body||document.documentElement);
 // A light sharpening pass for the few cards that only exist small.
 const add=()=>document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="gs-crisp" color-interpolation-filters="sRGB"><feConvolveMatrix order="3" preserveAlpha="true" kernelMatrix="0 -0.2 0 -0.2 1.8 -0.2 0 -0.2 0"/></filter></svg>');
 document.body?add():addEventListener('DOMContentLoaded',add);
})();
/* A guide row's close-up is cut from the card, so it needs the full-size picture, not the thumbnail's. */
(()=>{
 const sharp=async z=>{const im=z.closest('.vsym-row')?.querySelector('.vsym-card img');if(!im)return;
  const set=u=>z.style.backgroundImage=`url('${u}')`,src=im.getAttribute('src')||'';
  if(src.includes('api.scryfall.com'))return set(src.replace('version=normal','version=png'));
  if(!LOCAL.test(im.dataset.local||src))return;
  const full=new Image();full.src=src;await full.decode().catch(()=>{});
  if(await sharpen(full,0)&&full.dataset.sharp){full.referrerPolicy='no-referrer';set(full.src)}};
 const seen=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;seen.unobserve(e.target);sharp(e.target)}),{rootMargin:'300px'});
 new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)n.querySelectorAll('.vsym-zoom').forEach(z=>seen.observe(z))}))).observe(document.documentElement,{childList:true,subtree:true});
})();
