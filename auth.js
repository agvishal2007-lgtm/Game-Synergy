// Sign-in for Game Synergy, using Firebase Authentication.
// The config values below are public identifiers, not secrets.
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,GoogleAuthProvider,OAuthProvider,EmailAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,signOut,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendPasswordResetEmail,sendEmailVerification,linkWithPopup,linkWithCredential,unlink,reauthenticateWithPopup,deleteUser} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const auth=getAuth(initializeApp({
  apiKey:"AIzaSyCbj0r4pBA11rmSzQ50RyLbt0eeVvJ0n0w",
  authDomain:"game-synergy.firebaseapp.com",
  projectId:"game-synergy",
  storageBucket:"game-synergy.firebasestorage.app",
  messagingSenderId:"326114612590",
  appId:"1:326114612590:web:d71a99b3ae3d13492e5d7f"
}));

/* ---------- small helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
function h(tag,props,...kids){
 const e=document.createElement(tag);
 for(const k in props||{}){const v=props[k];if(v==null||v===false)continue;
  if(k==='class')e.className=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);
  else if(k==='html')e.innerHTML=v;else e.setAttribute(k,v===true?'':v)}
 for(const c of kids.flat())if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));
 return e}
const toast=$('#toast');
function say(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(say.t);say.t=setTimeout(()=>toast.classList.remove('show'),5200)}

/* ---------- providers ---------- */
const PROV={
 google:{id:'google.com',label:'Google',make:()=>{const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return p}},
 microsoft:{id:'microsoft.com',label:'Microsoft',make:()=>{const p=new OAuthProvider('microsoft.com');p.setCustomParameters({prompt:'select_account'});return p}},
 yahoo:{id:'yahoo.com',label:'Yahoo',make:()=>new OAuthProvider('yahoo.com')}
};
const WAYS={'google.com':'google','microsoft.com':'microsoft','yahoo.com':'yahoo','password':'password'};
const LABEL={google:'Google',microsoft:'Microsoft',yahoo:'Yahoo',password:'Email and password'};
const MARK={
 google:'<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',
 microsoft:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#F25022" d="M1 1h10v10H1z"/><path fill="#7FBA00" d="M13 1h10v10H13z"/><path fill="#00A4EF" d="M1 13h10v10H1z"/><path fill="#FFB900" d="M13 13h10v10H13z"/></svg>',
 yahoo:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#6001D2"/><text x="12" y="16.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#fff">Y!</text></svg>'
};
const MIN_PASSWORD=8;
const photoOf=u=>u.photoURL||((u.providerData||[]).find(p=>p.photoURL)||{}).photoURL||'';
const looksLikeEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

/* Plain words for sign-in problems. Returns '' when the person simply closed the window. */
function describe(e,label){
 const c=String((e&&e.code)||'');
 if(c.includes('popup-closed')||c.includes('cancelled-popup'))return '';
 if(c.includes('popup-blocked'))return 'Your browser blocked the sign-in window. Allow pop-ups for this site, then try again.';
 if(c.includes('network'))return "Can't reach the internet, so you can't sign in right now.";
 if(c.includes('unauthorized-domain'))return "This website isn't on the Firebase Authorized domains list yet.";
 if(c.includes('operation-not-allowed'))return (label||'This way of signing in')+" isn't turned on yet. Try another way for now.";
 if(c.includes('account-exists-with-different-credential'))return 'You already have an account with this email. Sign in the way you used before, and '+(label||'this way')+' will be connected to it, so both work from now on.';
 if(c.includes('credential-already-in-use'))return 'That sign-in already belongs to a different Game Synergy account, so it cannot be added here.';
 if(c.includes('provider-already-linked'))return 'That way of signing in is already connected to this account.';
 if(c.includes('requires-recent-login'))return 'For your safety, sign out and sign back in, then try this again.';
 if(c.includes('email-already-in-use'))return 'An account with this email already exists. Log in instead, or reset your password if you forgot it.';
 if(c.includes('invalid-credential')||c.includes('wrong-password')||c.includes('user-not-found')||c.includes('invalid-login'))return label?label+" sign-in didn't finish. Press the button and try again.":"That email and password don't match. Check them and try again, or reset your password.";
 if(c.includes('invalid-email'))return "That doesn't look like an email address. Check it and try again.";
 if(c.includes('weak-password'))return 'Choose a longer password, with at least '+MIN_PASSWORD+' characters.';
 if(c.includes('too-many-requests'))return 'Too many tries in a row, so this is paused for now. Wait a few minutes and try again.';
 if(c.includes('user-disabled'))return 'This account has been turned off.';
 if(c.includes('web-storage')||c.includes('storage'))return 'Your browser is blocking the site data that sign-in needs. Allow site data for this site, or use another browser.';
 return "That didn't work. Please try again.";
}

