const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  const page=await browser.newPage();
  const base='http://127.0.0.1:8086', id='G-SQFV4PW565';
  let requests=0;
  await page.route('https://www.googletagmanager.com/**',r=>{requests++;return r.fulfill({contentType:'application/javascript',body:'/* mocked tag */'});});
  await page.route(base+'/analytics-test',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><meta charset="utf-8"><div id="stage" data-scene="0"></div><dialog id="library"><div id="library-detail" hidden><h3 id="media-title"></h3></div></dialog><div class="story-ending" hidden inert></div><a href="mailto:test@example.invalid">Kontakt</a><script defer src="/assets/analytics.js"></script>'}));
  page.on('pageerror',error=>console.error('Analytics page error:',error));
  await page.route(base+'/assets/analytics.js',r=>r.fulfill({contentType:'application/javascript; charset=utf-8',body:require('node:fs').readFileSync('assets/analytics.js','utf8')}));
  await page.goto(base+'/analytics-test');
  await consentReady(page);
  async function consentReady(p){await p.locator('#portfolio-analytics-consent').waitFor({state:'attached',timeout:10000});}
  const consent=page.locator('#portfolio-analytics-consent');
  await consent.locator('[data-choice="denied"]').click();
  assert.equal(requests,0);
  await page.reload();
  assert.equal(requests,0);
  await consent.locator('.toggle').click();
  await consent.locator('[data-choice="granted"]').click();
  await page.waitForFunction(()=>window.dataLayer?.some(x=>x[0]==='config'&&x[1]==='G-SQFV4PW565'));
  await page.waitForFunction(()=>window.dataLayer?.some(x=>x[1]==='section_view'));
  await page.evaluate(()=>document.querySelector('#stage').dataset.scene='11');
  await page.waitForFunction(()=>window.dataLayer.some(x=>x[1]==='contact_view'));
  await page.evaluate(()=>{const d=document.querySelector('#library');d.showModal();document.querySelector('#library-detail').hidden=false;document.querySelector('#media-title').textContent='Test project';});
  await page.waitForFunction(()=>window.dataLayer.some(x=>x[1]==='project_open'));
  await page.evaluate(()=>{document.querySelector('#library').close();document.querySelector('#stage').dataset.scene='17';});
  await page.waitForFunction(()=>window.dataLayer.some(x=>x[1]==='story_start'));
  await page.evaluate(()=>{const el=document.querySelector('.story-ending');el.hidden=false;el.inert=false;});
  await page.waitForFunction(()=>window.dataLayer.some(x=>x[1]==='story_complete'));
  await consent.locator('.toggle').click();
  await Promise.all([page.waitForNavigation(),consent.locator('[data-choice="denied"]').click()]);
  assert.equal(await page.evaluate(()=>typeof window.gtag),'undefined');
  assert.equal(await page.evaluate(()=>localStorage.getItem('portfolio.analytics.consent.v1')),'denied');
  assert.equal(requests,1);
  console.log('Analytics consent, section and project events OK');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
