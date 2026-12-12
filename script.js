(() => {
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const progress=$("#progress"), section=$(".experience"), stage=$(".experience-sticky");
 const scenes=[
  {type:"VIDEO PRODUCTION",eyebrow:"RUCHOMY OBRAZ",title:"Historie,<br>które zostają<br><em>w ruchu.</em>",description:"Od koncepcji i nagrania po montaż. Obraz dopasowany do odbiorcy i kanału.",foot:"MONTAŻ · COLOR GRADING · STORYTELLING"},
  {type:"OUTDOOR & CAMPAIGN",eyebrow:"KREACJA W PRZESTRZENI",title:"Projekt, który<br>wychodzi poza<br><em>ekran.</em>",description:"Banery, billboardy i plakaty. Jedna idea, wiele formatów i punktów styku z odbiorcą.",foot:"KONCEPCJA · KEY VISUAL · OUTDOOR"},
  {type:"GRAPHIC DESIGN",eyebrow:"SYSTEM WIZUALNY",title:"Forma, która<br>porządkuje<br><em>komunikację.</em>",description:"Broszury, karuzele i materiały B2B. Projektowanie z myślą o hierarchii i czytelności.",foot:"SOCIAL MEDIA · PRINT · B2B"},
  {type:"PHOTOGRAPHY",eyebrow:"ŚWIATŁO I KOMPOZYCJA",title:"Zatrzymać<br>to, co warte<br><em>uwagi.</em>",description:"Fotografia produktowa, wizerunkowa, przestrzenna i nieruchomościowa.",foot:"PRODUCT · EDITORIAL · REAL ESTATE"},
  {type:"DIGITAL MARKETING",eyebrow:"KREACJA SPOTYKA WYNIK",title:"Dobry obraz.<br>Jasny cel.<br><em>Mierzalny efekt.</em>",description:"Kampanie Meta Ads, generowanie leadów i optymalizacja komunikacji.",foot:"META ADS · LEAD GENERATION · ANALYTICS"}
 ];
 let current=-1;
 function setScene(i){
  if(i===current)return;current=i;
  const s=scenes[i];
  $("#sceneNumber").textContent=String(i+2).padStart(2,"0")+" / 06";
  $("#sceneType").textContent=s.type;
  $("#sceneEyebrow").textContent=s.eyebrow;
  $("#sceneTitle").innerHTML=s.title;
  $("#sceneDescription").textContent=s.description;
  $("#sceneFoot").textContent=s.foot;
 }
 function initStory(){
  const gsap=window.gsap, ST=window.ScrollTrigger;
  if(!gsap||!ST){
   const objects=$$(".object");objects.forEach((o,i)=>{o.style.opacity=i<2?1:0});
   window.addEventListener("scroll",()=>{
    const r=section.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(section.offsetHeight-innerHeight)));
    progress.style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+"%";
    $("#sceneProgress").style.width=(p*100)+"%";
   },{passive:true});return;
  }
  gsap.registerPlugin(ST);
  const video=$$(".object-video"), billboard=$$(".object-billboard"), poster=$$(".object-poster"), brochure=$$(".object-brochure"), carousel=$$(".object-carousel"), photos=$$(".object-photo"), dashboard=$$(".object-dashboard");
  const tl=gsap.timeline({defaults:{ease:"power2.inOut"},scrollTrigger:{trigger:section,start:"top top",end:"bottom bottom",scrub:1.15,pin:stage,anticipatePin:1,invalidateOnRefresh:true,onUpdate:self=>{
   const p=self.progress;$("#sceneProgress").style.width=(p*100)+"%";
   setScene(Math.min(4,Math.floor(p*5)));
  }}});
  gsap.set(video,{autoAlpha:1,scale:.72});
  gsap.set(billboard,{autoAlpha:0,scale:.25,xPercent:18,rotationY:-35});
  gsap.set(poster,{autoAlpha:0,scale:.2,xPercent:50,rotationY:-50});
  gsap.set(brochure,{autoAlpha:0,scale:.25,xPercent:30,rotationY:40});
  gsap.set(carousel,{autoAlpha:0,scale:.2,xPercent:-35,rotationZ:-22});
  gsap.set(photos,{autoAlpha:0,scale:.2,yPercent:35,rotationZ:12});
  gsap.set(dashboard,{autoAlpha:0,scale:.22,xPercent:35,rotationY:35});
  tl.addLabel("video",0)
    .to(video[0],{xPercent:-24,yPercent:-8,rotationZ:4,rotationY:18,scale:.88,duration:.65},0)
    .to(video[1],{xPercent:22,yPercent:12,rotationZ:-5,scale:.72,duration:.65},0)
    .to(video,{autoAlpha:0,scale:.3,yPercent:-25,duration:.35},.8)
    .addLabel("outdoor",1)
    .to(billboard,{autoAlpha:1,scale:1,xPercent:0,rotationY:-10,rotationZ:-3,duration:.8},1)
    .to(poster,{autoAlpha:1,scale:.72,xPercent:48,rotationY:-20,rotationZ:8,duration:.8},1.15)
    .to(billboard,{xPercent:-18,yPercent:-12,scale:.76,rotationZ:3,duration:.65},1.85)
    .to(poster,{autoAlpha:0,scale:.3,xPercent:100,rotationY:25,duration:.35},1.9)
    .to(billboard,{autoAlpha:0,scale:.3,xPercent:-60,duration:.35},2.05)
    .addLabel("design",2)
    .to(brochure,{autoAlpha:1,scale:.82,xPercent:-5,rotationY:-12,rotationZ:3,duration:.75},2)
    .to(carousel,{autoAlpha:1,scale:.82,xPercent:15,rotationZ:-7,duration:.75},2.15)
    .to(brochure,{xPercent:-35,yPercent:12,scale:.65,rotationY:18,duration:.6},2.85)
    .to(carousel,{autoAlpha:0,scale:.35,xPercent:70,rotationZ:18,duration:.35},2.9)
    .to(brochure,{autoAlpha:0,scale:.28,xPercent:-90,duration:.35},3.05)
    .addLabel("photo",3)
    .to(photos,{autoAlpha:1,scale:.9,yPercent:0,rotationZ:0,stagger:.08,duration:.8},3)
    .to(photos[0],{xPercent:-22,yPercent:-8,rotationZ:-8,scale:.75,duration:.65},3.8)
    .to(photos[1],{xPercent:0,yPercent:4,rotationZ:2,scale:1.02,duration:.65},3.8)
    .to(photos[2],{xPercent:24,yPercent:-6,rotationZ:8,scale:.75,duration:.65},3.8)
    .to(photos,{autoAlpha:0,scale:.25,yPercent:-40,duration:.35},4.05)
    .addLabel("marketing",4)
    .to(dashboard,{autoAlpha:1,scale:1,xPercent:0,rotationY:-8,rotationZ:-3,duration:.8},4)
    .to(dashboard,{scale:.92,rotationY:7,rotationZ:2,yPercent:-5,duration:.7},4.75);
  ST.refresh();
 }
 initStory();
 window.addEventListener("scroll",()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";
 },{passive:true});
 const menu=$(".menu"),nav=$(".nav nav");
 menu?.addEventListener("click",()=>{
  const opened=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(opened));
 });
 nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  // Keep the story readable while removing scroll-scrubbed movement.
  document.documentElement.classList.add("reduced-motion");
 }
})();