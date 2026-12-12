(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const section = $(".experience");
  const progressBar = $("#progress");
  const sceneProgress = $("#sceneProgress");
  const sceneNumber = $("#sceneNumber");
  const sceneType = $("#sceneType");
  const sceneEyebrow = $("#sceneEyebrow");
  const sceneTitle = $("#sceneTitle");
  const sceneDescription = $("#sceneDescription");
  const sceneFoot = $("#sceneFoot");
  const menuButton = $(".menu");
  const nav = $(".nav nav");
  const scenes = [
    {type:"VIDEO PRODUCTION",eyebrow:"RUCHOMY OBRAZ",title:"Historie,<br>które zostają<br><em>w ruchu.</em>",description:"Od koncepcji i nagrania po montaż. Obraz dopasowany do odbiorcy i kanału.",foot:"MONTAŻ · COLOR GRADING · STORYTELLING"},
    {type:"OUTDOOR & CAMPAIGN",eyebrow:"KREACJA W PRZESTRZENI",title:"Projekt, który<br>wychodzi poza<br><em>ekran.</em>",description:"Banery, billboardy i plakaty. Jedna idea, wiele formatów i punktów styku z odbiorcą.",foot:"KONCEPCJA · KEY VISUAL · OUTDOOR"},
    {type:"GRAPHIC DESIGN",eyebrow:"SYSTEM WIZUALNY",title:"Forma, która<br>porządkuje<br><em>komunikację.</em>",description:"Broszury, karuzele i materiały B2B. Projektowanie z myślą o hierarchii i czytelności.",foot:"SOCIAL MEDIA · PRINT · B2B"},
    {type:"PHOTOGRAPHY",eyebrow:"ŚWIATŁO I KOMPOZYCJA",title:"Zatrzymać<br>to, co warte<br><em>uwagi.</em>",description:"Fotografia produktowa, wizerunkowa, przestrzenna i nieruchomościowa.",foot:"PRODUCT · EDITORIAL · REAL ESTATE"},
    {type:"DIGITAL MARKETING",eyebrow:"KREACJA SPOTYKA WYNIK",title:"Dobry obraz.<br>Jasny cel.<br><em>Mierzalny efekt.</em>",description:"Kampanie Meta Ads, generowanie leadów i optymalizacja komunikacji.",foot:"META ADS · LEAD GENERATION · ANALYTICS"}
  ];
  const groups = [
    {start:0.00,end:0.22,items:[[".video-one",-10,-3,-9,0.88],[".video-two",13,5,8,0.68]]},
    {start:0.18,end:0.42,items:[[".object-billboard",-5,0,-4,0.92],[".object-poster",23,3,7,0.76]]},
    {start:0.38,end:0.62,items:[[".object-brochure",-7,0,3,0.88],[".object-carousel",15,2,-7,0.86]]},
    {start:0.58,end:0.82,items:[[".photo-a",-23,-2,-9,0.78],[".photo-b",0,0,1,1],[".photo-c",23,-2,9,0.78]]},
    {start:0.78,end:1.01,items:[[".object-dashboard",0,0,-3,0.96]]}
  ];
  const objects = $$(".object");
  function smooth(value){const t=Math.max(0,Math.min(1,value));return t*t*(3-2*t);}
  function visibility(progress,start,end){
    const fade=0.055;
    return Math.min(smooth((progress-start)/fade),1-smooth((progress-(end-fade))/fade));
  }
  function setScene(index){
    const i=Math.max(0,Math.min(scenes.length-1,index));
    if(sceneNumber.dataset.scene===String(i))return;
    sceneNumber.dataset.scene=String(i);
    const s=scenes[i];
    sceneNumber.textContent=String(i+2).padStart(2,"0")+" / 06";
    sceneType.textContent=s.type;
    sceneEyebrow.textContent=s.eyebrow;
    sceneTitle.innerHTML=s.title;
    sceneDescription.textContent=s.description;
    sceneFoot.textContent=s.foot;
  }
  function render(){
    if(!section)return;
    const rect=section.getBoundingClientRect();
    const scrollable=Math.max(1,section.offsetHeight-window.innerHeight);
    const p=Math.max(0,Math.min(1,-rect.top/scrollable));
    if(progressBar){
      const range=document.documentElement.scrollHeight-window.innerHeight;
      progressBar.style.width=(range>0?window.scrollY/range*100:0)+"%";
    }
    if(sceneProgress)sceneProgress.style.width=(p*100)+"%";
    setScene(Math.min(scenes.length-1,Math.floor(p*scenes.length)));
    objects.forEach(o=>{o.style.opacity="0";o.style.pointerEvents="none";});
    groups.forEach(group=>{
      const alpha=visibility(p,group.start,group.end);
      group.items.forEach(([selector,x,y,rotation,scale])=>{
        const el=$(selector);
        if(!el)return;
        const drift=Math.sin(p*Math.PI*2)*2;
        el.style.opacity=String(alpha);
        el.style.pointerEvents=alpha>0.9?"auto":"none";
        el.style.transform="translate(calc(-50% + "+(x+drift)+"vw), calc(-50% + "+y+"vh)) rotateY("+(rotation*1.5)+"deg) rotateZ("+rotation+"deg) scale("+scale+")";
      });
    });
  }
  let frame=0;
  function requestRender(){
    if(frame)return;
    frame=window.requestAnimationFrame(()=>{frame=0;render();});
  }
  if(section){
    document.documentElement.classList.add("story-ready");
    render();
    window.addEventListener("scroll",requestRender,{passive:true});
    window.addEventListener("resize",requestRender,{passive:true});
    window.addEventListener("orientationchange",requestRender,{passive:true});
  }
  if(menuButton&&nav){
    menuButton.setAttribute("aria-expanded","false");
    menuButton.addEventListener("click",()=>{
      const opened=nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded",String(opened));
      menuButton.setAttribute("aria-label",opened?"Zamknij menu":"Otwórz menu");
    });
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.setAttribute("aria-label","Otwórz menu");
    }));
  }
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("reduced-motion");
})();