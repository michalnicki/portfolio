const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({headless:true});
for(const [width,height] of [[320,568],[390,844],[768,1024],[1440,900]]){
const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:8080',{waitUntil:'domcontentloaded'});
await page.locator('#reels').waitFor();
assert.equal(await page.locator('.phone').count(),1,'one phone only');
assert.equal(await page.locator('#reels .phone').count(),1,'phone must live exclusively in reels');
assert.equal(await page.locator('section:not(#reels) .phone').count(),0);
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow');
const sections=await page.locator('.scene').count();assert.equal(sections,9);
for(const [copy,art] of [['.hero-name','.hero-art'],['.reels-copy','.reels-art'],['.film-heading','.theatre'],['.design-heading','.design-stage'],['.photo-intro','.photo-montage']]){
const a=await page.locator(copy).boundingBox(),b=await page.locator(art).boundingBox();assert.ok(a&&b);const overlap=Math.max(0,Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y));assert.equal(overlap,0,'copy/art overlap '+copy+' at '+width);
}
await page.locator('.index-trigger').click();assert.ok(await page.locator('#library').isVisible());await page.locator('.work-item').first().click();assert.ok(await page.locator('#library-detail').isVisible());await page.locator('#back-library').click();await page.locator('#close-library').click();
await page.locator('.case-step').last().click();assert.equal(await page.locator('#case-name').textContent(),'Wyniki.');
assert.deepEqual(errors,[],'JS errors');
await page.screenshot({path:'qa/portfolio-'+width+'.png',fullPage:true,animations:'disabled'});await page.close();console.log('PASS '+width+'x'+height);
}
await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});