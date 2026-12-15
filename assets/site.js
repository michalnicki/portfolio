'use strict';
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],stage=q('#stage'),journey=q('#journey'),scenes=qa('[data-scene]'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>{t=clamp(t);return t*t*(3-2*t)};
const portfolioPhotos=[["portret","Portret studyjny",1000,1500],["koncert","Fotografia koncertowa",960,1500],["gastronomia-01","Fotografia gastronomiczna · 01",924,1080],["miasto","Fotografia miejska",864,1080],["portret-biznesowy","Portret biznesowy",1000,1500],["sport-wodny","Fotografia sportowa",864,1080],["gastronomia-02","Gastronomia · detal",720,1080],["barber","Fotografia usługowa",1460,1500],["gastronomia-03","Fotografia gastronomiczna · 03",720,1080],["dron","Fotografia lotnicza",1500,1133],["wnetrze-01","Fotografia wnętrz · 01",1430,1080],["sport","Fotografia sportowa · detal",1350,1080],["lodz","Fotografia na wodzie",1500,989],["biuro","Fotografia przestrzeni biurowej",1440,1080],["produkt","Fotografia produktowa",1500,1000],["wnetrze-02","Fotografia wnętrz · 02",1424,1080],["przemysl","Fotografia przemysłowa",1309,1080],["buty-01","Fotografia produktowa · obuwie",1096,1600],["buty-02","Fotografia produktowa · detal obuwia",1253,1600],["wnetrze-03","Fotografia wnętrz · salon",1600,1067],["wnetrze-04","Fotografia wnętrz · jadalnia",1600,1067],["auto-01","Fotografia motoryzacyjna · detal",1075,1600],["auto-02","Fotografia motoryzacyjna · detailing",1600,1067],["dron-02","Fotografia lotnicza · nieruchomość",1600,1200],["geodezja-01","Fotografia komercyjna · zespół",1600,1067],["geodezja-02","Fotografia komercyjna · realizacja",1600,1067],["koncert-02","Fotografia koncertowa · 02",1067,1600],["koncert-03","Fotografia koncertowa · 03",1214,1600],["barber-02","Fotografia wizerunkowa · zespół",1067,1600],["foto-dji-20260715103951-0437-d","Fotografia lotnicza · 0437",1800,1447],["foto-dji-20260715104235-0443-d","Fotografia lotnicza · 0443",1800,1350],["foto-dji-20260717121835-0498-d","Fotografia lotnicza · 0498",1800,1350],["foto-dji-20260717122338-0510-d","Fotografia lotnicza · 0510",1800,1350],["foto-dji-20260827184549-0153-d","Fotografia lotnicza · 0153",1800,1197],["foto-dji-20260827184643-0155-d","Fotografia lotnicza · 0155",1800,1490],["foto-h1n-0828","Fotografia produktowa · obuwie 0828",1407,1800],["foto-h1n-0872","Fotografia produktowa · obuwie 0872",1245,1800],["foto-h1n-0911","Fotografia produktowa · obuwie 0911",1269,1800],["foto-h1n-0913","Fotografia produktowa · obuwie 0913",1355,1800],["foto-h1n-0925","Fotografia produktowa · obuwie 0925",1200,1800],["foto-h1n-1024","Fotografia produktowa · obuwie 1024",1228,1800],["foto-h1n-1032","Fotografia produktowa · obuwie 1032",1800,1131],["foto-kopia-img20260715120548","Fotografia wnętrz · IMG20260715120548",1800,1350],["foto-kopia-h1n6824","Fotografia wnętrz · _H1N6824",1800,1372],["foto-kopia-h1n6830","Fotografia wnętrz · _H1N6830",1800,1295],["foto-kopia-h1n6842","Fotografia wnętrz · _H1N6842",1800,1200],["foto-kopia-h1n6850","Fotografia wnętrz · _H1N6850",1800,1200],["foto-kopia-h1n6851","Fotografia wnętrz · _H1N6851",1800,1260],["foto-kopia-h1n6884","Fotografia wnętrz · _H1N6884",1800,1207],["foto-p1033600","Fotografia wnętrz · P1033600",1440,1080],["foto-p1033667","Fotografia wnętrz · P1033667",1411,1080],["foto-h1n2344","Portret biznesowy · realizacja",1201,1800],["foto-h1n2544","Fotografia komercyjna · realizacja",1800,1200],["foto-h1n7236","Fotografia motoryzacyjna · _H1N7236",1293,1800],["foto-h1n7237","Fotografia motoryzacyjna · _H1N7237",1200,1800],["foto-h1n7258","Fotografia motoryzacyjna · _H1N7258",1800,1209],["foto-h1n8638","Fotografia motoryzacyjna · _H1N8638",1448,1800],["foto-h1n8644","Fotografia motoryzacyjna · _H1N8644",1296,1800],["foto-da-grasso-8907","Fotografia gastronomiczna · detal",720,1080],["foto-grizzzly-17","Fotografia wizerunkowa · grizzzly-17",1800,1426],["foto-grizzzly-21","Fotografia wizerunkowa · grizzzly-21",1447,1800],["foto-grizzzly-22","Fotografia wizerunkowa · grizzzly-22",1222,1800],["foto-grizzzly-28","Fotografia wizerunkowa · grizzzly-28",1186,1800],["foto-grizzzlyy-15","Fotografia wizerunkowa · grizzzlyy-15",1270,1800],["foto-grizzzlyy-2","Fotografia wizerunkowa · grizzzlyy-2",1330,1800],["foto-grizzzlyy-22","Fotografia wizerunkowa · grizzzlyy-22",1114,1800],["foto-koncert-maski-13","Fotografia koncertowa · koncert-maski-13",1256,1800],["foto-koncert-maski-9","Fotografia koncertowa · koncert-maski-9",1800,1162],["story-first-frame","Pierwszy kadr · początki fotografii",2048,1536],["story-01","Portret · światło i cień",1331,1800],["story-02","Motoryzacja · noc",1800,1149],["story-03","Reportaż · sala weselna",1800,1200],["story-06","Motoryzacja · zlot",1800,1200],["story-09","Motoryzacja · linie nadwozia",1800,1200],["story-11","Motoryzacja · dym i światło",1800,1200],["story-12","Motoryzacja · reportaż",1800,1200],["story-13","Motoryzacja · kulisy",1800,1130],["story-14","Gastronomia · kompozycja",1440,1800],["story-15","Gastronomia · kolor",1440,1800],["story-17","Gastronomia · detal",1440,1800],["story-18","Motoryzacja · nocny garaż",1800,1200],["story-19","Motoryzacja · refleksy",1341,1800],["story-20","Reportaż · studniówka",1405,1800],["story-21","Produkt · detal",1080,720],["story-23","Produkt · światło",785,1080],["story-24","Portret · perspektywa",1200,1800],["story-25","Reportaż · na wodzie",1800,1200],["story-26","Reportaż · ruch",1200,1800],["story-27","Koncert · kolor",1336,1800],["story-28","Podróże · architektura",1236,1800],["story-29","Podróże · przez pierwszy plan",1266,1800],["story-31","Podróże · miasto",1800,1200],["story-32","Podróże · portret uliczny",1200,1800],["story-33","Podróże · zieleń i architektura",1800,1200],["story-portrait-8115","Portret wśród liści",2560,3840],["story-35","Podróże · obserwacja",1800,1200],["story-39","Podróże · głębia kadru",1346,1800],["story-40","Reportaż ślubny · emocje",1271,1800],["story-41","Reportaż ślubny · detale",1800,1201],["story-42","Reportaż ślubny · gest",1320,1800],["story-breakthrough","Motoryzacja · przełomowy kadr",2048,1427],["friends-new-01","Portret w plenerze",1647,2100],["friends-new-02","Portret w trawach",1135,2100],["friends-new-03","Reportaż · detal",2100,1279],["friends-new-04","Reportaż · emocje",1338,2100],["friends-new-05","Portret · jesienne liście",1400,2100],["friends-new-06","Portret · światło",1467,2100],["friends-new-07","Portret · architektura",1400,2100],["friends-new-08","Portret · zachód słońca",1400,2100],["friends-new-09","Portret w plenerze",1299,2100],["friends-new-10","Portret · kolorowe światło",1466,2100],["foto-koncert-06-11-29","Portret koncertowy",1197,1800],["friends-new-11","Portret · stylizacja",1426,2100],["friends-new-12","Portret · światło zapalniczki",1374,2048],["friends-new-13","Portret · światło i cień",1392,2048],["professional-01","Fotografia produktowa · kokpit łodzi",2200,1467],["professional-02","Fotografia na wodzie · łódź",2200,1526],["professional-03","Gastronomia · kompozycja na widelcu",1638,2048],["professional-04","Gastronomia · podanie",1638,2048],["professional-06","Gastronomia · danie",1638,2048],["professional-07","Gastronomia · kulisy",1638,2048],["professional-08","Gastronomia · deser",1638,2048],["professional-09","Reportaż · gala",2048,1537],["professional-11","Fotografia produktowa · wnętrze łodzi",1564,1080],["professional-12","Fotografia produktowa · deski",864,1080],["professional-13","Fotografia sportowa · detal stroju",1350,1080],["professional-14","Fotografia sportowa · portret",1350,1080],["professional-15","Fotografia motoryzacyjna · detailing",1685,2048],["professional-16","Reportaż · skatepark",2048,1365],["professional-17","Fotografia koncertowa · kolor",2048,1584],["professional-18","Fotografia koncertowa · monochrom",2048,1641]].map(([id,title,width,height])=>({id,title,width,height,aspect:width/height<=.82?'portrait':width/height>=1.30?'landscape':'square-ish',src:'assets/media/'+id+'.webp'}));
// Curated, nonoverlapping sequences: borderline aspect ratios are library-only.
const byId=id=>portfolioPhotos.find(p=>p.id===id);
const portraits=["portret","portret-biznesowy","buty-01","foto-grizzzly-22","foto-h1n7236","foto-h1n2344"].map(byId);
const photoSeries=Object.fromEntries(Object.entries({"5":[["Obuwie",["buty-02","foto-h1n-0828","foto-h1n-0911","foto-h1n-0925","foto-h1n-1024"]],["Barber / Grizzzly",["barber-02","foto-grizzzly-21","foto-grizzzlyy-2","foto-grizzzlyy-15","foto-grizzzlyy-22"]],["Motoryzacja",["auto-01","foto-h1n7237","foto-h1n8638","foto-h1n8644","foto-h1n7258"]],["Koncerty",["koncert","koncert-02","koncert-03","foto-koncert-maski-9","foto-koncert-maski-13"]],["Gastronomia",["gastronomia-03","foto-da-grasso-8907","gastronomia-01","gastronomia-02"]]],"7":[["Wnętrza / detale",["wnetrze-02","wnetrze-04","foto-kopia-img20260715120548","foto-kopia-h1n6824","foto-kopia-h1n6842"]],["Wnętrza / światło",["foto-kopia-h1n6850","foto-kopia-h1n6851","foto-kopia-h1n6884","foto-p1033600"]],["Ujęcia z drona",["dron-02","foto-dji-20260717122338-0510-d","foto-dji-20260827184549-0153-d","foto-dji-20260715104235-0443-d","foto-dji-20260715103951-0437-d","foto-dji-20260827184643-0155-d"]],["Przestrzenie / realizacje komercyjne",["biuro","foto-p1033667","foto-kopia-h1n6830","przemysl"]]]}).map(([scene,series])=>[scene,series.map(([title,ids])=>({title,photos:ids.map(byId)}))]));
const portraitHighlights=photoSeries[5].map(s=>s.photos[0]);
const albumPages=["dron","wnetrze-01"].map(byId);
const albumExtra=["lodz","auto-02","produkt","geodezja-01","wnetrze-03","foto-dji-20260717121835-0498-d"].map(byId);
const landscapes=[...albumPages,...albumExtra];
// Exclusive photo allocation: each image belongs to one narrative beat only.
const personalPhotoGroups=Object.fromEntries(Object.entries({"13":[["story-01","friends-new-01","friends-new-02","friends-new-03","friends-new-04","friends-new-05","friends-new-06","friends-new-07","friends-new-08","friends-new-09","friends-new-10","friends-new-11","friends-new-12","friends-new-13"],["story-11","story-19","story-02","story-09","story-12","story-13"],["story-20","story-03","story-41","story-40","story-42"]],"14":[["story-29","story-28","story-31"],["story-39","story-35","story-32"],["story-24"]],"16":[["story-06"],["story-18","miasto","professional-15"],["story-21","story-23","foto-h1n-0872","foto-h1n-0913","foto-h1n-1032"]],"17":[["story-14","story-15","story-17","barber","foto-grizzzly-17","foto-grizzzly-28"],["story-25","geodezja-02","sport"],["foto-h1n2544"]]}).map(([k,groups])=>[k,groups.map(ids=>ids.map(byId))]));
const highlights=photoSeries[7].map(s=>s.photos[0]);
// Additional, exclusive editorial selections. Images load only near their scene.
const editorialPhotos={5:photoSeries[5].flatMap(s=>s.photos.slice(1)),7:photoSeries[7].flatMap(s=>s.photos.slice(1))};
// Keep the real Instagram document at its native layout width. Its reported
// height determines the scale of the entire post, rather than clipping it.
const inlineInstagramFrame=q('#dagrasso-inline-frame');
const inlineInstagramBox=inlineInstagramFrame.parentElement;
let inlineInstagramHeight=810;
const inlineInstagramWidth=400;
function fitInlineInstagram(){
 const w=inlineInstagramBox.clientWidth,h=inlineInstagramBox.clientHeight;
 if(!w||!h)return;
 const scale=Math.min(w/inlineInstagramWidth,h/inlineInstagramHeight,1.3);
 inlineInstagramFrame.style.width=inlineInstagramWidth+'px';
 inlineInstagramFrame.style.height=inlineInstagramHeight+'px';
 inlineInstagramFrame.style.transform='scale('+scale+')';
 inlineInstagramFrame.style.left=((w-inlineInstagramWidth*scale)/2)+'px';
 inlineInstagramFrame.style.top=((h-inlineInstagramHeight*scale)/2)+'px';
 inlineInstagramFrame.dataset.fitHeight=String(inlineInstagramHeight);
}
new ResizeObserver(fitInlineInstagram).observe(inlineInstagramBox);
window.addEventListener('message',event=>{
 if(event.origin!=='https://www.instagram.com'||event.source!==inlineInstagramFrame.contentWindow)return;
 let data=event.data;
 if(typeof data==='string'){try{data=JSON.parse(data)}catch{return}}
 if(data?.type!=='MEASURE')return;
 const height=Number(data.details?.height);
 if(!Number.isFinite(height)||height<100||height>4000)return;
 inlineInstagramHeight=Math.ceil(height)+2;fitInlineInstagram();
});
const mobilePhotoLayouts=new WeakMap();
function layoutMobilePhotoSeries(section,items,group){
 if(innerWidth>760){delete section.dataset.mobileLayout;return;}
 const bounds=section.getBoundingClientRect(),width=section.clientWidth,height=section.clientHeight;
 const header=q('.header'),toolbar=section.querySelector('.photo-toolbar');
 const top=Math.max(54,header.getBoundingClientRect().bottom-bounds.top)+10;
 const bottom=Math.min(height-95,toolbar.getBoundingClientRect().top-bounds.top-12);
 if(width<100||bottom-top<100)return;
 const key=[width,height,Math.round(top),Math.round(bottom),group].join(':');
 if(mobilePhotoLayouts.get(section)===key)return;
 mobilePhotoLayouts.set(section,key);
 const gap=6,edge=width*.04,w=width-edge*2,available=bottom-top,food=section.dataset.series==='Gastronomia';
 const ratio=item=>item.width/item.height;
 const hero=items[0],rest=items.slice(1),cards=[...section.querySelectorAll('.editorial-card')];
 const set=(el,values)=>Object.entries(values).forEach(([k,v])=>el.style.setProperty('--m-'+k,Math.round(v*10)/10+'px'));
 function fit(r,w,h){const fh=Math.min(h,w/r);return [fh*r,fh];}
 function rowsFit(groups,limitW,limitH){
  const maxes=groups.map(row=>(limitW-gap*(row.length-1))/row.reduce((sum,item)=>sum+ratio(item),0));
  // Allocate row height by the narrowest actual photograph, not by the
  // maximum width of the row. Otherwise a single portrait in the last row
  // consumes most of the height and reduces the other portraits to stamps.
  const budget=Math.max(1,limitH-gap*(groups.length-1));
  const narrowest=groups.map(row=>Math.min(...row.map(ratio)));
  let lo=0,hi=Math.max(...maxes.map((h,i)=>h*narrowest[i]));
  for(let n=0;n<28;n++){
   const mid=(lo+hi)/2,used=maxes.reduce((sum,h,i)=>sum+Math.min(h,mid/narrowest[i]),0);
   if(used<=budget)lo=mid;else hi=mid;
  }
  const heights=maxes.map((h,i)=>Math.min(h,lo/narrowest[i]));
  let y=0,index=0;
  groups.forEach((row,i)=>{
   const h=heights[i],rw=row.reduce((sum,item)=>sum+h*ratio(item),0)+gap*(row.length-1);
   let x=(limitW-rw)/2;
   row.forEach(item=>{const cw=h*ratio(item);set(cards[index++],{x,y,w:cw,h});x+=cw+gap;});
   y+=h+gap;
  });
  return y-gap;
 }
 if(food){
  const upper=Math.min(available*.49,w*.91),left=w*.44,right=w-left-gap;
  const [hw,hh]=fit(ratio(hero),left,upper);
  const groups=[rest.slice(0,2),rest.slice(2)].filter(x=>x.length);
  const rh=rowsFit(groups,right,upper);
  set(section,{'hero-x':edge+(left-hw)/2,'hero-y':top+(upper-hh)/2,'hero-w':hw,'hero-h':hh,'rail-x':edge+left+gap,'rail-y':top+(upper-rh)/2,'rail-w':right,'rail-h':rh,'ig-top':top+upper+10,'ig-bottom':height-bottom});
 }else{
  const groups=rest.length===5?[rest.slice(0,2),rest.slice(2)]:rest.length===4?[rest.slice(0,2),rest.slice(2)]:rest.length===3?[rest.slice(0,2),rest.slice(2)]:[rest];
  const portrait=ratio(hero)<1;
  const [hw,hh]=fit(ratio(hero),w,available*(portrait?.53:.49));
  const rh=rowsFit(groups.filter(x=>x.length),w,available-hh-gap);
  const y=top+Math.max(0,(available-hh-rh-gap)/2);
  set(section,{'hero-x':edge+(w-hw)/2,'hero-y':y,'hero-w':hw,'hero-h':hh,'rail-x':edge,'rail-y':y+hh+gap,'rail-w':w,'rail-h':rh});
 }
 section.dataset.mobileLayout='true';
}
function animateEditorial(scene,p){
const s=q('section[data-scene="'+scene+'"]'),rail=s.querySelector('.editorial-rail');if(!rail)return;
const cards=[...rail.querySelectorAll('figure')],series=photoSeries[scene],groups=series?series.length:personalBeats[scene].length,group=frameIndex(p,groups),part=clamp(p*groups-group);
const arr=series?series[group].photos.slice(1):personalPhotoGroups[scene][group].slice(1);
rail.dataset.count=String(arr.length);cards.forEach((card,j)=>{const item=arr[j];card.hidden=!item;if(!item){delete card.dataset.photoId;return}const img=card.querySelector('img');if(img.getAttribute('src')!==item.src){assignImage(img,item.src);img.alt=item.title;card.querySelector('figcaption').textContent=String(j+2).padStart(2,'0')+' / '+item.title;}card.dataset.photoId=item.id;const drift=reduced.matches?0:Math.sin(part*Math.PI)*(j%2?-1:1);card.style.setProperty('--editorial-drift',String(drift));const reveal=reduced.matches?1:ease(clamp((part-j*.075)/.25));card.style.setProperty('--card-reveal',String(reveal));});rail.dataset.group=String(group);rail.style.setProperty('--editorial-phase',String(reduced.matches?1:part));if(series){s.querySelector('.photo-toolbar .eyebrow').textContent=series[group].title.toUpperCase();s.dataset.series=series[group].title;layoutMobilePhotoSeries(s,series[group].photos,group);if(scene===5){const food=series[group].title==='Gastronomia';const publication=q('#dagrasso-inline');publication.hidden=!food;if(food){const frame=q('#dagrasso-inline-frame');if(!frame.hasAttribute('src'))frame.src='https://www.instagram.com/p/DQG5_ZADzy2/embed/';fitInlineInstagram();}}}}

const allReels=[{"id":"klaudia","title":"Klaudia – kampania","url":"https://drive.google.com/file/d/1sYiZGXLYEERjlqSYvX9USo1C_r-Ua60Y/view?usp=drivesdk"},{"id":"mysliborz","title":"Myślibórz","url":"https://drive.google.com/file/d/1qZGYxlhKF8Tf8SqcQDm0cpzBTNpsy75r/view?usp=drivesdk"},{"id":"mlodziezowa","title":"Młodzieżowa","url":"https://drive.google.com/file/d/1ObaOIOVQqrEV0eSubToUU2_imQ1z6tx9/view"},{"id":"radosna","title":"Radosna","url":"https://drive.google.com/file/d/1SZ3SuZaMTRt3tmPBwl2TlNb-XQxPj7-m/view"},{"id":"kaucja","title":"Najczęstsze pytania · kaucja","url":"https://drive.google.com/file/d/1Oadlul_QDdJaKzDn-tNL-XNn6HjH2OLJ/view"},{"id":"komarowa","title":"Komarowa · Charzykowy","url":"https://drive.google.com/file/d/1NKuPaUBGEhe2HDV7NpkJ_waVYCH2DePp/view"},{"id":"owink","title":"Owink","url":"https://drive.google.com/file/d/1gkD1pNfamXG2E3rMSW9kQV2DCNoaruUX/view"},{"id":"sonda","title":"Sonda uliczna","url":"https://drive.google.com/file/d/1R8qvdBdMtflLWrco2DcmuSFW8KkE9lGO/view"},{"id":"chojnice-info","title":"Chojnice · rolka informacyjna","url":"https://drive.google.com/file/d/1LTjJFoWgWxR5CoUhnDkH358tF_rg2Q_E/view"},{"id":"paulina-sprzedaz","title":"Paulina · rolka sprzedażowa","url":"https://drive.google.com/file/d/1ROgYcui8ieDp-M6VNH_MycC-DO-RvgHi/view"}].map(p=>({...p,category:'vertical',also:'social',type:'drive',aspect:'vertical',poster:'assets/media/'+p.id+'-poster.webp',preview:'assets/media/'+p.id+'-preview.mp4',...(p.id==='mysliborz'?{poster:'assets/media/mysliborz-poster-62.webp',preview:'assets/media/mysliborz-preview-62.mp4',previewSourceStart:62}:{}),subtitle:'WIDEO / 9:16',description:'Pełna realizacja z dźwiękiem. Odtwarzacz ładuje się dopiero po otwarciu.'}));
const reels=['klaudia','mysliborz','radosna','komarowa','owink'].map(id=>allReels.find(p=>p.id===id));
const flightPhotoIds=['travel-new-01','travel-new-02','travel-new-03','travel-new-04','travel-new-05','travel-new-07','travel-new-08','travel-new-06'];
const flightPhotoTitles={'travel-new-01':'Architektura i człowiek w deszczu','travel-new-02':'Zabudowa uliczna i latarnia','travel-new-03':'Rzeźba w świetle słońca','travel-new-04':'Pomnik za zielenią','travel-new-05':'Kolumnada i niebo','travel-new-06':'Samolot nad miejską ulicą','travel-new-07':'Detal klasycznego samochodu na Krecie','travel-new-08':'Wieczorne światło widziane przez liście'};
const flightPhotoDimensions={'travel-new-01':[1733,2600],'travel-new-02':[1733,2600],'travel-new-03':[1818,2600],'travel-new-04':[1733,2600],'travel-new-05':[2600,1733],'travel-new-06':[2600,1869],'travel-new-07':[1733,2600],'travel-new-08':[2251,2600]};
const flightDuration=.8+flightPhotoIds.length*.82,pauseDuration=3.9,professionalDuration=7.8,storyVideoDuration=2.8,storyEndingDuration=1.65;
const storyOrder=[0,18,1,2,3,4,5,6,7,8,9,10,11,12,13,14,20,15,19,16,17],timing=[1,3.2,4.0,6.1,2.1,4.0,2.8,3.8,4.5,4.0,3.2,1.5,2.8,4.2,4.1,3.2,flightDuration+pauseDuration,professionalDuration+storyVideoDuration+storyEndingDuration,1.7,3.4,3.8],starts=[];let total=0;for(const i of storyOrder){starts[i]=total;total+=timing[i]}
const chapters=[0,1,2,3,4,4,4,4,5,6,7,8,9,9,9,9,9,9,0,9,9],labels=['INTRO','WIDEO 16:9','SHORT FORM','DESIGN','FOTOGRAFIA','FOTOGRAFIA','FOTOGRAFIA','FOTOGRAFIA','KOMUNIKACJA','CASE STUDY','TECHNOLOGIA','KONTAKT','POCZĄTEK','PIERWSZE KADRY','ZLOTY SAMOCHODOWE','PIERWSZE ZLECENIA','PRZERWA','FOTOGRAFIA ZAWODOWA','WYNIKI','WŁASNA PERSPEKTYWA','PRZEŁOMOWY KADR'];
const palette=[['#090909','#fffaf2'],['#111b27','#edf2f4'],['#d7e1e4','#1b3341'],['#e7e3d9','#213d45'],['#c8d1d0','#1a303d'],['#14222e','#f2f4f4'],['#d6dad3','#233b47'],['#14222e','#f2f4f4'],['#dce5e6','#183041'],['#e6e5db','#233b48'],['#dce5e6','#203448'],['#e2e7e5','#172d3a'],['#102d48','#eff4f7'],['#151a20','#e9e9e5'],['#202b2c','#f0ece2'],['#102d48','#eff4f7'],['#22282b','#eeeae2'],['#1b2731','#eff4f7'],['#10100f','#fffaf2'],['#18212b','#f4e9dc'],['#211610','#f5e1ca']];
const caseVariants=[{"id":"A1C1","hook":"Dwa, trzy czy cztery tysiące miesięcznie?","file":"opel-hook-a1.mp4","url":"https://drive.google.com/file/d/1qWlVsa0tlSmcCzMNurocTI_cxbYHigNu/view","leads":4,"cpl":"20,80"},{"id":"A2C1","hook":"To auto wygląda drogo.","file":"opel-hook-a2.mp4","url":"https://drive.google.com/file/d/1PbPXv25SlZwVEVPl4SE34diFFPp6-OO0/view","leads":2,"cpl":"16,72"},{"id":"A3C1","hook":"Ile wynosi rata za to auto?","file":"opel-hook-a3.mp4","url":"https://drive.google.com/file/d/1cxlZwf_R1vVdokb8Hf0wn3IOS7qfznRL/view","leads":2,"cpl":"10,71"},{"id":"A4C1","hook":"Masz trzy sekundy.","file":"opel-hook-a4.mp4","url":"https://drive.google.com/file/d/1VSEi7lfuYvNsRSKffNk3RQ7D4HLCPF4r/view","leads":10,"cpl":"16,12"}];
const steps=[{"title":"Cel kampanii","description":"Sprzedaż usługi leasingu. Pozyskanie kontaktów od osób szukających finansowania pojazdów w Chojnicach i okolicy.","body":"<div class=\"case-brief\"><div class=\"brief-message\"><small>CEL BIZNESOWY / LEASING</small><strong>Od zainteresowania autem<br><em>do kontaktu.</em></strong><p>Pozyskanie kontaktów do osób szukających finansowania pojazdów w Chojnicach i okolicy.</p><div class=\"brief-vehicles\"><div style=\"--vehicle-order:0\"><svg viewBox=\"0 0 54 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M4 28h4l5-12h25l7 12h3v10H4z M14 16l-4 12h31l-5-12 M12 38v4 M40 38v4\"/></svg><span>Osobowe</span></div><div style=\"--vehicle-order:1\"><svg viewBox=\"0 0 54 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M5 10h28v14h9l7 8v9H5z M33 26v14 M10 41v4 M42 41v4\"/></svg><span>Dostawcze</span></div><div style=\"--vehicle-order:2\"><svg viewBox=\"0 0 54 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M6 9h37q5 0 5 5v27H6z M12 15h10v13H12z M26 15h15v13H26z M14 41v4 M40 41v4\"/></svg><span>Busy</span></div></div></div><div class=\"brief-orbit\"><svg viewBox=\"0 0 300 300\" role=\"img\" aria-label=\"Schemat promienia targetowania 80 kilometrów od Chojnic\"><circle cx=\"150\" cy=\"150\" r=\"141\" fill=\"#739dad\" fill-opacity=\".09\"/><circle class=\"orbit-ring\" cx=\"150\" cy=\"150\" r=\"141\"/><circle class=\"orbit-ring\" cx=\"150\" cy=\"150\" r=\"105\"/><circle class=\"orbit-ring\" cx=\"150\" cy=\"150\" r=\"69\"/><path d=\"M150 9V291M9 150H291\" class=\"orbit-cross\"/><circle cx=\"150\" cy=\"150\" r=\"9\" class=\"orbit-pin\"/><circle cx=\"230\" cy=\"81\" r=\"5\" class=\"orbit-dot\"/><circle cx=\"86\" cy=\"214\" r=\"5\" class=\"orbit-dot\"/><circle cx=\"118\" cy=\"55\" r=\"4\" class=\"orbit-dot\"/><circle cx=\"252\" cy=\"201\" r=\"4\" class=\"orbit-dot\"/></svg><div><span>OBSZAR TARGETOWANIA</span><b>+80 km</b><span>CHOJNICE</span></div></div></div>"},{"title":"Scenariusz","description":"Modułowy scenariusz: cztery otwarcia, wspólne rozwinięcie i dwa zaplanowane CTA. W zestawie Opel testowano cztery hooki z C1.","body":"<div class=\"case-script\"><div class=\"script-idea\"><small>01 / KONCEPT</small><strong>Zgadnij<br><em>ratę.</em></strong><span>Jedno pytanie. Cztery otwarcia.</span></div><div class=\"script-build\"><div class=\"case-hooks\"><div class=\"script-hook\" style=\"--order:0\"><b>A1</b><span>Ile wynosi rata za to auto?</span></div><div class=\"script-hook\" style=\"--order:1\"><b>A2</b><span>Dwa, trzy czy cztery tysiące miesięcznie. Jak obstawiasz?</span></div><div class=\"script-hook\" style=\"--order:2\"><b>A3</b><span>To auto wygląda drogo. Rata może Cię zaskoczyć.</span></div><div class=\"script-hook\" style=\"--order:3\"><b>A4</b><span>Masz trzy sekundy. Ile miesięcznie za to auto?</span></div></div><div class=\"script-combine\"><div><small>B / ROZWINIĘCIE</small><b>Wpłata · okres · wykup</b><p>Sama cena auta nie mówi Ci, ile wyniesie rata.</p></div><div><small>C1 / CTA</small><b>Masz auto na oku?</b><p>Zostaw kontakt. Sprawdzę finansowanie.</p></div></div></div></div>"},{"title":"Nagrania","description":"Dwa rzeczywiste surowe fragmenty planu. Selekcja materiału, z którego powstają różne otwarcia i wspólna część reklamy.","body":"<div class=\"case-raw\"><div class=\"raw-note\"><small>02 / PRODUKCJA</small><strong>Materiał<br><em>źródłowy.</em></strong><p>Ujęcia pionowe, różne kadry i fragmenty wypowiedzi.</p><span>02 KLIPY / SUROWE</span></div><div class=\"raw-strip\"><figure class=\"raw-shot\"><video muted playsinline preload=\"none\" data-case-src=\"assets/media/opel-source-01.mp4\" poster=\"assets/media/opel-raw-1.webp\" aria-label=\"Surowe ujęcie\"></video><figcaption>RAW / 01</figcaption></figure><figure class=\"raw-shot\"><video muted playsinline preload=\"none\" data-case-src=\"assets/media/opel-source-02.mp4\" poster=\"assets/media/opel-raw-2.webp\" aria-label=\"Surowe ujęcie\"></video><figcaption>RAW / 02</figcaption></figure><figure class=\"raw-shot raw-final\"><img src=\"assets/media/opel-poster.webp\" alt=\"Kadr z gotowej reklamy\"><figcaption>FINAL / A4C1</figcaption></figure></div></div>"},{"title":"Montaż","description":"Animowana rekonstrukcja procesu montażu na podstawie dostarczonych materiałów. Ujęcia, napisy, ścieżka audio i korekcja koloru składają się w finalną reklamę.","body":"<div class=\"case-edit\"><div class=\"edit-top\"><div class=\"edit-message\"><small>03 / POSTPRODUKCJA · CAPCUT</small><strong>Surowe ujęcia.<br><em>Gotowa historia.</em></strong><div class=\"edit-layers\"><span>01 / Selekcja i cięcia</span><span>02 / Napisy</span><span>03 / Dźwięk</span><span>04 / Kolor</span></div></div><div class=\"edit-monitor\"><img class=\"edit-before\" src=\"assets/media/opel-raw-1.webp\" alt=\"Przykładowe surowe ujęcie\"><img class=\"edit-after\" src=\"assets/media/opel-poster.webp\" alt=\"Kadr po montażu\"><div class=\"edit-monitor-label\">RAW → FINAL</div></div></div><div class=\"edit-timeline\" aria-label=\"Schemat montażu, nie rzeczywisty zapis timeline\"><div class=\"edit-ruler\"><span>00:00</span><span>00:05</span><span>00:10</span><span>00:15</span><span>00:18</span></div><div class=\"edit-track\"><b>TXT</b><div class=\"edit-clips edit-text\"><span>HOOK</span><span>WPŁATA</span><span>OKRES</span><span>WYKUP</span><span>CTA</span></div></div><div class=\"edit-track\"><b>VID</b><div class=\"edit-clips edit-film\"><div style=\"background-image:url('assets/media/opel-raw-1.webp')\"></div><div style=\"background-image:url('assets/media/opel-raw-2.webp')\"></div><div style=\"background-image:url('assets/media/opel-raw-1.webp')\"></div><div style=\"background-image:url('assets/media/opel-poster.webp')\"></div></div></div><div class=\"edit-track\"><b>AUD</b><div class=\"edit-clips edit-wave\"><svg viewBox=\"0 0 600 34\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M0 15.5v3\" /><path d=\"M5 3.596324881069089v26.807350237861822\" /><path d=\"M10 9.6687794463057v14.662441107388599\" /><path d=\"M15 12.255742694906267v9.488514610187467\" /><path d=\"M20 14.843952055263518v4.312095889472964\" /><path d=\"M25 15.389932371942809v3.220135256114381\" /><path d=\"M30 7.224734499250868v19.550531001498264\" /><path d=\"M35 8.13011497359156v17.73977005281688\" /><path d=\"M40 8.050598108229558v17.898803783540885\" /><path d=\"M45 2.985801297808326v28.028397404383348\" /><path d=\"M50 14.961583306957767v4.076833386084468\" /><path d=\"M55 9.110347687613471v15.779304624773058\" /><path d=\"M60 14.197361766372119v5.605276467255763\" /><path d=\"M65 13.874786018839776v6.250427962320448\" /><path d=\"M70 8.020179255117547v17.959641489764905\" /><path d=\"M75 14.648160467945036v4.7036790641099255\" /><path d=\"M80 3.295210656360462v27.409578687279076\" /><path d=\"M85 6.796459922259238v20.407080155481523\" /><path d=\"M90 9.632031728800367v14.735936542399266\" /><path d=\"M95 7.692991052777693v18.614017894444615\" /><path d=\"M100 15.158366813868355v3.6832663722632915\" /><path d=\"M105 13.950781067466117v6.0984378650677655\" /><path d=\"M110 11.09125029479884v11.817499410402322\" /><path d=\"M115 10.374398505909824v13.251202988180353\" /><path d=\"M120 2.8614969093780793v28.27700618124384\" /><path d=\"M125 13.806823048328063v6.386353903343876\" /><path d=\"M130 4.557298237202559v24.88540352559488\" /><path d=\"M135 9.229684889293114v15.540630221413773\" /><path d=\"M140 13.300319517903365v7.3993609641932725\" /><path d=\"M145 15.174920579893032v3.650158840213937\" /><path d=\"M150 14.699168877640611v4.601662244718777\" /><path d=\"M155 6.999737472959291v20.000525054081418\" /><path d=\"M160 6.693480623569567v20.613038752860867\" /><path d=\"M165 9.486386356634515v15.027227286730971\" /><path d=\"M170 2.9639898787364842v28.07202024252703\" /><path d=\"M175 13.738853146969689v6.522293706060623\" /><path d=\"M180 10.258409318748285v13.48318136250343\" /><path d=\"M185 14.742668724140035v4.51466255171993\" /><path d=\"M190 13.797430037452287v6.405139925095428\" /><path d=\"M195 7.040252521206254v19.919494957587492\" /><path d=\"M200 13.136074928398834v7.727850143202333\" /><path d=\"M205 3.886754512406359v26.226490975187282\" /><path d=\"M210 5.763314656239508v22.473370687520983\" /><path d=\"M215 11.144216822648218v11.711566354703566\" /><path d=\"M220 8.37358098233788v17.25283803532424\" /><path d=\"M225 14.959775568111759v4.080448863776482\" /><path d=\"M230 13.194168755270136v7.61166248945973\" /><path d=\"M235 9.856564886305733v14.286870227388532\" /><path d=\"M240 11.330882159487697v11.338235681024607\" /><path d=\"M245 2.3836183626660343v29.23276327466793\" /><path d=\"M250 12.169065383275546v9.661869233448908\" /><path d=\"M255 5.705136660885017v22.589726678229965\" /><path d=\"M260 9.061927560132268v15.876144879735463\" /><path d=\"M265 14.180752327003034v5.638495345993929\" /><path d=\"M270 14.158151497974194v5.683697004051613\" /><path d=\"M275 13.793677685914187v6.412644628171627\" /><path d=\"M280 7.0393346605091445v19.92133067898171\" /><path d=\"M285 5.37510728367411v23.24978543265178\" /><path d=\"M290 11.057452371265175v11.885095257469649\" /><path d=\"M295 3.2241857610840263v27.551628477831947\" /><path d=\"M300 12.722200677607587v8.555598644784826\" /><path d=\"M305 11.410195302035257v11.179609395929486\" /><path d=\"M310 15.478780040264086v3.0424399194718283\" /><path d=\"M315 13.97741110596396v6.045177788072079\" /><path d=\"M320 6.218959358468675v21.56208128306265\" /><path d=\"M325 11.553182994801801v10.893634010396399\" /><path d=\"M330 4.744117838999799v24.511764322000403\" /><path d=\"M335 4.9819156713826835v24.036168657234633\" /><path d=\"M340 12.611828526828091v8.776342946343819\" /><path d=\"M345 9.227267117981413v15.545465764037175\" /><path d=\"M350 15.017496095791143v3.9650078084177145\" /><path d=\"M355 12.617009208501436v8.765981582997128\" /><path d=\"M360 8.60488754382056v16.79022491235888\" /><path d=\"M365 12.512322685036162v8.975354629927676\" /><path d=\"M370 2.1837696896963408v29.63246062060732\" /><path d=\"M375 10.639941076730747v12.720117846538507\" /><path d=\"M380 6.993671590768008v20.012656818463984\" /><path d=\"M385 9.159312042030404v15.681375915939192\" /><path d=\"M390 14.860098809716819v4.279802380566363\" /><path d=\"M395 13.159621489395054v7.6807570212098915\" /><path d=\"M400 12.707108034857935v8.58578393028413\" /><path d=\"M405 7.3543757031179116v19.291248593764177\" /><path d=\"M410 4.2238109677071645v25.55237806458567\" /><path d=\"M415 12.712237649997203v8.575524700005595\" /><path d=\"M420 3.749986832679829v26.500026334640342\" /><path d=\"M425 11.941503069275598v10.116993861448805\" /><path d=\"M430 12.511924921288013v8.976150157423973\" /><path d=\"M435 14.634354029022866v4.731291941954266\" /><path d=\"M440 14.415962441388206v5.168075117223587\" /><path d=\"M445 5.598757284364611v22.802485431270778\" /><path d=\"M450 9.9537985883272v14.092402823345603\" /><path d=\"M455 5.840773487128299v22.318453025743402\" /><path d=\"M460 4.473212897362508v25.053574205274984\" /><path d=\"M465 13.982396768836521v6.035206462326957\" /><path d=\"M470 10.20811677404499v13.58376645191002\" /><path d=\"M475 15.323769036553214v3.352461926893573\" /><path d=\"M480 12.254723556627393v9.490552886745213\" /><path d=\"M485 7.390740032324068v19.218519935351864\" /><path d=\"M490 13.883578201213947v6.232843597572106\" /><path d=\"M495 2.2724515449902345v29.45509691001953\" /><path d=\"M500 9.268342770217574v15.463314459564852\" /><path d=\"M505 8.371710813154495v17.25657837369101\" /><path d=\"M510 9.504918644477005v14.990162711045988\" /><path d=\"M515 15.310198729917879v3.3796025401642438\" /><path d=\"M520 12.232567648671003v9.534864702657995\" /><path d=\"M525 11.481071646134325v11.037856707731349\" /><path d=\"M530 7.944754661772809v18.110490676454383\" /><path d=\"M535 3.28228453685084v27.43543092629832\" /><path d=\"M540 14.396049507900873v5.207900984198252\" /><path d=\"M545 4.514857370045199v24.970285259909602\" /><path d=\"M550 11.416785041809685v11.166429916380627\" /><path d=\"M555 13.512396993375557v6.975206013248888\" /><path d=\"M560 13.643261493346253v6.713477013307492\" /><path d=\"M565 15.103361357128088v3.7932772857438235\" /><path d=\"M570 5.214430241627909v23.571139516744182\" /><path d=\"M575 8.393357397571288v17.213285204857424\" /><path d=\"M580 7.141032834258727v19.717934331482546\" /><path d=\"M585 4.2475339863045445v25.50493202739091\" /><path d=\"M590 15.207925161243068v3.5841496775138637\" /><path d=\"M595 11.265386967679003v11.469226064641992\" /></svg></div></div><div class=\"edit-playhead\"></div></div><small class=\"edit-caption\">WIZUALIZACJA PROCESU / UJĘCIA Z RZECZYWISTEJ REALIZACJI</small></div>"},{"title":"Kreacje","description":"Cztery rzeczywiste otwarcia reklamowe. Podglądy kończą się na hooku; pełne filmy są dostępne po kliknięciu.","body":"<div class=\"case-variants\"><div class=\"variant-rail\"><article class=\"variant-card\" style=\"--order:0\"><div class=\"variant-top\"><b>A1C1</b><span>01 / 04</span></div><button class=\"variant-movie\" data-case-variant=\"0\" aria-label=\"Odtwórz pełną reklamę A1C1\"><video muted playsinline preload=\"none\" data-case-src=\"assets/media/opel-hook-a1.mp4\" aria-label=\"Hook A1C1\"></video><span class=\"variant-play\">▶ Pełna reklama</span></button><p>Dwa, trzy czy cztery tysiące miesięcznie?</p></article><article class=\"variant-card\" style=\"--order:1\"><div class=\"variant-top\"><b>A2C1</b><span>02 / 04</span></div><button class=\"variant-movie\" data-case-variant=\"1\" aria-label=\"Odtwórz pełną reklamę A2C1\"><video muted playsinline preload=\"none\" data-case-src=\"assets/media/opel-hook-a2.mp4\" aria-label=\"Hook A2C1\"></video><span class=\"variant-play\">▶ Pełna reklama</span></button><p>To auto wygląda drogo.</p></article><article class=\"variant-card\" style=\"--order:2\"><div class=\"variant-top\"><b>A3C1</b><span>03 / 04</span></div><button class=\"variant-movie\" data-case-variant=\"2\" aria-label=\"Odtwórz pełną reklamę A3C1\"><video muted playsinline preload=\"none\" data-case-src=\"assets/media/opel-hook-a3.mp4\" aria-label=\"Hook A3C1\"></video><span class=\"variant-play\">▶ Pełna reklama</span></button><p>Ile wynosi rata za to auto?</p></article><article class=\"variant-card\" style=\"--order:3\"><div class=\"variant-top\"><b>A4C1</b><span>04 / 04</span></div><button class=\"variant-movie\" data-case-variant=\"3\" aria-label=\"Odtwórz pełną reklamę A4C1\"><video muted playsinline preload=\"none\" data-case-src=\"assets/media/opel-hook-a4.mp4\" aria-label=\"Hook A4C1\"></video><span class=\"variant-play\">▶ Pełna reklama</span></button><p>Masz trzy sekundy.</p></article></div><div class=\"variant-caption\"><span>4 HOOKI · CTA C1</span><button class=\"variant-replay\" data-case-replay>↻ Odtwórz hooki ponownie</button></div></div>"},{"title":"Kampania","description":"Meta Ads: zestaw Rolka 1 – Opel, cel kontaktowy, 4 kreacje, budżet całkowity 300 zł. Okres 19.10–13.11.2026.","body":"<div class=\"case-config\"><div class=\"config-intro\"><small>05 / META ADS</small><strong>300 zł</strong><span>Budżet całkowity zestawu</span><div class=\"config-points\"><div><b>+80 km</b><span>Chojnice</span></div><div><b>26 dni</b><span>Okres kampanii</span></div></div></div><div class=\"config-diagram\"><div class=\"config-adset\"><small>ZESTAW REKLAM</small><b>Rolka 1 · Opel</b></div><div class=\"config-branches\"><div style=\"--order:0\"><span></span><b>A1C1</b></div><div style=\"--order:1\"><span></span><b>A2C1</b></div><div style=\"--order:2\"><span></span><b>A3C1</b></div><div style=\"--order:3\"><span></span><b>A4C1</b></div></div><div class=\"config-form\"><svg viewBox=\"0 0 40 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"32\" height=\"42\" rx=\"4\"/><path d=\"M11 14h18M11 22h18M11 30h10m3 6 4 4 8-10\"/></svg><div><small>CEL</small><b>Formularz kontaktowy</b></div></div></div></div>"},{"title":"Wyniki","description":"18 kontaktów formularzowych w zestawie Opel. A4C1 dała najwięcej leadów, A3C1 najniższy CPL. Nie są to wyniki sprzedaży usługi.","body":"<div class=\"case-results\"><div class=\"result-main\"><small>19.10–13.11.2026 / OPEL</small><div class=\"case-big-result\"><strong data-case-total>18</strong><span>pozyskanych<br>leadów</span></div><div class=\"case-result-grid\"><div><b>16,62 zł</b><span>średni CPL</span></div><div><b>299,22 zł</b><span>wydana kwota</span></div><div><b>4 353</b><span>zasięg</span></div><div><b>2,14</b><span>częstotliwość</span></div></div></div><div class=\"result-bars\"><small>WYNIKI KREACJI / LEADY · CPL</small><div class=\"result-bar\" style=\"--order:0;--bar:100%\"><div><b>A4C1</b><strong>10</strong><span>16,12 zł</span></div><i><em></em></i></div><div class=\"result-bar\" style=\"--order:1;--bar:40%\"><div><b>A1C1</b><strong>4</strong><span>20,80 zł</span></div><i><em></em></i></div><div class=\"result-bar\" style=\"--order:2;--bar:20%\"><div><b>A2C1</b><strong>2</strong><span>16,72 zł</span></div><i><em></em></i></div><div class=\"result-bar\" style=\"--order:3;--bar:20%\"><div><b>A3C1</b><strong>2</strong><span>10,71 zł</span></div><i><em></em></i></div><p>A4C1 · największy wolumen<br>A3C1 · najniższy CPL</p></div></div>"}];
const opelFilm={id:'opel-a4c1',category:'case',title:'A4C1 · reklama leasingowa',type:'drive',aspect:'vertical',url:'https://drive.google.com/file/d/1VSEi7lfuYvNsRSKffNk3RQ7D4HLCPF4r/view?usp=sharing',poster:'assets/media/opel-poster.webp',description:'Finalna reklama A4C1. 10 kontaktów przy CPL 16,12 zł. Największy wolumen w zestawie Opel.'};
const films=[{"id":"film-ola","category":"wide","title":"Ola","type":"drive","url":"https://drive.google.com/file/d/1T77yVvV3TbCM5EiO6MrhruK8F0R_rNLl/view","poster":"assets/media/ola-poster.webp","preview":"assets/media/ola-preview.mp4","subtitle":"WIDEO / 16:9"},{"id":"film-backstage","category":"wide","title":"Kulisy wideo","type":"youtube","url":"https://youtu.be/HyZyh1e0Zxk","poster":"https://i.ytimg.com/vi/HyZyh1e0Zxk/maxresdefault.jpg","subtitle":"WIDEO / 16:9"},{"id":"film-teledysk","category":"wide","title":"Teledysk · Fajterch","type":"youtube","url":"https://youtu.be/CWLzjTXEm6M","poster":"https://i.ytimg.com/vi/CWLzjTXEm6M/maxresdefault.jpg","subtitle":"WIDEO / 16:9"}];
let raf=0,active=-1,lastCamera=-1,lastReel=-1,lastAlbum=-1,lastPhoto=-1,lastPortrait=-1,lastStep=-1,selectedFilm=0;
const morph=q('.morph-layer'),morphImg=q('#morph-image'),floating=q('#floating-photos'),bridge=q('.transition-bridge');
const bridges={};
const hold=i=>i===12?.98:i===3?.68:i===2?.72:i===9?.88:.76;
function recoverPoster(img){if(!(img instanceof HTMLImageElement)||img.classList.contains('hero-portrait')||img.dataset.fallback==='1')return;if(img.src.includes('i.ytimg.com/vi/')){
 const id=img.src.split('/vi/')[1].split('/')[0];
 if(img.src.endsWith('maxresdefault.jpg'))img.src=img.src.replace('/maxresdefault.jpg','/mqdefault.jpg');
 else{img.dataset.fallback='1';img.src='assets/'+id+'.svg'}
 return
}}
document.addEventListener('error',e=>recoverPoster(e.target),true);

for(const img of [q('#tablet-image'),q('#tablet-other')])img.addEventListener('load',()=>{if(img.src.includes('/maxresdefault.jpg')&&img.naturalWidth<640)img.src=img.src.replace('/maxresdefault.jpg','/mqdefault.jpg')});
function assignImage(img,src){if(img.getAttribute('src')===src)return;img.dataset.fallback='0';img.src=src}
// Actual photos and preview videos are requested on demand rather than preloaded as a whole library.
// Each page holds a separate stack, sharing a single photo-sized slot.
const albumSlots=[q('#album-left'),q('#album-right')];albumSlots.forEach(e=>e.classList.add('album-print'));
for(let i=2;i<landscapes.length;i++){const img=document.createElement('img');img.className='album-print';img.decoding='async';img.dataset.stageSrc=landscapes[i].src;img.alt=landscapes[i].title;q(i%2===0?'.album-page.left':'.album-page.right').append(img);albumSlots.push(img)}
for(let i=0;i<landscapes.length;i++){const p=landscapes[i],source=albumSlots[i];source.dataset.albumIndex=String(i);const f=document.createElement('div');f.className='floating-photo';f.style.aspectRatio=p.width+'/'+p.height;const img=document.createElement('img');img.dataset.src=p.src;img.alt='';img.loading='lazy';f.append(img);floating.append(f)}
const floats=qa('.floating-photo');
function rgb(s){
 if(/^#[0-9a-f]{6}$/i.test(s))return [1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
 const m=s.match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*\)$/i);
 if(m)return m.slice(1).map(Number);
 throw new Error('Unsupported color: '+s)
}
function color(a,b,t){const x=rgb(a),y=rgb(b);return 'rgb('+x.map((v,i)=>Math.round(mix(v,y[i],t))).join(',')+')'}
// A stable layout-viewport scroll axis; visual-viewport chrome must not change its length.
let scrollGeometry=null;
function measureScrollGeometry(){return {width:stage.clientWidth,height:stage.clientHeight,start:journey.getBoundingClientRect().top+window.scrollY,range:Math.max(1,journey.offsetHeight-stage.clientHeight)}}
function timeline(){const g=scrollGeometry||measureScrollGeometry();return clamp((window.scrollY-g.start)/g.range)*total}
function sceneAt(t){let n=0;while(n<storyOrder.length-1&&t>=starts[storyOrder[n+1]])n++;return storyOrder[n]}
function stopFilm(){q('#tablet-player').replaceChildren();q('#tablet-player').hidden=true;q('#film-play').hidden=false}
function filmPoster(i){return films[i].poster}
function selectFilm(i){selectedFilm=i;stopFilm();assignImage(q('#tablet-image'),filmPoster(i));assignImage(q('#tablet-other'),filmPoster((i+1)%films.length));q('#tablet-image').alt=films[i].title;q('#film-original').href=films[i].url;q('#film-original').textContent=films[i].type==='drive'?'Pełny film ↗':'YouTube ↗';qa('[data-film]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))}
function vars(el,values){for(const [k,v] of Object.entries(values))el.style.setProperty('--'+k,String(v))}
function animateFilm(p){const playing=!q('#tablet-player').hidden,i=frameIndex(p,films.length),m=reduced.matches||playing?0:1;if(!playing&&i!==selectedFilm)selectFilm(i);syncTabletPreview(playing);const phase=p*films.length-i,swing=Math.sin(p*Math.PI*2),cross=1-clamp(Math.min(...Array.from({length:films.length-1},(_,k)=>Math.abs(p-(k+1)/films.length)))/.06);q('#tablet-other').style.opacity=String(playing||reduced.matches?0:cross*.5);const deck=q('.film-deck'),vis=q('.tablet-visual'),y=m*mix(12,-12,p),scale=mix(1,.84+.15*Math.sin(Math.PI*clamp(phase)),m);vars(deck,{'film-y':y,'film-scale':scale,'film-ry':m*mix(-13,13,p),'film-rz':m*4.5*swing});
// Fit the transformed tablet AND controls, not only the untransformed CSS box.
const v=vis.getBoundingClientRect(),d=deck.getBoundingClientRect(),b=q('.tablet').getBoundingClientRect(),cx=(d.left+d.right)/2,cy=(d.top+d.bottom)/2,margin=8;
const limits=[(cx-v.left-margin)/Math.max(1,cx-Math.min(d.left,b.left)),(v.right-margin-cx)/Math.max(1,Math.max(d.right,b.right)-cx),(cy-v.top-margin)/Math.max(1,cy-Math.min(d.top,b.top)),(v.bottom-margin-cy)/Math.max(1,Math.max(d.bottom,b.bottom)-cy)];const fit=Math.max(.05,Math.min(1,...limits));deck.style.setProperty('--film-scale',String(scale*fit));}
const tabletPreview=q('#tablet-preview');function syncTabletPreview(playing){const current=films[selectedFilm];if(current.preview&&active===1&&!playing&&!reduced.matches&&!document.hidden&&!q('#library').open){if(tabletPreview.getAttribute('src')!==current.preview){tabletPreview.src=current.preview;tabletPreview.play().catch(()=>{})}}else if(tabletPreview.hasAttribute('src')){tabletPreview.pause();tabletPreview.removeAttribute('src');tabletPreview.load();tabletPreview.dataset.ready='false'}}tabletPreview.addEventListener('playing',()=>tabletPreview.dataset.ready='true');
const reelVideo=q('#reel-video');
function stopReel(){reelVideo.pause();reelVideo.removeAttribute('src');reelVideo.load();reelVideo.dataset.ready='false'}
reelVideo.addEventListener('playing',()=>{reelVideo.dataset.ready='true'});reelVideo.addEventListener('error',()=>{reelVideo.dataset.ready='false'});
function animateReels(p){const i=frameIndex(p,reels.length),current=reels[i],rear=q('.rear'),side=q('.side');
if(i!==lastReel){lastReel=i;assignImage(q('#reel-image'),current.poster);q('#reel-image').alt=current.title;reelVideo.dataset.ready='false';q('#reel-count').textContent=String(i+1).padStart(2,'0')+' / '+String(reels.length).padStart(2,'0');q('#reel-play').setAttribute('aria-label','Otwórz pełną realizację: '+current.title);rear.hidden=reels.length<3;side.hidden=reels.length<2;if(!rear.hidden)assignImage(rear.querySelector('img'),reels[(i+reels.length-1)%reels.length].poster);if(!side.hidden)assignImage(side.querySelector('img'),reels[(i+1)%reels.length].poster)}
if(active===2&&!reduced.matches&&!q('#library').open&&!document.hidden){if(reelVideo.getAttribute('src')!==current.preview){reelVideo.dataset.ready='false';reelVideo.src=current.preview;reelVideo.play().catch(()=>{reelVideo.dataset.ready='false'})}}else if(reelVideo.hasAttribute('src'))stopReel();
const m=reduced.matches?0:1,phase=p*reels.length-i,wave=Math.sin(p*Math.PI*2),pulse=Math.sin(Math.PI*clamp(phase));vars(q('.reel-art'),{'phone-y':m*mix(12,-12,p),'phone-r':m*wave*4,'phone-s':mix(1,.88+.1*pulse,m),'rear-x':m*mix(18,78,focusProgress(2,p)),'rear-y':m*mix(48,-45,p),'rear-r':-3-m*wave*3,'rear-s':mix(1,mix(.92,.66,focusProgress(2,p)),m),'side-x':m*mix(-18,-78,focusProgress(2,p)),'side-y':m*mix(-45,48,p),'side-r':3+m*wave*3,'side-s':mix(1,mix(.92,.66,focusProgress(2,p)),m)})}
const brochurePages=["assets/media/aurivon-b2c-01.webp","assets/media/aurivon-b2c-02.webp","assets/media/aurivon-b2c-03.webp","assets/media/aurivon-b2c-04.webp","assets/media/aurivon-b2c-05.webp","assets/media/aurivon-b2c-06.webp","assets/media/aurivon-b2c-07.webp","assets/media/aurivon-b2c-08.webp","assets/media/aurivon-b2c-09.webp","assets/media/aurivon-b2c-10.webp"];
const brochureSpreads=[[null,0],[1,2],[3,4],[5,6],[7,8],[9,null]];
const socialGraphics=[{"id":"metrohouse-podsumowanie","title":"Metrohouse · podsumowanie sprzedaży","src":"assets/media/metrohouse-podsumowanie.webp"},{"id":"aurivon-zdolnosc","title":"Aurivon · zdolność kredytowa","src":"assets/media/aurivon-zdolnosc.webp"},{"id":"beauty-modelki","title":"Beauty · nabór modelek","src":"assets/media/beauty-modelki.webp"}];
let lastGraphic=-1;
function pageImage(el,i){if(i===null){el.removeAttribute('src');el.style.visibility='hidden';return}el.style.visibility='visible';assignImage(el,brochurePages[i]);el.alt='Broszura Aurivon · strona '+(i+1)}
function animatePrint(p){
const bp=clamp((p-1/3)*3),turn=clamp((bp-.14)/.86)*(brochureSpreads.length-1),final=turn>=brochureSpreads.length-1,k=Math.min(brochureSpreads.length-2,Math.floor(turn)),flip=final?0:turn-k,turning=!reduced.matches&&!final&&flip>.001&&flip<.999,book=q('.brochure');
const spread=final?brochureSpreads.length-1:turning?k:Math.round(turn),old=brochureSpreads[k],next=brochureSpreads[k+1],closed=turn===0||(!turning&&spread===brochureSpreads.length-1),open=closed?0:k===0&&turning?ease(clamp(flip*2)):1;
book.dataset.closed=String(closed);book.dataset.spread=String(spread);book.style.setProperty('--book-open',String(open));book.style.setProperty('--page-turn',String(turning?flip:0));book.style.setProperty('--page-visible',String(turning?1:0));
// The turning sheet owns its front and reverse. The stationary right page underneath is already the NEXT right page.
pageImage(q('.paper-left img'),closed?null:turning?(flip<.5?old[0]:next[0]):brochureSpreads[spread][0]);
pageImage(q('.paper-right img'),closed&&spread===brochureSpreads.length-1?9:turning?next[1]:brochureSpreads[spread][1]);
if(turning){pageImage(q('.book-front'),old[1]);pageImage(q('.book-back'),next[0]);}
const gi=frameIndex(clamp(((p-2/3)*3-.20)/.80),socialGraphics.length);if(gi!==lastGraphic){lastGraphic=gi;assignImage(q('.flyer img'),socialGraphics[gi].src);q('.flyer img').alt=socialGraphics[gi].title;}const m=reduced.matches?0:1,first=ease(clamp(p/.33)),second=ease(clamp((p-.25)/.43)),third=ease(clamp((p-.57)/.43)),sweep=Math.sin(p*Math.PI);vars(q('.print-art'),{'board-y':m*mix(5,0,first),'board-r':0,'board-s':mix(1,.92+.08*first-.035*third,m),'book-y':m*mix(22,-12,second),'book-r':m*mix(-2,1,second),'book-s':mix(1,.74+.26*second-.03*third,m),'flyer-y':m*mix(23,-7,third),'flyer-r':m*mix(2,-1.5,third),'flyer-s':mix(1,.76+.24*third,m)});q('.print-art').dataset.focus=p<.33?'billboard':p<.67?'brochure':'flyer'}
function setActive(i){if(active===i)return;if(active===1&&i!==1){stopFilm();syncTabletPreview(true)}if(active===2&&i!==2)stopReel();if(active===8&&i!==8){stopOrganic();organicVideos.forEach(v=>{if(v.hasAttribute('src')){v.removeAttribute('src');v.load()}})}if(active===9&&i!==9){stopCasePreview();casePanels.forEach(p=>p.querySelectorAll('video[src]').forEach(v=>{v.removeAttribute('src');v.load()}));casePrefetched=false}if(active===10&&i!==10){releaseInlineApp()}active=i;stage.dataset.scene=String(i);
 qa('#main-nav [data-go]').forEach(button=>{
 const section=i===18||i===11?i:i>0&&i<11?1:-1;
 if(Number(button.dataset.go)===section)button.setAttribute('aria-current','location');
 else button.removeAttribute('aria-current');
 });
q('#chapter-num').textContent=String(chapters[i]+1).padStart(2,'0');q('#chapter-label').textContent=labels[i];q('#scene-index').dataset.index=['all','wide','vertical','design','photo','photo','photo','photo','marketing','case','tech','all','photo','photo','photo','all','photo','photo','marketing','photo','photo'][i];qa('[data-nav]').forEach(x=>Number(x.dataset.nav)===chapters[i]?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current'));scenes.forEach((s,j)=>{if(j!==i&&s.contains(document.activeElement)&&document.activeElement instanceof HTMLElement)document.activeElement.blur();s.setAttribute('aria-hidden',String(i!==j||flowSceneIds.has(j)));s.inert=i!==j||flowSceneIds.has(j)})}
function go(i,part=.22,behavior='smooth'){i=clamp(Number(i),0,scenes.length-1);if(!storyOrder.includes(i))i=12;const target=i===0&&part===0?0:starts[i]+timing[i]*clamp(part,0,.98),g=scrollGeometry||measureScrollGeometry();window.scrollTo({top:g.start+g.range*target/total,behavior:reduced.matches?'auto':behavior})}
function frameIndex(p,n){return Math.min(n-1,Math.floor(clamp(p,0,.999999)*n))}
function setCamera(p){const i=frameIndex(p,portraits.length);if(i!==lastCamera){lastCamera=i;assignImage(q('#camera-image'),portraits[i].src);q('#camera-image').alt=portraits[i].title;q('#camera-count').textContent=String(i+1).padStart(2,'0')+' / '+String(portraits.length).padStart(2,'0')}const z=reduced.matches?1:mix(.94,1.04,ease(p));q('.camera-body').style.transform='scale('+z+')';q('.camera-body').dataset.zoom=z.toFixed(3)}
function albumDeparture(i){return i+2>=landscapes.length?Infinity:.08+i*(.56/Math.max(1,landscapes.length-3))}
function setAlbum(p){
prepareScene(6);
const book=q('.album'),r=floating.getBoundingClientRect();
book.style.setProperty('--flip','0');
// A page reveals its next print at the exact moment the top print leaves.
// Hidden prints retain the same slot geometry, including their original aspect ratios.
const left=albumSlots.findIndex((_,i)=>i%2===0&&p<=albumDeparture(i)),right=albumSlots.findIndex((_,i)=>i%2===1&&p<=albumDeparture(i));
albumSlots.forEach((source,j)=>{const top=j===left||j===right;source.dataset.top=String(top);source.style.visibility=top?'visible':'hidden';source.style.opacity='1'});
floats.forEach((el,j)=>{
const source=albumSlots[j],origin=imageRect(source),start=albumDeparture(j),duration=Math.min(.34,.72/Math.max(1,landscapes.length-2)*2.6),u=(p-start)/duration,v=clamp(u),show=!reduced.matches&&u>0&&u<1;
const img=el.querySelector('img');if(show&&!img.hasAttribute('src'))img.src=source.getAttribute('src');
const ox=origin.left+origin.width/2-r.left,oy=origin.top+origin.height/2-r.top,edge=r.width*[.29,.74,.43,.65][j%4],startWidth=Math.max(1,origin.width),endWidth=Math.min(r.width*.30,r.height*.40,400),size=mix(startWidth,endWidth,ease(v)),x=mix(ox,clamp(edge,endWidth*.57,r.width-endWidth*.57),ease(v)),y=mix(oy,-Math.max(size,origin.height),ease(v));
el.style.width=size+'px';el.style.opacity=show?'1':'0';el.style.visibility=show?'visible':'hidden';el.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+mix(0,[-9,7,-5,9][j%4],v)+'deg)';
});
}
function setGallery(kind,p){const vertical=kind==='portrait',arr=vertical?portraitHighlights:highlights,i=frameIndex(p,arr.length),photo=q(vertical?'#portrait-photo':'#full-photo'),counter=q(vertical?'#portrait-counter':'#photo-counter'),prev=q(vertical?'#portrait-prev':'#photo-prev'),next=q(vertical?'#portrait-next':'#photo-next');if(i!==(vertical?lastPortrait:lastPhoto)){if(vertical)lastPortrait=i;else lastPhoto=i;assignImage(photo,arr[i].src);photo.alt=arr[i].title;photo.closest('.photo-full').querySelector('.full-background').style.backgroundImage='url('+JSON.stringify(arr[i].src)+')';counter.textContent=String(i+1).padStart(2,'0')+' / '+String(arr.length).padStart(2,'0');prev.disabled=i===0;next.disabled=i===arr.length-1}photo.style.opacity='1';animateDepth(photo,arr[i],p*arr.length-i);}
// Different photographic treatments: a persistent edge, moving depth, a brief reveal, or an untouched frame.
function animateDepth(photo,item,part){const wrap=photo.parentElement,mode=({'story-29':'static','story-39':'parallax','story-11':'reveal'})[item.id]||'clean',mobile=innerWidth<=760,still=reduced.matches;let alpha=0,shift=0;if(!still){if(mode==='static'){alpha=mobile?.58:.82;shift=.22}else if(mode==='parallax'){alpha=mobile?.52:.76;shift=mix(.12,.85,ease(clamp(part)))}else if(mode==='reveal'){shift=1-ease(clamp(part/.48));alpha=shift*(mobile?.48:.82)}}wrap.dataset.depth=item.id;wrap.dataset.depthMode=mode;wrap.style.setProperty('--photo-ratio',String(item.width/item.height));wrap.style.setProperty('--depth-alpha',String(alpha));wrap.style.setProperty('--depth-shift',String(shift));for(const edge of wrap.querySelectorAll('.depth-edge')){if(mode!=='clean'&&edge.getAttribute('src')!==item.src)edge.src=item.src;edge.hidden=alpha<.001}}
 // Build the seven panels once. Scrolling only updates transforms, reveal values and playback state.
const dialog=q('#library');
const caseRoot=q('#case-image'),caseFrame=q('.process-frame');
if(typeof ResizeObserver==='function')new ResizeObserver(()=>{const h=caseRoot.clientHeight;if(h>0)caseFrame.style.setProperty('--case-media-height',h+'px')}).observe(caseRoot);
const casePanels=steps.map((d,i)=>{const panel=document.createElement('div');panel.className='case-panel';panel.dataset.panel=String(i);panel.innerHTML=d.body;panel.setAttribute('aria-hidden','true');panel.inert=true;caseRoot.append(panel);return panel});
let casePlaying=-1,casePrefetched=false;
function stopCasePreview(){casePanels.forEach(panel=>panel.querySelectorAll('video').forEach(v=>v.pause()));casePlaying=-1}
function prepareCaseMedia(panel){panel.querySelectorAll('video').forEach(v=>{if(!v.hasAttribute('src')){v.preload='auto';v.src=v.dataset.caseSrc;v.load()}})}
function startCaseMedia(i){if(casePlaying===i)return;stopCasePreview();if(![2,4].includes(i)||reduced.matches||active!==9||dialog.open||document.hidden)return;casePlaying=i;const panel=casePanels[i];prepareCaseMedia(panel);panel.querySelectorAll('video').forEach(v=>{v.loop=i===2;v.currentTime=0;v.play().catch(()=>{})})}
// Keep creative comparisons brief; replay is available on demand.
const caseJourney=[0,3,4,6],caseWeights=[1,0,0,1.1,.85,0,1],caseWeightTotal=caseWeights.reduce((a,b)=>a+b,0);
function casePosition(p){let left=clamp(p,0,.999999)*caseWeightTotal;for(let i=0;i<caseWeights.length;i++){if(left<caseWeights[i])return i+left/caseWeights[i];left-=caseWeights[i]}return caseWeights.length-.000001}
function caseScrollPart(pos){const i=Math.min(caseWeights.length-1,Math.floor(pos));return (caseWeights.slice(0,i).reduce((a,b)=>a+b,0)+(pos-i)*caseWeights[i])/caseWeightTotal*hold(9)}
function setCase(p){
const pos=casePosition(p),i=Math.floor(pos),part=pos-i,next=caseJourney[Math.min(caseJourney.indexOf(i)+1,caseJourney.length-1)],blend=i===next||reduced.matches?0:ease(clamp((part-.80)/.20)),visible=blend>=.5?next:i;
caseFrame.dataset.step=String(visible);caseFrame.style.setProperty('--case-progress',String(p));q('.case-progress i').style.transform='scaleX('+p+')';
if(lastStep!==visible){lastStep=visible;const d=steps[visible];q('#case-counter').textContent=String(visible+1).padStart(2,'0')+' / 07';q('#case-name').textContent=d.title;q('#case-description').textContent=d.description;qa('.case-step').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.step)===visible)))}
casePanels.forEach((panel,j)=>{const weight=j===i?1-blend:j===next?blend:0,on=weight>.001,local=j===i?part:0;panel.style.opacity=String(weight);panel.style.visibility=on?'visible':'hidden';panel.style.transform=reduced.matches?'none':'translate3d(0,'+(j===i?-20*blend:20*(1-blend))+'px,0)';panel.style.setProperty('--phase',String(reduced.matches?1:ease(clamp(local/.78))));panel.style.setProperty('--part',String(reduced.matches?1:local));if(j===4)panel.querySelectorAll('.variant-card').forEach((card,k)=>card.style.setProperty('--variant-reveal',String(reduced.matches?1:ease(clamp((local-k*.10)/.22)))));const interact=j===visible&&on;panel.inert=!interact;panel.setAttribute('aria-hidden',String(!interact));});
if(active===9&&!dialog.open&&!reduced.matches){if(!casePrefetched&&i===3&&part>.65){casePrefetched=true;prepareCaseMedia(casePanels[4])}if(visible===2||visible===4)startCaseMedia(visible);else if(casePlaying!==-1)stopCasePreview()}
const result=casePanels[6].querySelector('[data-case-total]');const value=String(Math.round(18*(reduced.matches?1:ease(clamp((pos-6)/.65)))));if(result.textContent!==value)result.textContent=value;
}
function focusProgress(i,p){if(i===2)return ease(clamp((p-.27)/.32));if(i===3){const phase=clamp(p,0,.999999)*3%1;if(p>=2/3)return ease(clamp(phase/.20));return ease(clamp((phase-.16)/.24))*ease(clamp((.98-phase)/.20))}return 0}
function immersion(i,p){return i>=1&&i<10&&![5,7,9].includes(i)?ease(clamp((p-.13)/.24)):0}
function fitVisual(s,p=0){const copy=s.querySelector('.scene-copy'),vis=s.querySelector('.visual');if(!copy||!vis)return;const mobile=innerWidth<=760,i=Number(s.dataset.scene),z=mobile&&!reduced.matches?immersion(i,p):0;
if(mobile){const sr=stage.getBoundingClientRect(),r=copy.getBoundingClientRect(),rail=q('.rail').offsetHeight,header=q('.header').offsetHeight,baseline=r.bottom-sr.top-(parseFloat(copy.style.getPropertyValue('--copy-y'))||0)+12,top=mix(baseline,header+12,z);s.style.setProperty('--visual-top',Math.max(header+8,top)+'px');s.style.setProperty('--visual-edge',mix(5,2.5,z)+'%');copy.style.setProperty('--copy-y',String(-24*z));copy.style.visibility=z>.97?'hidden':'visible';copy.inert=z>.97;copy.setAttribute('aria-hidden',String(z>.97));}else{copy.style.visibility='';copy.inert=false;copy.removeAttribute('aria-hidden');copy.style.removeProperty('--copy-y')}
s.style.setProperty('--art-height',Math.max(1,vis.clientHeight)+'px');
const art=vis.querySelector('.fit-art');if(art){const scale=Math.min((vis.clientWidth-12)/Number(art.dataset.width),(vis.clientHeight-12)/Number(art.dataset.height));art.style.setProperty('--mock-scale',String(Math.max(.01,scale)));art.style.setProperty('--focus-x','0');art.style.setProperty('--focus-y','0');}}
function focusMockup(i,p){
// Keep the entire reel trio in view during the focus, including the previous and next posters.
if(i===2){
const art=q('.reel-art'),vis=art.closest('.visual'),els=[q('.phone'),q('.rear'),q('.side')];
for(const el of els){el.style.opacity='1';el.style.visibility=el.hidden?'hidden':'visible'}
const g=reduced.matches?0:focusProgress(2,p);if(!g)return;
const base=Number(art.style.getPropertyValue('--mock-scale')),ar=art.getBoundingClientRect(),vr=vis.getBoundingClientRect(),rs=els.filter(e=>!e.hidden).map(e=>e.getBoundingClientRect()),l=Math.min(...rs.map(r=>r.left)),r=Math.max(...rs.map(r=>r.right)),t=Math.min(...rs.map(r=>r.top)),b=Math.max(...rs.map(r=>r.bottom)),margin=10;
const ratio=mix(1,Math.min((vr.width-2*margin)/Math.max(1,r-l),(vr.height-2*margin)/Math.max(1,b-t)),g),cx=(ar.left+ar.right)/2,cy=(ar.top+ar.bottom)/2,hw=(r-l)*ratio/2,hh=(b-t)*ratio/2,tx=(l+r)/2,ty=(t+b)/2;
const x=clamp(mix(cx+(tx-cx)*ratio,(vr.left+vr.right)/2,g),vr.left+margin+hw,vr.right-margin-hw),y=clamp(mix(cy+(ty-cy)*ratio,(vr.top+vr.bottom)/2,g),vr.top+margin+hh,vr.bottom-margin-hh);
art.style.setProperty('--mock-scale',String(base*ratio));art.style.setProperty('--focus-x',String(x-(cx+(tx-cx)*ratio)));art.style.setProperty('--focus-y',String(y-(cy+(ty-cy)*ratio)));return;
}
const art=q(i===2?'.reel-art':'.print-art'),vis=art.closest('.visual'),items=i===2?['.phone','.rear','.side']:['.billboard','.brochure','.flyer'],k=i===2?0:Math.min(2,Math.floor(clamp(p,0,.99999)*3)),g=!reduced.matches?focusProgress(i,p):0,fade=ease(clamp(g/.36)),zoom=ease(clamp((g-.36)/.64)),target=q(items[k]);
for(let n=0;n<items.length;n++){const el=q(items[n]);el.style.opacity=String(n===k?1:1-fade);el.style.visibility=n!==k&&fade>.999?'hidden':'visible'}
if(!zoom)return;
const base=Number(art.style.getPropertyValue('--mock-scale')),ar=art.getBoundingClientRect(),tr=target.getBoundingClientRect(),vr=vis.getBoundingClientRect(),cx=(ar.left+ar.right)/2,cy=(ar.top+ar.bottom)/2,tx=(tr.left+tr.right)/2,ty=(tr.top+tr.bottom)/2;
// Interpolate the actual target center in viewport coordinates, not the canvas offset.
// Clamp the center on every frame using the scaled, rotated target's measured bounding box.
const margin=10,max=base*Math.min((vr.width-2*margin)/Math.max(1,tr.width),(vr.height-2*margin)/Math.max(1,tr.height)),scale=mix(base,Math.max(base,max),zoom),ratio=scale/Math.max(.001,base),hw=tr.width*ratio/2,hh=tr.height*ratio/2;
const centerX=clamp(mix(tx,(vr.left+vr.right)/2,zoom),vr.left+margin+hw,vr.right-margin-hw),centerY=clamp(mix(ty,(vr.top+vr.bottom)/2,zoom),vr.top+margin+hh,vr.bottom-margin-hh);
art.style.setProperty('--mock-scale',String(scale));const offsetUnit=i===3?Math.max(.001,scale):1;art.style.setProperty('--focus-x',String((centerX-(cx+(tx-cx)*ratio))/offsetUnit));art.style.setProperty('--focus-y',String((centerY-(cy+(ty-cy)*ratio))/offsetUnit));
}
const organicVideos=qa('.organic-feed video');let organicPlaying=false;
function stopOrganic(){organicPlaying=false;organicVideos.forEach(v=>v.pause())}
function animateOrganic(p){
const a=q('.performance-view'),b=q('.organic-view'),c=q('.social-results'),z=reduced.matches?(p>=.31?1:0):ease(clamp((p-.25)/.10)),w=reduced.matches?(p>=.73?1:0):ease(clamp((p-.67)/.10));
for(const [el,alpha,offset] of [[b,1-z,-20*z],[c,z*(1-w),20*(1-z)-20*w],[a,w,20*(1-w)]]){el.style.opacity=String(alpha);el.style.visibility=alpha>.001?'visible':'hidden';el.style.pointerEvents=alpha>.85?'auto':'none';el.inert=alpha<.85;el.setAttribute('aria-hidden',String(alpha<.85));el.style.transform='translateY('+offset+'px)'}
const play=active===8&&z<.15&&!reduced.matches&&!document.hidden&&!q('#library').open;
if(play&&!organicPlaying){organicPlaying=true;organicVideos.forEach(v=>{if(!v.hasAttribute('src'))v.src=v.dataset.socialSrc;v.play().catch(()=>{})})}else if(!play&&organicPlaying)stopOrganic();
const progress=reduced.matches?1:ease(clamp((p-.30)/.20));c.style.setProperty('--result-progress',String(progress));c.querySelectorAll('[data-social-count]').forEach(el=>{const val=Math.round(Number(el.dataset.socialCount)*progress).toLocaleString('pl-PL');if(el.textContent!==val)el.textContent=val});
}
function imageRect(el){const r=el.getBoundingClientRect();if(!el.naturalWidth||!el.naturalHeight)return r;const k=Math.min(r.width/el.naturalWidth,r.height/el.naturalHeight),w=el.naturalWidth*k,h=el.naturalHeight*k;return {left:r.left+(r.width-w)/2,top:r.top+(r.height-h)/2,width:w,height:h}}
function morphBetween(from,to,t){const a=q(from),b=q(to);if(!a||!b)return;const src=a.currentSrc||a.src,dst=b.currentSrc||b.src;if(!src||!dst||src===dst)return;const ar=imageRect(a),br=imageRect(b),sr=stage.getBoundingClientRect();if(!ar.width||!br.width)return;const u=ease(t),w=mix(ar.width,br.width,u),h=mix(ar.height,br.height,u);morph.style.width=w+'px';morph.style.height=h+'px';morph.style.transform='translate3d('+mix(ar.left-sr.left,br.left-sr.left,u)+'px,'+mix(ar.top-sr.top,br.top-sr.top,u)+'px,0)';morph.style.visibility='visible';morph.style.opacity=String(ease(t/.45));if(morphImg.src!==dst)morphImg.src=dst;b.style.visibility='hidden'}
const personalBeats={"13":[["Pierwszy aparat","Zaczęło się od<br><em>znajomych.</em>","Rok po pierwszym zdjęciu kupiłem kolejny aparat. Fotografowałem znajomych, osiemnastki i imprezy. Szukałem okazji, żeby sprawdzić się w nowych warunkach."],["Motoryzacja","Zloty stały się<br><em>moim plenerem.</em>","Zamiast fotografować tylko samochody, zacząłem szukać charakteru miejsca, ludzi, światła i ruchu. Każdy zlot był okazją do zrobienia czegoś innego."],["Pierwsze zlecenia","Jedno zdjęcie.<br><em>Kolejna okazja.</em>","Na jednym ze zlotów poznałem osobę, od której dostałem pierwsze zlecenie na studniówkę. Fotografia zaczęła otwierać przede mną kolejne drzwi, a nawet… kościoły."]],"14":[["Podróże","Poza briefem.<br><em>Po swojemu.</em>","W podróży nie muszę realizować oczekiwań klienta. Mogę zwolnić, obserwować i szukać kadru, który zwróci moją uwagę."],["Perspektywa","Patrzę<br><em>warstwami.</em>","Lubię fotografować przez liście, szyby, ogrodzenia. To, co pozornie przeszkadza, potrafi nadać obrazowi głębi i skierować wzrok odbiorcy."],["Własny styl","Nie tylko to,<br><em>co widać.</em>","Interesuje mnie, jak światło, kolor i pierwszy plan zmieniają odbiór sceny. Ten sposób patrzenia przenoszę również do realizacji komercyjnych."]],"16":[["Przerwa","Na jakiś czas<br><em>zostawiłem aparat.</em>",":("],["Powrót do Chojnic","Co właściwie<br><em>chcę robić?</em>","Po powrocie do Chojnic postanowiłem wrócić do tworzenia. Miałem już własne zdjęcia i doświadczenie w pisaniu, ale chciałem sprawdzić się zawodowo."],["Pierwsza agencja","Wysłałem<br><em>swoje portfolio.</em>","Skontaktowałem się z Gregor Media. Tam fotografia przestała być jedyną formą, w której mogłem opowiadać historie."]],"17":[["Pierwsze filmy","A potem<br><em>obraz ożył.</em>","W Gregor Media zacząłem tworzyć pierwsze rolki. Fotografowałem restauracje, wydarzenia i realizacje dla firm, a równolegle uczyłem się montażu."],["Więcej swobody","Chciałem<br><em>robić więcej.</em>","W kolejnej pracy coraz mocniej rozwijałem produkcję wideo: od koncepcji i scenariusza przez nagrania, ujęcia z drona aż po montaż."],["Kolejne drzwi","Realizacja rodzi<br><em>realizację.</em>","Po obejrzeniu mojego filmu nieruchomościowego dostałem propozycję nakręcenia teledysku. Z czasem pojawiły się kolejne niezależne zlecenia."]]};
// Each narrative beat has its own restrained dark photographic palette.

