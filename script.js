const progress=document.getElementById('progress');
const storyProgress=document.getElementById('storyProgress');
const storyStage=document.getElementById('storyStage');
const storySteps=[...document.querySelectorAll('.story-step')];
const stageLabel=document.getElementById('stageLabel');
const stageWord=document.getElementById('stageWord');
const stageCaption=document.getElementById('stageCaption');
const stageIndex=document.getElementById('stageIndex');
const storyCount=document.getElementById('storyCount');
const scenes=[
 {label:'01 / CONCEPT',word:'IDEA',caption:'Znajdźmy właściwy punkt wyjścia.'},
 {label:'02 / PRODUCTION',word:'CREATE',caption:'Nadajmy pomysłowi właściwą formę.'},
 {label:'03 / IMPACT',word:'IMPACT',caption:'Niech treść spełnia swoją rolę.'}
];
let activeScene=-1;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,min=0,max=1)=>Math.min(Math.max(v,min),max);
const mapRange=(v,a,b)=>clamp((v-a)/(b-a));
let rafPending=false;
function updateScroll(){
 const root=document.documentElement;
 const y=window.scrollY;
 const max=root.scrollHeight-window.innerHeight;
 if(progress)progress.style.width=(max>0?y/max*100:0)+'%';
 const story=document.querySelector('.scroll-story');
 if(story){
  const rect=story.getBoundingClientRect();
  const total=story.offsetHeight-window.innerHeight;
  const travelled=Math.min(Math.max(-rect.top,0),Math.max(total,1));
  if(storyProgress)storyProgress.style.width=(travelled/Math.max(total,1)*100)+'%';
 }
 if(!reduceMotion){
  const hero=document.querySelector('.hero');
  if(hero){
   const p=clamp(y/Math.max(hero.offsetHeight,1));
   const copy=hero.querySelector('.hero-copy');
   const portrait=hero.querySelector('.hero-portrait');
   if(copy)copy.style.setProperty('--hero-shift',(p*-34)+'px');
   if(portrait)portrait.style.setProperty('--hero-shift',(p*58)+'px');
  }
  document.querySelectorAll('.manifesto-line,.manifesto-note,.section-head,.cap-heading,.about>div,.contact h2').forEach(el=>{
   const r=el.getBoundingClientRect();
   const center=r.top+r.height*.5;
   const p=clamp((window.innerHeight-center)/(window.innerHeight*.85));
   const distance=(.5-p)*24;
   el.style.setProperty('--motion-y',distance.toFixed(1)+'px');
   el.style.setProperty('--motion-opacity',String(.72+mapRange(p,.05,.75)*.28));
  });
  document.querySelectorAll('.project').forEach((el,i)=>{
   const r=el.getBoundingClientRect();
   const p=clamp((window.innerHeight-r.top)/(window.innerHeight+r.height));
   el.style.setProperty('--card-y',((.5-p)*24)+'px');
   el.style.setProperty('--card-scale',String(.99+mapRange(p,.15,.85)*.01));
   const visual=el.querySelector('.project-visual');
   if(visual){
    visual.style.setProperty('--image-y',((.5-p)*-34)+'px');
    visual.style.setProperty('--image-scale',String(1.04+mapRange(p,.1,.9)*.035));
   }
  });
  document.querySelectorAll('.cap-item').forEach((el,i)=>{
   const r=el.getBoundingClientRect();
   const p=clamp((window.innerHeight-r.top)/(window.innerHeight+r.height));
   el.style.setProperty('--row-x',((1-mapRange(p,.15,.7))*22)+'px');
  });
 }
 rafPending=false;
}
function requestScrollUpdate(){if(!rafPending){rafPending=true;requestAnimationFrame(updateScroll)}}
window.addEventListener('scroll',requestScrollUpdate,{passive:true});
window.addEventListener('resize',requestScrollUpdate);
updateScroll();

const sceneObserver=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const index=Number(entry.target.dataset.step);
  if(index===activeScene)return;
  activeScene=index;
  const scene=scenes[index];
  storyStage.dataset.active=String(index);
  stageLabel.textContent=scene.label;
  stageWord.innerHTML=scene.word+'<span>.</span>';
  stageCaption.textContent=scene.caption;
  stageIndex.textContent=String(index+1).padStart(2,'0')+' — 03';
  storyCount.textContent=String(index+1).padStart(2,'0');
  storySteps.forEach((step,i)=>step.classList.toggle('is-active',i===index));
 });
},{rootMargin:'-38% 0px -38% 0px',threshold:0});
storySteps.forEach(step=>sceneObserver.observe(step));

/* Staggered entrances across the full page, not just the process section */
const motionTargets=[
 ...document.querySelectorAll('.manifesto-line,.manifesto-note,.section-head,.project,.cap-heading,.cap-item,.about>div,.contact h2')
];
motionTargets.forEach((el,i)=>{
 el.classList.add('motion-enter');
 if(el.classList.contains('cap-item'))el.style.transitionDelay=(i%4)*90+'ms';
 else if(el.classList.contains('project'))el.style.transitionDelay=(i%2)*120+'ms';
});
const motionObserver=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('in-view');motionObserver.unobserve(entry.target)}
 });
},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
motionTargets.forEach(el=>motionObserver.observe(el));

const modal=document.getElementById('projectModal');
const projectData={
 owink:['VIDEO / 01','Owink','Realizacja wideo. W finalnej wersji pokażemy materiał, założenia i zakres wykonanych prac.'],
 realestate:['FILM / 02','Wideo nieruchomości','Filmy prezentujące nieruchomości, zmontowane z ujęć naziemnych i lotniczych.'],
 photography:['PHOTO / 03','Fotografia','Wybrane kadry produktowe, wizerunkowe i przestrzenne.'],
 design:['DESIGN / 04','Komunikacja marek','Wybrane projekty graficzne, karuzele i materiały do social media.']
};
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
 const data=projectData[button.dataset.project];if(!data)return;
 document.getElementById('modalEyebrow').textContent=data[0];
 document.getElementById('modalTitle').textContent=data[1];
 document.getElementById('modalDescription').textContent=data[2];
 modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
modal.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

const menuToggle=document.querySelector('.menu-toggle');
menuToggle.addEventListener('click',()=>{
 const open=menuToggle.getAttribute('aria-expanded')==='true';
 menuToggle.setAttribute('aria-expanded',String(!open));
 let panel=document.querySelector('.mobile-menu');
 if(!panel){panel=document.createElement('nav');panel.className='mobile-menu';panel.innerHTML='<a href="#work">Projekty</a><a href="#approach">Podejście</a><a href="#about">O mnie</a><a href="#contact">Kontakt</a>';document.body.appendChild(panel);
 panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{panel.classList.remove('visible');menuToggle.setAttribute('aria-expanded','false')}));}
 panel.classList.toggle('visible',!open);
});