/* ---------- emails used on this device (only ever stored in this browser) ---------- */
const KEY='gs-known';
const known=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return []}};
function remember(u){
 if(!u||!u.email)return;
 const ways=u.providerData.map(p=>WAYS[p.providerId]).filter(Boolean);
 const list=known().filter(k=>k.email!==u.email);list.unshift({email:u.email,ways});
 try{localStorage.setItem(KEY,JSON.stringify(list.slice(0,5)))}catch{}
}

/* ---------- signed-in state ---------- */
let ready=false,pending=null,opener=null;
window.GS_USER=null;

async function finishLink(u){
 const p=pending;pending=null;if(!p||!p.cred)return;
 try{await linkWithCredential(u,p.cred);say(p.label+' is connected. Either way now opens this account.')}
 catch(e){const m=describe(e,p.label);if(m)say(m)}
}

async function providerSignIn(way,fail){
 const P=PROV[way];
 try{await signInWithPopup(auth,P.make());closeDialog();return}
 catch(e){
  if(e.code==='auth/account-exists-with-different-credential'){
   const C=way==='google'?GoogleAuthProvider:OAuthProvider;
   pending={cred:C.credentialFromError(e),label:P.label};
  }
  if(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'){
   try{await signInWithRedirect(auth,P.make());return}catch(e2){e=e2}
  }
  fail(describe(e,P.label));
 }
}
getRedirectResult(auth).catch(e=>{const m=describe(e);if(m)say(m)});

/* ---------- header button and menu ---------- */
const box=$('#account');
function paintHeader(u){
 window.GS_USER=u?{name:u.displayName||(u.email||'Player').split('@')[0],photo:photoOf(u),uid:u.uid}:null;
 box.textContent='';
 if(!u){
  const b=h('button',{class:'signin',type:'button','aria-label':'Sign in',html:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="8" r="4.2" fill="currentColor"/><path d="M3.5 21c0-4.6 3.8-7 8.5-7s8.5 2.4 8.5 7z" fill="currentColor"/></svg><span>Sign in</span>'});
  b.addEventListener('click',()=>openDialog('login',b));box.append(b);
 }else{
  const name=window.GS_USER.name;
  const av=h('button',{class:'avatar',type:'button','aria-haspopup':'true','aria-expanded':'false','aria-label':'Account menu for '+name});
  if(photoOf(u))av.append(h('img',{src:photoOf(u),alt:'',referrerpolicy:'no-referrer'}));else av.textContent=name[0].toUpperCase();
  const menu=h('div',{class:'menu',hidden:true},
   h('p',{},name),
   h('a',{href:'#/settings/account',class:'menu-link'},'Settings'),
   h('button',{type:'button',onclick:()=>signOut(auth)},'Sign out'));
  box.append(h('div',{class:'me'},av,menu));
  av.addEventListener('click',e=>{e.stopPropagation();menu.hidden=!menu.hidden;av.setAttribute('aria-expanded',String(!menu.hidden))});
  menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.hidden=true});
 }
 dispatchEvent(new CustomEvent('gs-auth'));
}
addEventListener('click',()=>{const m=$('.menu',box);if(m&&!m.hidden){m.hidden=true;$('.avatar',box).setAttribute('aria-expanded','false')}});
addEventListener('keydown',e=>{if(e.key==='Escape'){const m=$('.menu',box);if(m&&!m.hidden){m.hidden=true;$('.avatar',box).focus()}}});