/* ONE continuous Individual canvas. Chapter numbers are navigation anchors, not slides. */
// Individual: approved chapters; the photographic rail is a shared stage layer.
const flowSceneIds=new Set([12,13,14,20,15,19,16,17]);
const flowCanvas=q('#individual-flow'),flowTitle=q('#flow-title'),flowCaption=q('#flow-caption');
const flowStart=starts[12],flowEnd=total;
const friendsDirection={hero:'story-01',rail:['friends-new-01','friends-new-02','friends-new-06','friends-new-07','friends-new-09','friends-new-11','friends-new-12','friends-new-13'],strip:['friends-new-03','friends-new-04','friends-new-05','friends-new-08','friends-new-10'],accent:'#bc4945',background:'#142120'};
const originPhoto=q('#origin-photo'),friendsHero=q('#friends-hero'),friendsRail=q('#friends-rail'),friendsStrip=q('#friends-strip'),storyRail=q('#story-filmstrip');
const originLayer=q('#origin-composition'),friendsLayer=q('#friends-composition'),friendsForeground=q('#friends-foreground');
function storyImage(el,id){const item=byId(id);if(!item)throw Error('Missing story photo '+id);if(el.dataset.photoId!==id){el.dataset.storySrc=item.src;el.alt=item.title;el.dataset.photoId=id;el.decoding='async';el.fetchPriority='low'}}
function loadStoryImages(images){for(const img of images){if(!img.hasAttribute('src')&&img.dataset.storySrc){if(img.dataset.photoId==='story-portrait-8115'){img.sizes='100vw';img.srcset='assets/media/story-portrait-8115-mobile.webp 1440w, assets/media/story-portrait-8115.webp 2560w, assets/media/story-portrait-8115-4k.webp 3840w'}img.src=img.dataset.storySrc}}}
storyImage(originPhoto,'story-first-frame');storyImage(friendsHero,friendsDirection.hero);
// Background duplicates are activated with their original image, not at page load.
friendsForeground.hidden=friendsDirection.hero!=='story-01';
function storySlot(parent,id){const node=document.createElement('img'),item=byId(id);node.decoding='async';node.width=item.width;node.height=item.height;node.style.setProperty('--rail-ratio',String(item.width/item.height));storyImage(node,id);parent.append(node);return node}
// A single filmstrip container, with chapter-specific image lists. No duplicated frames.
const railPhotos=friendsDirection.rail.map(id=>storySlot(friendsRail,id));
const meetLayer=q('#meet-composition'),meetHero=q('#meet-hero'),meetMask=q('#meet-mask');
const meetDirection={hero:'story-19',rail:['story-06','story-09','story-02','story-12','story-13','story-11'],accent:'#f2a360'};
storyImage(meetHero,meetDirection.hero);storyImage(meetMask,meetDirection.hero);
const meetRailPhotos=meetDirection.rail.map(id=>storySlot(friendsRail,id));
const breakthroughLayer=q('#breakthrough-composition'),breakthroughPhoto=q('#breakthrough-photo'),reactionField=q('#reaction-field');
storyImage(breakthroughPhoto,'story-breakthrough');
const commissionLayer=q('#commission-composition');
const commissionPhotos=['story-20','story-03','story-41','story-40','story-42'].map((id,i)=>{const el=q('#commission-photo-'+i);storyImage(el,id);return el});
const travelLayer=q('#travel-composition'),travelTitle=q('#travel-title'),travelCopy=q('#travel-copy');
const travelBeats=[
 {title:'<span class="travel-line-one">POZA BRIEFEM.</span><em class="travel-line-two">PO SWOJEMU.</em>',copy:'W podróży mogę zwolnić, obserwować i fotografować to, co zwróciło moją uwagę.',ids:['story-portrait-8115','story-28']},
 {title:'PATRZĘ<br><em>WARSTWAMI.</em>',copy:'Liście, szyby, ogrodzenia. To, co pozornie przeszkadza, potrafi nadać obrazowi głębi i skierować wzrok odbiorcy.',ids:['story-29','story-39']},
 {title:'NIE TYLKO TO,<br><em>CO WIDAĆ.</em>',copy:'Światło, kolor i pierwszy plan zmieniają odbiór sceny. Ten sposób patrzenia przenoszę również do realizacji komercyjnych.',ids:['story-32','story-35']}
];
const flightLayer=q('#flight-composition'),pauseLayer=q('#pause-composition'),flightPlane=q('#flight-plane'),flightTrack=q('#flight-track');
const flightFrames=flightPhotoIds.map((id,i)=>{
 const frame=document.createElement('figure');frame.className='flight-cloud';frame.style.setProperty('--cloud-i',String(i));
 const img=document.createElement('img');img.id='flight-photo-'+i;img.dataset.photoId=id;img.dataset.storySrc='assets/media/'+id+'.webp';img.alt=flightPhotoTitles[id];[img.width,img.height]=flightPhotoDimensions[id];img.decoding='async';img.fetchPriority='low';frame.append(img);
 const counter=document.createElement('span');counter.setAttribute('aria-hidden','true');counter.textContent=String(i+1).padStart(2,'0');frame.append(counter);flightTrack.append(frame);return frame;
});
const travelPanels=travelBeats.map((beat,i)=>{
 const panel=q('#travel-panel-'+i);
 panel.querySelector('h2').innerHTML=beat.title;
 panel.querySelector('.travel-copy').textContent=beat.copy;
 beat.ids.forEach((id,k)=>storyImage(q('#travel-'+i+'-'+k),id));
 return panel;
});
function flightGeometry(w){
 const mobile=w<=760,card=w*(mobile?.84:.56),gap=w*(mobile?.15:.14),offset=w*.08;
 const first=w*.5,stride=card+gap,distance=(flightFrames.length-1)*stride,hold=.095;
 return {card,gap,offset:first-card/2,first,stride,distance,hold,centers:flightFrames.map((_,i)=>hold+(1-2*hold)*i/(flightFrames.length-1))};
}
function flightArc(u,w,h){
 const theta=Math.PI*(.88-.76*clamp(u)),radiusX=.62*w/Math.cos(.12*Math.PI),radiusY=h*.24;
 return {x:w*.5+radiusX*Math.cos(theta),y:h*.55-radiusY*Math.sin(theta),angle:Math.atan2(radiusY*Math.cos(theta),radiusX*Math.sin(theta))*180/Math.PI};
}
function renderFlight(p,staticMotion){
 const u=clamp(p),w=flightLayer.clientWidth;if(!w)return;
 const g=flightGeometry(w),travel=clamp((u-g.hold)/(1-2*g.hold));
 flightLayer.style.setProperty('--flight-progress',String(u));
 flightTrack.style.setProperty('--flight-card-width',g.card+'px');
 flightTrack.style.setProperty('--flight-gap',g.gap+'px');
 const h=flightLayer.clientHeight,arc=flightArc(u,w,h);
 flightPlane.style.transform='translate3d('+arc.x+'px,'+arc.y+'px,0) translate(-50%,-50%) rotate('+(arc.angle)+'deg)';
 const trail=q('#flight-trail-path'),trailSvg=q('#flight-trail-svg');
 trailSvg.setAttribute('viewBox','0 0 '+w+' '+h);
 const points=Array.from({length:33},(_,i)=>flightArc(u*i/32,w,h));
 trail.setAttribute('d',points.map((a,i)=>(i?'L':'M')+a.x.toFixed(2)+' '+a.y.toFixed(2)).join(' '));
 flightTrack.style.transform='translate3d('+(g.offset-travel*g.distance)+'px,0,0)';
 flightFrames.forEach((frame,i)=>{
  const center=g.centers[i],window=.9/Math.max(1,flightFrames.length);
  const reveal=1;
  const screenX=g.first+i*g.stride-travel*g.distance;
  const focus=ease(clamp(1-Math.abs(screenX-w*.5)/(w*.62)));
  frame.style.setProperty('--cloud-reveal',String(reveal));
  frame.style.setProperty('--cloud-zoom',String(staticMotion?1:.94+.12*focus));
  frame.style.setProperty('--cloud-focus',String(focus));
  if(Math.abs(u-center)<Math.max(.26,2.1/flightFrames.length))loadStoryImages([frame.querySelector('img')]);
 });
}

