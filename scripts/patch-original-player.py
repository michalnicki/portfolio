from pathlib import Path
import sys
root=Path(sys.argv[1])
p=root/'assets/site.js'
s=p.read_text()
def replace(old,new):
 global s
 assert s.count(old)==1, ('unexpected source',old[:120],s.count(old))
 s=s.replace(old,new,1)
replace("const reels=['klaudia','mysliborz','radosna','komarowa','owink'].map(id=>allReels.find(p=>p.id===id));", """// Production originals: 60 fps vertical sources, no re-encoding.
const localReel=(id,title)=>({id,title,category:'vertical',also:'social',type:'video',aspect:'vertical',src:'assets/media/'+id+'-original.mp4',preview:'assets/media/'+id+'-original.mp4',poster:'assets/media/'+id+'-original.webp',subtitle:'WIDEO / 9:16',description:'Pełna realizacja z dźwiękiem.'});
for(const id of ['klaudia','radosna','owink']){
 const i=allReels.findIndex(p=>p.id===id);
 allReels[i]={...allReels[i],...localReel(id,allReels[i].title),url:undefined};
}
allReels.push(localReel('miedzyborz','Międzybórz'),localReel('aurivon','Aurivon'));
const reels=['klaudia','miedzyborz','radosna','aurivon','owink'].map(id=>allReels.find(p=>p.id===id));""")
replace('"id":"film-ola","category":"wide","title":"Ola","type":"drive","url":"https://drive.google.com/file/d/1T77yVvV3TbCM5EiO6MrhruK8F0R_rNLl/view","poster":"assets/media/ola-poster.webp","preview":"assets/media/ola-preview.mp4"', '"id":"film-ola","category":"wide","title":"Ola","type":"video","src":"assets/media/ola-original.mp4","url":"assets/media/ola-original.mp4","poster":"assets/media/ola-original.webp","preview":"assets/media/ola-original.mp4"')
replace("q('#film-original').textContent=films[i].type==='drive'?'Pełny film ↗':'YouTube ↗';","q('#film-original').textContent=['drive','video'].includes(films[i].type)?'Pełny film ↗':'YouTube ↗';")
replace("f=film.type==='drive'?originalDrivePlayer(film,true):makeVideoFrame(film,true);","f=film.type==='video'?localFilmPlayer(film,true):film.type==='drive'?originalDrivePlayer(film,true):makeVideoFrame(film,true);")
replace("function originalDrivePlayer(p,autoplay=false){", """function localFilmPlayer(p,autoplay=false){
 const v=el('video');v.src=p.src;v.controls=true;v.playsInline=true;v.preload='metadata';v.autoplay=autoplay;v.poster=p.poster||'';v.setAttribute('aria-label',p.title);
 if(p.aspect==='vertical')v.classList.add('vertical');return v;
}
function originalDrivePlayer(p,autoplay=false){""")
p.write_text(s)
h=root/'index.html';x=h.read_text()
assert x.count('assets/site.js?v=marketing-full-portrait-20261215')==1
x=x.replace('assets/site.js?v=marketing-full-portrait-20261215','assets/site.js?v=original-video-20261215')
h.write_text(x)
