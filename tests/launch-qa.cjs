const {chromium,webkit}=require('playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const base='http://127.0.0.1:8080/';
const report={webkit:[],performance:[]};
fs.mkdirSync('qa-launch',{recursive:true});
async function checkWebKit(browser,width,height,mobile){
 const page=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:mobile?2:1,reducedMotion:'no-preference'});
 const errors=[],failed=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)failed.push(r.status()+' '+r.url())});
 try {
  await page.goto(base,{waitUntil:'domcontentloaded'});
  await page.locator('.hero-portrait').evaluate(e=>e.decode());
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:'qa-launch/webkit-'+width+'-hero.png'});
  const order=await page.evaluate(()=>storyOrder.slice());
  for(const scene of [...order,...order.slice().reverse()]){
   await page.evaluate(i=>globalThis.go(i,.22,'auto'),scene);
   await page.waitForFunction(i=>document.querySelector('#stage').dataset.scene===String(i),scene,{timeout:10000});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow at scene '+scene);
   if([1,2,3,8,9,10,11,17,19].includes(scene))await page.screenshot({path:'qa-launch/webkit-'+width+'-scene-'+scene+'.png'});
  }
  await page.locator('.header .index-trigger').click();
  assert.ok(await page.locator('#library').isVisible());
  assert.ok(await page.locator('.work-item').count()>0);
  await page.locator('#close-library').click();
  assert.equal(await page.locator('#library').isVisible(),false);
  assert.deepEqual(errors,[],'uncaught JS errors');
  assert.deepEqual(failed,[],'local resource errors');
  return {width,height,status:'PASS',errors,failed};
 }catch(e){return {width,height,status:'FAIL',error:String(e),errors,failed}}finally{await page.close()}
}
async function perf(browser,scenario){
 const page=await browser.newPage({viewport:scenario.viewport,isMobile:scenario.mobile,hasTouch:scenario.mobile,deviceScaleFactor:1});
 const cdp=await page.context().newCDPSession(page);
 const failures=[];
 page.on('requestfailed',r=>{if(r.url().startsWith(base))failures.push(r.url()+' '+r.failure()?.errorText)});
 try {
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:scenario.latency,downloadThroughput:scenario.down*1000000/8,uploadThroughput:scenario.up*1000000/8});
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:scenario.cpu});
  await page.addInitScript(()=>{window.__launchPerf={lcp:0,longTasks:0,longTaskMs:0};try{new PerformanceObserver(list=>{for(const e of list.getEntries())window.__launchPerf.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch{}try{new PerformanceObserver(list=>{for(const e of list.getEntries()){window.__launchPerf.longTasks++;window.__launchPerf.longTaskMs+=e.duration}}).observe({type:'longtask',buffered:true})}catch{}});
  await page.goto(base,{waitUntil:'domcontentloaded',timeout:60000});
  await page.locator('.hero-portrait').evaluate(e=>e.decode(),{timeout:60000});
  const heroDecoded=await page.evaluate(()=>Math.round(performance.now()));
  await page.waitForTimeout(3000);
  const initial=await page.evaluate(()=>({navigation:performance.getEntriesByType('navigation')[0]?.toJSON(),paint:performance.getEntriesByType('paint').map(e=>({name:e.name,ms:Math.round(e.startTime)})),lcp:Math.round(window.__launchPerf.lcp),longTasks:window.__launchPerf.longTasks,longTaskMs:Math.round(window.__launchPerf.longTaskMs),localTransferBytes:performance.getEntriesByType('resource').filter(e=>e.name.startsWith(location.origin)).reduce((sum,e)=>sum+e.transferSize,0)}));
  await page.screenshot({path:'qa-launch/perf-'+scenario.name+'-hero.png'});
  const frames=await page.evaluate(()=>new Promise(resolve=>{let times=[],prev=performance.now(),start=prev;function loop(t){times.push(t-prev);prev=t;if(t-start<2500){window.scrollBy(0,Math.max(3,innerHeight/45));requestAnimationFrame(loop)}else{times.sort((a,b)=>a-b);resolve({sampleCount:times.length,p95FrameMs:Math.round(times[Math.floor(times.length*.95)]||0),framesOver50ms:times.filter(x=>x>50).length})}}requestAnimationFrame(loop)}));
  return {scenario:scenario.name,networkMbps:scenario.down,latencyMs:scenario.latency,cpuSlowdown:scenario.cpu,heroDecodedMs:heroDecoded,initial,frames,failures};
 }catch(e){return {scenario:scenario.name,error:String(e),failures}}finally{await page.close()}
}
(async()=>{
 let b;
 try{b=await webkit.launch();for(const args of [[390,844,true],[768,1024,true],[1440,900,false]])report.webkit.push(await checkWebKit(b,...args));}catch(e){report.webkit.push({status:'ERROR',error:String(e)})}finally{await b?.close()}
 try{b=await chromium.launch();for(const s of [{name:'office',viewport:{width:1440,height:900},mobile:false,down:10,up:3,latency:60,cpu:4},{name:'mobile',viewport:{width:390,height:844},mobile:true,down:1.6,up:.75,latency:150,cpu:6}])report.performance.push(await perf(b,s));}catch(e){report.performance.push({error:String(e)})}finally{await b?.close()}
 fs.writeFileSync('qa-launch/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
 if(report.webkit.some(x=>x.status!=='PASS')||report.performance.some(x=>x.error))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