const professionalLayer=q('#professional-composition'),professionalWall=q('#professional-wall'),professionalTitle=professionalLayer.querySelector('.professional-title'),professionalFinale=professionalLayer.querySelector('.professional-finale'),storyVideoLayer=professionalLayer.querySelector('.professional-video'),storyEnding=professionalLayer.querySelector('.story-ending');
const professionalPhotoIds=[2,3,14,15,6,12,11,16,8,9,17,18].map(n=>'professional-'+String(n).padStart(2,'0'));
const professionalPanels=professionalPhotoIds.map((id,index)=>{
 const panel=document.createElement('div');panel.className='professional-panel';panel.dataset.frame=String(index);
 const figure=document.createElement('figure');figure.className='professional-frame';
 const img=document.createElement('img');img.dataset.proSrc=byId(id).src;img.alt=byId(id).title;img.decoding='async';figure.append(img);panel.append(figure);
 professionalWall.append(panel);return panel;
});
// One offline-composited master film. No per-video clocks, canvases, or live effects.
const cinemaMaster=q('#cinema-master');
let cinemaMasterKey='',cinemaMasterActive=false;
function cinemaVariant(){const w=storyVideoLayer.clientWidth||innerWidth,h=storyVideoLayer.clientHeight||innerHeight;return w<=h?'mobile':w/h>16/9+.001?'wide':'desktop'}
function stopStoryVideo(){
 if(cinemaMasterActive){cinemaMaster.pause();cinemaMaster.removeAttribute('src');cinemaMaster.removeAttribute('poster');cinemaMaster.preload='none';cinemaMaster.load();cinemaMasterActive=false;cinemaMasterKey='';}
 storyVideoLayer.hidden=true;
}
function renderStoryVideo(p,staticMotion){
 storyVideoLayer.hidden=false;
 const variant=cinemaVariant(),key=variant+':'+staticMotion,source='assets/media/cinema-master-'+variant;
 if(!cinemaMasterActive||cinemaMasterKey!==key){
  cinemaMaster.pause();cinemaMaster.removeAttribute('src');cinemaMaster.poster=source+'.webp?v=1';
  cinemaMaster.muted=true;cinemaMaster.playsInline=true;cinemaMaster.loop=true;
  cinemaMaster.preload=staticMotion?'none':'auto';
  cinemaMasterActive=true;cinemaMasterKey=key;storyVideoLayer.dataset.variant=variant;
  if(!staticMotion){cinemaMaster.src=source+'.mp4?v=1';cinemaMaster.load();cinemaMaster.play().catch(()=>{});}
  else cinemaMaster.load();
 }
}
function loadProfessional(panel){for(const img of panel.querySelectorAll('img[data-pro-src]'))if(!img.hasAttribute('src'))img.src=img.dataset.proSrc}
function renderProfessional(p,staticMotion){
 const elapsed=p*timing[17],videoOn=elapsed>=professionalDuration,endingOn=elapsed>=professionalDuration+storyVideoDuration;
 const endingP=clamp((elapsed-professionalDuration-storyVideoDuration)/storyEndingDuration),endingAlpha=endingOn?(staticMotion?1:ease(clamp(endingP/.23))):0;
 const u=clamp(elapsed/professionalDuration),montage=clamp((u-.105)/.755),pos=montage*professionalPanels.length;
 const index=Math.min(professionalPanels.length-1,Math.floor(pos)),fraction=clamp(pos-index);
 const finale=videoOn?0:staticMotion?Number(u>=.87):ease(clamp((u-.86)/.10));
 const opening=videoOn?0:staticMotion?Number(u<.105):1-ease(clamp((u-.075)/.045));

 professionalLayer.dataset.phase=endingOn?'ending':videoOn?'video':u<.105?'title':u>=.87?'finale':'montage';
 professionalLayer.dataset.panel=String(index);
 professionalTitle.style.opacity=String(opening);professionalTitle.style.visibility=opening>.001?'visible':'hidden';
 professionalTitle.style.transform='none';
 professionalTitle.querySelector('.professional-type-stack').style.setProperty('--type-spread',String(staticMotion?1:ease(clamp(u/.025))));
 professionalWall.style.opacity=String(videoOn?0:1-finale);professionalWall.style.visibility=videoOn||finale>=.999?'hidden':'visible';
 professionalPanels.forEach((panel,g)=>{
  if(Math.abs(g-index)<=2)loadProfessional(panel);
  const a=g===index&&!videoOn?(staticMotion?1:Math.min(ease(clamp((fraction+.04)/.12)),g===professionalPanels.length-1?1:ease(clamp((1-fraction)/.10)))):0;
  panel.style.visibility=g===index&&!videoOn?'visible':'hidden';panel.style.opacity=String(a);
 });
 if(u>.72)loadProfessional(professionalFinale);
 professionalFinale.style.opacity=String(finale);professionalFinale.style.visibility=finale>.001?'visible':'hidden';
 if(videoOn&&endingAlpha<.999){renderStoryVideo(clamp((elapsed-professionalDuration)/storyVideoDuration),staticMotion);storyVideoLayer.style.opacity=String(1-endingAlpha);}else stopStoryVideo();
 if(elapsed>=professionalDuration+storyVideoDuration*.55){loadProfessional(storyEnding);storyEnding.classList.add('portrait-ready');}
 storyEnding.hidden=!endingOn;storyEnding.inert=!endingOn||endingAlpha<.8;storyEnding.style.opacity=String(endingAlpha);storyEnding.style.setProperty('--ending-rise',(staticMotion?0:(1-endingAlpha)*14)+'px');
}
const privatePhotoIds=new Set([originPhoto.dataset.photoId,friendsDirection.hero,...friendsDirection.rail,...friendsDirection.strip,meetDirection.hero,...meetDirection.rail,breakthroughPhoto.dataset.photoId,...commissionPhotos.map(img=>img.dataset.photoId),...travelBeats.flatMap(beat=>beat.ids),...flightPhotoIds,...professionalPhotoIds,'foto-koncert-06-11-29']);
const businessPhotos=portfolioPhotos.filter(p=>!privatePhotoIds.has(p.id));

