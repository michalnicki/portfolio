const {chromium}=require('playwright');const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});
// Check the cover, quick routes, browsing and both playback clocks.
for (const width of [390,1440]) {
 const page=await browser.newPage({viewport:{width,height:width===390?844:900},reducedMotion:'no-preference'});
 const errors=[];
 page.on('pageerror',error=>errors.push(String(error)));
 page.on('response',response=>{
  if(response.url().startsWith(page.url())&&response.status()>=400)errors.push(response.url());
 });
 await page.route('https://i.ytimg.com/**',r=>r.abort());
 await page.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});
 await page.evaluate(()=>document.fonts.ready);
 const click=selector=>page.locator(selector).first().click();
 await click('.thumbnails button:nth-child(3)');
 await page.waitForFunction(()=>document.querySelector('.frame:only-child')?.dataset.frame==='2');
 await click('.open-still');
 assert.ok(await page.locator('#media img').evaluate(img=>img.src.endsWith('professional-17.webp')&&getComputedStyle(img).objectFit==='contain'));
 await page.keyboard.press('Escape');
 await click('.watch');
 await page.waitForFunction(()=>clock>.2);
 await page.keyboard.press('Space');
 assert.equal(await page.evaluate(()=>playback),0);
 await page.locator('#screening input').evaluate(input=>{input.value=11;input.dispatchEvent(new Event('input'))});
 assert.equal(await page.locator('#screening video').count(),3);
 assert.ok(await page.locator('#screening video').evaluateAll(v=>v.every(n=>n.muted)));
 await page.keyboard.press('Escape');
 await page.waitForFunction(()=>!screening.open&&cut===-1);
 await click('.header .index-trigger');
 await page.fill('#search','wnetrz');
 assert.ok(await page.locator('.work-item').count()>1);
 await click('.work-item');
 const before=await page.locator('#media img').getAttribute('src');
 await page.keyboard.press('ArrowRight');
 assert.notEqual(await page.locator('#media img').getAttribute('src'),before);
 await page.keyboard.press('Escape');
 if(width===390)await click('.menu-trigger');
 await click('.history-nav');
 await page.waitForFunction(()=>storyPlayer.classList.contains('opening'));
 await click('#play-story');
 await page.waitForFunction(()=>storyFrame>0&&timeline()>starts[12]+.5);
 await page.mouse.wheel(0,20);
 await page.waitForFunction(()=>storyFrame===0);
 await click('#story-cuts');
 assert.equal(await page.locator('#cuts nav button').count(),11);
 await click('#cuts nav button:last-child');
 await page.waitForFunction(()=>!storyEnding.hidden);
 await click('#story-return');
 await page.waitForFunction(()=>stage.dataset.scene==='11');
 assert.deepEqual(errors,[]);
 console.log('PASS V5 navigation, showreel, gallery and story playback '+width);
 await page.close();
}

