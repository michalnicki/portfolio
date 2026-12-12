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
function updateScroll(){
 const root=document.documentElement;
 const max=root.scrollHeight-window.innerHeight;
 progress.style.width=(max>0?window.scrollY/max*100:0)+'%';
 const story=document.querySelector('.scroll-story');
 if(!story)return;
 const rect=story.getBoundingClientRect();
 const total=story.offsetHeight-window.innerHeight;
 const travelled=Math.min(Math.max(-rect.top,0),Math.max(total,1));
 if(storyProgress)storyProgress.style.width=(travelled/Math.max(total,1)*100)+'%';
}
window.addEventListener('scroll',updateScroll,{passive:true});
window.addEventListener('resize',updateScroll);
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

const revealObserver=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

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