const pauseBeats=[...pauseLayer.querySelectorAll('.pause-beat')];
function renderPause(p,staticMotion){
 const u=clamp(p)*3,idx=Math.min(2,Math.floor(u));
 const a=ease(clamp((u-.82)/.36)),b=ease(clamp((u-1.82)/.36));
 const weights=staticMotion?[0,1,2].map(i=>Number(i===idx)):[1-a,a*(1-b),b];
 pauseLayer.dataset.beat=String(idx);
 pauseBeats.forEach((beat,i)=>{
  const opacity=weights[i];
  beat.style.opacity=String(opacity);
  beat.style.visibility=opacity>0?'visible':'hidden';
  beat.setAttribute('aria-hidden',String(i!==idx));
  beat.style.transform=staticMotion?'none':'translateY('+((i===idx?1-opacity:opacity-1)*12)+'px)';
 });
 pauseLayer.style.setProperty('--pause-light','0');
 pauseLayer.style.setProperty('--pause-face',String(staticMotion?1:ease(clamp((u-.18)/.28))));
}
function travelWeights(p){
 const u=clamp(p)*3;
 const first=ease(clamp((u-.83)/.34)),second=ease(clamp((u-1.83)/.34));
 return [1-first,first*(1-second),second];
}
function renderTravel(p,staticMotion){
 const idx=Math.min(2,Math.floor(clamp(p)*3)),weights=staticMotion?[0,1,2].map(i=>Number(i===idx)):travelWeights(p);
 travelLayer.dataset.beat=String(idx);
 // Pan the original within its existing cover crop; no extra enlargement.
 // Use the entire opening beat, including its outgoing dissolve.
 const pan=staticMotion?.5:ease(clamp(p*3));
 travelPanels[0].style.setProperty('--portrait-pan',String(pan));
 travelPanels.forEach((panel,i)=>{
  const alpha=weights[i];
  panel.style.opacity=String(alpha);
  panel.style.visibility=alpha>0?'visible':'hidden';
  panel.inert=idx!==i;
  panel.setAttribute('aria-hidden',String(idx!==i));
  panel.style.setProperty('--travel-text','1');
  panel.style.setProperty('--travel-opening','1');
 });
}
function renderCommission(p,staticMotion){
 const reveal=staticMotion?1:ease(clamp(p/.23));
 commissionLayer.style.setProperty('--commission-title',String(reveal));
 commissionLayer.style.setProperty('--commission-copy',String(staticMotion?1:ease(clamp((p-.12)/.22))));
 commissionPhotos.forEach((img,i)=>{const a=staticMotion?1:ease(clamp((p-.08-i*.10)/.22));const figure=img.parentElement;figure.style.opacity=String(a);figure.style.transform='translate3d(0,'+((1-a)*(i===0?36:55))+'px,0) scale('+(.96+.04*a)+')'});
}
// Fixed seeded trajectories: scrolling in reverse restores exactly the same state.
const reactionShapes=[
 '<circle cx="24" cy="24" r="23" fill="#1877f2"/><path fill="#fff" d="M12 22h6v15h-6zM20 22l6-9c2-3 5-1 5 2l-1 7h7c2 0 3 2 2 4l-3 9c-.5 2-2 2-4 2H20z"/>',
 '<circle cx="24" cy="24" r="23" fill="#ed4059"/><path fill="#fff" d="M24 37 12 25C3 15 16 7 24 17c8-10 21-2 12 8z"/>',
 '<circle cx="24" cy="24" r="23" fill="#ffca55"/><ellipse cx="17" cy="18" rx="3" ry="5" fill="#573221"/><ellipse cx="31" cy="18" rx="3" ry="5" fill="#573221"/><ellipse cx="24" cy="32" rx="7" ry="9" fill="#573221"/>'];
