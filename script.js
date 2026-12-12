(()=>{'use strict';
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],stage=q('#stage'),journey=q('.journey'),dialog=q('#work-dialog'),pieces=qa('[data-piece]'),controls=qa('.chapter-buttons button'),primary=q('#primary'),secondary=q('#secondary');
const scenes=[
{label:'INTRO',k:'CREATIVE & MARKETING / 2026',title:'Michał<br><em>Nicki.</em>',lead:'Od pomysłu do obrazu, od obrazu do wyniku. Produkcja treści, fotografia i marketing.',cta:'Odkryj realizacje',bg:'#e9e9e5',glow:'#b8cbd0',ink:'#172a38',accent:'#426e83',muted:'#435867'},
{label:'FILM / 16:9',k:'01 / HORIZONTAL VIDEO',title:'Myślę<br><em>kadrem.</em>',lead:'Film wizerunkowy, storytelling, montaż i color grading. Szeroki obraz, świadomy rytm.',cta:'Dalej: short form',category:'wide',bg:'#111f2e',glow:'#3c607b',ink:'#f1f3f4',accent:'#a6c9df',muted:'#c1d0d9'},
{label:'REELS / 9:16',k:'02 / VERTICAL VIDEO',title:'Zatrzymaj<br><em>scroll.</em>',lead:'Krótkie formy tworzone pod platformę, odbiorcę i pierwsze sekundy uwagi.',cta:'Dalej: grafika',category:'vertical',bg:'#dbe5e8',glow:'#b1cad4',ink:'#183044',accent:'#426c85',muted:'#3c596a'},
{label:'DESIGN',k:'03 / GRAPHIC DESIGN & PRINT',title:'Forma<br>ma <em>cel.</em>',lead:'Od karuzeli social media do billboardu. Spójna komunikacja w różnych skalach i formatach.',cta:'Dalej: fotografia',category:'design',bg:'#e8e4d9',glow:'#b7c8c6',ink:'#263b42',accent:'#507777',muted:'#495e61'},
{label:'PHOTO',k:'04 / PHOTOGRAPHY',title:'Światło.<br>Detal.<br><em>Perspektywa.</em>',lead:'Produkt, ludzie, przestrzeń i architektura. Fotografia oparta na kompozycji i charakterze.',cta:'Dalej: kampanie',category:'photo',bg:'#142837',glow:'#4d6c7d',ink:'#f3f5f3',accent:'#b9d1db',muted:'#cbd7dc'},
{label:'PERFORMANCE',k:'05 / DIGITAL MARKETING',title:'Kreacja<br>spotyka<br><em>wynik.</em>',lead:'Meta Ads, pozyskiwanie leadów, analiza i optymalizacja. Estetyka pracuje na konkretny cel.',cta:'Zobacz proces',category:'marketing',bg:'#d5e0e6',glow:'#9bb6c9',ink:'#192f43',accent:'#426d8a',muted:'#38536a'},
{label:'CASE STUDY',k:'06 / FROM IDEA TO IMPACT',title:'Od idei<br>do <em>efektu.</em>',lead:'Scenariusz, produkcja, montaż i kampania. Jeden proces, wiele kompetencji.',cta:'Dalej: kontakt',category:'case',bg:'#eae9e1',glow:'#bdceca',ink:'#203743',accent:'#4d7480',muted:'#435b64'},
{label:'CONTACT',k:'07 / LET’S TALK',title:'Stwórzmy<br>coś <em>dobrego.</em>',lead:'Michał Nicki. Creative & Marketing. Dane kontaktowe do uzupełnienia w finalnej wersji.',cta:'Wróć na początek',bg:'#e4e9e8',glow:'#b3c9ce',ink:'#18303f',accent:'#4d7487',muted:'#425e6e'}
];
const last=scenes.length-1, hidden=[108,95,12,.55,0,-12], bgOff=[50,50,0,1.03,0,0], bgOn=[50,50,0,1,1,0];
// x/y as stage percentages, rotate Z, scale, opacity, rotate Y.
// Every object has a specific entrance, hero position and exit. The phone exists only in short-form.
function track(active,enter=hidden,exit=hidden){const arr=Array.from({length:scenes.length},()=>hidden.slice());for(const [k,v] of Object.entries(active)){const n=Number(k);arr[n]=v;if(n>0&&!active[n-1])arr[n-1]=enter;if(n<last&&!active[n+1])arr[n+1]=exit}return arr}
const D={
cinemaBack:track({1:bgOn},bgOff,bgOff),photoBack:track({4:bgOn},bgOff,bgOff),
portrait:track({0:[74,49,3,1,1,-5],7:[75,50,-3,.94,1,5]},[90,22,-8,.65,0,12],[103,30,10,.72,0,-12]),
cinema:track({1:[70,50,-3,1,1,-9]},[104,53,8,.75,0,-15],[58,63,-8,.63,0,13]),
phone:track({2:[71,51,-8,1.05,1,-12]},[79,68,17,.66,0,-20],[104,36,14,.62,0,-10]),
reel:track({2:[83,53,9,.88,1,7]},[106,45,17,.65,0,-12],[108,76,15,.55,0,-15]),
billboard:track({3:[69,34,-4,1,1,12]},[107,20,10,.65,0,-10],[101,10,-10,.6,0,12]),
brochure:track({3:[60,69,-8,.97,1,-13]},[55,100,10,.65,0,12],[38,97,-15,.6,0,10]),
print:track({3:[83,69,12,.91,1,-7]},[106,80,15,.6,0,-10],[103,95,17,.65,0,-12]),
photoA:track({4:[55,52,-9,.85,1,11]},[45,98,-16,.6,0,16],[47,93,-16,.6,0,12]),
photoB:track({4:[72,49,1,1,1,-4]},[104,36,7,.65,0,-15],[101,18,12,.7,0,-10]),
photoC:track({4:[88,60,8,.85,1,-9]},[109,74,16,.6,0,-14],[109,87,18,.6,0,-12]),
metric:track({5:[71,50,-2,1.02,1,4]},[101,72,8,.7,0,-8],[102,23,10,.67,0,-12]),
process:track({6:[70,51,0,1,1,0]},[96,87,7,.7,0,-10],[102,65,10,.65,0,-12])
};
const M={
cinemaBack:track({1:bgOn},bgOff,bgOff),photoBack:track({4:bgOn},bgOff,bgOff),
portrait:track({0:[63,68,4,1,1,-5],7:[59,70,-3,.92,1,5]},[96,57,-8,.65,0,12],[107,62,10,.72,0,-12]),
cinema:track({1:[52,68,-3,1,1,-7]},[105,68,8,.75,0,-15],[33,87,-8,.63,0,13]),
phone:track({2:[42,69,-9,1,1,-12]},[75,88,17,.66,0,-20],[102,59,14,.62,0,-10]),
reel:track({2:[72,70,9,.91,1,7]},[106,65,17,.65,0,-12],[108,85,15,.55,0,-15]),
billboard:track({3:[48,59,-4,.93,1,12]},[106,50,10,.65,0,-10],[106,45,-10,.6,0,12]),
brochure:track({3:[38,76,-8,.89,1,-13]},[29,99,10,.65,0,12],[8,97,-15,.6,0,10]),
print:track({3:[73,77,12,.82,1,-7]},[106,87,15,.6,0,-10],[103,95,17,.65,0,-12]),
photoA:track({4:[24,72,-9,.94,1,11]},[8,98,-16,.6,0,16],[8,95,-16,.6,0,12]),
photoB:track({4:[53,68,1,1,1,-4]},[106,55,7,.65,0,-15],[101,48,12,.7,0,-10]),
photoC:track({4:[80,76,8,.85,1,-9]},[109,82,16,.6,0,-14],[109,92,18,.6,0,-12]),
metric:track({5:[52,70,-2,1,1,4]},[103,83,8,.7,0,-8],[105,56,10,.67,0,-12]),
process:track({6:[51,70,0,1,1,0]},[96,90,7,.7,0,-10],[102,75,10,.65,0,-12])
};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let active=-1,manual=0,raf=0;const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
function rgb(h){return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16))}
function color(a,b,t){const x=rgb(a),y=rgb(b);return 'rgb('+x.map((v,i)=>Math.round(mix(v,y[i],t))).join(',')+')'}
function setCopy(i){if(i===active)return;active=i;const s=scenes[i];stage.dataset.chapter=String(i);q('#kicker').textContent=s.k;q('#headline').innerHTML=s.title;q('#lead').textContent=s.lead;primary.innerHTML=s.cta+' <span>↘</span>';primary.dataset.go=String((i+1)%scenes.length);secondary.hidden=!s.category;secondary.innerHTML='Zobacz prace <span>↗</span>';q('#phone-label').textContent='SHORT FORM / 9:16';q('#phone-title').innerHTML='Made for<br>the scroll.';q('#phone-sub').textContent='REELS / SOCIAL / MOTION';qa('.phone-media').forEach((el,j)=>el.classList.toggle('active',j===2));q('#chapter-num').textContent=String(i+1).padStart(2,'0');q('#chapter-name').textContent=s.label;controls.forEach((el,j)=>j===i?el.setAttribute('aria-current','step'):el.removeAttribute('aria-current'))}
const steps=['Scenariusz','Nagrania','Montaż','Kreacja','Kampania','Wyniki'];
let stepPrev=-1;
function render(){const range=Math.max(1,journey.offsetHeight-stage.clientHeight),p=reduced.matches?manual/last:clamp(-journey.getBoundingClientRect().top/range,0,1),v=p*last,i=Math.min(last-1,Math.floor(v)),raw=v-i,t=ease(clamp(raw,0,1)),a=scenes[i],b=scenes[i+1],mobile=innerWidth<=700,table=mobile?M:D;setCopy(Math.round(v));for(const [prop,key] of [['surface','bg'],['glow','glow'],['ink','ink'],['accent','accent'],['muted','muted']])stage.style.setProperty('--'+prop,color(a[key],b[key],t));stage.style.setProperty('--stroke',color(a.ink,b.ink,t).replace('rgb(','rgba(').replace(')',',.15)'));const sr=stage.getBoundingClientRect(),copy=q('.type-layer').getBoundingClientRect(),rail=q('.rail').getBoundingClientRect(),top=mobile?Math.max(0,copy.bottom-sr.top+12):0,bottom=mobile?Math.max(top+1,rail.top-sr.top-10):stage.clientHeight,available=Math.max(1,bottom-top),center=(top+bottom)/2;stage.style.setProperty('--art-top',top+'px');stage.style.setProperty('--art-bottom',Math.max(0,stage.clientHeight-bottom)+'px');pieces.forEach(el=>{const states=table[el.dataset.piece];if(!states)return;const x=states[i].map((n,j)=>mix(n,states[i+1][j],t)),background=el.dataset.piece==='cinemaBack'||el.dataset.piece==='photoBack';let cy=x[1]*stage.clientHeight/100,scale=x[3];if(mobile&&!background){const offset=(x[1]-69)/100*available*1.6;cy=center+offset;const angle=Math.abs(x[2])*Math.PI/180,extent=(el.offsetHeight*Math.cos(angle)+el.offsetWidth*Math.sin(angle))/2;const maxExtent=Math.max(1,Math.min(cy-top,bottom-cy)-5);scale=Math.min(scale,maxExtent/Math.max(1,extent));scale=Math.max(.02,scale)}el.style.opacity=String(x[4]);el.style.visibility=x[4]<.005?'hidden':'visible';el.style.transform='translate3d('+x[0]*stage.clientWidth/100+'px,'+cy+'px,0) translate(-50%,-50%) rotateY('+x[5]+'deg) rotateZ('+x[2]+'deg) scale('+scale+')'});const marketProgress=reduced.matches?1:clamp((v-4.45)/.55,0,1);q('#chartLine').style.strokeDashoffset=String(100*(1-marketProgress));q('#cpl').textContent=String(Math.round(30*marketProgress));const step=reduced.matches?5:Math.floor(clamp((v-5.45)/1.02,0,.9999)*6);if(step!==stepPrev){stepPrev=step;q('#process-num').textContent=String(step+1).padStart(2,'0')+' / 06';q('#process-title').textContent=steps[step];qa('.process-step').forEach((e,j)=>{e.classList.toggle('done',j<=step);e.classList.toggle('current',j===step)})}q('#progress').style.width=p*100+'%'}
function request(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;render()})}
function go(i){i=clamp(Number(i),0,last);if(dialog.open)dialog.close();if(reduced.matches){manual=i;render();return}const range=Math.max(1,journey.offsetHeight-stage.clientHeight);window.scrollTo({top:window.scrollY+journey.getBoundingClientRect().top+range*i/last,behavior:'smooth'})}
document.addEventListener('click',e=>{const el=e.target.closest('[data-go]');if(el){e.preventDefault();go(el.dataset.go)}});
const projects=Array.isArray(window.PORTFOLIO_PROJECTS)?window.PORTFOLIO_PROJECTS:[],cats=[['all','Wszystkie'],['wide','Wideo 16:9'],['vertical','Wideo 9:16'],['design','Grafika'],['photo','Fotografia'],['marketing','Kampanie'],['case','Case study']];let filter='all';
function node(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!=null)e.textContent=content;return e}
function safeUrl(s,local=false){try{const u=new URL(s,location.href);return u.protocol==='https:'||(local&&u.origin===location.origin)?u:null}catch{return null}}
function poster(el,p){const u=p.poster?safeUrl(p.poster,true):null;if(u)el.style.backgroundImage='url('+JSON.stringify(u.href)+')'}
function clearMedia(){q('#detail-media').replaceChildren()}
function showIndex(){clearMedia();q('#gallery-index').hidden=false;q('#gallery-detail').hidden=true;q('#dialog-title').textContent='Indeks prac.';drawGallery()}
function drawGallery(){const f=q('#gallery-filters'),grid=q('#gallery-grid');f.replaceChildren();grid.replaceChildren();cats.forEach(([id,label])=>{const b=node('button','',label);b.type='button';b.setAttribute('aria-pressed',String(filter===id));b.onclick=()=>{filter=id;drawGallery()};f.append(b)});projects.filter(p=>filter==='all'||p.category===filter).forEach(p=>{const b=node('button','gallery-item');b.type='button';const cover=node('div','gallery-cover');poster(cover,p);cover.append(node('span','',p.type==='demo'?'PODGLĄD DEMO':'OTWÓRZ ↗'));b.append(cover,node('b','',p.title),node('small','',p.subtitle||''));b.onclick=()=>showDetail(p);grid.append(b)});if(!grid.children.length)grid.append(node('p','dialog-note','Materiały w tej kategorii zostaną dodane.'))}
function getEmbed(p){const u=safeUrl(p.url||'');if(p.type==='embed')return p.embedUrl?safeUrl(p.embedUrl):null;if(!u)return null;const host=u.hostname.toLowerCase(),path=u.pathname;
if(p.type==='youtube'&&(host==='youtu.be'||['www.youtube.com','youtube.com','m.youtube.com'].includes(host))){const id=host==='youtu.be'?path.split('/')[1]:u.searchParams.get('v')||path.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1];if(id&&/^[\w-]{11}$/.test(id))return new URL('https://www.youtube-nocookie.com/embed/'+id)}
if(p.type==='instagram'&&['instagram.com','www.instagram.com'].includes(host)){const m=path.match(/^\/(p|reel|tv)\/([\w-]+)/);if(m)return new URL('https://www.instagram.com/'+m[1]+'/'+m[2]+'/embed/')}
if(p.type==='facebook'&&['facebook.com','www.facebook.com','m.facebook.com','fb.watch'].includes(host)){const kind=p.embedKind==='post'?'post':'video';const x=new URL('https://www.facebook.com/plugins/'+kind+'.php');x.searchParams.set('href',u.href);x.searchParams.set('show_text','false');return x}return null}
function showDetail(p){q('#gallery-index').hidden=true;q('#gallery-detail').hidden=false;q('#dialog-title').textContent='Realizacja.';q('#detail-title').textContent=p.title;q('#detail-description').textContent=p.description||'';clearMedia();const target=q('#detail-media'),links=q('#detail-links');links.replaceChildren();const original=p.url?safeUrl(p.url):null;let media=null;
if(p.type==='demo'){media=node('div','demo-media');poster(media,p);media.append(node('span','','MATERIAŁ ZASTĘPCZY'))}
else if(p.type==='image'&&p.src&&safeUrl(p.src,true)){media=node('img');media.src=safeUrl(p.src,true).href;media.alt=p.title}
else if(p.type==='video'&&p.src&&safeUrl(p.src,true)){media=node('video');media.src=safeUrl(p.src,true).href;media.controls=true;media.playsInline=true;media.preload='metadata';if(p.poster&&safeUrl(p.poster,true))media.poster=safeUrl(p.poster,true).href}
else{const embed=getEmbed(p);if(embed){media=node('iframe');media.src=embed.href;media.title=p.title;media.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';media.allowFullscreen=true;media.referrerPolicy='strict-origin-when-cross-origin';if(p.type==='embed')media.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation')}else if(p.poster&&safeUrl(p.poster,true)){media=node('img');media.src=safeUrl(p.poster,true).href;media.alt=p.title}}
if(media){if(p.aspect==='vertical')media.classList.add('vertical-media');target.append(media)}else target.append(node('p','embed-note','Podgląd niedostępny. Otwórz oryginalną publikację, jeśli jest dostępna.'));
if(original){const a=node('a','','Otwórz oryginalną publikację ↗');a.href=original.href;a.target='_blank';a.rel='noopener noreferrer';links.append(a)}if(media&&media.tagName==='IFRAME')links.append(node('p','dialog-note','Jeśli zewnętrzny odtwarzacz nie działa, skorzystaj z odnośnika do oryginału.'));q('#gallery-back').focus()}
function openIndex(category='all'){filter=category;showIndex();if(!dialog.open)dialog.showModal();q('#dialog-close').focus()}
q('#index-open').addEventListener('click',()=>openIndex());secondary.addEventListener('click',()=>openIndex(scenes[active]?.category||'all'));q('#dialog-close').addEventListener('click',()=>dialog.close());q('#gallery-back').addEventListener('click',showIndex);dialog.addEventListener('close',clearMedia);dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
function motion(){document.body.classList.toggle('no-motion',reduced.matches);manual=Math.max(0,active);render()}window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});if(reduced.addEventListener)reduced.addEventListener('change',motion);motion();
})();