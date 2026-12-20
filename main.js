setTimeout(()=>{const l=document.getElementById('loader');if(l)l.remove()},2600);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const BOOK='https://www.joinblvd.com/b/icmedspa/widget#/cart';
const TREATMENTS=[
['Botox Full Face',850,'per session','Smoother lines, never frozen.','Bestseller','img/batch3-11.webp','img/batch3-11.webp'],
['Dermal Fillers',600,'per syringe','Restore volume in cheeks, lips and jawline.','','img/batch3-02.webp','img/batch3-02.webp'],
['Morpheus8',750,'face session','Tighten skin and smooth texture.','','img/batch3-07.webp','img/batch3-07.webp'],
['XERF Tightening',2000,'per session','Non-surgical lift for face and neck.','New','img/batch5-02.webp','img/batch5-02.webp']];
const PRICES=[['Liquid BBL',2800,'200 ml · from'],['Botox Full Face',850,'per session'],['Dermal Fillers',600,'per syringe · from'],
['Morpheus8',750,'face session'],['XERF Tightening',2000,'per session'],['Medical Facial',160,'60 minutes'],
['Head Spa',120,'per session'],['IV Therapy',150,'per drip · from'],['Laser Hair Removal',35,'per area · from'],['PRP Treatment',400,'per session']];
const money=n=>'$'+n.toLocaleString();

/* ticker + claims + hero word */
const tick=['Free consultation, always','Manhattan · Brooklyn · Staten Island','14 E 60th St, New York','Call (929) 559-1398','Book online in minutes','Financing: Cherry + CareCredit'];
$('#tickerTrack').innerHTML=Array(4).fill(tick.map(t=>`<span>${t}</span><i>●</i>`).join('')).join('');
const claims=['Results that look natural','Prices you see upfront','No surgery','Free consult'];
$('#claimsTrack').innerHTML=Array(4).fill(claims.map(t=>`<span>${t}</span><i>✦</i>`).join('')).join('');
$('.hero-word').innerHTML='IC MED SPA'.split('').map(c=>`<span>${c===' '?'&nbsp;':c}</span>`).join('');

/* cards, prices, reel, notes */
$('#grid4').innerHTML=TREATMENTS.map(([n,p,u,d,tag,img,alt])=>`
<article class="card reveal"><div class="card-media">${tag?`<span class="card-tag${tag==='New'?' blue':''}">${tag}</span>`:''}
<img class="main" src="${img}" alt="${n} at IC Med Spa"><img class="alt" src="${alt}" alt="">
<button class="quick" type="button" data-add="${n}" data-price="${p}">Book · ${money(p)}</button></div>
<div class="card-row"><h3>${n}</h3><span class="pr">${money(p)}</span></div><p class="mono dim">${u}</p><p>${d}</p></article>`).join('');
$('#priceList').innerHTML=PRICES.map(([n,p,u])=>`<div class="price-row reveal"><div><h3>${n}</h3><p>${u}</p></div>
<b>${money(p)}${u.includes('from')?'+':''}</b><button type="button" data-add="${n}" data-price="${p}">Book</button></div>`).join('');
const reel=[['batch5-01','Liquid BBL'],['batch3-11','Botox'],['batch5-14','Glow up'],['batch3-16','Head Spa'],['batch5-03','IV Therapy'],['batch2-07','Before & after'],['batch4-02','Upper East Side'],['batch5-11','Real results']];
const rt=$('#reelTrack');if(rt)rt.innerHTML=[...reel,...reel].map(([f,t])=>`<figure><img src="img/${f}.webp" alt="${t} result at IC Med Spa"><figcaption>${t} · @ic_med_spa_</figcaption></figure>`).join('');
const notes=[['batch3-04','Result study, no. 4',4,30,-5],['batch5-04','Morpheus8',26,90,4],['batch2-09','Inside the clinic',50,20,-3],['batch5-13','Real results, up close',72,110,6]];
$('#notesStage').innerHTML=notes.map(([f,t,x,y,r])=>`<figure class="note" style="left:${x}%;top:${y}px;transform:rotate(${r}deg)">
<img src="img/${f}.webp" alt="${t}"><figcaption>${t} · Drag me ↔</figcaption></figure>`).join('');