let reactionParticles=[],reactionLayoutKey='';
function layoutReactions(){
 const w=reactionField.clientWidth,h=reactionField.clientHeight;if(!w||!h)return;
 const key=w+'x'+h;if(key===reactionLayoutKey)return;reactionLayoutKey=key;
 // Deterministic scattered centers: best-candidate sampling, no rows or columns.
 const target=Math.max(44,Math.min(116,w/(w<761?6.8:15)));
 const count=Math.ceil(w/target)*Math.ceil(h/target);
 let seed=2147483629;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const pts=[];
 for(let i=0;i<count;i++){
  let best=null,score=-1;
  for(let k=0;k<16;k++){
   const x=rand()*w,y=rand()*h;
   const d=pts.length?Math.min(...pts.map(p=>(p.x-x)**2+(p.y-y)**2)):1;
   if(d>score){best={x,y,r:0};score=d}
  }
  pts.push(best)
 }
 // Size each circle from its actual nearest-center territory, including edges.
 // This keeps the cover continuous without imposing a visible tile pattern.
 const nx=Math.ceil(w/7),ny=Math.ceil(h/7),pad=Math.hypot(w/nx,h/ny)/2+1;
 for(let iy=0;iy<=ny;iy++)for(let ix=0;ix<=nx;ix++){
  const x=ix*w/nx,y=iy*h/ny;let near=pts[0],d=Infinity;
  for(const p of pts){const q=(p.x-x)**2+(p.y-y)**2;if(q<d){d=q;near=p}}
  near.r=Math.max(near.r,Math.sqrt(d)+pad)
 }
 // Randomize stacking independently of position, so no horizontal overlaps align.
 for(let i=pts.length-1;i>0;i--){const k=Math.floor(rand()*(i+1));[pts[i],pts[k]]=[pts[k],pts[i]]}
 reactionField.replaceChildren();
 reactionParticles=pts.map((p,i)=>{
  const node=document.createElement('span');node.className='story-reaction';node.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+reactionShapes[Math.floor(rand()*3)]+'</svg>';reactionField.append(node);
  const diameter=Math.max(target*.9,p.r*48/23);
  node.style.left=p.x+'px';node.style.top=p.y+'px';node.style.width=diameter+'px';
  return {node,x:p.x,y:p.y,diameter,dx:(rand()-.5)*w*.55,dy:(rand()-.25)*h*.65,delay:i<5?i*.009:.04+rand()*.185,size:1,rot:(rand()-.5)*65}
 });
}
function renderBreakthrough(p,staticMotion){
 const photo=staticMotion?1:ease(clamp((p-.52)/.19)),number=staticMotion?1:ease(clamp((p-.72)/.18)),caption=staticMotion?1:ease(clamp((p-.88)/.10));
 breakthroughLayer.style.setProperty('--break-photo',String(photo));breakthroughLayer.style.setProperty('--break-number',String(number));breakthroughLayer.style.setProperty('--break-caption',String(caption));
 if(!staticMotion)layoutReactions();
 reactionParticles.forEach(r=>{const appear=ease(clamp((p-r.delay)/.105)),leave=ease(clamp((p-.43-r.delay*.18)/.19)),a=staticMotion?0:ease(clamp(appear*2.7))*(1-leave);
 r.node.style.opacity=String(a);r.node.style.transform='translate3d(calc(-50% + '+(r.dx*(1-appear))+'px),calc(-50% + '+(r.dy*(1-appear)-leave*innerHeight*.22)+'px),0) rotate('+(r.rot*(1-appear)+leave*18)+'deg) scale('+((.48+.52*appear)*r.size*(1-.18*leave))+')'});
 flowCanvas.dataset.breakPhase=staticMotion?'payoff':p<.39?'reactions':p<.52?'clear':p<.72?'photo':'payoff';
}
const stripPhotos=friendsDirection.strip.map(id=>storySlot(friendsStrip,id));
const storyGroups=[
 {start:12,end:13,images:[originPhoto]},
 {start:13,end:14,images:[friendsHero,...railPhotos,...stripPhotos],extra:()=>{friendsForeground.style.backgroundImage='url("'+new URL(friendsHero.dataset.storySrc,document.baseURI).href+'")';friendsLayer.style.setProperty('--friends-photo-bg','url("'+new URL(friendsHero.dataset.storySrc,document.baseURI).href+'")')}},
 {start:14,end:20,images:[meetHero,meetMask,...railPhotos,...meetRailPhotos]},
 {start:20,end:15,images:[breakthroughPhoto]},
 {start:15,end:19,images:commissionPhotos}
];
const warmedStoryGroups=new Set();
function warmStory(t){
 for(const group of storyGroups){
  if(t<starts[group.start]-.75||t>starts[group.end]+.35||warmedStoryGroups.has(group))continue;
  loadStoryImages(group.images);group.extra?.();warmedStoryGroups.add(group)
 }
 if(t>=starts[16]-.85&&t<starts[16]){loadStoryImages(flightFrames.slice(0,3).map(f=>f.querySelector('img')))}
 if(t>=starts[19]-.75){
  const p=clamp((t-starts[19])/timing[19]),u=p*3;
  travelPanels.forEach((panel,i)=>{if(u>=i-.65&&u<=i+1.3)loadStoryImages([...panel.querySelectorAll(i===0?'.travel-main img':'img')])})
 }
}
// Fit each actual line to the available composition, not to an arbitrary viewport font cap.
let friendsTypeSizeKey='';
function fitFriendsType(){
 const w=friendsLayer.clientWidth,h=friendsLayer.clientHeight;if(!w||!h)return;
 const key=w+'x'+h+'-'+document.fonts.status;if(key===friendsTypeSizeKey)return;friendsTypeSizeKey=key;
 const mobile=innerWidth<=760;
 const lines=[q('.friends-heading span'),q('.friends-heading em')];
 lines.forEach((line,i)=>{
  line.style.fontSize='100px';
  const base=Math.max(line.offsetWidth,line.scrollWidth);if(!base)return;
  const contentWidth=mobile?w-parseFloat(getComputedStyle(friendsLayer).paddingLeft)-parseFloat(getComputedStyle(friendsLayer).paddingRight):w;
  const target=contentWidth*(mobile?(i?.98:.95):(i?.955:.86));
  const size=Math.min(target*100/base,h*(mobile?.14:(i?.28:.235)));
  line.style.fontSize=size.toFixed(2)+'px';
 });
}
document.fonts.ready.then(()=>{friendsTypeSizeKey='';if(!friendsLayer.hidden)fitFriendsType();});
// The same nonzero tangent on either side of the chapter boundary means
// the rail never brakes to a stop and restarts when the background changes.
function stripTravelAt(t,a,b,c,first,max){
 const m1=first/(b-a),m2=(max-first)/(c-b),v=m1>0&&m2>0?2*m1*m2/(m1+m2):0;
 const hermite=(p,y0,y1,d0,d1,dt)=>{
  p=clamp(p);const p2=p*p,p3=p2*p;
  return (2*p3-3*p2+1)*y0+(p3-2*p2+p)*d0*dt+(-2*p3+3*p2)*y1+(p3-p2)*d1*dt;
 };
 return t<=b?hermite((t-a)/(b-a),0,first,0,v,b-a):hermite((t-b)/(c-b),first,max,v,0,c-b);
}
const storyPlayer=q('#story-player'),storyRange=q('#story-player input'),storyPlay=q('#play-story');
function renderIndividual(t,alpha){
 const on=alpha>.001,immersive=alpha>.5;
 if(stage.dataset.individual!==String(on))stage.dataset.individual=String(on);
 if(stage.dataset.storyImmersive!==String(immersive)){
  stage.dataset.storyImmersive=String(immersive);
  for(const nav of [q('.header'),q('#chapter-nav')]){nav.inert=immersive;nav.setAttribute('aria-hidden',String(immersive))}
  q('#story-return').hidden=q('#story-cuts').hidden=storyPlayer.hidden=!immersive;
 }
 flowCanvas.style.visibility=on?'visible':'hidden';flowCanvas.style.opacity=String(alpha);flowCanvas.setAttribute('aria-hidden',String(!on));flowCanvas.inert=!on;
 warmStory(t);if(!on){stopStoryVideo();return;}
 flowCanvas.style.setProperty('--story-top','0px');flowCanvas.style.setProperty('--story-bottom','0px');
 stage.style.setProperty('--stage-ink','#f6f1e9');
 const origin=t<starts[13],p0=clamp((t-starts[12])/timing[12]),p1=clamp((t-starts[13])/timing[13]),staticMotion=reduced.matches;
 // Continuous, reversible blend across the chapter boundary; no hidden/show cut.
 const transitionStart=starts[13]-timing[12]*.055,transitionEnd=starts[13]+timing[13]*.12;
 const blend=staticMotion?(origin?0:1):ease(clamp((t-transitionStart)/(transitionEnd-transitionStart)));
 const p2=clamp((t-starts[14])/timing[14]);
 const meetStart=starts[14]-timing[13]*.055,meetEnd=starts[14]+timing[14]*.12;
 const meetBlend=staticMotion?(t>=starts[14]?1:0):ease(clamp((t-meetStart)/(meetEnd-meetStart)));
 const p3=clamp((t-starts[20])/timing[20]),breakStart=starts[20]-timing[14]*.045;
 const burst=staticMotion?(t>=starts[20]?1:0):clamp((t-breakStart)/(starts[20]+timing[20]-breakStart));
 const blackout=staticMotion?(t>=starts[20]?1:0):ease(clamp((burst-.32)/.10));
 const commissionStart=starts[15]-timing[20]*.035,commissionEnd=starts[15]+timing[15]*.12;
 const commissionBlend=staticMotion?(t>=starts[15]?1:0):ease(clamp((t-commissionStart)/(commissionEnd-commissionStart)));
 const commissionP=clamp((t-commissionStart)/(starts[15]+timing[15]-commissionStart));
 const travelStart=starts[19]-timing[15]*.045,travelEnd=starts[19]+timing[19]*.14;
 const travelBlend=staticMotion?(t>=starts[19]?1:0):ease(clamp((t-travelStart)/(travelEnd-travelStart)));
 const flightStart=starts[16]-timing[19]*.045,flightBlend=staticMotion?(t>=starts[16]?1:0):ease(clamp((t-flightStart)/(.22+timing[19]*.045)));
 const flightP=clamp((t-starts[16])/flightDuration),pauseP=clamp((t-starts[16]-flightDuration)/pauseDuration);
 const pauseBlend=staticMotion?(t>=starts[16]+flightDuration?1:0):ease(clamp((t-starts[16]-flightDuration)/.32));
 const professionalP=clamp((t-starts[17])/timing[17],0,1),professionalOn=t>=starts[17];
 if(t>=starts[17]-.8)loadProfessional(professionalPanels[0]);
 const chrome=color(color(color(color(color(color(color('#000000','#142120',blend),'#211710',meetBlend),'#090807',blackout),'#261d19',commissionBlend),'#ebece1',travelBlend),'#dbe8ee',flightBlend),'#151c20',pauseBlend);
 stage.style.setProperty('--stage-ink',color('#f6f1e9','#283d36',travelBlend));flowCanvas.style.setProperty('--story-chrome',chrome);stage.style.setProperty('--stage-bg',chrome);
 flowCanvas.dataset.titleKey=professionalOn?'professional':origin?'origin':t>=starts[16]?(t>=starts[16]+flightDuration?'pause':'flight'):t>=starts[19]?'travel':t>=starts[15]?'commission':t>=starts[20]?'breakthrough':t>=starts[14]?'meet':'friends';flowCanvas.dataset.chapter=flowCanvas.dataset.titleKey;flowCanvas.dataset.blend=blend.toFixed(4);
 originLayer.hidden=blend>=1;friendsLayer.hidden=blend<=0||meetBlend>=1;meetLayer.hidden=meetBlend<=0||blackout>=1;breakthroughLayer.hidden=(staticMotion?t<starts[20]:t<breakStart)||commissionBlend>=1;breakthroughLayer.inert=t<starts[20]||t>=starts[15];breakthroughLayer.style.opacity=String(1-commissionBlend);
 commissionLayer.hidden=commissionBlend<=0||travelBlend>=1;commissionLayer.inert=t<starts[15]||t>=starts[19];commissionLayer.style.opacity=String(commissionBlend*(1-travelBlend));
 travelLayer.hidden=travelBlend<=0||flightBlend>=1;travelLayer.inert=t<starts[19]||t>=starts[16];travelLayer.style.opacity=String(1-flightBlend);
 flightLayer.hidden=flightBlend<=0||pauseBlend>=1;flightLayer.inert=t<starts[16]||pauseP>0;flightLayer.style.opacity=String(flightBlend*(1-pauseBlend));
 pauseLayer.hidden=pauseBlend<=0||professionalOn;pauseLayer.inert=pauseBlend<.5||professionalOn;pauseLayer.style.opacity=String(professionalOn?0:pauseBlend);
 professionalLayer.hidden=!professionalOn;professionalLayer.inert=!professionalOn;
 if(professionalOn)renderProfessional(professionalP,staticMotion);else stopStoryVideo();
 if(!pauseLayer.hidden)renderPause(pauseP,staticMotion);
 if(!flightLayer.hidden)renderFlight(flightP,staticMotion);travelLayer.style.clipPath='inset(0 '+(100*(1-travelBlend))+'% 0 0)';
 if(!travelLayer.hidden)renderTravel(clamp((t-starts[19])/timing[19]),staticMotion);
 if(!commissionLayer.hidden)renderCommission(commissionP,staticMotion);if(!friendsLayer.hidden)fitFriendsType();
 originLayer.inert=!origin;friendsLayer.inert=origin||t>=starts[14];meetLayer.inert=t<starts[14]||t>=starts[20];
 originLayer.style.opacity=String(1-blend);friendsLayer.style.opacity=String(blend*(1-meetBlend));meetLayer.style.opacity=String(meetBlend*(1-blackout));
 storyRail.style.opacity=String(blend*(1-blackout));storyRail.hidden=blend<=0||blackout>=1;storyRail.inert=true;
 if(!breakthroughLayer.hidden)renderBreakthrough(burst,staticMotion);
 // Opening: black title card, then the original photograph at a constant size,
 // then the one-word payoff and the existing narrative caption.
 const first=1-ease(clamp((p0-.27)/.12));
 const photo=ease(clamp((p0-.39)/.13));
 const word=ease(clamp((p0-.56)/.12));
 const body=ease(clamp((p0-.76)/.12));
 flowCanvas.style.setProperty('--origin-first',String(staticMotion?0:first));
 flowCanvas.style.setProperty('--origin-photo',String(staticMotion?1:photo));
 flowCanvas.style.setProperty('--origin-word',String(staticMotion?1:word));
 flowCanvas.style.setProperty('--origin-copy',String(staticMotion?1:body));
 flowCanvas.dataset.originPhase=staticMotion?'caption':p0<.39?'title':p0<.56?'photo':p0<.76?'payoff':'caption';
 const incoming=clamp((t-transitionStart)/(transitionEnd-transitionStart));
 const reveal=staticMotion?1:ease(clamp(incoming/.75)),second=staticMotion?1:ease(clamp((incoming-.12)/.88)),photos=staticMotion?1:ease(clamp((p1-.04)/.28));
 flowCanvas.style.setProperty('--friends-in',String(reveal));flowCanvas.style.setProperty('--friends-second',String(second));flowCanvas.style.setProperty('--friends-photos',String(photos));
 flowCanvas.style.setProperty('--friends-accent',friendsDirection.accent);
 if(!storyRail.hidden){const railStyle=getComputedStyle(storyRail),railPadding=parseFloat(railStyle.paddingTop)+parseFloat(railStyle.paddingBottom);
 const railWidth=friendsRail.clientWidth,gap=parseFloat(getComputedStyle(friendsRail).rowGap)||0;
 const stableHeight=images=>images.reduce((sum,img)=>sum+railWidth/Number(img.style.getPropertyValue('--rail-ratio')),0)+gap*Math.max(0,images.length-1);
 const firstHeight=innerWidth<=760?stableHeight(railPhotos):railPhotos.at(-1).offsetTop+railPhotos.at(-1).offsetHeight;
 const totalHeight=innerWidth<=760?stableHeight([...railPhotos,...meetRailPhotos]):friendsRail.scrollHeight;
 const firstTravel=Math.max(0,firstHeight-storyRail.clientHeight+railPadding);
 const maxTravel=Math.max(firstTravel,totalHeight-storyRail.clientHeight+railPadding);
 const travel=staticMotion?(t>=starts[14]?firstTravel+(maxTravel-firstTravel)*p2:0):stripTravelAt(t,starts[13]+timing[13]*.10,starts[14],starts[20]+timing[20]*.06,firstTravel,maxTravel);
 friendsRail.style.transform='translate3d(0,'+(-travel)+'px,0)';
 flowCanvas.style.setProperty('--meet-title',String(staticMotion?1:ease(clamp((t-meetStart)/(timing[14]*.35)))));
 flowCanvas.style.setProperty('--meet-copy',String(staticMotion?1:ease(clamp((p2-.16)/.25))));
 flowCanvas.style.setProperty('--meet-drift',String(staticMotion?0:ease(p2)));
 flowCanvas.style.setProperty('--meet-line',String(staticMotion?1:ease(clamp((p2+.04)/.32))));
 flowCanvas.dataset.railTravel=travel.toFixed(2);}
 stripPhotos.forEach((img,i)=>{const a=staticMotion?1:ease(clamp((p1-.055-i*.055)/.20));img.style.opacity=String(a);img.style.transform='translate3d('+((i%2===0?-1:1)*(1-a)*28)+'px,'+((1-a)*36)+'px,0) scale('+(.86+.14*a)+')'});
}
function animateResultsHook(p){
 q('.results-hook').style.setProperty('--hook-progress',reduced.matches?1:ease(clamp(p/.5)));
}
// The sticky stage puts all chapters inside the viewport. Native lazy-loading
// alone would fetch the entire album and contact portrait on the first frame.
const readyScenes=new Set();
function prepareScene(id){
 if(readyScenes.has(id))return;
 for(const img of scenes[id].querySelectorAll('img[data-stage-src]')){
  if(!img.hasAttribute('src'))img.src=img.dataset.stageSrc;
 }
 readyScenes.add(id);
}
function render(){raf=0;const t=timeline(),n=sceneAt(t),raw=clamp((t-starts[n])/timing[n]),next=storyOrder[Math.min(storyOrder.indexOf(n)+1,storyOrder.length-1)],trans=n===next?0:clamp((raw-hold(n))/(1-hold(n))),u=reduced.matches?(trans>.5?1:0):ease(trans),shown=u>=.5?next:n;prepareScene(n);prepareScene(next);setActive(shown);stage.style.setProperty('--stage-bg',color(palette[n][0],palette[next][0],u));stage.style.setProperty('--stage-ink',color(palette[n][1],palette[next][1],u));const local=clamp(raw/hold(n));
// Split the two compositions with a travelling matte. Keep the camera morph and story blends intact.
const wipe=!reduced.matches&&[0,18,1,2,3,5,7,8,9,10].includes(n)&&u>0&&u<1;
const bridgeData=bridges[n],bridgeAlpha=bridgeData&&!reduced.matches?Math.min(ease(trans/.23),ease((1-trans)/.23)):0;bridge.style.visibility=bridgeAlpha>.001?'visible':'hidden';bridge.style.opacity=String(bridgeAlpha);bridge.dataset.active=bridgeAlpha>.001?String(n):'';if(bridgeData&&bridgeAlpha>.001){q('#bridge-kicker').textContent=bridgeData.kicker;q('#bridge-title').textContent=bridgeData.title;q('#bridge-text').textContent=bridgeData.text;if(bridgeAlpha>.48)stage.style.setProperty('--stage-ink','#f1f3f5')}
for(const sel of ['#camera-image','#portrait-photo','#album-left','#full-photo'])q(sel).style.visibility='';
for(let i=0;i<scenes.length;i++){const s=scenes[i],opacity=bridgeData&&!reduced.matches?(i===n?1-ease(trans/.36):i===next?ease((trans-.64)/.36):0):(i===n?1-u:i===next?u:0);const visible=opacity>0&&!flowSceneIds.has(i);
if(i!==n&&!visible&&s.style.visibility==='hidden')continue;const cutting=wipe&&(i===n||i===next);
s.style.opacity=String(cutting?1:visible?opacity:0);
s.style.clipPath=cutting?(i===n?'inset(0 0 '+(100*u)+'% 0)':'inset('+(100*(1-u))+'% 0 0)'):'';
s.style.visibility=visible?'visible':'hidden';s.style.setProperty('--local',String(i===n?local:0));s.style.transform='none';const visual=s.querySelector('.visual');if(visual)visual.style.transform='none';if(visible)fitVisual(s,i===n?local:0);const copy=s.querySelector('.scene-copy');if(copy){const cp=wipe?1:i===n?1-ease(trans/.42):i===next?ease((trans-.55)/.45):0,im=innerWidth<=760&&!reduced.matches?immersion(i,i===n?local:0):0;copy.style.opacity=String(reduced.matches?1:cp*(1-im))}}
morph.style.visibility='hidden';
const flowAlpha=flowSceneIds.has(n)?(flowSceneIds.has(next)?1:1-u):flowSceneIds.has(next)?u:0;renderIndividual(t,flowAlpha);if(n===18||next===18)animateResultsHook(n===18?local:0);if(n===1||next===1)animateFilm(n===1?local:0);if(n===2||next===2){animateReels(n===2?local:0);focusMockup(2,n===2?local:0)}if(n===3||next===3){animatePrint(n===3?local:0);focusMockup(3,n===3?local:0)}if(n===8||next===8)animateOrganic(n===8?local:0);stage.dataset.immersed=String(innerWidth<=760&&!reduced.matches&&immersion(n,local)>.75);
if(n===4||next===4)setCamera(n===4?local:0);if(n===5||next===5){setGallery('portrait',n===5?local:0);animateEditorial(5,n===5?local:0)}if(n===6||next===6)setAlbum(n===6?local:0);if(n===7||next===7){setGallery('landscape',n===7?local:0);animateEditorial(7,n===7?local:0)}if(n===9||next===9)setCase(n===9?local:0);if(shown===10||next===10&&n!==10&&trans>.2)prepareInlineApp();if(n===10||next===10)animateTechnology(n===10?local:0);if(shown!==10&&appWindow.dataset.interactive==='true')engageApp(false);
if(n===4&&trans>0&&trans<1&&!reduced.matches)morphBetween('#camera-image','#portrait-photo',trans);
// Album prints have exited; the next, distinct gallery appears via the normal scene crossfade.
if(trans>0&&!wipe&&!reduced.matches){const out=scenes[n].querySelector('.visual'),incoming=scenes[next].querySelector('.visual');if(out&&![4,6].includes(n))out.style.transform='translateY('+(-14*u)+'svh)';if(incoming&&![4,6].includes(n))incoming.style.transform='translateY('+((n===1?52:24)*(1-u))+'svh)';}
const mp=n===8?(reduced.matches?1:ease(clamp((local-.72)/.18))):storyOrder.indexOf(n)>storyOrder.indexOf(8)?1:0;q('#lead-count').textContent=String(Math.round(94*mp));q('.chart-line').style.strokeDashoffset=String(100*(1-mp));q('.chart-area').style.opacity=String(mp*.65);
q('#progress').style.width=(t/total*100)+'%';
 if(!storyPlayer.hidden){
  const progress=clamp((t-flowStart)/(flowEnd-flowStart));
  storyRange.value=progress*1000;
  storyPlayer.style.setProperty('--played',(progress*100)+'%');
  storyPlayer.classList.toggle('opening',!reduced.matches&&t<flowStart+.27*timing[12]);
 }}
