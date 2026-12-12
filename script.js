(()=>{'use strict';
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],stage=q('#stage'),journey=q('.journey'),dialog=q('#work-dialog'),pieces=qa('[data-piece]'),controls=qa('.chapter-buttons button'),primary=q('#primary'),secondary=q('#secondary');
const scenes=[
{label:'INTRO',k:'INDEPENDENT CREATIVE / 2026',title:'Obraz.<br>Strategia.<br><em>Znaczenie.</em>',lead:'Michał Nicki. Tworzę treści, które łączą kreację, produkcję i marketing.',cta:'Odkryj realizacje',phone:'Every<br>frame<br>matters.',phoneLabel:'CREATIVE PORTFOLIO',sub:'IMAGE / MOTION / DESIGN',bg:'#e9e9e5',glow:'#b8cbd0',ink:'#172a38',accent:'#426e83',muted:'#435867'},
{label:'VIDEO',k:'01 / VIDEO PRODUCTION',title:'Obraz<br>w <em>ruchu.</em>',lead:'Koncepcja, realizacja i montaż. Od krótkiej formy po produkcję wizerunkową.',cta:'Dalej: grafika',phone:'The story<br>in<br>motion.',phoneLabel:'VERTICAL / 9:16',sub:'REELS / VIDEO / DRONE',bg:'#dae4e7',glow:'#9bb8c5',ink:'#172e40',accent:'#426c85',muted:'#3c596a'},
{label:'DESIGN',k:'02 / GRAPHIC DESIGN',title:'Więcej<br>niż <em>forma.</em>',lead:'Kreacje reklamowe, komunikacja wizualna, social media i materiały drukowane.',cta:'Dalej: fotografia',phone:'Less.<br>Better.',phoneLabel:'VISUAL COMMUNICATION',sub:'SOCIAL / PRINT / OUTDOOR',bg:'#e8e4d9',glow:'#b7c8c6',ink:'#263b42',accent:'#507777',muted:'#495e61'},
{label:'PHOTO',k:'03 / PHOTOGRAPHY',title:'Światło.<br>Detal.<br><em>Perspektywa.</em>',lead:'Fotografia produktu, przestrzeni i ludzi. Świadoma kompozycja w każdej skali.',cta:'Dalej: marketing',phone:'Look<br>closer.',phoneLabel:'SELECTED FRAMES',sub:'PRODUCT / PEOPLE / SPACE',bg:'#eef0eb',glow:'#c0d0d0',ink:'#223b46',accent:'#4a7483',muted:'#4b626b'},
{label:'MARKETING',k:'04 / DIGITAL MARKETING',title:'Kreacja<br>spotyka<br><em>wynik.</em>',lead:'Meta Ads, pozyskiwanie leadów, analiza i automatyzacja działań marketingowych.',cta:'Dalej: kontakt',phone:'Make it<br>count.',phoneLabel:'DIGITAL CAMPAIGNS',sub:'STRATEGY / DATA / IMPACT',bg:'#d5e0e6',glow:'#9bb6c9',ink:'#192f43',accent:'#426d8a',muted:'#38536a'},
{label:'CONTACT',k:'05 / LET’S TALK',title:'Stwórzmy<br>coś <em>dobrego.</em>',lead:'Szukasz osoby, która łączy produkcję contentu z myśleniem marketingowym? Porozmawiajmy.',cta:'Wróć na początek',phone:'Let’s<br>create.',phoneLabel:'MICHAŁ NICKI',sub:'CREATIVE / MARKETING',bg:'#e4e9e8',glow:'#b3c9ce',ink:'#18303f',accent:'#4d7487',muted:'#425e6e'}
];
// Each entry: center x/y (% of stage), rotation Z, scale, opacity, rotation Y.
// The phone is the continuous anchor; other objects travel around it.
const D={
 portrait:[[79,45,7,1,1,-7],[101,34,14,.7,0,-12],[108,30,18,.5,0,-15],[105,28,12,.5,0,-10],[101,30,10,.5,0,-5],[80,46,5,.9,1,-5]],
 phone:[[59,57,-12,.94,1,-14],[76,52,10,1.06,1,-10],[86,54,10,.91,1,-13],[76,55,-11,.92,1,10],[82,50,8,1,1,-12],[62,56,-10,.9,1,-11]],
 cinema:[[90,82,8,.72,0,-12],[66,51,-7,1,1,7],[48,86,-16,.6,0,15],[38,92,-20,.5,0,15],[32,93,-10,.4,0,12],[30,95,0,.4,0,0]],
 billboard:[[94,12,-10,.55,0,12],[84,18,-5,.65,0,8],[66,35,-6,.96,1,12],[99,14,10,.65,0,-12],[105,12,10,.5,0,-15],[105,10,8,.4,0,-10]],
 brochure:[[57,98,5,.45,0,8],[55,95,6,.5,0,10],[61,70,-8,.9,1,-13],[39,94,-18,.6,0,15],[35,96,-18,.4,0,15],[30,98,-15,.4,0,15]],
 print:[[100,82,15,.5,0,-10],[99,80,10,.6,0,-15],[77,77,13,.83,1,-8],[102,88,18,.6,0,-15],[105,90,20,.4,0,-10],[107,92,20,.4,0,-10]],
 photoA:[[105,84,12,.4,0,0],[103,81,12,.5,0,-5],[102,75,10,.65,0,-10],[57,54,-13,.96,1,10],[49,85,-18,.6,0,10],[36,96,-18,.4,0,10]],
 photoB:[[105,29,6,.4,0,0],[105,30,6,.5,0,-5],[103,30,4,.65,0,-10],[70,45,3,1.05,1,-3],[95,15,12,.6,0,-10],[104,10,15,.4,0,-10]],
 photoC:[[105,90,15,.4,0,0],[105,90,15,.5,0,-5],[104,88,13,.65,0,-10],[88,62,12,.84,1,-7],[102,85,18,.6,0,-10],[105,91,18,.4,0,-10]],
 metric:[[100,100,10,.4,0,0],[100,100,10,.5,0,0],[100,100,10,.6,0,0],[96,91,8,.65,0,0],[63,53,-5,1.02,1,8],[48,91,-12,.65,0,10]]
};
const M={
 portrait:[[65,70,7,1,1,-7],[99,67,14,.65,0,-12],[105,65,18,.5,0,-15],[105,63,12,.5,0,-10],[101,65,10,.5,0,-5],[66,70,5,.92,1,-5]],
 phone:[[36,72,-12,.96,1,-14],[68,70,9,1.02,1,-10],[76,70,10,.87,1,-13],[62,71,-10,.94,1,10],[77,69,8,.93,1,-12],[36,72,-10,.94,1,-11]],
 cinema:[[91,95,8,.65,0,-12],[44,70,-6,1,1,7],[12,98,-16,.6,0,15],[8,99,-20,.5,0,15],[8,99,-10,.4,0,12],[5,99,0,.4,0,0]],
 billboard:[[90,44,-10,.55,0,12],[90,45,-5,.65,0,8],[43,61,-5,.93,1,12],[100,44,10,.65,0,-12],[105,42,10,.5,0,-15],[105,42,8,.4,0,-10]],
 brochure:[[25,99,5,.45,0,8],[25,98,6,.5,0,10],[36,78,-8,.83,1,-13],[5,98,-18,.6,0,15],[5,98,-18,.4,0,15],[5,99,-15,.4,0,15]],
 print:[[100,95,15,.5,0,-10],[99,95,10,.6,0,-15],[64,83,13,.73,1,-8],[102,95,18,.6,0,-15],[105,95,20,.4,0,-10],[107,96,20,.4,0,-10]],
 photoA:[[105,94,12,.4,0,0],[103,94,12,.5,0,-5],[102,94,10,.65,0,-10],[24,70,-13,.91,1,10],[9,95,-18,.6,0,10],[5,98,-18,.4,0,10]],
 photoB:[[105,49,6,.4,0,0],[105,49,6,.5,0,-5],[103,49,4,.65,0,-10],[48,64,3,.97,1,-3],[95,45,12,.6,0,-10],[104,44,15,.4,0,-10]],
 photoC:[[105,94,15,.4,0,0],[105,94,15,.5,0,-5],[104,94,13,.65,0,-10],[80,75,12,.85,1,-7],[102,95,18,.6,0,-10],[105,95,18,.4,0,-10]],
 metric:[[100,99,10,.4,0,0],[100,99,10,.5,0,0],[100,99,10,.6,0,0],[96,98,8,.65,0,0],[40,71,-5,1,1,8],[8,98,-12,.65,0,10]]
};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let active=-1,manual=0,raf=0;const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
function rgb(h){return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16))}
function color(a,b,t){const x=rgb(a),y=rgb(b);return 'rgb('+x.map((v,i)=>Math.round(mix(v,y[i],t))).join(',')+')'}
function setCopy(i){if(i===active)return;active=i;const s=scenes[i];q('#kicker').textContent=s.k;q('#headline').innerHTML=s.title;q('#lead').textContent=s.lead;primary.innerHTML=s.cta+' <span>↘</span>';primary.dataset.go=String((i+1)%scenes.length);secondary.hidden=i===0||i===5;q('#phone-label').textContent=s.phoneLabel;q('#phone-title').innerHTML=s.phone;q('#phone-sub').textContent=s.sub;q('#chapter-num').textContent=String(i+1).padStart(2,'0');q('#chapter-name').textContent=s.label;qa('.phone-media').forEach((el,j)=>el.classList.toggle('active',i===j));controls.forEach((el,j)=>j===i?el.setAttribute('aria-current','step'):el.removeAttribute('aria-current'))}
function render(){const range=Math.max(1,journey.offsetHeight-stage.clientHeight),p=reduced.matches?manual/5:clamp(-journey.getBoundingClientRect().top/range,0,1),v=p*5,i=Math.min(4,Math.floor(v)),raw=v-i,t=ease(clamp(raw,0,1)),a=scenes[i],b=scenes[i+1],mobile=innerWidth<=700,table=mobile?M:D;setCopy(Math.round(v));for(const [prop,key] of [['surface','bg'],['glow','glow'],['ink','ink'],['accent','accent'],['muted','muted']])stage.style.setProperty('--'+prop,color(a[key],b[key],t));stage.style.setProperty('--stroke','rgba(32,54,69,.15)');pieces.forEach(el=>{const states=table[el.dataset.piece],x=states[i].map((n,j)=>mix(n,states[i+1][j],t));el.style.opacity=String(x[4]);el.style.transform='translate3d('+x[0]*stage.clientWidth/100+'px,'+x[1]*stage.clientHeight/100+'px,0) translate(-50%,-50%) rotateY('+x[5]+'deg) rotateZ('+x[2]+'deg) scale('+x[3]+')'});q('#progress').style.width=p*100+'%'}
function request(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;render()})}
function go(i){i=clamp(Number(i),0,5);if(dialog.open)dialog.close();if(reduced.matches){manual=i;render();return}const range=Math.max(1,journey.offsetHeight-stage.clientHeight);window.scrollTo({top:window.scrollY+journey.getBoundingClientRect().top+range*i/5,behavior:'smooth'})}
document.addEventListener('click',e=>{const el=e.target.closest('[data-go]');if(el){e.preventDefault();go(el.dataset.go)}});function openIndex(){if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','')}q('#index-open').addEventListener('click',openIndex);secondary.addEventListener('click',openIndex);q('#dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
function motion(){document.body.classList.toggle('no-motion',reduced.matches);manual=Math.max(0,active);render()}window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});if(reduced.addEventListener)reduced.addEventListener('change',motion);motion();
})();