for(const [width,height] of [[320,568],[390,844],[768,1024],[1440,900]]){const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});await page.route('https://drive.usercontent.google.com/**',route=>route.abort());const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});await page.locator('.hero-portrait').evaluate(e=>e.decode());await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(100);assert.ok(await page.locator('.hero-portrait').evaluate(e=>e.naturalWidth===2048&&e.naturalHeight===1939));assert.equal(await page.locator('.hero-name').innerText().then(s=>s.replace(/\s+/g,' ')),'MICHAŁ NICKI');assert.equal(await page.locator('.hero-name').evaluate(e=>getComputedStyle(e).color),'rgb(250, 247, 239)');assert.ok(await page.evaluate(()=>{const name=document.querySelector('.hero-name').getBoundingClientRect();
 const portrait=document.querySelector('.hero-portrait').getBoundingClientRect();
 return name.left>=0 && name.right<=innerWidth && name.bottom<document.querySelector('.watch').getBoundingClientRect().top &&
 (innerWidth/innerHeight>1.1?name.right<portrait.left+portrait.width*.36:name.top>innerHeight*.42)
}),'title fits, keeping the eyes clear');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.equal(await page.locator('.preview-label').count(),0,'no design preview marker in production');await page.screenshot({path:'qa/'+width+'-hero.png'});assert.equal(await page.evaluate(()=>storyOrder.join(',')),'0,18,1,2,3,4,5,6,7,8,9,10,11,12,13,14,20,15,19,16,17');if(width>=1440)assert.ok(await page.locator('.hero-portrait').evaluate(e=>e.getBoundingClientRect().height/innerHeight>.70),'desktop hero portrait must fill at least 70% of viewport height');
const go=async(i,p=.22)=>{await page.evaluate(([i,p])=>window.scrollTo(0,0)||null,[i,p]).catch(()=>{});await page.evaluate(([i,p])=>{globalThis.go(i,p,'auto')},[i,p]);await page.waitForFunction(i=>document.querySelector('#stage').dataset.scene===String(i),i);await page.waitForTimeout(70)};
for(let i=1;i<12;i++){await go(i);assert.equal(await page.locator('.scene[aria-hidden=false]').count(),1);await page.screenshot({path:'qa/'+width+'-'+i+'.png'});if(i===2||i===3){for(const p of [.05,.35,.68]){await go(i,p);const bounds=await page.evaluate(()=>{const s=document.querySelector('.scene[aria-hidden=false]'),v=s.querySelector('.visual').getBoundingClientRect(),a=s.querySelector('.fit-art').getBoundingClientRect();return a.left>=v.left-1&&a.right<=v.right+1&&a.top>=v.top-1&&a.bottom<=v.bottom+1});assert.ok(bounds,'mockup fits '+i+' '+width+' '+p);if(i===3){if(p===.05){const street=page.locator('.billboard-street>img');await street.evaluate(e=>e.decode());assert.ok(await street.evaluate(e=>e.naturalWidth===1102&&e.naturalHeight===605&&getComputedStyle(e).objectFit==='contain'),'roadside billboard mockup decoded without cropping');assert.equal(await page.locator('.board-post').count(),0,'no floating billboard support');}assert.ok(await page.locator('.flyer img').evaluate(e=>getComputedStyle(e).objectFit==='contain'),'social graphic remains uncropped');if(p===.05){assert.equal(await page.locator('.brochure').getAttribute('data-closed'),'true');assert.equal(await page.locator('.paper-left img').isVisible(),false);assert.match(await page.locator('.paper-right img').getAttribute('src'),/b2c-01/);await page.locator('.paper-right img').evaluate(e=>e.decode());assert.ok(await page.locator('.paper-right img').evaluate(e=>e.naturalWidth>=1660));}}}}}
await go(1);await page.locator('[data-film="1"]').click();assert.ok((await page.locator('#tablet-image').getAttribute('src')).includes('HyZyh1e0Zxk'));await page.locator('#film-play').click();assert.ok((await page.locator('#tablet-player iframe').getAttribute('src')).includes('HyZyh1e0Zxk'));await go(5,.08);assert.equal(await page.locator('#tablet-player iframe').count(),0);assert.ok(!(await page.locator('#dagrasso-inline').isVisible()));await go(5,.69);await page.waitForFunction(()=>q('section[data-scene="5"]').dataset.series==='Gastronomia');assert.ok(await page.locator('#dagrasso-inline').isVisible());assert.equal(await page.locator('#dagrasso-inline-frame').getAttribute('src'),'https://www.instagram.com/p/DQG5_ZADzy2/embed/');const publication=await page.locator('#dagrasso-inline-frame').evaluate(e=>{const r=e.getBoundingClientRect(),box=e.parentElement.getBoundingClientRect(),photo=q('#portrait-photo').getBoundingClientRect();return {w:r.width,h:r.height,left:r.left,right:r.right,top:r.top,bottom:r.bottom,box:box.toJSON(),photoRight:photo.right,photoBottom:photo.bottom,vw:innerWidth,vh:innerHeight,nativeHeight:e.offsetHeight,nativeWidth:e.offsetWidth}});assert.ok(publication.w>=60&&publication.h>=130&&publication.right<=publication.box.right+1&&publication.left>=publication.box.left-1&&publication.top>=publication.box.top-1&&publication.bottom<=publication.box.bottom+1&&publication.bottom<publication.vh&&(width>760?publication.left>=publication.photoRight-2:publication.top>=publication.photoBottom-2),'complete scaled Instagram document fits in its panel '+JSON.stringify(publication));assert.equal(await page.locator('#dagrasso-inline-frame').getAttribute('scrolling'),'no');await page.evaluate(()=>window.dispatchEvent(new MessageEvent('message',{origin:'https://www.instagram.com',source:inlineInstagramFrame.contentWindow,data:JSON.stringify({type:'MEASURE',details:{height:960}})})));assert.ok(await page.locator('#dagrasso-inline-frame').evaluate(e=>{const a=e.getBoundingClientRect(),b=e.parentElement.getBoundingClientRect();return e.offsetHeight===962&&a.bottom<=b.bottom+1&&a.top>=b.top-1}),'fit follows actual Instagram height reports');assert.equal(await page.locator('#dagrasso-post,#dagrasso-photo-link').count(),0,'no separate Instagram CTA buttons');await page.screenshot({path:'qa/'+width+'-dagrasso-inline.png'});await go(5,.08);
for(const [kind,i,img] of [['portrait',5,'#portrait-photo'],['photo',7,'#full-photo']]){await go(i,.08);assert.equal(await page.locator(img).evaluate(e=>getComputedStyle(e).objectFit),'contain');const count=await page.locator('#'+kind+'-counter').textContent();await page.locator('#'+kind+'-next').click();await page.waitForFunction(([k,c])=>document.querySelector('#'+k+'-counter').textContent!==c,[kind,count]);await page.locator('#'+kind+'-prev').click();await page.waitForFunction(([k,c])=>document.querySelector('#'+k+'-counter').textContent===c,[kind,count])}
await page.locator('.header .index-trigger').click();assert.ok(await page.locator('#library').isVisible());assert.equal(await page.locator('#filters button').filter({hasText:/^Wszystkie$/}).getAttribute('aria-pressed'),'true');await page.locator('#filters button').filter({hasText:'Wideo 16:9'}).click();assert.equal(await page.locator('.work-item').count(),3);await page.locator('.work-item').first().click();assert.ok((await page.locator('#media iframe').getAttribute('src')).includes('1T77yVvV3TbCM5EiO6MrhruK8F0R_rNLl'));await page.locator('#back-library').click();assert.equal(await page.locator('.work-item').count(),3);assert.deepEqual(await page.locator('.work-item strong').allTextContents(),['Ola','Kulisy wideo','Teledysk · Fajterch']);await page.locator('#filters button').filter({hasText:'Wideo 9:16'}).click();assert.ok(await page.locator('.work-item').count()>=8);await page.locator('#filters button').filter({hasText:'Social media i copy'}).click();await page.locator('.work-item').filter({hasText:'Da Grasso · publikacja na Instagramie'}).click();assert.ok(await page.locator('#media .instagram-photo-preview img').evaluate(i=>i.decode().then(()=>i.naturalWidth>0)),'Instagram project always has a local photo preview');assert.equal(await page.locator('#media iframe.instagram-frame').count(),0);await page.locator('.instagram-load').click();assert.equal(await page.locator('#media iframe.instagram-frame').getAttribute('src'),'https://www.instagram.com/p/DQG5_ZADzy2/embed/');assert.equal(await page.locator('#source a').getAttribute('href'),'https://www.instagram.com/p/DQG5_ZADzy2/');await page.locator('#close-library').click();await go(2,.045);assert.ok((await page.locator('#reel-image').getAttribute('src')).includes('klaudia-poster'));await go(2,.216);assert.ok((await page.locator('#reel-image').getAttribute('src')).includes('mysliborz-poster'));await page.locator('#reel-play').click();assert.equal(new URL(await page.locator('#media iframe').getAttribute('src')).pathname,'/file/d/1qZGYxlhKF8Tf8SqcQDm0cpzBTNpsy75r/preview','expanded Myślibórz opens the untrimmed original');const checkViewer=async()=>{await page.waitForFunction(()=>{const e=q('#media>iframe'),d=q('#library'),b=q('#media');if(!e)return false;const r=e.getBoundingClientRect(),dr=d.getBoundingClientRect(),br=b.getBoundingClientRect();return r.height>100&&Math.abs(r.width/r.height-9/16)<.012&&Math.abs((r.left+r.right-br.left-br.right)/2)<2&&r.left>=br.left-1&&r.right<=br.right+1&&r.top>=br.top-1&&r.bottom<=br.bottom+1&&r.bottom<=dr.bottom+1&&dr.bottom<=innerHeight+1&&d.scrollHeight<=d.clientHeight+1&&d.scrollTop===0});assert.ok(await page.locator('#source a').isVisible());};await checkViewer();await page.screenshot({path:'qa/'+width+'-responsive-reel.png'});await page.locator('#close-library').click();await go(2,.64);await page.locator('#reel-play').click();await checkViewer();await page.locator('#close-library').click();await go(2,.216);await page.locator('#reel-play').click();await checkViewer();await page.locator('#all-works').click();assert.equal(await page.locator('#filters button').filter({hasText:/^Wszystkie$/}).getAttribute('aria-pressed'),'true');assert.ok(await page.locator('.work-item').count()>17);await page.locator('#close-library').click();await go(8,.12);assert.ok(await page.locator('.organic-view').isVisible());assert.match(await page.locator('.organic-top').innerText(),/METROHOUSE/);assert.equal(await page.locator('.performance-view').isVisible(),false);assert.equal(await page.locator('.social-results').isVisible(),false);for(const k of [12,13]){await go(k,.30);assert.ok(await page.locator('#individual-flow').isVisible());assert.ok(await page.locator(k===12?'#flow-title':'.friends-heading').innerText());await page.screenshot({path:'qa/'+width+'-flow-'+k+'.png'})}await go(11,.25);assert.ok(await page.locator('.contact-details').isVisible());assert.equal(await page.locator('.personal-entry').count(),0);assert.ok(await page.locator('.individual-entry .gateway-cta').isVisible());assert.ok(await page.locator('.individual-entry .gateway-cta').evaluate(e=>e.getBoundingClientRect().width>=180));await go(4,.02);assert.equal(await page.locator('#camera-count').textContent(),'01 / '+String(await page.evaluate(()=>portraits.length)).padStart(2,'0'));await page.locator('.header .index-trigger').click();await page.locator('#filters button').filter({hasText:'Fotografia'}).click();assert.equal(await page.locator('.work-item').count(),await page.evaluate(()=>businessPhotos.length),'business index displays every assigned business photograph');await page.locator('#close-library').click();assert.ok(await page.evaluate(()=>{const ids=[...portraits,...portraitHighlights,...landscapes,...highlights].map(x=>x.id);return ids.length===23&&ids.every(id=>portfolioPhotos.some(x=>x.id===id))&&new Set(ids).size===ids.length&&[...portraits,...portraitHighlights].every(x=>x.width/x.height<=.82)&&[...landscapes,...highlights].every(x=>x.width/x.height>=1.30)}),'photo sequences are disjoint and strictly oriented');assert.ok(await page.evaluate(()=>{const business=businessPhotos.map(p=>p.id),catalog=portfolioPhotos.map(p=>p.id),personal=[originPhoto.dataset.photoId,friendsDirection.hero,...friendsDirection.rail,...friendsDirection.strip,meetDirection.hero,...meetDirection.rail,breakthroughPhoto.dataset.photoId,...commissionPhotos.map(img=>img.dataset.photoId),...travelBeats.flatMap(beat=>beat.ids),...flightPhotoIds,...professionalPhotoIds,'foto-koncert-06-11-29'];const main=[...portraits,...landscapes,...Object.values(photoSeries).flatMap(groups=>groups.flatMap(g=>g.photos))].map(p=>p.id);return new Set(catalog).size===catalog.length&&new Set(personal).size===personal.length&&personal.every(id=>privatePhotoIds.has(id))&&business.every(id=>!privatePhotoIds.has(id))&&catalog.every(id=>Number(business.includes(id))+Number(privatePhotoIds.has(id))===1)&&main.every(id=>business.includes(id))&&new Set(main).size===main.length}),'all catalog photographs allocated exclusively to business or actual personal chapters, without duplication');await page.locator('.header .index-trigger').click();await page.locator('#filters button').filter({hasText:/^Grafika$/}).click();assert.equal(await page.locator('.work-item').count(),5);await page.locator('.work-item').filter({hasText:'Aurivon · broszura B2C'}).click();await page.locator('.brochure-reader img').evaluate(e=>e.decode());assert.equal(await page.locator('.reader-controls span').textContent(),'1 / 10');for(let k=2;k<=10;k++){await page.locator('.reader-controls button').last().click();await page.locator('.brochure-reader img').evaluate(e=>e.decode());assert.equal(await page.locator('.reader-controls span').textContent(),k+' / 10')}assert.ok(await page.locator('.reader-controls button').last().isDisabled());await page.locator('#close-library').click();await go(8,.70);assert.ok(await page.locator('.performance-view').isVisible());assert.equal(await page.locator('#lead-count').textContent(),'94');assert.match(await page.locator('.metric-foot').textContent(),/177 DNI KAMPANII/);assert.equal(await page.locator('.chart text').count(),0,'no intermediate time labels');await go(6,.05);assert.equal(await page.locator('.album-print:visible').count(),2);assert.ok(await page.evaluate(()=>albumSlots.every((e,i)=>e.getAttribute('src')===landscapes[i].src&&floats[i].querySelector('img').dataset.src===landscapes[i].src)));const fixed=await page.locator('#album-left').getAttribute('src');await go(6,.55);assert.equal(await page.locator('#album-left').getAttribute('src'),fixed,'album pages must not swap');await go(11,.25);assert.ok(await page.locator('.contact-details').isVisible());assert.equal(await page.locator('.contact-details a[href="mailto:michalnicki02@gmail.com"]').count(),1);assert.equal(await page.locator('a[href="tel:+48504461699"]').count(),1);assert.ok(await page.locator('.contact-portrait').isVisible());assert.deepEqual(errors,[]);await page.close();console.log('PASS '+width+'x'+height)}
// Regression: short desktop viewports and browser zoom must not put the edit timeline over the copy.
for(const [width,height] of [[1920,1080],[1536,760],[1280,650],[1024,600]]){
 const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 await p.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});
 await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>go(9,caseScrollPart(.5),'auto'));await p.waitForTimeout(100);
 assert.ok(await p.evaluate(()=>{const panel=q('#case-image'),r=panel.getBoundingClientRect(),a=panel.querySelector('.brief-message').getBoundingClientRect(),b=panel.querySelector('.brief-orbit svg').getBoundingClientRect(),labels=[...panel.querySelectorAll('.brief-vehicles span')].map(e=>e.getBoundingClientRect());return a.top>=r.top-1&&a.bottom<=r.bottom+1&&b.top>=r.top-1&&b.bottom<=r.bottom+1&&labels.every(x=>x.bottom<=r.bottom+1)}),'goal panel fits without clipping');
 await p.evaluate(()=>go(9,caseScrollPart(3.5),'auto'));
 await p.waitForFunction(()=>q('.process-frame').dataset.step==='3');
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const bounds=await p.evaluate(()=>{const a=q('#case-image .edit-message').getBoundingClientRect(),l=q('#case-image .edit-layers').getBoundingClientRect(),t=q('#case-image .edit-timeline').getBoundingClientRect(),c=q('#case-image .edit-caption').getBoundingClientRect(),box=q('#case-image').getBoundingClientRect();return {copy:a.bottom,layers:l.bottom,timeline:t.top,timelineEnd:t.bottom,caption:c.top,captionEnd:c.bottom,boxEnd:box.bottom}});
 assert.ok(bounds.copy<=bounds.timeline+1&&bounds.layers<=bounds.timeline+1&&bounds.timelineEnd<=bounds.caption+1&&bounds.captionEnd<=bounds.boxEnd+1,'edit content does not overlap '+JSON.stringify(bounds));
 assert.ok(await p.evaluate(()=>{const box=q('#case-image').getBoundingClientRect(),timeline=q('#case-image .edit-timeline').getBoundingClientRect();return timeline.width>=box.width*.97&&Math.abs(timeline.left-box.left)<2}),'timeline spans full panel');
 await p.screenshot({path:'qa/'+width+'-edit-fit.png'});await p.close();
}
// Cold entry does not fetch story images; navigation is restored when exiting.
{
 const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 await p.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});
 assert.equal(await p.locator('#individual-flow img[src]').count(),0,'no story photos requested on initial business screen');
 await p.evaluate(()=>go(12,.5,'auto'));
 await p.waitForFunction(()=>q('#stage').dataset.storyImmersive==='true');
 assert.ok(await p.evaluate(()=>q('.header').inert&&q('#chapter-nav').inert&&getComputedStyle(q('.header')).visibility==='hidden'&&getComputedStyle(q('#chapter-nav')).visibility==='hidden'&&q('.story-inner').clientHeight===stage.clientHeight&&originPhoto.hasAttribute('src')&&!q('#travel-0-0').hasAttribute('src')));
 await p.locator('#story-return').click();
 await p.waitForFunction(()=>q('#stage').dataset.scene==='11'&&q('#stage').dataset.storyImmersive==='false');
 assert.ok(await p.evaluate(()=>!q('.header').inert&&!q('#chapter-nav').inert&&q('#story-return').hidden));
 await p.close();
}
// The same physical strip moves forward through friends and car meets.
for(const [width,height] of [[320,568],[390,844],[1536,760],[1920,1080]]){
 const p=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference'});
 await p.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});
 await p.evaluate(()=>document.fonts.ready);
 const jump=async(i,part)=>{await p.evaluate(([i,part])=>go(i,part,'auto'),[i,part]);await p.waitForTimeout(100);return p.evaluate(()=>Number(flowCanvas.dataset.railTravel))};
 const a=await jump(13,.88),b=await jump(14,.22),c=await jump(14,.85);
 assert.ok(a<=b+1&&b<c,'filmstrip continues instead of restarting');
 const continuity=await p.evaluate(()=>{const a=0,b=4,c=8,f=200,m=1200,d=.001,at=t=>stripTravelAt(t,a,b,c,f,m);return {left:(at(b)-at(b-d))/d,right:(at(b+d)-at(b))/d,monotone:Array.from({length:80},(_,i)=>at(i/10+.1)>=at(i/10)).every(Boolean)}});
 assert.ok(continuity.monotone&&continuity.left>0&&Math.abs(continuity.left-continuity.right)<1,'filmstrip velocity is continuous at chapter boundary '+JSON.stringify(continuity));
 assert.ok(await p.evaluate(()=>{const el=q('.meet-neon'),outline=getComputedStyle(el),fill=getComputedStyle(el,'::after');return outline.color==='rgba(0, 0, 0, 0)'&&parseFloat(outline.webkitTextStrokeWidth)>0&&fill.animationName==='meet-neon-core'}),'neon outline stays separate from animated fill');
 assert.ok(await p.evaluate(()=>{const a=meetHero.getBoundingClientRect(),b=meetMask.getBoundingClientRect(),body=q('.meet-copy').getBoundingClientRect(),box=q('.story-inner').getBoundingClientRect();return flowCanvas.dataset.chapter==='meet'&&a.width>0&&Math.abs(a.x-b.x)<1&&Math.abs(a.y-b.y)<1&&getComputedStyle(meetMask).clipPath!=='none'&&body.bottom<=box.bottom+1}));
 await p.screenshot({path:'qa/'+width+'-car-meets.png'});
 const d=await jump(13,.88);assert.ok(Math.abs(d-a)<2,'reverse scroll restores the same strip position '+JSON.stringify({width,a,b,c,d}));
 await p.close();
}
// Nested color mixing must accept its own RGB output, not generate NaN channels.
{
 const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 await p.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});
 assert.equal(await p.evaluate(()=>color(color('#000000','#142120',1),'#211710',0)),'rgb(20,33,32)');
 for(const [scene,expected] of [[12,'rgb(0, 0, 0)'],[13,'rgb(20, 33, 32)'],[14,'rgb(33, 23, 16)'],[20,'rgb(9, 8, 7)']]){
  await p.evaluate(scene=>go(scene,.5,'auto'),scene);
  await p.waitForFunction(([scene,expected])=>q('#stage').dataset.scene===String(scene)&&getComputedStyle(flowCanvas).backgroundColor===expected&&getComputedStyle(stage).backgroundColor===expected,[scene,expected]);
 }
 await p.close();
}
// Viral climax: reactions cover the rail before the unmodified photo and payoff.
for(const [width,height] of [[320,568],[390,844],[1536,760],[1920,1080]]){
 const p=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference'});
 await p.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});
 await p.evaluate(()=>document.fonts.ready);
 const jump=async(part)=>{await p.evaluate(part=>go(20,part,'auto'),part);await p.waitForTimeout(100);return p.evaluate(()=>({phase:flowCanvas.dataset.breakPhase,rail:storyRail.hidden,photo:Number(getComputedStyle(q('.breakthrough-photo')).opacity),number:Number(getComputedStyle(q('.breakthrough-result')).opacity),particles:qa('.story-reaction').filter(e=>Number(getComputedStyle(e).opacity)>.3).length}))};
 const a=await jump(.29);assert.ok(a.particles>12&&a.photo===0&&a.number===0,'reactions precede the reveal');
 await jump(.39);
 const coverage=await p.evaluate(()=>{const w=reactionField.clientWidth,h=reactionField.clientHeight,opaque=reactionParticles.filter(r=>Number(r.node.style.opacity)>.99);
 let holes=0;for(let y=0;y<=h;y+=Math.max(1,h/40))for(let x=0;x<=w;x+=Math.max(1,w/60)){if(!opaque.some(r=>Math.hypot(x-r.x,y-r.y)<=r.diameter*r.size*23/48))holes++}
 return {holes,count:opaque.length}});
 assert.equal(coverage.holes,0,'reaction wall covers the viewport '+JSON.stringify(coverage));
 assert.ok(coverage.count<=Math.ceil(width/44)*Math.ceil(height/44)&&coverage.count>12,'adaptive reaction count');
 await p.screenshot({path:'qa/'+width+'-reaction-wall.png'});
 const b=await jump(.65);assert.ok(b.rail&&b.photo>0&&b.number===0,'photo appears alone after the rail disappears');
 const c=await jump(.98);assert.ok(c.rail&&c.photo>.95&&c.number>.95,'final payoff has no filmstrip');
 await p.locator('#breakthrough-photo').evaluate(e=>e.decode());
 assert.ok(await p.evaluate(()=>{const a=q('.breakthrough-photo').getBoundingClientRect(),b=q('.breakthrough-result').getBoundingClientRect(),c=q('.breakthrough-caption').getBoundingClientRect(),d=q('.story-inner').getBoundingClientRect();return a.bottom<=b.top+1&&b.bottom<=c.top+1&&c.bottom<=d.bottom+1&&getComputedStyle(breakthroughPhoto).objectFit==='contain'}));
 await p.screenshot({path:'qa/'+width+'-breakthrough.png'});
 await p.evaluate(()=>go(15,.85,'auto'));await p.waitForTimeout(100);
 assert.ok(await p.evaluate(()=>flowCanvas.dataset.chapter==='commission'&&storyRail.hidden&&commissionPhotos.every(img=>Number(img.parentElement.style.opacity)>.99)),'first commissions reveal without restoring filmstrip');
 assert.ok(await p.evaluate(()=>{const a=q('.commission-text').getBoundingClientRect(),b=q('.commission-gallery').getBoundingClientRect(),r=q('.story-inner').getBoundingClientRect();return (a.right<=b.left+1||a.bottom<=b.top+1)&&b.bottom<=r.bottom+1}));
 assert.ok(await p.evaluate(async()=>{
  await Promise.all(commissionPhotos.map(img=>img.decode()));
  const hero=commissionPhotos[0],r=hero.getBoundingClientRect(),figure=hero.parentElement.getBoundingClientRect(),caption=hero.parentElement.querySelector('figcaption').getBoundingClientRect();
  const others=commissionPhotos.slice(1).map(img=>img.parentElement.getBoundingClientRect()),gallery=q('.commission-gallery').getBoundingClientRect();
  const scale=Math.min(r.width/hero.naturalWidth,r.height/hero.naturalHeight),paintedHeight=hero.naturalHeight*scale;
  return (innerWidth<=760?figure.width>=Math.max(...others.map(b=>b.width))-.5:figure.width>=Math.max(...others.map(b=>b.width))*1.55)&&getComputedStyle(hero).objectFit==='contain'&&r.left>=gallery.left-1&&r.right<=gallery.right+1&&r.top>=gallery.top-1&&caption.bottom<=gallery.bottom+1&&caption.top-(r.top+(r.height+paintedHeight)/2)<=12;
 }),'first commission has a dominant uncropped hero and adjacent caption');
 if(width>760){
  const grid=await p.evaluate(()=>{
   const frames=commissionPhotos.map(img=>{
    const r=img.getBoundingClientRect(),s=Math.min(r.width/img.naturalWidth,r.height/img.naturalHeight),w=img.naturalWidth*s,h=img.naturalHeight*s;
    return {top:r.top+(r.height-h)/2,bottom:r.top+(r.height+h)/2,left:r.left+(r.width-w)/2,right:r.left+(r.width+w)/2};
   });
   const [hero,a,b,c,d]=frames;
   return {top:Math.max(Math.abs(hero.top-a.top),Math.abs(hero.top-b.top)),bottom:Math.max(Math.abs(hero.bottom-c.bottom),Math.abs(hero.bottom-d.bottom)),rowGap:Math.max(c.top-a.bottom,d.top-b.bottom),separate:frames.every((r,i)=>frames.every((s,j)=>i===j||r.right<=s.left+1||s.right<=r.left+1||r.bottom<=s.top+1||s.bottom<=r.top+1))};
  });
  assert.ok(grid.top<=2&&grid.bottom<=2&&grid.rowGap<=14&&grid.separate,'desktop commission photos align without cropping or large empty gaps '+JSON.stringify(grid));
 }
 await p.screenshot({path:'qa/'+width+'-commissions.png'});
 await p.evaluate(()=>go(19,.24,'auto'));await p.waitForTimeout(100);
 await p.locator('#travel-0-0').evaluate(e=>e.decode());
 assert.ok(await p.evaluate(async()=>{const im=new Image();im.src='assets/media/story-portrait-8115.webp';await im.decode();return im.naturalWidth===2560&&im.naturalHeight===3840}),'high-resolution portrait source generated from original');
 assert.ok(await p.evaluate(()=>{const img=q('#travel-0-0'),r=img.getBoundingClientRect(),box=q('.story-inner').getBoundingClientRect();return travelLayer.dataset.beat==='0'&&img.dataset.photoId==='story-portrait-8115'&&img.naturalWidth>0&&getComputedStyle(img).objectFit==='cover'&&getComputedStyle(q('#travel-panel-0 .travel-detail')).display==='none'&&Math.abs(r.height-box.height)<2&&Math.abs(r.width-box.width)<2}),'opening portrait fills the entire photographic canvas');
 assert.ok(await p.evaluate(()=>{const a=q('.travel-line-one').getBoundingClientRect(),b=q('.travel-line-two').getBoundingClientRect(),r=q('.story-inner').getBoundingClientRect();return a.bottom<b.top&&a.top>=r.top&&b.bottom<=r.bottom&&getComputedStyle(travelTitle).mixBlendMode==='normal'&&getComputedStyle(travelTitle).color==='rgb(255, 255, 255)'}),'two independent title lines frame the portrait');
 await p.screenshot({path:'qa/'+width+'-travel-portrait.png'});
 const portraitPosition=async part=>{await p.evaluate(part=>go(19,part,'auto'),part);await p.waitForTimeout(100);return p.evaluate(()=>getComputedStyle(q('#travel-0-0')).objectPosition)};
 const panStart=await portraitPosition(.09),panEnd=await portraitPosition(.26);
 assert.notEqual(panStart,panEnd,'portrait crop pans with scroll');
 assert.equal(await portraitPosition(.09),panStart,'portrait pan reverses with scroll');
 assert.equal(await p.locator('#travel-copy').textContent(),'W podróży mogę zwolnić, obserwować i fotografować to, co zwróciło moją uwagę.');
 await p.evaluate(()=>go(19,1/3,'auto'));await p.waitForTimeout(100);
 assert.ok(await p.evaluate(()=>{const a=Number(travelPanels[0].style.opacity),b=Number(travelPanels[1].style.opacity),r=travelPanels[0].getBoundingClientRect(),s=travelPanels[1].getBoundingClientRect();return a>.35&&a<.65&&b>.35&&b<.65&&Math.abs(r.width-s.width)<1&&Math.abs(r.height-s.height)<1}),'both independent compositions overlap smoothly at first transition');
 await p.screenshot({path:'qa/'+width+'-travel-transition.png'});
 await p.evaluate(()=>go(19,.85,'auto'));await p.waitForTimeout(100);
 assert.ok(await p.evaluate(()=>flowCanvas.dataset.chapter==='travel'&&travelLayer.dataset.beat==='2'&&storyRail.hidden&&getComputedStyle(flowCanvas).backgroundColor==='rgb(235, 236, 225)'),'bright travel composition');
 assert.ok(await p.evaluate(()=>{const a=q('#travel-panel-2 .travel-text').getBoundingClientRect(),b=q('#travel-panel-2 .travel-main').getBoundingClientRect(),r=q('.story-inner').getBoundingClientRect();return (a.right<=b.left+1||b.right<=a.left+1||a.bottom<=b.top+1)&&b.bottom<=r.bottom+1}));
 await p.screenshot({path:'qa/'+width+'-travel.png'});
 await p.evaluate(()=>go(16,.25,'auto'));await p.waitForTimeout(100);
 const flightA=await p.evaluate(()=>flightPlane.getBoundingClientRect().left);
 await p.evaluate(()=>go(16,.55,'auto'));await p.waitForTimeout(100);
 assert.ok(await p.evaluate(x=>flowCanvas.dataset.chapter==='flight'&&flightPlane.getBoundingClientRect().left>x&&flightFrames.length===8&&flightFrames.length===flightPhotoIds.length,flightA),'airplane flies right with scroll');
 assert.ok(await p.evaluate(()=>{const a=flightArc(0,1000,700),b=flightArc(.5,1000,700),c=flightArc(1,1000,700);return a.x<b.x&&b.x<c.x&&b.y<a.y&&b.y<c.y&&a.angle<0&&c.angle>0&&q('#flight-trail-path').getAttribute('d').includes('L')}),'elliptical flight arc and matching trail');
 await p.screenshot({path:'qa/'+width+'-flight.png'});
 assert.deepEqual(await p.locator('.flight-cloud img').evaluateAll(nodes=>nodes.map(i=>i.dataset.photoId)),['travel-new-01','travel-new-02','travel-new-03','travel-new-04','travel-new-05','travel-new-07','travel-new-08','travel-new-06'],'all eight supplied travel images are used exclusively in the flight');
 const centers=await p.evaluate(()=>flightGeometry(stage.clientWidth).centers);
 for(const [i,center] of centers.entries()){
  await p.evaluate(center=>go(16,center*flightDuration/timing[16],'auto'),center);await p.waitForTimeout(70);
  const frame=p.locator('.flight-cloud').nth(i);
  await frame.locator('img').evaluate(e=>e.decode());
  assert.ok(await frame.locator('img').evaluate(e=>{const r=e.getBoundingClientRect();return e.naturalWidth>0&&getComputedStyle(e).objectFit==='contain'&&Math.abs((r.width/r.height)/(e.naturalWidth/e.naturalHeight)-1)<.025}),'original aspect ratio preserved for flight photo '+i);
  await p.screenshot({path:'qa/'+width+'-flight-photo-'+i+'.png'});
  assert.ok(await frame.evaluate(e=>{const r=e.getBoundingClientRect();return Number(getComputedStyle(e).opacity)>.85&&r.right<=innerWidth+2&&r.left>=-2&&Math.abs((r.left+r.right)/2-innerWidth/2)<3}),'cloud photo '+i+' visibly passes through the frame');
  assert.ok(await frame.evaluate(e=>{const r=e.getBoundingClientRect();return parseFloat(e.style.getPropertyValue('--cloud-zoom'))>=.94&&r.width>innerWidth*.45}),'large photograph scales during flight');
 }

 for(const edge of [0.045,.955]){await p.evaluate(edge=>go(16,edge*flightDuration/timing[16],'auto'),edge);await p.waitForTimeout(70);assert.ok(await p.evaluate(edge=>{const frame=flightFrames[edge<.5?0:flightFrames.length-1],r=frame.querySelector('img').getBoundingClientRect(),v=flightLayer.getBoundingClientRect();return Number(getComputedStyle(frame).opacity)>.95&&Number(getComputedStyle(flightLayer).opacity)>.95&&r.left>=v.left-1&&r.right<=v.right+1&&r.top>=v.top-1&&r.bottom<=v.bottom+1&&Math.abs((r.left+r.right)/2-v.width/2-v.left)<3},edge),'end photograph holds fully visible');}
 await p.evaluate(()=>go(16,.97,'auto'));await p.waitForTimeout(100);
 assert.ok(await p.evaluate(()=>flowCanvas.dataset.chapter==='pause'&&flightLayer.hidden&&!pauseLayer.hidden&&Number(pauseLayer.style.opacity)>.99),'quiet pause follows flight');
 for(const [i,part] of [[0,.18],[1,.5],[2,.88]]){
  await p.evaluate(part=>go(16,(flightDuration+pauseDuration*part)/timing[16],'auto'),part);await p.waitForTimeout(100);
  assert.ok(await p.evaluate(i=>pauseLayer.dataset.beat===String(i)&&Number(pauseBeats[i].style.opacity)>.95&&pauseBeats.filter(e=>Number(e.style.opacity)>.95).length===1,i),'pause narrative beat '+i);
  await p.screenshot({path:'qa/'+width+'-pause-beat-'+i+'.png'});
 }
 assert.equal(await p.locator('.pause-face').textContent(),':(');
 assert.ok(!(await p.locator('#pause-composition').textContent()).match(/studiach|3 lata|trzy lata/));
 await p.screenshot({path:'qa/'+width+'-pause.png'});
 await p.evaluate(()=>go(17,.045*professionalDuration/timing[17],'auto'));await p.waitForTimeout(100);
 assert.ok(await p.evaluate(()=>flowCanvas.dataset.chapter==='professional'&&professionalLayer.dataset.phase==='title'&&pauseLayer.hidden),'professional title follows third punch');
 assert.ok(!(await p.locator('#pause-composition').textContent()).toLowerCase().includes('zawodowo'),'single payoff word appears only on its own title card');
 assert.ok(await p.evaluate(()=>getComputedStyle(professionalTitle).backgroundColor==='rgb(37, 61, 54)'&&getComputedStyle(professionalTitle).color==='rgb(232, 233, 223)'),'inverted professional title palette');
 assert.ok(await p.evaluate(()=>{const stack=q('.professional-type-stack'),title=stack.querySelector('h2'),r=title.getBoundingClientRect(),box=professionalTitle.getBoundingClientRect(),echoes=[...stack.querySelectorAll('.professional-type-echo')];return title.textContent==='ZAWODOWO.'&&echoes.length===4&&echoes.every(e=>e.getAttribute('aria-hidden')==='true'&&getComputedStyle(e).clipPath.startsWith('inset(')&&Number(getComputedStyle(e).opacity)>.95)&&r.left>=box.left&&r.right<=box.right&&echoes.every(e=>{const b=e.getBoundingClientRect();return b.top>=box.top&&b.bottom<=box.bottom})}),'layered professional typography preserves a readable main word and fits screen');
 const photoCount=await p.evaluate(()=>professionalPhotoIds.length);
 assert.equal(photoCount,12);assert.ok(await p.evaluate(()=>!professionalPhotoIds.includes('professional-10')&&privatePhotoIds.has('foto-koncert-06-11-29')),'only requested concert frame removed; restored portrait is private');
 for(let i=0;i<photoCount;i++){
  const part=.105+.755*(i+.5)/photoCount;
  await p.evaluate(part=>go(17,part*professionalDuration/timing[17],'auto'),part);await p.waitForTimeout(70);
  assert.equal(await p.evaluate(()=>professionalLayer.dataset.panel),String(i));
  const images=p.locator('.professional-panel').nth(i).locator('img');
  assert.equal(await images.count(),1);
  assert.ok(await images.evaluate(async img=>{
   await img.decode();const r=img.getBoundingClientRect(),f=img.parentElement.getBoundingClientRect(),v=q('#stage').getBoundingClientRect(),s=getComputedStyle(img);
   const scale=Math.min(r.width/img.naturalWidth,r.height/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale,x=r.x+(r.width-w)/2,y=r.y+(r.height-h)/2;
   return img.naturalWidth>0&&s.objectFit==='contain'&&s.transform==='none'&&w>0&&h>0&&r.left>=f.left-1&&r.right<=f.right+1&&r.top>=f.top-1&&r.bottom<=f.bottom+1&&x>=v.left-1&&y>=v.top-1&&x+w<=v.right+1&&y+h<=v.bottom+1;
  }),'entire painted professional photo is inside the viewport '+i);
  assert.equal(await p.locator('.professional-panel').evaluateAll(nodes=>nodes.filter(n=>getComputedStyle(n).visibility==='visible').length),1,'no collage');
  if([0,1,4,8,12].includes(i))await p.screenshot({path:'qa/'+width+'-professional-'+i+'.png'});
 }
 assert.equal(await p.locator('.professional-frame').count(),photoCount);
 await p.evaluate(()=>go(17,.97*professionalDuration/timing[17],'auto'));await p.waitForTimeout(100);
 assert.ok(await p.evaluate(()=>professionalLayer.dataset.phase==='finale'&&Number(professionalFinale.style.opacity)>.99&&professionalFinale.querySelector('img').getAttribute('src').endsWith('foto-koncert-06-11-29.webp')),'restored portrait transitions to film');
 assert.ok(await p.evaluate(()=>{const h=professionalFinale.querySelector('h2').getBoundingClientRect(),im=professionalFinale.querySelector('img'),r=im.getBoundingClientRect(),landscape=innerWidth>innerHeight;return getComputedStyle(im).transform==='none'&&getComputedStyle(im).objectFit==='contain'&&(landscape?h.right<=r.left+1:h.bottom<=r.top+1)}),'original concert portrait faces the text from the right on landscape screens');
 await p.screenshot({path:'qa/'+width+'-professional-finale.png'});
 await p.evaluate(()=>go(17,(professionalDuration+storyVideoDuration*.7)/timing[17],'auto'));
 await p.waitForFunction(()=>professionalLayer.dataset.phase==='video');
 assert.ok(await p.evaluate(async()=>{
  const v=cinemaMaster,box=storyVideoLayer.getBoundingClientRect(),r=v.getBoundingClientRect(),im=new Image();im.src=v.poster;await im.decode();
  const variant=cinemaVariant(),mobile=variant==='mobile',wide=variant==='wide';
  return storyVideoLayer.querySelectorAll('video').length===1&&storyVideoLayer.querySelectorAll('canvas').length===0&&getComputedStyle(v).objectFit===(wide?'cover':'contain')&&r.left>=box.left-1&&r.right<=box.right+1&&r.top>=box.top-1&&r.bottom<=box.bottom+1&&im.naturalWidth===(mobile?720:wide?2560:1920)&&im.naturalHeight===(mobile?1280:1080)&&storyVideoLayer.dataset.variant===variant&&(!reduced.matches?v.getAttribute('src').includes('cinema-master-'):!v.hasAttribute('src'));
 }),'one offline master, no live rendering, correct orientation and complete frame');
 if(!await p.evaluate(()=>reduced.matches)){
  await p.waitForFunction(()=>cinemaMaster.readyState>=2&&cinemaMaster.currentTime>.1,undefined,{timeout:30000});
  const first=await p.evaluate(()=>({time:cinemaMaster.currentTime,quality:cinemaMaster.getVideoPlaybackQuality()}));
  await p.waitForFunction(t=>cinemaMaster.currentTime>t+.2,first.time);
  assert.ok(await p.evaluate(()=>{const v=cinemaMaster,variant=cinemaVariant(),mobile=variant==='mobile';return !v.paused&&v.videoWidth===(mobile?720:variant==='wide'?2560:1920)&&v.videoHeight===(mobile?1280:1080)&&Math.abs(v.duration-6)<.1}),'single synchronized master is playing at the expected resolution');
  const diag=await p.evaluate(()=>{const q=cinemaMaster.getVideoPlaybackQuality();return {frames:q.totalVideoFrames,dropped:q.droppedVideoFrames,time:cinemaMaster.currentTime}});
  console.log('Cinema master playback',width,JSON.stringify(diag));
 }
 await p.screenshot({path:'qa/'+width+'-story-video-one-screen.png'});
 await p.evaluate(()=>go(17,(professionalDuration+storyVideoDuration+storyEndingDuration*.78)/timing[17],'auto'));
 await p.waitForFunction(()=>professionalLayer.dataset.phase==='ending'&&!storyEnding.hidden&&!storyEnding.inert&&Number(storyEnding.style.opacity)>.99);
 assert.ok(await p.evaluate(()=>{const box=storyEnding.getBoundingClientRect(),r=q('#story-ending-title').getBoundingClientRect(),c=q('.story-ending-contact').getBoundingClientRect();return r.left>=box.left&&r.right<=box.right&&r.top>=box.top&&c.bottom<=box.bottom&&storyVideoLayer.hidden&&!cinemaMasterActive&&cinemaMaster.paused&&!cinemaMaster.hasAttribute('src')}),'one readable final screen and all films unloaded');
 assert.ok(await p.evaluate(async()=>{const img=q('.story-ending-portrait img');await img.decode();const r=img.getBoundingClientRect(),box=storyEnding.getBoundingClientRect(),copy=q('#story-ending-title').getBoundingClientRect(),style=getComputedStyle(img);return img.naturalWidth===2048&&img.naturalHeight===1939&&style.objectFit==='contain'&&r.left>=box.left-1&&r.right<=box.right+1&&r.top>=box.top-1&&r.bottom<=box.bottom+1&&(innerWidth>innerHeight?r.right<=copy.left+1:r.bottom<=copy.top+1)&&style.transform==='none'&&getComputedStyle(q('.story-ending-backdrop')).backgroundImage.includes('story-ending-portrait.webp')}),'author portrait and closing copy are fully visible without overlap');
 assert.equal(await p.locator('.story-ending-contact').getAttribute('href'),'mailto:michalnicki02@gmail.com');
 await p.screenshot({path:'qa/'+width+'-story-ending.png'});
 await p.evaluate(()=>go(14,.8,'auto'));await p.waitForTimeout(100);assert.ok(await p.evaluate(()=>!storyRail.hidden&&breakthroughLayer.hidden),'reverse scroll restores the original rail');assert.ok(await p.evaluate(()=>storyVideoLayer.hidden&&!cinemaMasterActive&&cinemaMaster.paused&&!cinemaMaster.hasAttribute('src')),'film unloads on reverse scroll');
 await p.close();
}
// Traverse the real scroll timeline instead of relying exclusively on scene jumps.
for(const [width,height] of [[320,568],[390,844],[1440,900]]){
 const pathPage=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference'});
 await pathPage.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});
 const expected=[0,18,1,2,3,4,5,6,7,8,9,10,11,12,13,14,20,15,19,16,17];
 const positions=await pathPage.evaluate(()=>storyOrder.map(i=>({i,y:Math.round((starts[i]+timing[i]*.32)/total*(journey.offsetHeight-stage.clientHeight)),chapter:chapters[i]})));
 assert.deepEqual(positions.map(x=>x.i),expected);
 for(const direction of [positions,[...positions].reverse()]){
  for(const point of direction){
   await pathPage.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),point.y);
   await pathPage.waitForFunction(i=>document.querySelector('#stage').dataset.scene===String(i),point.i);
   await pathPage.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const state=await pathPage.evaluate(()=>({visible:[...document.querySelectorAll('#scenes > .scene')].filter(s=>getComputedStyle(s).visibility==='visible'&&Number(getComputedStyle(s).opacity)>.01).map(s=>Number(s.dataset.scene)),nav:Number(document.querySelector('#chapter-nav [aria-current="step"]').dataset.nav)}));
   assert.deepEqual(state.visible,[12,13,20,16,14,17,15,19].includes(point.i)?[]:[point.i],'only the intended business scene or continuous canvas is visible');
   assert.equal(state.nav,point.chapter,'navigation matches actual scene');
  }
 }
 for(const k of [5,7]){
  await pathPage.evaluate(i=>go(i,.12,'auto'),k);
  await pathPage.waitForFunction(i=>document.querySelector('#stage').dataset.scene===String(i),k);
  const panel=pathPage.locator('section[data-scene="'+k+'"]');
  const cards=panel.locator('.editorial-card:not([hidden]) img');
  if(k===5||k===7||k===13)assert.ok(await cards.count()>=3,'at least four real photographs in selected editorial compositions');if(k>=13){const ids=await panel.evaluate(s=>[s.querySelector('.personal-photo').getAttribute('src').split('/').pop().replace('.webp',''),...[...s.querySelectorAll('.editorial-card:not([hidden])')].map(e=>e.dataset.photoId)]);assert.equal(new Set(ids).size,ids.length,'no repeated frame within a beat')}
  for(const img of await cards.all()){await img.evaluate(e=>e.decode());assert.ok(await img.evaluate(e=>{const r=e.getBoundingClientRect();return e.naturalWidth>0&&r.width>15&&r.height>12&&r.left>=-2&&r.right<=innerWidth+2&&r.top>=0&&r.bottom<=innerHeight+2}),'supplementary photos decoded and inside viewport')}
  if(k>=13&&width<=760){
   const b=await panel.locator('.personal-copy').evaluate(e=>{const r=e.getBoundingClientRect(),p=e.querySelector('p:not(.eyebrow)'),rail=document.querySelector('#chapter-nav').getBoundingClientRect();return {top:r.top,bottom:r.bottom,rail:rail.top,font:parseFloat(getComputedStyle(p).fontSize)}});
   assert.ok(b.top>=53&&b.bottom<=b.rail+1&&b.font>=(width>=390?12:10.5),'mobile narrative readable and outside navigation '+JSON.stringify(b));
  }
  await pathPage.screenshot({path:'qa/'+width+'-editorial-'+k+'.png'});
 }
 // Each gallery composition must render exactly the images of one thematic series.
 for(const k of [5,7]){
  const series=await pathPage.evaluate(k=>photoSeries[k].map(s=>({title:s.title,ids:s.photos.map(p=>p.id)})),k);
  for(let i=0;i<series.length;i++){
   await pathPage.evaluate(([k,i])=>go(k,((i+.5)/photoSeries[k].length)*hold(k),'auto'),[k,i]);
   await pathPage.waitForFunction(([k,title])=>document.querySelector('#stage').dataset.scene===String(k)&&document.querySelector('section[data-scene="'+k+'"]').dataset.series===title,[k,series[i].title]);
   const actual=await pathPage.locator('section[data-scene="'+k+'"]').evaluate(s=>[s.querySelector('.full-photo').getAttribute('src').split('/').pop().replace('.webp',''),...[...s.querySelectorAll('.editorial-card:not([hidden])')].map(e=>e.dataset.photoId)]);
   assert.deepEqual(actual,series[i].ids,'one thematic series per composition');
   if(width<=760){
    await pathPage.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const check=await pathPage.locator('section[data-scene="'+k+'"]').evaluate(async s=>{
     const photos=[s.querySelector('.full-photo'),...s.querySelectorAll('.editorial-card:not([hidden]) img')];await Promise.all(photos.map(i=>i.decode()));
     const rects=photos.map(i=>i.getBoundingClientRect()),toolbar=s.querySelector('.photo-toolbar').getBoundingClientRect(),header=q('.header').getBoundingClientRect();
     return {minWidth:Math.min(...rects.map(r=>r.width)),allInside:rects.every(r=>r.width>0&&r.height>0&&r.left>=-1&&r.right<=innerWidth+1&&r.top>=header.bottom-1&&r.bottom<=toolbar.top+1),separate:rects.every((r,i)=>rects.every((b,j)=>i===j||r.right<=b.left+1||b.right<=r.left+1||r.bottom<=b.top+1||b.bottom<=r.top+1)),contain:photos.every(i=>getComputedStyle(i).objectFit==='contain')};
    });
    assert.ok(check.allInside&&check.separate&&check.contain&&check.minWidth>=40,'mobile gallery uses readable, uncropped, non-overlapping photographs '+JSON.stringify({width,series:series[i].title,...check}));
    await pathPage.screenshot({path:'qa/'+width+'-mobile-gallery-'+k+'-'+i+'.png'});
   }
  }
 }
 assert.ok(await pathPage.evaluate(()=>timing[3]*hold(3)>=4.1&&timing[9]===4.0&&caseWeights[4]<1),'longer print and shorter campaign sequences');
 await pathPage.evaluate(()=>go(2,.12,'auto'));await pathPage.waitForFunction(()=>document.querySelector('#stage').dataset.scene==='2');assert.ok(await pathPage.locator('#reel-image').evaluate(e=>Math.abs(e.clientWidth/e.clientHeight-9/16)<.008&&getComputedStyle(e).objectFit==='cover'),'reel mockup is exactly 9:16');
 await pathPage.evaluate(()=>go(18,.60,'auto'));await pathPage.waitForFunction(()=>document.querySelector('#stage').dataset.scene==='18');assert.ok(await pathPage.locator('.results-hook').evaluate(s=>{const r=s.querySelector('.hook-outro').getBoundingClientRect(),rail=document.querySelector('#chapter-nav').getBoundingClientRect();return r.bottom<=rail.top+2}),'results hook fits above navigation');assert.equal(await pathPage.locator('[data-hook-value="94"]').textContent(),'94');

 // Only approved story chapters are published. Verify the actual scroll states.
 assert.ok(await pathPage.evaluate(()=>starts[11]<starts[12]&&storyOrder.at(-1)===17));
 for(const [scene,parts] of [[12,[.08,.48,.9]],[13,[.15,.45,.9]]]){
  for(const p of parts){
   await pathPage.evaluate(([s,p])=>go(s,p,'auto'),[scene,p]);
   await pathPage.waitForFunction(s=>flowCanvas.dataset.chapter===(s===12?'origin':'friends'),scene);
   await pathPage.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const status=await pathPage.evaluate(()=>{const e=q('.story-inner'),rect=e.getBoundingClientRect(),origin=flowCanvas.dataset.chapter==='origin',caption=q(origin?'.origin-caption':'.friends-copy').getBoundingClientRect();return {bounds:rect.toJSON(),caption:caption.toJSON(),photos:[...q(origin?'#origin-composition':'#friends-composition').querySelectorAll('img')].map(i=>i.dataset.photoId),font:parseFloat(getComputedStyle(q(origin?'.origin-caption':'.friends-copy')).fontSize)}});
   assert.ok(status.caption.bottom<=status.bounds.bottom+2&&status.caption.left>=0&&status.caption.right<=width+2&&status.font>=13,'story copy fits '+JSON.stringify(status));
   assert.ok(status.photos.every(id=>!['story-breakthrough','story-11','story-20'].includes(id)),'no future chapter photography');
   await pathPage.screenshot({path:'qa/'+width+'-approved-'+scene+'-'+Math.round(p*100)+'.png'});
  }
 }
 await pathPage.evaluate(async()=>{await Promise.all([originPhoto,friendsHero,...railPhotos,...stripPhotos].map(i=>i.decode()))});assert.ok(await pathPage.evaluate(()=>friendsHero.dataset.photoId==='story-01'&&[...railPhotos,...stripPhotos].length===13&&[...railPhotos,...stripPhotos].every(i=>i.dataset.photoId.startsWith('friends-new-'))),'umbrella unchanged and all thirteen replacement friends photographs present');assert.ok(await pathPage.evaluate(()=>businessPhotos.every(p=>!privatePhotoIds.has(p.id))&&[...portraits,...landscapes,...Object.values(photoSeries).flatMap(groups=>groups.flatMap(g=>g.photos))].every(p=>!privatePhotoIds.has(p.id))),'private and business photography are exclusive');assert.ok(await pathPage.evaluate(()=>[originPhoto,friendsHero,...railPhotos,...stripPhotos].every(i=>getComputedStyle(i).objectFit==='contain')),'preserve complete photo compositions');assert.ok(await pathPage.evaluate(()=>stripPhotos.every(i=>['borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth'].every(k=>parseFloat(getComputedStyle(i)[k])===0))),'friends prints have no artificial outlines');assert.ok(await pathPage.evaluate(()=>{const ids=[friendsHero,...railPhotos,...stripPhotos].map(i=>i.dataset.photoId);return new Set(ids).size===ids.length}),'no duplicated pictures in chapter 02');
 if(width>=1440){
  await pathPage.evaluate(()=>go(13,.55,'auto'));
  await pathPage.waitForFunction(()=>flowCanvas.dataset.chapter==='friends');
  await pathPage.evaluate(()=>document.fonts.ready);
  const editorial=await pathPage.evaluate(()=>{
   const image=friendsHero.getBoundingClientRect(),line=q('.friends-heading em').getBoundingClientRect(),first=q('.friends-heading span').getBoundingClientRect(),body=q('.friends-copy').getBoundingClientRect(),foreground=friendsForeground.getBoundingClientRect();
   const overlap=r=>Math.max(0,Math.min(r.right,image.right)-Math.max(r.left,image.left))*Math.max(0,Math.min(r.bottom,image.bottom)-Math.max(r.top,image.top));
   return {redOverlap:overlap(line),firstOverlap:overlap(first),imageArea:image.width*image.height,redRight:line.right,photoLeft:image.left,bodyTop:body.top,titleBottom:line.bottom,mask:getComputedStyle(friendsForeground).clipPath,maskAligned:Math.abs(image.left-foreground.left)<1&&Math.abs(image.top-foreground.top)<1&&Math.abs(image.width-foreground.width)<1,chrome:getComputedStyle(flowCanvas).backgroundColor,stageBg:getComputedStyle(stage).backgroundColor,nav:getComputedStyle(q('.header')).backgroundColor,footer:getComputedStyle(q('.rail')).backgroundColor};
  });
  assert.ok(editorial.redOverlap>editorial.imageArea*.08&&editorial.firstOverlap>editorial.imageArea*.025,'both text lines actually cross photograph '+JSON.stringify(editorial));
  assert.ok(editorial.mask!=='none'&&editorial.maskAligned,'foreground matches original photograph '+JSON.stringify(editorial));
  assert.ok(editorial.titleBottom<=editorial.bodyTop+2,'headline and reading copy do not collide '+JSON.stringify(editorial));
  assert.ok(editorial.chrome==='rgb(20, 33, 32)'&&editorial.stageBg===editorial.chrome&&editorial.nav==='rgba(0, 0, 0, 0)'&&editorial.footer==='rgba(0, 0, 0, 0)','no blue navigation bands '+JSON.stringify(editorial));
  const cards=await pathPage.evaluate(()=>{
   const scene=friendsLayer.getBoundingClientRect(),strip=friendsStrip.getBoundingClientRect();
   return {height:scene.height,stripHeight:strip.height,frames:stripPhotos.map(img=>{const r=img.getBoundingClientRect();return {height:r.height,top:r.top-scene.top,bottom:r.bottom-scene.top,left:r.left-scene.left,right:r.right-scene.left,visible:Number(getComputedStyle(img).opacity)>.95}}),width:scene.width};
  });
  assert.ok(cards.stripHeight>=cards.height*.99&&cards.frames.length===5&&cards.frames.every(r=>r.visible&&r.height>cards.height*.20&&r.top>cards.height*.53&&r.bottom<=cards.height+2&&r.left>=0&&r.right<=cards.width+2),'full-size photographs occupy the bottom of the composition '+JSON.stringify(cards));
  await pathPage.screenshot({path:'qa/'+width+'-friends-actual-layered.png'});
 }
 for(const [part,selector] of [[.12,'.organic-view'],[.48,'.social-results'],[.70,'.performance-view']]){
  await pathPage.evaluate(p=>go(8,p,'auto'),part);
  await pathPage.waitForFunction(s=>{const e=document.querySelector(s);return e.getAttribute('aria-hidden')==='false'&&getComputedStyle(e).visibility==='visible'},selector);
  assert.equal(await pathPage.locator('.market-visual > div[aria-hidden="false"]').count(),1,'one marketing panel active');
 }
 await pathPage.close();
 console.log('PASS full forward/reverse chapter sequence '+width+'x'+height);
}
// Mobile reverse-scroll regression: sampled real scroll positions, viewport-chrome
// events and actual viewport size changes, rather than only jumping to scene centers.
{
 const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'no-preference'});
 await phone.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});
 await phone.evaluate(()=>go(7,.85,'auto'));
 await phone.waitForFunction(()=>scrollGeometry&&timeline()>starts[7]);
 const start=await phone.evaluate(()=>({y:scrollY,t:timeline(),range:scrollGeometry.range,height:journey.offsetHeight}));
 for(let i=0;i<20;i++){
  const y=Math.max(0,start.y-i*37);
  await phone.evaluate(v=>{window.scrollTo({top:v,behavior:'instant'});visualViewport.dispatchEvent(new Event('resize'));window.dispatchEvent(new Event('resize'))},y);
  await phone.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const q=await phone.evaluate(()=>({y:scrollY,t:timeline(),total,range:scrollGeometry.range,height:journey.offsetHeight,top:stage.getBoundingClientRect().top}));
  assert.ok(Math.abs(q.y-y)<2&&q.t<=start.t+.01&&Math.abs(q.t-(y/q.range)*q.total)<.05,'reverse scroll stays on requested position '+JSON.stringify(q));
  assert.equal(q.range,start.range,'viewport chrome event cannot change scroll range');assert.equal(q.height,start.height);assert.ok(Math.abs(q.top)<2,'stage remains pinned');
 }
 const before=await phone.evaluate(()=>timeline()/total);
 await phone.setViewportSize({width:390,height:760});
 await phone.waitForFunction(()=>scrollGeometry.height===stage.clientHeight);
 await phone.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const after=await phone.evaluate(()=>timeline()/total);
 assert.ok(Math.abs(before-after)<.002,'genuine resize preserves normalized progress '+before+' / '+after);
 await phone.setViewportSize({width:390,height:844});
 await phone.waitForFunction(()=>scrollGeometry.height===stage.clientHeight);
 await phone.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 assert.ok(Math.abs(await phone.evaluate(()=>timeline()/total)-before)<.002,'return resize preserves position');
 await phone.close();console.log('PASS mobile continuous reverse scroll and viewport changes');
}
const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'no-preference'});await p.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});for(const [scene,src,dst] of [[4,'#camera-image','#portrait-photo']]){await p.evaluate(i=>go(i,.85,'auto'),scene);await p.waitForFunction(()=>getComputedStyle(document.querySelector('.morph-layer')).visibility==='visible');assert.notEqual(await p.locator(src).evaluate(e=>e.src),await p.locator(dst).evaluate(e=>e.src));assert.equal(await p.locator('#morph-image').evaluate(e=>e.src),await p.locator(dst).evaluate(e=>e.src));assert.equal(await p.locator('.transition-bridge').evaluate(e=>getComputedStyle(e).visibility),'hidden');await p.screenshot({path:'qa/390-morph-'+scene+'.png'})}await p.evaluate(()=>go(6,.02,'auto'));await p.waitForTimeout(100);assert.ok(await p.evaluate(()=>albumSlots.filter(e=>getComputedStyle(e).visibility==='visible').length===2),'one print per page initially');
for(let i=0;i<await p.evaluate(()=>albumSlots.length-2);i++){const check=await p.evaluate(i=>{setAlbum(albumDeparture(i)-.001);const before=albumSlots.map(e=>e.dataset.top==='true');const start=albumSlots[i].getAttribute('src');setAlbum(albumDeparture(i)+.002);const after=albumSlots.map(e=>e.dataset.top==='true');const f=floats[i];return {before:before[i],after:after[i],next:i+2>=albumSlots.length||after[i+2],same:f.querySelector('img').getAttribute('src')===start,flight:getComputedStyle(f).visibility==='visible',left:after.filter((v,j)=>v&&j%2===0).length,right:after.filter((v,j)=>v&&j%2===1).length}},i);assert.ok(check.before&&!check.after&&check.next&&check.same&&check.flight&&check.left<=1&&check.right<=1,'stack departure '+i+' '+JSON.stringify(check))}
await p.evaluate(()=>setAlbum(1));assert.equal(await p.locator('.album-print:visible').count(),2);assert.ok(await p.evaluate(()=>albumSlots.slice(-2).every(e=>e.dataset.top==='true')),'last two prints stay until gallery crossfade');assert.equal(await p.locator('.floating-photo:visible').count(),0);
await p.evaluate(()=>go(6,.02,'auto'));await p.waitForTimeout(100);await p.screenshot({path:'qa/390-album-two-prints.png'});for(const [width,height] of [[390,844],[1440,900]]){const motion=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference'});await motion.route('https://drive.usercontent.google.com/**',route=>route.abort());await motion.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});const sample=async(i,p,selectors)=>{await motion.evaluate(([i,p])=>go(i,p,'auto'),[i,p]);await motion.waitForFunction(([i,p])=>{
  const scene=document.querySelector('section[data-scene="'+i+'"]');
  return stage.dataset.scene===String(i)&&Math.abs(Number(scene.style.getPropertyValue('--local'))-Math.min(p/hold(i),1))<.005;
 },[i,p]);await motion.waitForTimeout(100);return motion.evaluate(ss=>ss.map(s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),v=e.closest('.visual').getBoundingClientRect();return {transform:getComputedStyle(e).transform,rect:[r.left,r.top,r.right,r.bottom],area:[v.left,v.top,v.right,v.bottom],visible:r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&Number(getComputedStyle(e).opacity)>.01,inside:r.left>=v.left-2&&r.right<=v.right+2&&r.top>=v.top-2&&r.bottom<=v.bottom+2}}),selectors)};for(const [i,selectors] of [[1,['.tablet']],[2,['.phone','.rear','.side']],[3,['.billboard','.brochure','.flyer']]]){const a=await sample(i,.04,selectors),b=await sample(i,.36,selectors),c=await sample(i,.65,selectors);for(let n=0;n<selectors.length;n++){assert.ok([a[n],b[n],c[n]].every(x=>!x.visible||x.inside),'animated bounds '+width+' '+selectors[n]+' '+JSON.stringify([a[n],b[n],c[n]]));if(selectors[n]==='.rear'&&await motion.locator('.rear').evaluate(e=>e.hidden)){assert.ok([a[n],b[n],c[n]].every(x=>!x.visible),'extra preview is hidden when fewer than three unique reels exist')}else assert.notEqual(a[n].transform,c[n].transform,'scroll must animate '+selectors[n])}await motion.screenshot({path:'qa/'+width+'-motion-'+i+'.png'})}await sample(1,.1,['.tablet']);assert.ok((await motion.locator('#tablet-image').getAttribute('src')).includes('ola-poster'));await sample(1,.38,['.tablet']);assert.ok((await motion.locator('#tablet-image').getAttribute('src')).includes('HyZyh1e0Zxk'));await sample(1,.65,['.tablet']);assert.ok((await motion.locator('#tablet-image').getAttribute('src')).includes('CWLzjTXEm6M'));await sample(1,.38,['.tablet']);await motion.locator('#film-play').click();await sample(1,.1,['.tablet']);assert.ok((await motion.locator('#tablet-player iframe').getAttribute('src')).includes('HyZyh1e0Zxk'),'manual play survives intra-scene scroll');if(width===390){const measure=async(p)=>{await sample(2,p,['.phone']);return motion.evaluate(()=>({width:document.querySelector('.phone').getBoundingClientRect().width,copy:Number(getComputedStyle(document.querySelector('.reels .scene-copy')).opacity),view:document.querySelector('.reels-visual').clientHeight}))};const intro=await measure(.03),focus=await measure(.68);assert.ok(focus.width>intro.width*1.35,'mobile phone must grow materially');assert.ok(focus.copy<.05&&focus.view>intro.view,'copy yields actual viewport space');await motion.screenshot({path:'qa/390-v2-phone-focus.png'});for(const [part,selector] of [[.13,'.billboard'],[.36,'.brochure'],[.58,'.flyer']]){const x=await sample(3,part,[selector]);assert.ok(x[0].inside,'focused print stays inside');await motion.screenshot({path:'qa/390-v2-print-'+part+'.png'})}for(const [scene,items,end] of [[2,['.phone','.rear','.side'],.71],[3,['.billboard','.brochure','.flyer'],.67]]){for(let step=0;step<=20;step++){const part=end*step/20,frames=await sample(scene,part,items);for(let n=0;n<items.length;n++)assert.ok(!frames[n].visible||frames[n].inside,'continuous focus bounds '+items[n]+' at '+part+' '+JSON.stringify(frames[n]));}console.log('PASS continuous focus bounds scene '+scene)}await sample(8,.12,['.organic-view']);assert.equal(await motion.locator('.organic-view').getAttribute('aria-hidden'),'false');assert.equal(await motion.locator('.organic-feed [data-social-work]').count(),3);assert.equal(await motion.locator('.organic-feed .organic-play').count(),3);assert.equal(await motion.locator('.organic-feed video').count(),3);await motion.locator('.organic-feed [data-social-work="chojnice-info"]').click();assert.ok((await motion.locator('#media iframe').getAttribute('src')).includes('1LTjJFoWgWxR5CoUhnDkH358tF_rg2Q_E'));await motion.locator('#close-library').click();await motion.screenshot({path:'qa/390-v2-organic.png'});await sample(8,.48,['.social-results']);assert.equal(await motion.locator('.social-results').getAttribute('aria-hidden'),'false');assert.equal((await motion.locator('.social-total strong').textContent()).replace(/\s/g,''),'1499676');assert.equal(await motion.locator('.social-kpis>div').count(),6);await motion.screenshot({path:'qa/390-social-results.png'})}await motion.route('https://www.appsheet.com/**',route=>route.fulfill({status:200,contentType:'text/html',body:'<html><body>AppSheet embed test fixture</body></html>'}));await sample(10,.12,['.tech-visual']);const pulseStart=await motion.locator('.pipeline-pulse').getAttribute(width===390?'cy':'cx');await sample(10,.44,['.tech-visual']);const pulseEnd=await motion.locator('.pipeline-pulse').getAttribute(width===390?'cy':'cx');assert.ok(Number(pulseEnd)>Number(pulseStart),'pipeline impulse moves');assert.ok(await motion.locator('.pipeline-node').last().evaluate(e=>e.dataset.state==='active'));await motion.screenshot({path:'qa/'+width+'-pipeline.png'});await sample(10,.65,['.tech-visual']);assert.ok(await motion.locator('.tech-showcase').evaluate(e=>!e.inert));assert.ok(await motion.locator('[data-tech="reservation"]').isVisible());await motion.waitForFunction(()=>document.querySelector('.app-window').dataset.state==='loaded');assert.equal(await motion.locator('#app-inline').getAttribute('src'),'https://www.appsheet.com/start/17ad4fc1-279b-428d-a4f6-f80031412a59');assert.equal(await motion.locator('[data-tech="agents"]').count(),0);assert.ok(await motion.locator('#app-inline').evaluate(e=>{const r=e.getBoundingClientRect(),phone=e.closest('.app-window').getBoundingClientRect();return r.height>150&&r.width>150&&r.top>=0&&r.bottom<=innerHeight+1&&(innerWidth<=760?phone.height>=phone.width*.95&&r.height>r.width*.8:Math.abs(phone.width/phone.height-1.5)<.1)&&phone.width<=1100&&phone.left>=0&&phone.right<=innerWidth+1}),'responsive app: tall mobile viewport and landscape desktop');const appScrollY=await motion.evaluate(()=>scrollY);const surface=motion.locator('.app-activate-surface');assert.ok(await surface.evaluate(e=>{const r=e.getBoundingClientRect(),b=e.parentElement.getBoundingClientRect();return Math.abs(r.width-b.width)<1&&Math.abs(r.height-b.height)<1}),'whole application area activates interaction');await surface.click();assert.equal(await motion.locator('.app-window').getAttribute('data-interactive'),'true');assert.ok(!(await surface.isVisible()));assert.equal(await motion.locator('#app-inline').evaluate(e=>getComputedStyle(e).pointerEvents),'auto');await motion.locator('.app-toggle').click();assert.equal(await motion.locator('.app-window').getAttribute('data-interactive'),'false');assert.ok(await surface.isVisible());assert.equal(await motion.locator('#app-inline').evaluate(e=>getComputedStyle(e).pointerEvents),'none');await motion.waitForTimeout(100);const scrollCheck=await motion.evaluate(y=>({before:y,after:scrollY,scene:document.querySelector('#stage').dataset.scene,inert:document.querySelector('.tech-showcase').inert,stageScroll:document.querySelector('#stage').scrollTop}),appScrollY);assert.ok(Math.abs(scrollCheck.after-scrollCheck.before)<5&&scrollCheck.scene==='10'&&!scrollCheck.inert,'application engagement must not change scene or scroll position '+JSON.stringify(scrollCheck));await motion.screenshot({path:'qa/'+width+'-apps.png'});await motion.locator('[data-tech="reservation"]').click();assert.equal(await motion.locator('#media iframe.appsheet-frame').getAttribute('src'),'https://www.appsheet.com/start/17ad4fc1-279b-428d-a4f6-f80031412a59');assert.equal(await motion.locator('#source a').last().getAttribute('href'),'https://www.appsheet.com/newshortcut/17ad4fc1-279b-428d-a4f6-f80031412a59');assert.ok(await motion.locator('#media iframe.appsheet-frame').evaluate(e=>e.getBoundingClientRect().height>=300));await motion.locator('#close-library').click();await sample(3,.13,['.brochure']);assert.equal(await motion.locator('.brochure').getAttribute('data-closed'),'true');assert.match(await motion.locator('.paper-right img').getAttribute('src'),/b2c-01/);await motion.screenshot({path:'qa/'+width+'-closed-cover.png'});await sample(3,.42,['.brochure']);assert.equal(await motion.locator('.brochure').getAttribute('data-closed'),'false');assert.ok(await motion.locator('.print-art').evaluate(e=>Number(getComputedStyle(e).zoom)>0&&getComputedStyle(e).willChange==='auto'));await motion.screenshot({path:'qa/'+width+'-sharp-brochure.png'});for(const [part,id] of [[.50,'metrohouse-podsumowanie'],[.58,'aurivon-zdolnosc'],[.65,'beauty-modelki']]){const [f]=await sample(3,part,['.flyer']);assert.ok(f.visible&&f.inside,'focused graphic fits '+id+' '+JSON.stringify(f));const img=motion.locator('.flyer img');assert.ok((await img.getAttribute('src')).includes(id),'correct graphic '+id);await img.evaluate(e=>e.decode());assert.ok(await img.evaluate(e=>e.naturalWidth>=1080&&e.naturalHeight>=1350));assert.equal(await motion.locator('.print-art').getAttribute('data-focus'),'flyer');await motion.screenshot({path:'qa/'+width+'-flyer-'+id+'.png'})}await sample(3,.50,['.flyer']);assert.equal(await motion.locator('.brochure').getAttribute('data-closed'),'true');assert.match(await motion.locator('.paper-right img').getAttribute('src'),/b2c-10/);assert.equal(await motion.locator('.paper-left img').isVisible(),false);const casePart=pos=>motion.evaluate(pos=>caseScrollPart(pos),pos);for(const n of [0,3,4,6]){await sample(9,await casePart(n+.5),['.process-frame']);assert.equal(await motion.locator('.process-frame').getAttribute('data-step'),String(n));assert.equal(await motion.locator('#case-image .case-panel').count(),7);assert.equal(await motion.locator('#case-image .case-panel[aria-hidden="false"]').count(),1);assert.equal(await motion.locator('#case-image').evaluate(e=>getComputedStyle(e).overflowY),'hidden','no nested scrolling');assert.ok(await motion.locator('#case-image').evaluate(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1}));await motion.screenshot({path:'qa/'+width+'-case-motion-'+n+'.png'})}
