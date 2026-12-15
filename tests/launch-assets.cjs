const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch();
 try {
  const page=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1,reducedMotion:'reduce'});
  await page.goto('http://127.0.0.1:8080/',{waitUntil:'domcontentloaded'});
  await page.locator('.hero-portrait').evaluate(e=>e.decode());
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>document.querySelector('#stage').dataset.scene==='0');
  await page.addStyleTag({content:'.header,.rail,.hero-scroll,.skip{visibility:hidden!important}'});
  await page.screenshot({path:'assets/og-hero.png',animations:'disabled'});
  assert.ok(fs.statSync('assets/og-hero.png').size>10000);
  const icon=await browser.newPage({viewport:{width:64,height:64},deviceScaleFactor:1});
  await icon.goto('http://127.0.0.1:8080/assets/favicon.svg');
  await icon.screenshot({path:'assets/favicon.png',omitBackground:true});
  console.log('Generated 1200x630 hero and 64x64 favicon');
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