function schedule(){if(!raf)raf=requestAnimationFrame(render)}
const inlineApp=q('#app-inline'),appWindow=q('.app-window'),appLoading=q('.app-loading'),appToggle=q('.app-toggle'),appSurface=q('.app-activate-surface');let appStarted=false,appLoadTimer=0;
function prepareInlineApp(){if(appStarted)return;appStarted=true;appWindow.dataset.state='loading';inlineApp.src=inlineApp.dataset.src;appLoadTimer=setTimeout(()=>{if(appWindow.dataset.state==='loading'){appLoading.querySelector('strong').textContent='AppSheet nadal się ładuje';appLoading.querySelector('p').textContent='Możesz też otworzyć aplikację w osobnej karcie.'}},12000)}
inlineApp.addEventListener('load',()=>{if(!appStarted)return;clearTimeout(appLoadTimer);appWindow.dataset.state='loaded';appToggle.disabled=false;appSurface.disabled=false});
function releaseInlineApp(){if(!appStarted)return;clearTimeout(appLoadTimer);appStarted=false;inlineApp.removeAttribute('src');appWindow.dataset.state='idle';appToggle.disabled=true;appSurface.disabled=true;engageApp(false)}
function engageApp(on){on=!!on&&appStarted&&appWindow.dataset.state==='loaded';appWindow.dataset.interactive=String(on);appSurface.hidden=on;inlineApp.tabIndex=on?0:-1;appToggle.setAttribute('aria-pressed',String(on));appToggle.textContent=on?'Wróć do przewijania ↓':'Włącz interakcję ↗'}
appSurface.addEventListener('click',()=>engageApp(true));appWindow.querySelector('.app-window-bar').addEventListener('click',()=>engageApp(true));inlineApp.tabIndex=-1;appToggle.addEventListener('click',()=>engageApp(appWindow.dataset.interactive!=='true'));document.addEventListener('keydown',e=>{if(e.key==='Escape')engageApp(false)});
function animateTechnology(p){
const flow=q('.tech-pipeline'),showcase=q('.tech-showcase'),track=q('.pipeline-track'),wire=q('.pipeline-wire'),nodes=qa('.pipeline-node'),z=reduced.matches?(p>=.62?1:0):ease(clamp((p-.59)/.17)),progress=reduced.matches?1:ease(clamp(p/.56));
flow.style.opacity=String(1-z);flow.style.visibility=z>.999?'hidden':'visible';flow.inert=z>.5;flow.setAttribute('aria-hidden',String(z>.5));flow.style.transform='translateY('+(-24*z)+'px)';
showcase.style.opacity=String(z);showcase.style.visibility=z<.001?'hidden':'visible';showcase.inert=z<.85;showcase.setAttribute('aria-hidden',String(z<.85));showcase.style.transform='translateY('+(24*(1-z))+'px)';if(z<.85&&appWindow.dataset.interactive==='true')engageApp(false);
const bounds=track.getBoundingClientRect();if(bounds.width<1||bounds.height<1)return;
const centers=nodes.map(el=>{const r=el.querySelector('.pipeline-icon').getBoundingClientRect();return [r.left+r.width/2-bounds.left,r.top+r.height/2-bounds.top]});
wire.setAttribute('viewBox','0 0 '+bounds.width+' '+bounds.height);const d=centers.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' '),line=q('.pipeline-lit');q('.pipeline-base').setAttribute('d',d);line.setAttribute('d',d);const len=line.getTotalLength(),distance=len*progress;line.style.strokeDasharray=len;line.style.strokeDashoffset=len-distance;const pt=line.getPointAtLength(distance);for(const el of [q('.pipeline-halo'),q('.pipeline-pulse')]){el.setAttribute('cx',pt.x);el.setAttribute('cy',pt.y)}
let k=0,passed=0;nodes.forEach((el,i)=>{if(i>0)passed+=Math.hypot(centers[i][0]-centers[i-1][0],centers[i][1]-centers[i-1][1]);if(distance>=passed-.01)k=i});nodes.forEach((el,i)=>el.dataset.state=i<k?'done':i===k?'active':'waiting');q('.pipeline-status').textContent=['01 / NOWY LEAD','02 / MAKE ODBIERA SYGNAŁ','03 / E-MAIL WYSŁANY','04 / ZESPÓŁ POWIADOMIONY','05 / KONTAKT Z KLIENTEM'][k];
}
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight,old=scrollGeometry;
 if(!w||!h)return;
 // Browser toolbar animations normally change only the visual viewport, not 100svh.
 if(old&&old.width===w&&old.height===h){schedule();return}
 const progress=old?clamp((window.scrollY-old.start)/old.range):0;
 journey.style.height=Math.round((total*.78+1)*h)+'px';
 const intro=q('.app-intro');q('.tech-showcase').style.setProperty('--app-top',Math.max(180,intro.offsetTop+intro.offsetHeight+12)+'px');caseFrame.style.setProperty('--case-media-height',Math.max(150,caseRoot.clientHeight)+'px');
 scrollGeometry=measureScrollGeometry();
 // Genuine orientation/layout resize: keep the same scene and local progress.
 if(old){const target=scrollGeometry.start+progress*scrollGeometry.range;if(Math.abs(window.scrollY-target)>1)window.scrollTo({top:target,behavior:'instant'})}
 schedule()
}