/* menu + bag */
const menu=$('#menu'),bag=$('#bag'),scrim=$('#scrim');let items=[];
$('#menuBtn').onclick=()=>{menu.classList.toggle('open')};
$$('.menu a').forEach(a=>a.onclick=()=>menu.classList.remove('open'));
const setBag=o=>{bag.classList.toggle('open',o);scrim.classList.toggle('on',o)};
$('#bagBtn').onclick=()=>setBag(true);$('#bagClose').onclick=()=>setBag(false);scrim.onclick=()=>setBag(false);
function renderBag(){$('#bagCount').textContent=items.length;
$('#bagItems').innerHTML=items.length?items.map(([n,p],i)=>`<div class="bag-item"><span>${n}</span><span>${money(p)} <button data-rm="${i}" aria-label="Remove">×</button></span></div>`).join('')
:'<p class="body">Nothing added yet. Tap “Add to bag” on a treatment.</p>';
$('#bagTotal').textContent=money(items.reduce((s,x)=>s+x[1],0));
$$('[data-rm]').forEach(b=>b.onclick=()=>{items.splice(+b.dataset.rm,1);renderBag()});}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');setTimeout(()=>el.classList.remove('on'),2400)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;
items.push([b.dataset.add,+b.dataset.price]);renderBag();toast(b.dataset.add+' added — free consultation included')});
renderBag();
const jf=$('#joinForm');if(jf)jf.onsubmit=e=>{e.preventDefault();$('#joinMsg').textContent='Thanks — book your free consultation online or call (929) 559-1398.';e.target.reset()};

/* drag notes */
$$('.note').forEach(el=>{let sx,sy,ox,oy,drag=false;
el.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;sy=e.clientY;ox=el.offsetLeft;oy=el.offsetTop;el.setPointerCapture(e.pointerId);el.style.zIndex=9});
el.addEventListener('pointermove',e=>{if(drag){el.style.left=ox+e.clientX-sx+'px';el.style.top=oy+e.clientY-sy+'px'}});
el.addEventListener('pointerup',()=>drag=false)});

/* motion: Lenis + GSAP (same libraries as reference) */
gsap.registerPlugin(ScrollTrigger);
const lenis=new Lenis({lerp:.09,smoothWheel:true});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(t){e.preventDefault();lenis.scrollTo(t,{offset:-70})}}));
gsap.from('.hero-word span',{yPercent:115,stagger:.055,duration:1.1,ease:'power4.out',delay:.15});
gsap.from('.hero-copy > *',{y:44,opacity:0,stagger:.12,duration:1,ease:'power3.out',delay:.35});
gsap.to('.hero-img',{yPercent:-13,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.pano > img',{yPercent:-14,ease:'none',scrollTrigger:{trigger:'.pano',start:'top bottom',end:'bottom top',scrub:true}});
$$('.reveal').forEach(el=>gsap.from(el,{y:56,duration:1,ease:'power3.out',
scrollTrigger:{trigger:el,start:'top 92%',toggleActions:'play none none none'}}));
const loop=(el,x)=>gsap.to(el,{xPercent:x,repeat:-1,ease:'none',duration:28});
loop('#tickerTrack',-25);loop('#claimsTrack',-25);
if($('#reelTrack'))gsap.to('#reelTrack',{x:()=>-( $('#reelTrack').scrollWidth-innerWidth),ease:'none',
scrollTrigger:{trigger:'.reel',start:'top 70%',end:'bottom top',scrub:1,invalidateOnRefresh:true}});
$$('.card-media').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();
gsap.to(el,{rotationY:(e.clientX-r.left)/r.width*8-4,rotationX:4-(e.clientY-r.top)/r.height*8,transformPerspective:800,duration:.5})});
el.addEventListener('pointerleave',()=>gsap.to(el,{rotationX:0,rotationY:0,duration:.7,ease:'elastic.out(1,.6)'}))});

/* v2 motion */
$('#socialTiles').innerHTML=['batch5-01','batch3-11','batch5-14','batch3-16','batch2-07','batch4-02'].map(f=>`<img src="img/${f}.webp" alt="IC Med Spa result">`).join('');
gsap.to('#loader',{yPercent:-100,duration:.9,ease:'power4.inOut',delay:1.1,onComplete:()=>$('#loader').remove()});
gsap.from('#loader span',{y:60,opacity:0,duration:.8,ease:'power3.out'});
const cur=$('#cursor');
addEventListener('pointermove',e=>gsap.to(cur,{x:e.clientX,y:e.clientY,duration:.35,ease:'power3.out'}));
$$('a,button,.card,.ritual,.note').forEach(el=>{el.addEventListener('pointerenter',()=>cur.classList.add('big'));
el.addEventListener('pointerleave',()=>cur.classList.remove('big'))});
gsap.fromTo('.pano > img',{width:'56%',borderRadius:36},{width:'100%',borderRadius:0,ease:'none',
scrollTrigger:{trigger:'.pano',start:'top 80%',end:'top 10%',scrub:1}});
gsap.utils.toArray('.promises article').forEach((c,i)=>{if(i<2)gsap.to(c,{scale:.94,opacity:.75,ease:'none',
scrollTrigger:{trigger:c.nextElementSibling,start:'top bottom',end:'top top+=120',scrub:1}})});
setTimeout(()=>{if(!sessionStorage.icPopup){$('#popup').classList.add('on');scrim.classList.add('on')}},14000);
const closePopup=()=>{$('#popup').classList.remove('on');scrim.classList.remove('on');sessionStorage.icPopup=1};
$('#popupClose').onclick=closePopup;
$('#popupForm').onsubmit=e=>{e.preventDefault();closePopup();toast('Welcome to the glow list')};
$('#joinForm2').onsubmit=e=>{e.preventDefault();$('#joinMsg2').textContent='Thanks — book your free consultation online or call (929) 559-1398.';e.target.reset()};