/* ---------- sign-in dialog ---------- */
let dlg=null,mode='login';
function field(label,input){return h('label',{class:'fld'},h('span',{},label),input)}
function openDialog(m,from){
 mode=m||'login';opener=from||document.activeElement;
 if(!dlg){
  dlg=h('div',{id:'gsdlg',class:'overlay',hidden:true});
  dlg.addEventListener('mousedown',e=>{if(e.target===dlg)closeDialog()});
  dlg.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.stopPropagation();closeDialog();return}
   if(e.key!=='Tab')return;
   const f=[...dlg.querySelectorAll('button:not([disabled]),input,a[href]')].filter(x=>x.offsetParent);
   if(!f.length)return;const a=f[0],z=f[f.length-1];
   if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
   else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  });
  document.body.append(dlg);
 }
 paintDialog();dlg.hidden=false;document.body.classList.add('noscroll');
 (dlg.querySelector('input,button.provider')||dlg.querySelector('button')).focus();
}
function closeDialog(){
 if(!dlg||dlg.hidden)return;dlg.hidden=true;document.body.classList.remove('noscroll');
 if(opener&&opener.isConnected)opener.focus();
}
function go(m){mode=m;paintDialog();(dlg.querySelector('input')||dlg.querySelector('button')).focus()}

function paintDialog(){
 dlg.textContent='';
 const err=h('p',{class:'err',role:'alert'});
 const box=h('div',{class:'dialog',role:'dialog','aria-modal':'true','aria-labelledby':'gsdlg-h'});
 const close=h('button',{type:'button',class:'x','aria-label':'Close',onclick:closeDialog},'×');
 const back=h('button',{type:'button',class:'linkbtn',onclick:()=>go('login')},'← Back to log in');
 const privacy=h('p',{class:'tiny'},h('a',{href:'#/privacy',onclick:closeDialog},'Privacy Policy'),' · ',h('a',{href:'#/terms',onclick:closeDialog},'Terms of Use'));

 if(mode==='reset'){
  const em=h('input',{type:'email',autocomplete:'email',required:true});
  const go1=h('button',{type:'submit',class:'primary'},'Send reset link');
  const form=h('form',{novalidate:true},field('Email',em),err,go1);
  form.addEventListener('submit',async ev=>{
   ev.preventDefault();err.textContent='';
   if(!looksLikeEmail(em.value)){err.textContent='Enter your email address.';return}
   go1.disabled=true;
   try{await sendPasswordResetEmail(auth,em.value.trim())}
   catch(e){const c=String(e.code||'');if(c.includes('invalid-email')||c.includes('network')||c.includes('too-many')){err.textContent=describe(e);go1.disabled=false;return}}
   box.textContent='';
   box.append(close,h('h2',{id:'gsdlg-h'},'Check your email'),
    h('p',{class:'sub',role:'status'},"If there's an account for "+em.value.trim()+", a link to choose a new password is on its way. It can take a few minutes, so check your spam folder too."),
    h('p',{class:'sub'},'If you signed up with Google, Microsoft or Yahoo, use that button to log in instead.'),
    back);
   $('button.linkbtn',box).focus();
  });
  box.append(close,h('h2',{id:'gsdlg-h'},'Reset your password'),h('p',{class:'sub'},"Enter the email you signed up with and we'll send you a link."),form,h('div',{class:'links'},h('button',{type:'button',class:'linkbtn',onclick:()=>go('find')},'Forgot which email you used?')),back);
 }
 else if(mode==='find'){
  const list=known();
  box.append(close,h('h2',{id:'gsdlg-h'},'Find your email'),
   h('p',{class:'sub'},"Game Synergy can't look up an account by name or phone, because that would let anyone find out who has an account. These can help you remember:"),
   h('h3',{},'Used in this browser'),
   list.length?h('ul',{class:'plain'},list.map(k=>h('li',{},h('strong',{},k.email),' ',h('span',{class:'mut'},'· '+k.ways.map(w=>LABEL[w]).join(', '))))):h('p',{class:'mut'},'Nothing saved here yet.'),
   list.length?h('button',{type:'button',class:'linkbtn',onclick:()=>{localStorage.removeItem(KEY);paintDialog();(dlg.querySelector('button.linkbtn')||dlg.querySelector('button')).focus()}},'Forget these on this device'):null,
   h('h3',{},'Other places to look'),
   h('ul',{class:'plain'},h('li',{},'Search your inboxes for "Game Synergy". We send a confirmation email when you sign up with an email and password.'),h('li',{},'If you used Google, Microsoft or Yahoo, you do not need to remember an email. Just press that button.')),
   back);
 }
 else{
  const signup=mode==='signup';
  const ico=d=>h('span',{class:'ico','aria-hidden':'true',html:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>'});
  const MAIL='<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>';
  const LOCK='<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>';
  const ENTER='<path d="M13 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5M3 12h11m-4-4 4 4-4 4"/>';
  const em=h('input',{type:'email',autocomplete:'email',placeholder:'you@example.com',required:true,'aria-label':'Email'});
  const pw=h('input',{type:'password',autocomplete:signup?'new-password':'current-password',required:true,'aria-label':'Password'});
  const pw2=h('input',{type:'password',autocomplete:'new-password','aria-label':'Type the password again'});
  const showBox=h('input',{type:'checkbox',id:'gs-show'});
  showBox.addEventListener('change',()=>{pw.type=pw2.type=showBox.checked?'text':'password'});
  const lbl=h('span',{},signup?'Create account':'Log in');
  const submit=h('button',{type:'submit',class:'primary'},ico(ENTER),lbl);
  const seg=h('div',{class:'seg',role:'tablist','aria-label':'Log in or sign up'},
   h('button',{type:'button',role:'tab','aria-selected':String(!signup),class:signup?'':'on',onclick:()=>go('login')},'Log In'),
   h('button',{type:'button',role:'tab','aria-selected':String(signup),class:signup?'on':'',onclick:()=>go('signup')},'Sign Up'));
  const provs=h('div',{class:'provs'},Object.keys(PROV).map(w=>{
   const b=h('button',{type:'button',class:'provider'},h('span',{class:'pm',html:MARK[w]}),'Continue with '+PROV[w].label);
   b.addEventListener('click',async()=>{err.textContent='';box.querySelectorAll('button').forEach(x=>x.disabled=true);
    await providerSignIn(w,m=>{err.textContent=m});
    box.querySelectorAll('button').forEach(x=>x.disabled=false)});
   return b}));
  const form=h('form',{novalidate:true},
   field('Email',h('span',{class:'inp'},ico(MAIL),em)),
   field('Password',h('span',{class:'inp'},ico(LOCK),pw)),
   signup?field('Type the password again',h('span',{class:'inp'},ico(LOCK),pw2)):null,
   h('label',{class:'chk',for:'gs-show'},showBox,'Show password'),
   err,submit);
  form.addEventListener('submit',async ev=>{
   ev.preventDefault();err.textContent='';
   const probs=[];
   if(!looksLikeEmail(em.value))probs.push('Enter your email address.');
   if(!signup&&!pw.value)probs.push('Enter your password.');
   if(signup){if(pw.value.length<MIN_PASSWORD)probs.push('Choose a password with at least '+MIN_PASSWORD+' characters.');else if(pw.value!==pw2.value)probs.push("The two passwords don't match.")}
   if(probs.length){err.textContent=probs.join(' ');return}
   submit.disabled=true;lbl.textContent='One moment…';
   try{
    if(signup){
     const r=await createUserWithEmailAndPassword(auth,em.value.trim(),pw.value);
     try{await sendEmailVerification(r.user);say('Welcome! We sent a confirmation email to '+r.user.email+'.')}catch{say('Welcome to Game Synergy!')}
    }else await signInWithEmailAndPassword(auth,em.value.trim(),pw.value);
    closeDialog();
   }catch(e){err.textContent=describe(e);submit.disabled=false;lbl.textContent=signup?'Create account':'Log in'}
  });
  box.append(close,h('h2',{id:'gsdlg-h',class:'ctr'},signup?'Create your account':'Log in'),
   seg,provs,h('p',{class:'or'},h('span',{},'or use your email')),form,
   signup?null:h('div',{class:'links two'},
    h('button',{type:'button',class:'linkbtn',onclick:()=>go('reset')},'Forgot your password?'),
    h('button',{type:'button',class:'linkbtn',onclick:()=>go('find')},'Forgot which email you used?')),
   privacy);
 }
 dlg.append(box);
}
window.GS_AUTH={open:openDialog};

/* ---------- Account and Privacy pages ---------- */
function privacyView(){
 const li=t=>h('li',{},t);
 return h('section',{class:'page-narrow enter'},
  h('h1',{},'Privacy Policy'),
  h('p',{class:'mut'},'Game Synergy is a fan-made learning site run by one person. Everything on it works without an account.'),
  h('h2',{},'Without an account'),
  h('p',{},'Nothing about you is collected or saved by this site. The one outside request is Magic card search and card pictures, which ask Scryfall for the card name you type.'),
  h('h2',{},'With an account'),
  h('ul',{},li('Sign-in is handled by Firebase Authentication, a Google service. It stores your email address, a user ID and which sign-in methods you use.'),li('If you sign in with Google, Microsoft or Yahoo, it also receives your name and picture from them, which show in the header.'),li('If you use an email and password, Firebase stores the password in a scrambled form. This site never sees it.'),li('There are no ads, nothing is sold, and no analytics or tracking tools are added by this site.')),
  h('h2',{},'In your browser'),
  h('p',{},'Firebase keeps you signed in using your browser\'s storage. This site also remembers up to five emails you used on this device, only on this device, to help with "Forgot which email you used?". You can clear them from that screen.'),
  h('h2',{},'Removing your data'),
  h('p',{},'While signed in, open Account & sign-in and use Delete my account. That removes the account from Firebase. To stop Google, Microsoft or Yahoo sharing details, you can also remove Game Synergy in your account settings with them.'),
  h('p',{class:'mut'},'Game Synergy is not affiliated with Wizards of the Coast, Bushiroad, Konami or Mattel.'));
}

function termsView(){
 const li=t=>h('li',{},t);
 return h('section',{class:'page-narrow enter'},
  h('h1',{},'Terms of Use'),
  h('p',{class:'mut'},'Last updated December 17, 2026. By using Game Synergy you agree to these terms. They are short on purpose.'),
  h('h2',{},'What this site is'),
  h('p',{},'Game Synergy is a free, fan-made learning site run by one person. It is not affiliated with or endorsed by Wizards of the Coast, Bushiroad, Konami or Mattel. Game names, card names and characters belong to their owners. The icons and drawings here are original.'),
  h('h2',{},'The guides'),
  h('ul',{},li('The rules, decks, history and lore are written from general knowledge and are not checked against the official rulebooks. Some pages are marked Unverified. If the official rules say something different, the official rules win.'),li('Guides are for learning and fun. They are not official, tournament-approved or professional advice.'),li('Everything is provided as it is, with no promise that it is complete, correct or always available.')),
  h('h2',{},'Accounts'),
  h('ul',{},li('An account is optional. Every guide works without one.'),li('Accounts are for people aged 13 and older. If you are younger, ask a parent or guardian first.'),li('Keep your sign-in details to yourself. You are responsible for what happens on your account.'),li('Do not try to break the site, get into someone else\'s account, or use it to harm others.'),li('Accounts that misuse the site may be turned off. You can delete your own account at any time from Account & sign-in.')),
  h('h2',{},'Changes'),
  h('p',{},'The site and these terms can change. If a change matters, the date above will change too. Using the site after that means you accept the new version.'),
  h('h2',{},'Your data'),
  h('p',{},'How sign-in information is handled is explained in the ',h('a',{href:'#/privacy'},'Privacy Policy'),'.'));
}

function accountSection(){
 const u=auth.currentUser;
 if(!ready)return h('div',{class:'account-stack'},h('h2',{},'Account'),h('p',{class:'mut'},'Checking how you sign in…'));
 if(!u){
  const b=h('button',{type:'button',class:'primary',onclick:()=>openDialog('login',b)},'Log in or sign up');
  return h('div',{class:'account-stack'},h('h2',{},'Account'),
   h('div',{class:'panel'},h('p',{},"You're using Game Synergy without an account. Every guide works."),
    h('p',{class:'mut'},'Log in to get a profile, with a backup way to get in if one stops working. You can use Google, Microsoft, Yahoo, or an email and password.'),
    h('div',{class:'row'},b)),
   h('p',{class:'mut'},h('a',{href:'#/privacy'},'Privacy Policy'),' · ',h('a',{href:'#/terms'},'Terms of Use')));
 }
 const ways=u.providerData.map(p=>WAYS[p.providerId]).filter(Boolean);
 const msg=h('p',{class:'err',role:'alert'}),ok=h('p',{class:'ok',role:'status'});
 const run=async(fn,done,label)=>{msg.textContent='';ok.textContent='';
  try{await fn();await auth.currentUser.reload();paintHeader(auth.currentUser);renderPage(location.hash.slice(2));const o=$('.ok');if(o)o.textContent=done}
  catch(e){msg.textContent=describe(e,label)||''}};
 const name=window.GS_USER.name;
 const av=h('span',{class:'av big'});if(photoOf(u))av.append(h('img',{src:photoOf(u),alt:'',referrerpolicy:'no-referrer'}));else av.textContent=name[0].toUpperCase();

 const list=h('ul',{class:'plain ways'},ways.map(w=>h('li',{},w==='password'?null:h('span',{class:'pm',html:MARK[w]}),h('span',{class:'wlabel'},h('strong',{},LABEL[w]),w==='password'?h('span',{class:'mut'},' · '+u.email):null),
  ways.length>1?h('button',{type:'button',class:'linkbtn danger','aria-label':'Remove '+LABEL[w]+' sign-in',onclick:()=>run(()=>unlink(auth.currentUser,w==='password'?'password':PROV[w].id),LABEL[w]+' sign-in was removed.')},'Remove'):null)));
 const adds=Object.keys(PROV).filter(w=>!ways.includes(w)).map(w=>h('button',{type:'button',class:'btn',onclick:()=>run(()=>linkWithPopup(auth.currentUser,PROV[w].make()),PROV[w].label+' is connected. Either way now opens this account.',PROV[w].label)},h('span',{class:'pm',html:MARK[w]}),'Add '+PROV[w].label));
 let pwForm=null;
 if(!ways.includes('password')&&u.email){
  const a=h('input',{type:'password',autocomplete:'new-password'}),b=h('input',{type:'password',autocomplete:'new-password'});
  pwForm=h('form',{class:'inline-form',hidden:true,novalidate:true},
   h('p',{class:'mut'},'You will log in with '+u.email+' and this password. Make it a new one just for Game Synergy.'),
   field('New password',a),field('Type it again',b),
   h('div',{class:'row'},h('button',{type:'submit',class:'primary'},'Save password'),h('button',{type:'button',class:'btn',onclick:()=>{pwForm.hidden=true}},'Cancel')));
  pwForm.addEventListener('submit',ev=>{ev.preventDefault();
   if(a.value.length<MIN_PASSWORD){msg.textContent='Choose a password with at least '+MIN_PASSWORD+' characters.';return}
   if(a.value!==b.value){msg.textContent="The two passwords don't match.";return}
   run(()=>linkWithCredential(auth.currentUser,EmailAuthProvider.credential(u.email,a.value)),'You can now also log in with '+u.email+' and this password.')});
  adds.push(h('button',{type:'button',class:'btn',onclick:()=>{pwForm.hidden=false;a.focus()}},'Add a password'));
 }
 const verify=(!u.emailVerified&&u.email&&ways.includes('password'))?h('div',{class:'note'},h('p',{},'Your email is not confirmed yet. Check your inbox for our message.'),h('button',{type:'button',class:'btn',onclick:async()=>{try{await sendEmailVerification(u);ok.textContent='Confirmation email sent to '+u.email+'.'}catch(e){msg.textContent=describe(e)}}},'Send it again')):null;

 const del=h('input',{type:'text',autocomplete:'off','aria-label':'Type DELETE to confirm'});
 const delBtn=h('button',{type:'button',class:'btn danger-solid',disabled:true},'Delete my account');
 del.addEventListener('input',()=>{delBtn.disabled=del.value.trim()!=='DELETE'});
 delBtn.addEventListener('click',async()=>{msg.textContent='';
  const attempt=()=>deleteUser(auth.currentUser);
  try{await attempt();say('Your account was deleted.');location.hash='#/'}
  catch(e){
   const oauth=ways.find(w=>w!=='password');
   if(String(e.code).includes('requires-recent-login')&&oauth){
    try{await reauthenticateWithPopup(auth.currentUser,PROV[oauth].make());await attempt();say('Your account was deleted.');location.hash='#/';return}catch(e2){e=e2}
   }
   msg.textContent=describe(e)}
 });

 const resetBtn=ways.includes('password')?h('button',{type:'button',class:'btn',onclick:async()=>{msg.textContent='';ok.textContent='';try{await sendPasswordResetEmail(auth,u.email);ok.textContent='A password reset link is on its way to '+u.email+'.'}catch(e){msg.textContent=describe(e)}}},'Reset password'):null;
 return h('div',{class:'account-stack'},
  h('h2',{},'Account'),
  h('div',{class:'panel'},h('div',{class:'who'},av,h('div',{},h('strong',{},name),h('div',{class:'mut'},u.email||'No email on file')))),
  verify,msg,ok,
  h('div',{class:'panel'},h('h3',{},'Sign-in details'),
   h('p',{},'Sign-in email: ',h('strong',{class:'wrapany'},u.email||'none')),
   h('p',{class:'mut'},"Game Synergy can't show your current password. If you sign in with a password, you can get a reset link at this email. If you use Google, Microsoft or Yahoo, manage your password with that provider."),
   resetBtn?h('div',{class:'row'},resetBtn):null),
  h('div',{class:'panel',id:'ways'},h('h3',{},'Ways to sign in'),
   h('p',{class:'mut'},'Every way here opens this same account. Add a backup so you can still get in if one way stops working.'),
   list,ways.length===1?h('p',{class:'mut'},'You have one way in right now. It cannot be removed until you add another.'):null,
   h('div',{class:'row wrap'},adds),pwForm),
  h('div',{class:'row'},h('button',{type:'button',class:'btn',onclick:()=>signOut(auth)},'Sign out')),
  h('div',{class:'panel danger-zone'},h('h3',{},'Delete my account'),h('p',{class:'mut'},'This permanently deletes your Game Synergy account. The guides keep working without one. Type DELETE to confirm.'),h('div',{class:'row wrap'},del,delBtn)));
}

/* ---------- Settings (modeled on Study Forge's, adapted) ---------- */
const CATS=[
 {slug:'appearance',title:'Appearance',blurb:'Text size, motion, and the name in your greeting.'},
 {slug:'games',title:'Games',blurb:'Which page opens first when you visit.'},
 {slug:'account',title:'Account and sign-in',blurb:'Your profile, the ways you sign in, and your password.',grouped:true},
 {slug:'data',title:'Privacy and data',blurb:'What this device remembers, and where to read the rules.',grouped:true}
];
const GAMEOPTS=[['','All games (home)'],['magic','Magic: The Gathering'],['vanguard','Cardfight!! Vanguard'],['uno','Uno'],['yugioh','Yu-Gi-Oh!']];
const P=()=>window.GS_PREFS;

function choiceGroup(name,legend,opts,current,onpick){
 return h('fieldset',{class:'choices'},h('legend',{},legend),opts.map(([v,t])=>{
  const id='c-'+name+'-'+(v||'none'),r=h('input',{type:'radio',name,id,value:v});if(v===current)r.checked=true;
  r.addEventListener('change',()=>onpick(v));return h('label',{class:'choice',for:id},r,h('span',{},t))}))
}
function appearanceSection(){
 const p=P().get();
 const nm=h('input',{type:'text',maxlength:'24',autocomplete:'off',placeholder:(window.GS_USER&&window.GS_USER.name)||'Your name',value:p.name||'','aria-label':'Name for the greeting'});
 const saved=h('p',{class:'ok',role:'status'});
 const calm=h('input',{type:'checkbox',id:'calm'});calm.checked=!!p.calm;calm.addEventListener('change',()=>P().set({calm:calm.checked}));
 const form=h('form',{class:'inline-form',novalidate:true},field('Name for the greeting',nm),h('div',{class:'row'},h('button',{type:'submit',class:'btn'},'Save name'),h('button',{type:'button',class:'btn',onclick:()=>{nm.value='';P().set({name:''});saved.textContent='Back to your account name.'}},'Use my account name')),saved);
 form.addEventListener('submit',e=>{e.preventDefault();P().set({name:nm.value.trim()});saved.textContent=nm.value.trim()?'Saved. The home page will greet you as '+nm.value.trim()+'.':'Back to your account name.'});
 return h('div',{class:'account-stack'},
  h('h2',{},'Appearance'),
  h('div',{class:'panel'},choiceGroup('size','Text size',[['','Normal'],['large','Large'],['xl','Extra large']],p.size||'',v=>P().set({size:v}))),
  h('div',{class:'panel'},h('h3',{},'Motion'),h('label',{class:'chk',for:'calm'},calm,'Turn off animations'),h('p',{class:'mut'},"Cards stop fading in and the colors stop sliding. Your device's own reduce-motion setting is always respected too.")),
  h('div',{class:'panel'},h('h3',{},'Greeting name'),h('p',{class:'mut'},'Shown on the home page. It is kept only on this device.'),form));
}
function gamesSection(){
 const p=P().get();
 return h('div',{class:'account-stack'},h('h2',{},'Games'),
  h('div',{class:'panel'},choiceGroup('start','Open this first when I visit',GAMEOPTS,p.start||'',v=>P().set({start:v})),
   h('p',{class:'mut'},'This only applies when you open the site with no page in the address. All games is always one tap away in the switcher.')));
}
function dataSection(){
 const list=known();
 const again=msg=>{renderPage(location.hash.slice(2));const o=$('.ok');if(o)o.textContent=msg};
 return h('div',{class:'account-stack'},h('h2',{},'Privacy and data'),
  h('div',{class:'panel'},h('h3',{},'Emails used on this device'),
   list.length?h('ul',{class:'plain'},list.map(k=>h('li',{},h('strong',{class:'wrapany'},k.email),' ',h('span',{class:'mut'},'· '+k.ways.map(w=>LABEL[w]).join(', '))))):h('p',{class:'mut'},'Nothing saved here.'),
   h('p',{class:'mut'},'These help with "Forgot which email you used?". They never leave this device.'),
   list.length?h('div',{class:'row'},h('button',{type:'button',class:'btn',onclick:()=>{localStorage.removeItem(KEY);again('')}},'Forget these emails')):null),
  h('div',{class:'panel'},h('h3',{},'Everything saved on this device'),
   h('p',{class:'mut'},'Your settings and the emails above live in this browser. Clearing them does not sign you out or touch your account.'),
   h('div',{class:'row'},h('button',{type:'button',class:'btn',onclick:()=>{localStorage.removeItem(KEY);localStorage.removeItem('gs-prefs');P().apply();again('Cleared. Settings are back to their defaults.')}},'Clear settings and saved emails')),h('p',{class:'ok',role:'status'})),
  h('div',{class:'panel'},h('h3',{},'The rules'),h('p',{},h('a',{href:'#/privacy'},'Privacy Policy'),' · ',h('a',{href:'#/terms'},'Terms of Use')),h('p',{class:'mut'},'To delete your account, open Account and sign-in.')));
}
const SECTIONS={appearance:appearanceSection,games:gamesSection,account:accountSection,data:dataSection};

function settingsView(slug){
 const everything=slug==='all',chosen=CATS.find(c=>c.slug===slug)||null;
 const showing=everything?CATS:chosen?[chosen]:[];
 const lnk=(href,text,on)=>h('a',{href,class:on?'active':null,'aria-current':on?'page':null},text);
 const sec=h('section',{class:'page-narrow settings-page enter'},
  h('p',{class:'eyebrow ctr-left'},'Preferences'),h('h1',{},'Settings'),
  h('p',{class:'mut'},chosen?chosen.blurb:everything?'Every setting on one page.':'Choose what you want to change.'));
 if(chosen||everything){
  sec.append(h('nav',{class:'settings-nav','aria-label':'Settings categories'},lnk('#/settings','All categories',false),CATS.map(c=>lnk('#/settings/'+c.slug,c.title,c===chosen)),lnk('#/settings/all','Everything',everything)));
 }else{
  sec.append(h('nav',{'aria-label':'Settings categories'},h('ul',{class:'settings-index'},CATS.map(c=>h('li',{},h('a',{href:'#/settings/'+c.slug},h('strong',{},c.title),h('span',{class:'mut'},c.blurb)))))),
   h('p',{},h('a',{class:'btn',href:'#/settings/all'},'Show every setting on one page')));
 }
 showing.forEach(c=>{const d=h('div',{class:'settings-category','data-category':c.slug});d.append(SECTIONS[c.slug]());sec.append(d)});
 sec.append(h('p',{class:'mut settings-legal'},h('a',{href:'#/terms'},'Terms of Use'),' · ',h('a',{href:'#/privacy'},'Privacy Policy')));
 return sec;
}

function renderPage(k){
 const root=$('#app');if(!root)return;
 const seg=k.split('/');
 if(seg[0]==='account'){location.replace('#/settings/account');return}
 root.textContent='';
 root.append(seg[0]==='privacy'?privacyView():seg[0]==='terms'?termsView():settingsView(seg[1]||''));
 const cat=CATS.find(c=>c.slug===seg[1]);
 document.title=(seg[0]==='privacy'?'Privacy Policy':seg[0]==='terms'?'Terms of Use':cat?cat.title+' · Settings':'Settings')+' · Game Synergy';
}
const pageKey=()=>{const k=location.hash.slice(2);return ['account','privacy','terms','settings'].includes(k.split('/')[0])?k:''};
addEventListener('gs-page',e=>renderPage(e.detail));
addEventListener('hashchange',()=>{if(pageKey()&&!document.getElementById('app').firstChild)renderPage(pageKey())});
if(pageKey())renderPage(pageKey());

/* ---------- start ---------- */
onAuthStateChanged(auth,async u=>{
 ready=true;paintHeader(u);
 if(u){remember(u);if(pending)await finishLink(u)}
 if(pageKey()&&pageKey()!=='privacy'&&pageKey()!=='terms'&&!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#app form')))renderPage(pageKey());
},()=>{ready=true;paintHeader(null)});