qa('.case-step').forEach(b=>b.addEventListener('click',()=>go(9,caseScrollPart(Number(b.dataset.step)+.5))));
for(const [kind,scene] of [['portrait',5],['photo',7]])for(const [action,d] of [['prev',-1],['next',1]])q('#'+kind+'-'+action).addEventListener('click',()=>{const index=kind==='portrait'?lastPortrait:lastPhoto,arr=kind==='portrait'?portraitHighlights:highlights;go(scene,((clamp(index+d,0,arr.length-1)+.5)/arr.length)*hold(scene))});
qa('[data-film]').forEach(b=>b.addEventListener('click',()=>{const i=Number(b.dataset.film);selectFilm(i);go(1,((i+.5)/films.length)*hold(1),'auto')}));
q('#film-play').addEventListener('click',()=>{const film=films[selectedFilm],f=film.type==='drive'?originalDrivePlayer(film,true):makeVideoFrame(film,true);if(!f)return;syncTabletPreview(true);q('#tablet-player').replaceChildren(f);q('#tablet-player').hidden=false;q('#film-play').hidden=true;q('#tablet-other').style.opacity='0';schedule()});
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',resize,{passive:true});if(window.visualViewport)visualViewport.addEventListener('resize',schedule,{passive:true});if(document.fonts?.ready)document.fonts.ready.then(()=>{schedule()});resize();setCase(0);render();
const projects=[...films,...allReels,{id:'dagrasso-instagram',category:'social',title:'Da Grasso · publikacja na Instagramie',type:'instagram',url:'https://www.instagram.com/p/DQG5_ZADzy2/',poster:'assets/media/foto-da-grasso-8907.webp',subtitle:'FOTOGRAFIA / PUBLIKACJA',description:'Fotografie dla Da Grasso. Oryginalną publikację możesz obejrzeć bezpośrednio na Instagramie lub włączyć osadzony post.'},...businessPhotos.map(p=>({id:'photo-'+p.id,category:'photo',title:p.title,type:'image',src:p.src,poster:p.src,aspect:p.aspect==='portrait'?'vertical':undefined,subtitle:'FOTOGRAFIA'})),{id:'social-results',category:'social',also:'case',title:'Metrohouse · komunikacja i wyniki',type:'social-case',poster:'assets/media/chojnice-info-poster.webp',subtitle:'CASE STUDY / 1,5 MLN WYŚWIETLEŃ',description:'Trzy filary komunikacji i wyniki całego profilu na Facebooku od 16 marca do 13 grudnia 2026 r.'},{id:'case-opel',category:'case',title:'Leasing samochodów · zestaw Opel',type:'case',poster:'assets/media/opel-poster.webp',subtitle:'CASE STUDY / 18 LEADÓW',description:'Od scenariusza do wyniku: 18 leadów przy średnim CPL 16,62 zł.'},opelFilm,{id:'reservation',category:'tech',title:'System rezerwacji mieszkań',type:'appsheet',url:'https://www.appsheet.com/start/17ad4fc1-279b-428d-a4f6-f80031412a59',mobileUrl:'https://www.appsheet.com/newshortcut/17ad4fc1-279b-428d-a4f6-f80031412a59',description:'System stworzony w AppSheet, aby uporządkować obsługę sprzedaży mieszkań: wspólny rejestr lokali i rzutów, aktualne statusy dostępności, kontrola terminów rezerwacji oraz widoki dla agentów i administratora. Wersja demonstracyjna pozwala poznać interfejs bez ingerencji w produkcyjne dane.'},{id:'billboard-metrohouse',category:'design',title:'Metrohouse · billboard',type:'image',src:'assets/media/metrohouse-billboard.webp',poster:'assets/media/metrohouse-billboard.webp',subtitle:'OUTDOOR / BILLBOARD'},{id:'aurivon-b2c',category:'design',title:'Aurivon · broszura B2C',type:'brochure',pages:brochurePages,poster:brochurePages[0],subtitle:'DTP / 10 STRON',description:'Broszura pakietów wykończeniowych. Pełny projekt, wszystkie strony w oryginalnej kolejności.'},...socialGraphics.map(p=>({...p,category:'design',also:p.id==='metrohouse-podsumowanie'?'social':undefined,type:'image',poster:p.src,subtitle:'SOCIAL MEDIA / 4:5'}))];
const cats=[['all','Wszystkie'],['wide','Wideo 16:9'],['vertical','Wideo 9:16'],['design','Grafika'],['photo','Fotografia'],['marketing','Kampanie'],['case','Case study'],['tech','Technologia'],['social','Social media i copy']];
let filter='all';
function el(tag,cls='',text=''){const e=document.createElement(tag);e.className=cls;e.textContent=text;return e}
function url(value){if(!value)return null;try{const u=new URL(value,location.href);return u.protocol==='https:'||u.origin===location.origin?u:null}catch{return null}}
function cover(e,p){const u=url(p.poster);if(u){const img=el('img');img.src=u.href;img.alt='';img.loading='lazy';img.decoding='async';e.append(img)}else if(p.type==='appsheet'){e.classList.add('appsheet-cover');e.append(el('strong','','AppSheet · DEMO'))}}
const search=q('#search'),navImages=q('.image-nav');
let imageList=[],currentImage=-1,positionInIndex=0;
function normalizeSearch(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l')}
function matchProject(p){
 const term=normalizeSearch(search.value.trim());
 return (filter==='all'||p.category===filter||p.also===filter||filter==='marketing'&&['case-opel','social-results'].includes(p.id))&&
 normalizeSearch([p.title,p.description,p.subtitle,p.id].join(' ')).includes(term);
}
function index(){dialog.classList.remove('video-detail','still');dialog.scrollTop=0;q('#media').replaceChildren();q('#library-list').hidden=false;q('#library-detail').hidden=true;q('#library-title').textContent='Indeks prac.';q('#filters').replaceChildren();q('#works').replaceChildren();for(const [id,title] of cats){const b=el('button','',title);b.setAttribute('aria-pressed',String(filter===id));b.onclick=()=>{filter=id;index();q('#filters [aria-pressed=true]').focus({preventScroll:true})};q('#filters').append(b)}const results=projects.filter(matchProject);
imageList=results.filter(p=>p.type==='image');
if(!results.length)q('#works').append(el('p','note','Brak wyników. Zmień filtr lub wyszukaj inne hasło.'));
for(const p of results){const b=el('button','work-item'),c=el('div','work-cover');cover(c,p);c.append(el('span','',p.type==='demo'?'PODGLĄD DEMO':'OTWÓRZ ↗'));b.append(c,el('strong','',p.title),el('small','',p.type==='demo'?'MATERIAŁ ZASTĘPCZY':p.subtitle||''));b.onclick=()=>detail(p);q('#works').append(b)}}
function embed(p){if(p.type==='appsheet')return url(p.url);if(p.type==='embed')return url(p.embedUrl);if(p.type==='drive'){const u=url(p.url),m=u?.hostname==='drive.google.com'&&u.pathname.match(/^\/file\/d\/([\w-]+)/);return m?new URL('https://drive.google.com/file/d/'+m[1]+'/preview'):null}const u=url(p.url);if(!u)return null;const host=u.hostname.toLowerCase(),path=u.pathname;if(p.type==='youtube'&&['youtu.be','youtube.com','www.youtube.com','m.youtube.com'].includes(host)){const id=host==='youtu.be'?path.split('/')[1]:u.searchParams.get('v')||path.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1];return id&&/^[\w-]{11}$/.test(id)?new URL('https://www.youtube-nocookie.com/embed/'+id):null}if(p.type==='instagram'&&['instagram.com','www.instagram.com'].includes(host)){const m=path.match(/^\/(p|reel|tv)\/([\w-]+)/);return m?new URL('https://www.instagram.com/'+m[1]+'/'+m[2]+'/embed/'):null}if(p.type==='facebook'&&['facebook.com','www.facebook.com','m.facebook.com','fb.watch'].includes(host)){const target=new URL('https://www.facebook.com/plugins/'+(p.embedKind==='post'?'post':'video')+'.php');target.searchParams.set('href',u.href);return target}return null}
// Try the original video (no preview transcode) only when a viewer is opened.
 // Drive may return an HTML download/consent page or block browser range requests.
 // Keep the official player as a fallback; never load the full files on page entry.