/* v3 reference motion systems, own code */
$$('.big,.mega').forEach(h=>gsap.from(h,{y:90,duration:1.1,ease:'power4.out',
scrollTrigger:{trigger:h,start:'top 94%',toggleActions:'play none none none'}}));
$$('.ritual img,.spot img,.scan figure img,.reel img,.social-tiles img').forEach(img=>
gsap.fromTo(img,{y:-26,scale:1.12},{y:26,scale:1.12,ease:'none',
scrollTrigger:{trigger:img,start:'top bottom',end:'bottom top',scrub:1}}));
const stateH=$('.state h2');
if(stateH){stateH.innerHTML=stateH.innerHTML.split('<br>').map(l=>`<span class="fill-line">${l}</span>`).join('<br>');
gsap.to('.fill-line',{color:'#0B0C0D',stagger:.4,ease:'none',
scrollTrigger:{trigger:'.state',start:'top 75%',end:'bottom 60%',scrub:1}});}
let vel=0;lenis.on('scroll',e=>{vel=e.velocity||0});
gsap.ticker.add(()=>{const s=1+Math.min(Math.abs(vel)*.12,2.2);
gsap.to(['#tickerTrack','#claimsTrack'],{timeScale:s,duration:.3,overwrite:'auto'});vel*=.92});
const cv=document.createElement('canvas');cv.className='sparkles';$('.hero').appendChild(cv);
const ctx=cv.getContext('2d');let W,H,pts=[];
const size=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;
pts=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.4,s:Math.random()*.35+.08,o:Math.random()*.7+.2}))};
size();addEventListener('resize',size);
(function draw(){ctx.clearRect(0,0,W,H);pts.forEach(p=>{p.y-=p.s;if(p.y<0)p.y=H;
ctx.globalAlpha=p.o;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()});
requestAnimationFrame(draw)})();

const ba=$('#ba');
if(ba){const move=e=>{const r=ba.getBoundingClientRect();const x=Math.min(Math.max((e.clientX-r.left)/r.width,0),1);
ba.querySelector('.ba-after').style.clipPath=`inset(0 0 0 ${x*100}%)`;
ba.querySelector('.ba-handle').style.left=x*100+'%'};
ba.addEventListener('pointerdown',e=>{ba.setPointerCapture(e.pointerId);move(e);
const mm=ev=>move(ev);ba.addEventListener('pointermove',mm);
ba.addEventListener('pointerup',()=>ba.removeEventListener('pointermove',mm),{once:true})});}

/* v7 hero pin + callout scrub */
gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'+=100%',scrub:1,pin:true}})
.to('.hero-copy',{y:-120,opacity:0,ease:'none'},0)
.to('.hero-img',{scale:.86,borderRadius:36,ease:'none'},0)
.fromTo('.hero-word',{yPercent:60},{yPercent:0,ease:'none'},0);
gsap.from('.scan .points li',{x:70,opacity:0,stagger:.35,ease:'none',
scrollTrigger:{trigger:'.scan',start:'top 70%',end:'bottom 90%',scrub:1}});

/* v10 visible motion */
gsap.to('.hero-word span',{y:-14,stagger:{each:.08,repeat:-1,yoyo:true},duration:.7,ease:'sine.inOut'});
$$('.card,.ritual,.note,.social-tiles img').forEach(el=>{
el.addEventListener('pointerenter',()=>gsap.to(el,{scale:1.03,duration:.45,ease:'power3.out'}));
el.addEventListener('pointerleave',()=>gsap.to(el,{scale:1,duration:.6,ease:'elastic.out(1,.6)'}));});
$$('section').forEach(sec=>gsap.from(sec,{y:60,duration:1,ease:'power3.out',
scrollTrigger:{trigger:sec,start:'top 96%'}}));