await motion.locator('[data-case-open]').click();assert.equal(await motion.locator('.case-dossier-step').count(),7,'all seven detailed stages preserved');assert.equal(await motion.locator('.case-dossier-step').nth(2).locator('video').count(),2,'raw clips available in full case');await motion.locator('#close-library').click();await sample(9,await casePart(3.2),['.process-frame']);const cutA=await motion.locator('.edit-playhead').evaluate(e=>e.getBoundingClientRect().left);await sample(9,await casePart(3.7),['.process-frame']);const cutB=await motion.locator('.edit-playhead').evaluate(e=>e.getBoundingClientRect().left);assert.ok(cutB>cutA,'animated edit playhead');await sample(9,await casePart(4.5),['.process-frame']);assert.equal(await motion.locator('#case-image [data-panel="4"] video[src]').count(),4);assert.ok(await motion.locator('#case-image [data-panel="4"] video').evaluateAll(v=>v.every(e=>!e.loop)),'hooks must stop at their end');assert.equal(await motion.locator('#case-image [data-panel="4"] .variant-movie').count(),4);assert.ok(await motion.locator('#case-image [data-panel="4"] .variant-movie').evaluateAll(es=>es.every(e=>{const r=e.getBoundingClientRect();return r.width>0&&Math.abs(r.width/r.height-9/16)<.02})), 'hook player aspect ratio');assert.ok(await motion.locator('#case-image [data-panel="4"] .variant-top').evaluateAll(nodes=>nodes.every(e=>{const a=e.getBoundingClientRect(),b=e.closest('.case-panel').getBoundingClientRect(),c=e.closest('.variant-card').querySelector('.variant-movie').getBoundingClientRect();return a.height>0&&a.top>=b.top-1&&a.bottom<=c.top+1&&a.left>=b.left-1&&a.right<=b.right+1&&getComputedStyle(e).visibility==='visible'})),'all four names must fit above the video');await sample(9,await casePart(4.80),['.process-frame']);assert.equal(await motion.locator('.process-frame').getAttribute('data-step'),'4','hooks persist through the shortened comparison stage');await motion.locator('[data-panel="4"] [data-case-replay]').click();await motion.locator('#case-image [data-case-variant="3"]').click();assert.match(await motion.locator('#media iframe').getAttribute('src'),/1VSEi7lfuYvNsRSKffNk3RQ7D4HLCPF4r/);await motion.locator('#close-library').click();await sample(9,await casePart(6.8),['.process-frame']);assert.equal(await motion.locator('#case-image [data-case-total]').textContent(),'18');assert.ok(await motion.locator('#case-image video').evaluateAll(v=>v.every(e=>e.paused)),'previews stop when leaving media stage');const reelCount=await motion.evaluate(()=>reels.length);assert.equal(reelCount,5);assert.equal(await motion.evaluate(()=>allReels.length),10);const length=await motion.evaluate(()=>({business:starts[12]*.78+1,previous:starts[17]*.78+1,professional:professionalDuration*.78,film:storyVideoDuration*.78,ending:storyEndingDuration*.78,total:journey.offsetHeight/stage.clientHeight}));assert.ok(length.business<35&&length.previous<62,'existing journey retains its original scroll budget '+JSON.stringify(length));assert.ok(length.professional<=6.1&&length.film<=2.2&&length.ending<=1.3&&length.total<74&&Math.abs(length.total-length.previous-length.professional-length.film-length.ending)<.02,'professional photography has its own bounded scroll budget '+JSON.stringify(length));await sample(12,.08,[]);const intro=await motion.evaluate(()=>({title:Number(getComputedStyle(q('.origin-first')).opacity),photo:Number(getComputedStyle(q('.origin-image')).opacity),word:Number(getComputedStyle(q('.origin-word')).opacity),bg:getComputedStyle(originLayer).backgroundColor,chrome:getComputedStyle(stage).backgroundColor,width:q('.origin-image').getBoundingClientRect().width}));assert.ok(intro.title>.99&&intro.photo<.01&&intro.word<.01&&intro.bg==='rgb(0, 0, 0)'&&intro.chrome===intro.bg,'black opening title without photograph '+JSON.stringify(intro));await motion.screenshot({path:'qa/'+width+'-origin-title.png'});await sample(12,.54,[]);const photo=await motion.evaluate(()=>({title:Number(getComputedStyle(q('.origin-first')).opacity),photo:Number(getComputedStyle(q('.origin-image')).opacity),word:Number(getComputedStyle(q('.origin-word')).opacity),width:q('.origin-image').getBoundingClientRect().width}));assert.ok(photo.title<.01&&photo.photo>.99&&photo.word<.01&&Math.abs(photo.width-intro.width)<1&&photo.width<=760.5,'original photo revealed without scaling '+JSON.stringify(photo));assert.ok(await motion.locator('#origin-photo').evaluate(e=>getComputedStyle(e).filter.includes('origin-detail-enhance')),'historic photograph has nondestructive detail enhancement');await motion.screenshot({path:'qa/'+width+'-origin-photo.png'});await sample(12,.72,[]);assert.ok(await motion.locator('.origin-word').evaluate(e=>Number(getComputedStyle(e).opacity)>.99),'Mojej appears after the photograph');await motion.screenshot({path:'qa/'+width+'-origin-payoff.png'});await sample(12,.92,[]);assert.ok(await motion.locator('.origin-caption').evaluate(e=>Number(getComputedStyle(e).opacity)>.95));await sample(13,.05,[]);assert.ok(await motion.evaluate(()=>Number(flowCanvas.dataset.blend)>0&&Number(flowCanvas.dataset.blend)<1&&!originLayer.hidden&&!friendsLayer.hidden),'both chapters visible in the continuous transition');await sample(13,.55,[]);assert.ok(await motion.locator('.friends-heading').isVisible());await motion.screenshot({path:'qa/'+width+'-friends-motion.png'});for(let n=0;n<reelCount;n++){const frames=await sample(2,(n+.5)/reelCount*.72,['.phone','.rear','.side']);assert.ok(frames.every(f=>f.visible&&f.inside),'all three reel frames visible and within bounds for '+(n+1)+' '+JSON.stringify(frames));assert.ok(await motion.evaluate(n=>document.querySelector('.rear img').getAttribute('src')===reels[(n+reels.length-1)%reels.length].poster&&document.querySelector('.side img').getAttribute('src')===reels[(n+1)%reels.length].poster,n),'neighbors follow reel '+(n+1));if(n===4||n===reelCount-1)await motion.screenshot({path:'qa/'+width+'-reel-neighbors-'+(n+1)+'.png'})}await sample(2,.045,['.phone']);assert.ok((await motion.locator('#reel-video').getAttribute('src')).includes('klaudia-preview'));await sample(2,.216,['.phone']);assert.ok((await motion.locator('#reel-video').getAttribute('src')) .includes('mysliborz-preview-62.mp4'));await motion.locator('#reel-video').evaluate(e=>e.readyState>=1?Promise.resolve():new Promise((resolve,reject)=>{e.addEventListener('loadedmetadata',resolve,{once:true});e.addEventListener('error',reject,{once:true})}));assert.ok(await motion.locator('#reel-video').evaluate(e=>e.duration>=5.9&&e.duration<=6.1),'six-second Myślibórz excerpt');await sample(4,.1,['.camera-body']);assert.equal(await motion.locator('#reel-video').getAttribute('src'),null);await motion.close()}await p.close();await browser.close()})().catch(e=>{console.error(e);process.exit(1)});