function makeVideoFrame(p,autoplay=false){
 const u=embed(p);if(!u)return null;
 if(autoplay){u.searchParams.set('autoplay','1');u.searchParams.set('playsinline','1')}
 const f=el('iframe');f.src=u.href;f.title=p.title;f.allowFullscreen=true;
 f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';
 if(p.aspect==='vertical')f.classList.add('vertical');
 if(p.type==='drive')f.classList.add('drive-frame');
 return f
}
function originalDrivePlayer(p,autoplay=false){
 const u=embed(p);if(!u)return null;
 const id=u.pathname.match(/^\/file\/d\/([\w-]+)\/preview$/)?.[1];if(!id)return makeVideoFrame(p,autoplay);
 const v=el('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.autoplay=autoplay;v.setAttribute('aria-label',p.title);
 if(p.aspect==='vertical')v.classList.add('vertical');
 let done=false,timer;
 const fallback=()=>{if(done)return;done=true;clearTimeout(timer);if(!v.isConnected)return;const f=makeVideoFrame(p,autoplay);if(!f)return;v.pause();v.removeAttribute('src');v.load();v.replaceWith(f);requestAnimationFrame(fitDetailPlayer)};
 v.addEventListener('loadedmetadata',()=>{done=true;clearTimeout(timer)},{once:true});
 v.addEventListener('error',()=>{if(done&&v.readyState>0)return;done=false;fallback()},{once:true});
 v.poster=p.poster||'';v.src='https://drive.usercontent.google.com/download?id='+encodeURIComponent(id)+'&export=download&confirm=t';
 timer=setTimeout(()=>{if(v.readyState===0)fallback()},7000);
 return v
}
function fitDetailPlayer(){
 if(!dialog.open||!dialog.classList.contains('video-detail')||q('#library-detail').hidden)return;
 const m=q('#media > iframe,#media > video');if(!m)return;
 const box=q('#media'),vertical=m.classList.contains('vertical'),ratio=vertical?9/16:16/9;
 const height=Math.min(box.clientHeight,box.clientWidth/ratio);
 if(height<=0)return;
 m.style.width=(height*ratio)+'px';m.style.height=height+'px';m.style.maxHeight='none';m.style.flex='none';
}
new ResizeObserver(fitDetailPlayer).observe(q('#media'));window.addEventListener('resize',fitDetailPlayer,{passive:true});window.visualViewport?.addEventListener('resize',fitDetailPlayer,{passive:true});
function brochureReader(p){const reader=el('div','brochure-reader'),controls=el('div','reader-controls'),prev=el('button','','← Poprzednia'),counter=el('span'),next=el('button','','Następna →'),full=el('a','','Powiększ ↗'),img=el('img');let i=0;full.target='_blank';full.rel='noopener noreferrer';function renderPage(){img.src=p.pages[i];img.alt=p.title+' · strona '+(i+1);counter.textContent=(i+1)+' / '+p.pages.length;prev.disabled=i===0;next.disabled=i===p.pages.length-1;full.href=p.pages[i]}prev.onclick=()=>{i=Math.max(0,i-1);renderPage()};next.onclick=()=>{i=Math.min(p.pages.length-1,i+1);renderPage()};controls.append(prev,counter,next,full);reader.append(controls,img);renderPage();return reader}
function detail(p){
 if(!q('#library-list').hidden)positionInIndex=dialog.scrollTop;
 currentImage=imageList.indexOf(p);
 navImages.hidden=currentImage<0||imageList.length<2;
 dialog.classList.toggle('still',currentImage>=0);
 if(!navImages.hidden)navImages.querySelector('span').textContent=(currentImage+1)+' / '+imageList.length;
 dialog.classList.remove('video-detail');q('#library-list').hidden=true;q('#library-detail').hidden=false;q('#library-title').textContent='Realizacja.';dialog.scrollTop=0;q('#media-title').textContent=p.title;q('#media-description').textContent=p.description||(p.type==='demo'?'Materiał zastępczy do oceny projektu.':'');const target=q('#media'),source=q('#source');target.replaceChildren();source.replaceChildren();let m=null;const src=url(p.src),original=url(p.url);if(p.type==='demo'){m=el('div','work-cover');m.style.width='100%';cover(m,p);m.append(el('span','','MATERIAŁ ZASTĘPCZY'))}else if(p.type==='brochure'){m=brochureReader(p)}else if(p.type==='social-case'){m=el('div','social-case-dossier');m.append(q('.social-results-content').cloneNode(true));m.querySelectorAll('[data-social-count]').forEach(e=>e.textContent=Number(e.dataset.socialCount).toLocaleString('pl-PL'));m.querySelector('.social-results-content').style.setProperty('--result-progress','1');const works=el('div','social-dossier-links');for(const id of ['chojnice-info','sonda','paulina-sprzedaz']){const item=projects.find(x=>x.id===id),b=el('button','pill',item.title+' ↗');b.onclick=()=>detail(item);works.append(b)}m.append(works)}else if(p.type==='case'){m=el('div','case-dossier');for(const [i,d] of steps.entries()){const section=el('section','case-dossier-step');section.append(el('small','',String(i+1).padStart(2,'0')+' / 07'),el('h3','',d.title),el('p','',d.description));const body=el('div','case-dossier-body');body.innerHTML=d.body;body.querySelectorAll('video').forEach(v=>{v.src=v.dataset.caseSrc;v.preload='none';v.controls=true});section.append(body);m.append(section)}}else if(p.type==='instagram'){m=el('div','instagram-publication');const preview=el('a','instagram-photo-preview');preview.href=original.href;preview.target='_blank';preview.rel='noopener noreferrer';const photo=el('img');photo.src=url(p.poster).href;photo.alt='Fotografia z realizacji Da Grasso';preview.append(photo);const info=el('div','instagram-publication-copy');info.append(el('small','','FOTOGRAFIA / OPUBLIKOWANA REALIZACJA'),el('h4','','Da Grasso na Instagramie'));const link=el('a','instagram-open','Zobacz oryginalny post ↗');link.href=original.href;link.target='_blank';link.rel='noopener noreferrer';const load=el('button','instagram-load','Pokaż osadzony post');load.type='button';const slot=el('div','instagram-embed-slot');load.onclick=()=>{const u=embed(p);if(!u)return;const frame=el('iframe','instagram-frame');frame.src=u.href;frame.title=p.title;frame.loading='eager';frame.referrerPolicy='strict-origin-when-cross-origin';slot.replaceChildren(frame);load.hidden=true;};info.append(link,load);m.append(preview,info,slot);}else if(p.type==='image'&&src){m=el('img');m.src=src.href;m.alt=p.title}else if(p.type==='video'&&src){m=el('video');m.src=src.href;m.controls=true;m.playsInline=true;m.preload='metadata'}else if(p.type==='drive'){m=originalDrivePlayer(p,true)}else{const u=embed(p);if(u){m=el('iframe');m.src=u.href;m.title=p.title;m.allowFullscreen=true;m.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';m.referrerPolicy='strict-origin-when-cross-origin';if(p.type==='instagram'){m.classList.add('instagram-frame');m.loading='lazy'}if(p.type==='appsheet'){m.classList.add('appsheet-frame');m.allow='fullscreen';m.loading='eager'}if(p.type==='embed')m.sandbox='allow-scripts allow-same-origin allow-presentation'}else if(url(p.poster)){m=el('img');m.src=url(p.poster).href;m.alt=p.title}}if(m){if(p.aspect==='vertical')m.classList.add('vertical');target.append(m)}else target.append(el('p','note','Podgląd niedostępny.'));if(original){const a=el('a','',p.type==='appsheet'?'Otwórz aplikację w przeglądarce ↗':p.type==='drive'?'Odtwórz w Google Drive ↗':'Otwórz oryginalną publikację ↗');a.href=original.href;a.target='_blank';a.rel='noopener noreferrer';source.append(a);if(p.type==='appsheet'&&url(p.mobileUrl)){const mobile=el('a','','Wersja mobilna ↗');mobile.href=url(p.mobileUrl).href;mobile.target='_blank';mobile.rel='noopener noreferrer';source.append(mobile)}}dialog.classList.toggle('video-detail',!!m&&(m.tagName==='VIDEO'||m.tagName==='IFRAME'&&!m.classList.contains('appsheet-frame')&&!m.classList.contains('instagram-frame')));q('#back-library').focus({preventScroll:true});dialog.scrollTop=0;fitDetailPlayer();requestAnimationFrame(fitDetailPlayer)}
document.addEventListener('click',e=>{const replay=e.target.closest('[data-case-replay]');if(replay){const panel=replay.closest('.case-variants');panel.querySelectorAll('video').forEach(v=>{if(!v.hasAttribute('src'))v.src=v.dataset.caseSrc;v.loop=false;v.currentTime=0;v.play().catch(()=>{})});return}const b=e.target.closest('[data-case-variant]');if(b){const v=caseVariants[Number(b.dataset.caseVariant)];if(!v)return;stopCasePreview();filter='case';index();if(!dialog.open)dialog.showModal();detail({...opelFilm,title:v.id+' · reklama leasingowa',url:v.url,description:v.leads+' kontakty formularzowe · CPL '+v.cpl+' zł.'})}});
q('[data-book-reader]').addEventListener('click',()=>{filter='design';index();if(!dialog.open)dialog.showModal();detail(projects.find(p=>p.id==='aurivon-b2c'))});qa('[data-case-open]').forEach(b=>b.addEventListener('click',()=>{filter='case';index();if(!dialog.open)dialog.showModal();stopCasePreview();detail(projects.find(p=>p.id==='case-opel'))}));qa('[data-index]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.index;index();if(!dialog.open)dialog.showModal();if(reelVideo.hasAttribute('src'))stopReel();stopCasePreview()}));q('#reel-play').addEventListener('click',()=>{filter='vertical';index();if(!dialog.open)dialog.showModal();if(reelVideo.hasAttribute('src'))stopReel();detail(reels[Math.max(0,lastReel)])});qa('[data-social-work]').forEach(b=>b.addEventListener('click',()=>{filter='social';index();if(!dialog.open)dialog.showModal();stopOrganic();const p=projects.find(p=>p.id===b.dataset.socialWork);if(p)detail(p)}));qa('[data-tech]').forEach(b=>b.addEventListener('click',()=>{filter='tech';index();if(!dialog.open)dialog.showModal();const p=projects.find(p=>p.id===b.dataset.tech);if(p)detail(p)}));q('#close-library').onclick=()=>dialog.close();q('#back-library').onclick=()=>{
 const y=positionInIndex;index();dialog.scrollTop=y;
};q('#all-works').onclick=()=>{search.value='';filter='all';index()};dialog.addEventListener('close',()=>{search.value='';dialog.classList.remove('video-detail','still');q('#media').replaceChildren();schedule()});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(reelVideo.hasAttribute('src'))stopReel();stopCasePreview();stopOrganic()}else schedule()});
// Show source attribution inside the library, without adding a distracting separate chapter.
const credits=q('#credits');if(credits){const info=document.createElement('details');info.className='credit-link';const sum=document.createElement('summary');sum.textContent='Źródła materiałów';info.append(sum);credits.hidden=false;info.append(credits);q('#library-list').append(info)}

// Opening contact sheet. Decode the next still before the shutter moves.
const thumbnails=qa('.thumbnails button');
const frames=q('.frames');
let frameNumber=0,frameRequest=0;
async function switchFrame(to){
 const index=(to+thumbnails.length)%thumbnails.length;
 if(index===frameNumber)return;
 const request=++frameRequest,reverse=to<frameNumber;
 frameNumber=index;
 thumbnails.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 q('.frame-info span').textContent=String(index+1).padStart(2,'0');
 const layer=el('div','frame'),img=el('img');
 layer.dataset.frame=index;
 img.src=thumbnails[index].firstChild.src;
 img.alt=thumbnails[index].ariaLabel;
 if(!index)img.className='hero-portrait';
 layer.append(img);
 try{await img.decode()}catch{return}
 if(request!==frameRequest)return;
 const previous=frames.lastElementChild;
 frames.replaceChildren(previous,layer);
 if(!reduced.matches){
  const settings={duration:800,easing:'cubic-bezier(.72,0,.15,1)'};
  const from=reverse?'inset(0 100% 0 0)':'inset(0 0 0 100%)';
  img.animate([{transform:'scale(1.09)'},{transform:'scale(1)'}],{...settings,duration:1150});
  await layer.animate([{clipPath:from},{clipPath:'inset(0 0 0 0)'}],settings).finished;
 }
 previous.remove();
}
thumbnails.forEach((b,i)=>b.onclick=()=>switchFrame(i));
// The full still is available even when the responsive backdrop crops the frame.
q('.open-still').onclick=()=>{
 filter='photo';index();
 imageList=thumbnails.map(b=>({
  type:'image',title:b.ariaLabel,src:b.firstChild.src
 }));
 dialog.showModal();detail(imageList[frameNumber]);
};
qa('.frame-info button').forEach((b,i)=>b.onclick=()=>switchFrame(frameNumber+(i?1:-1)));
function swipe(node,move){
 let start;
 node.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 node.addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>45&&Math.abs(dx)>2*Math.abs(dy))move(dx<0?1:-1);
  start=null;
 },{passive:true});
}
swipe(q('.hero'),d=>switchFrame(frameNumber+d));
q('.hero').addEventListener('pointermove',e=>{
 if(reduced.matches||e.pointerType!=='mouse')return;
 vars(frames,{'pan-x':(e.clientX/innerWidth-.5)*12+'px','pan-y':(e.clientY/innerHeight-.5)*10+'px'});
});

// Deliberate cuts on long jumps avoid scrubbing through unrelated scenes and loading their media.
const header=q('.header'),menu=q('.menu-trigger');
function toggleMenu(open){
 header.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!skip.contains(e.target))toggleMenu(false)});
window.addEventListener('scroll',()=>{if(header.classList.contains('open'))toggleMenu(false)},{passive:true});
function jump(i,part){
 stopStoryPlay();
 toggleMenu(false);
 const move=()=>go(i,part,'instant');
 if(reduced.matches||!document.startViewTransition){move();return}
 document.startViewTransition(()=>{move();render()});
}
qa('[data-go]').forEach(b=>b.onclick=()=>{
 const i=Number(b.dataset.go);
 jump(i,({0:0,1:.09,2:.06,3:.06,4:.08,8:.09,18:.48,12:.12})[i]??.18);
});
const cuts=q('#cuts');
const storyChapters=[
 [12,.12,'Pierwszy kadr','story-first-frame'],[13,.45,'Sesje dla znajomych','story-01'],
 [14,.42,'Zloty samochodowe','story-19'],[20,.66,'Przełomowy kadr','story-breakthrough'],
 [15,.54,'Pierwsze zlecenia','story-20'],[19,.17,'Poza briefem','story-portrait-8115-mobile'],
 [16,.08,'W drodze','travel-new-01'],[16,(flightDuration+.6)/timing[16],'Przerwa','travel-new-06'],
 [17,.09,'Zawodowo','professional-03'],[17,(professionalDuration+1)/timing[17],'Obraz ożył','cinema-master-desktop'],
 [17,.99,'To dopiero początek','story-ending-portrait']
];
const workChapters=[
 [1,.09,'Film','ola-poster'],[2,.06,'Rolki','mysliborz-poster-62'],[3,.06,'Design i druk','billboard-street-v4'],
 [4,.08,'Fotografia','portret'],[8,.1,'Komunikacja','chojnice-info-poster'],[9,.09,'Kampania Opel','opel-poster'],
 [10,.22,'Technologia','wnetrze-04'],[11,.25,'Kontakt','story-ending-portrait']
];
function openCuts(story){
 stopStoryPlay();
 q('#cuts-title').textContent=story?'Moja historia.':'Realizacje.';
 const nav=q('#cuts nav');
 nav.replaceChildren();
 const chapters=story?storyChapters:workChapters;
 chapters.forEach(([scene,part,title,id],i)=>{
  const button=el('button'),img=el('img');
  img.alt='';img.src='assets/media/'+id+'.webp';img.loading='lazy';
  button.append(img,el('small','',String(i+1).padStart(2,'0')),el('span','',title));
  button.onclick=()=>{cuts.close();jump(scene,part)};
  nav.append(button);
 });
 cuts.showModal();cuts.scrollTop=0;
}
q('#story-cuts').onclick=()=>openCuts(true);
q('#main-nav [data-go="1"]').onclick=()=>openCuts(false);
q('.chapter-readout').onclick=()=>openCuts(false);
q('#cuts .dismiss').onclick=()=>cuts.close();

// An authored 24-second silent sequence using the original stills and video excerpts.
// One clock drives the transport, cuts, kinetic type and video seeks, including on mobile.
const edit=[
 [0,'Michał Nicki','Creative & Marketing','story-ending-portrait'],
 [1.65,'Światło.','Fotografia koncertowa','koncert-02','foto-koncert-06-11-29','koncert-03'],
 [3.15,'Detal.','Fotografia produktowa','foto-h1n-0925','foto-h1n-0911','foto-h1n-0913'],
 [4.55,'Ruch.','Motoryzacja','story-12'],
 [5.4,'Ruch.','Motoryzacja','story-06'],
 [6.25,'Ruch.','Motoryzacja','story-11'],
 [7.2,'Myślę kadrem.','Film / Ola','ola-preview.mp4'],
 [10.5,'W pionie.','Wideo / 9:16','owink-preview.mp4','mysliborz-preview-62.mp4','radosna-preview.mp4'],
 [13.65,'Forma ma cel.','Design / Aurivon','aurivon-b2c-01','aurivon-b2c-02','aurivon-b2c-03'],
 [15.8,'18 leadów','Opel / Średni CPL 16,62 zł','opel-hook-a1.mp4','opel-hook-a4.mp4','opel-hook-a3.mp4'],
 [18.3,'1 499 676','Wyświetlenia profilu na Facebooku / Metrohouse / 16.03–13.12.2026','chojnice-info-preview.mp4','sonda-preview.mp4','paulina-sprzedaz-preview.mp4'],
 [21.5,'Poznaj mnie.','Michał Nicki / michalnicki02@gmail.com','story-first-frame']
];
const screening=q('#screening'),screenBox=q('.screen'),seek=q('.transport input'),playToggle=q('.toggle');
let cut=-1,clock=0,playback=0,playFrame;
function syncPlayback(){
 for(const v of screenBox.querySelectorAll('video')){
  if(!playback)v.pause();
  else v.play().catch(()=>{});
 }
 playToggle.textContent=playback?'Ⅱ':clock>=24?'↺':'▶';
 playToggle.setAttribute('aria-label',playback?'Pauza':clock>=24?'Od początku':'Odtwórz');
}
function drawCut(seeking=false){
 const index=edit.findLastIndex(([at])=>at<=clock);
 const [at,title,label,...files]=edit[index];
 if(cut!==index){
  screenBox.querySelectorAll('video').forEach(v=>v.pause());
  cut=index;
  const film=el('div','rushes');
  for(const file of files){
   const video=file.endsWith('.mp4'),node=el(video?'video':'img');
   if(video){node.muted=true;node.playsInline=true;node.preload='auto'}
   else node.alt='';
   node.src='assets/media/'+file+(video?'':'.webp');
   film.append(node);
  }
  film.classList.toggle('triptych',files.length>1);
  const titleCard=el('div','title-card');
  titleCard.append(el('strong','',title),el('small','',label));
  screenBox.replaceChildren(film,titleCard);
  screenBox.dataset.cut=index;
  seeking=true;
  syncPlayback();
 }
 if(seeking)for(const v of screenBox.querySelectorAll('video'))v.currentTime=clock-at;
 seek.value=clock;
 q('.transport output').value='00:'+String(Math.floor(clock)).padStart(2,'0');
}
function tick(now){
 if(!playback)return;
 clock=clamp((now-playback)/1000,0,24);
 drawCut();
 if(clock>=24)setPlaying(false);
 else playFrame=requestAnimationFrame(tick);
}
function setPlaying(on){
 cancelAnimationFrame(playFrame);
 if(on&&clock>=24){clock=0;drawCut(true)}
 playback=on?performance.now()-clock*1000:0;
 syncPlayback();
 if(on)playFrame=requestAnimationFrame(tick);
}
q('.watch').onclick=()=>{screening.showModal();clock=0;drawCut();setPlaying(true)};
playToggle.onclick=screenBox.onclick=()=>setPlaying(!playback);
seek.oninput=()=>{clock=Number(seek.value);if(playback)playback=performance.now()-clock*1000;drawCut(true)};
q('#screening .dismiss').onclick=()=>screening.close();
const expand=q('#screening .expand');
let screeningFullscreen=false;
expand.hidden=!document.fullscreenEnabled;
expand.onclick=async()=>{
 if(document.fullscreenElement){await document.exitFullscreen();screeningFullscreen=false;return}
 try{await document.documentElement.requestFullscreen();screeningFullscreen=true}
 catch{expand.hidden=true}
};
screening.onclose=()=>{
 setPlaying(false);screenBox.replaceChildren();cut=-1;
 if(screeningFullscreen&&document.fullscreenElement===document.documentElement)document.exitFullscreen();screeningFullscreen=false;
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&screening.open)setPlaying(false)});
screening.addEventListener('keydown',e=>{
 if(e.code==='Space'){e.preventDefault();setPlaying(!playback)}
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggleMenu(false);
 if(e.target.matches('input,textarea')||e.metaKey||e.altKey||e.ctrlKey)return;
 const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(screening.open){

  if(d){seek.value=clamp(clock+d*2,0,24);seek.oninput()}
 }else if(d&&!cuts.open){
  if(dialog.open)stepImage(d);
  else if(active===0)switchFrame(frameNumber+d);
  else if([5,7].includes(active))q((active===5?'#portrait-':'#photo-')+(d>0?'next':'prev')).click();
 }
});

search.addEventListener('input',index);
function stepImage(delta){
 if(navImages.hidden||q('#library-detail').hidden)return;
 detail(imageList[(currentImage+delta+imageList.length)%imageList.length]);
}
qa('.image-nav button').forEach((b,i)=>b.onclick=()=>stepImage(i?1:-1));
swipe(q('#media'),stepImage);
for(const img of qa('.photo-full .editorial-card img,.photo-full .full-photo')){
 img.tabIndex=0;
 img.setAttribute('role','button');
 img.onclick=()=>{
  const item=projects.find(p=>p.type==='image'&&p.src===img.getAttribute('src'));
  if(!item)return;
  filter='photo';index();dialog.showModal();detail(item);
 };
 img.onkeydown=e=>{if(e.key==='Enter'||e.code==='Space'){e.preventDefault();img.click()}};
}
qa('.rail [data-nav]').forEach(button=>button.title=button.ariaLabel);
const skip=q('.skip');
skip.onclick=e=>{
 e.preventDefault();
 if(getComputedStyle(menu).display!=='none'){toggleMenu(true)}
 q('#main-nav button').focus({preventScroll:true});
};

// Optional hands-free cut. Each key pairs an existing scroll cue with elapsed seconds.
// Longer holds allow the origin caption and the three travel essays to be read.
const score=[
 [0,flowStart],[2.5,flowStart+.27*timing[12]],[6,flowStart+.84*timing[12]],
 [10,starts[13]],[20,starts[14]],[29,starts[20]],[37,starts[15]],[44,starts[19]],
 [59,starts[16]],[73,starts[16]+flightDuration],[81,starts[17]],
 [94,starts[17]+professionalDuration],[100.5,flowEnd-storyEndingDuration],[104,flowEnd]
];
function mapCue(value,input){
 const next=score.findIndex(pair=>pair[input]>=value);
 if(next<0)return score.at(-1)[1-input];
 if(next===0)return score[0][1-input];
 const a=score[next-1],b=score[next];
 return mix(a[1-input],b[1-input],(value-a[input])/(b[input]-a[input]));
}
let storyFrame=0;
function stopStoryPlay(){
 if(!storyFrame)return;
 cancelAnimationFrame(storyFrame);storyFrame=0;
 storyPlay.firstChild.textContent='▶';storyPlay.lastChild.textContent='Odtwórz historię';
}
function seekStory(cue){
 const g=scrollGeometry;
 window.scrollTo({top:g.start+g.range*cue/total,behavior:'instant'});
}
storyPlay.onclick=()=>{
 if(storyFrame){stopStoryPlay();return}
 const start=performance.now()-(timeline()>flowEnd-.1?0:mapCue(timeline(),1)*1000);
 storyPlay.firstChild.textContent='Ⅱ';storyPlay.lastChild.textContent='Pauza';
 function advance(now){
  const seconds=(now-start)/1000;
  seekStory(mapCue(seconds,0));
  if(seconds>=score.at(-1)[0])stopStoryPlay();
  else storyFrame=requestAnimationFrame(advance);
 }
 storyFrame=requestAnimationFrame(advance);
};
storyRange.oninput=()=>{
 stopStoryPlay();seekStory(mix(flowStart,flowEnd,Number(storyRange.value)/1000));
};
for(const event of ['wheel','touchmove','visibilitychange','keydown'])document.addEventListener(event,e=>{
 if(e.target===storyPlay&&['Enter',' '].includes(e.key))return;
 stopStoryPlay();
},{passive:true});
document.addEventListener('pointerdown',e=>{if(!storyPlay.contains(e.target))stopStoryPlay()},{passive:true});
