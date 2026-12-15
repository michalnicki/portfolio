/* Portfolio analytics: strictly opt-in, production-only. */
(() => {
  'use strict';
  const ID = 'G-SQFV4PW565', KEY = 'portfolio.analytics.consent.v1';
  const names = ['intro','film','short_form','design','portrait','portrait_gallery','landscape','landscape_gallery','marketing','case_study','technology','contact','story_origin','story_friends','story_breakthrough','story_travel','story_flight','story_professional','results','story_gateway','story_commission'];
  const story = new Set([12,13,14,15,16,17,20]);
  let choice = null, enabled = false, current = null, since = null, timer = null, candidate = null, started = false, completed = false, project = null, observers = [];
  try { choice = localStorage.getItem(KEY); } catch (_) {}
  const host = document.createElement('div');
  host.id = 'portfolio-analytics-consent';
  document.body.append(host);
  const shadow = host.attachShadow({mode:'open'});
  shadow.innerHTML = '<style>:host{position:fixed;z-index:2147483000;right:max(12px,env(safe-area-inset-right));bottom:calc(76px + env(safe-area-inset-bottom));font-family:Manrope,system-ui,sans-serif;color:#181a19;font-size:13px;line-height:1.45}button,a{font:inherit}button{cursor:pointer}button:focus-visible,a:focus-visible{outline:2px solid #485b53;outline-offset:3px}.toggle{background:#f5f5f1;color:#262825;border:1px solid #bfc2bd;border-radius:20px;padding:6px 12px;font-size:11px;box-shadow:0 2px 12px #0001}.panel{box-sizing:border-box;width:min(330px,calc(100vw - 24px));background:#f5f5f1;border:1px solid #c9cbc6;border-radius:14px;padding:15px;box-shadow:0 6px 24px #0002}.panel strong{font-size:14px}.panel p{margin:8px 0 12px}.panel a{color:inherit;text-decoration:underline}.buttons{display:flex;gap:8px}.buttons button{flex:1;background:#e8e9e5;color:#181a19;border:1px solid #9fa39d;border-radius:8px;padding:8px;min-height:40px;font-weight:650}.buttons button:hover{background:#d9dcd5}[hidden]{display:none!important}</style><button class="toggle" type="button" aria-expanded="false">Ustawienia analityki</button><section class="panel" aria-label="Ustawienia analityki" hidden><strong>Analityka portfolio</strong><p>Za Twoją zgodą Google Analytics mierzy odwiedziny i interakcje, aby pomóc mi ulepszać portfolio. Możesz odmówić lub zmienić decyzję w każdej chwili. <a href="https://policies.google.com/privacy?hl=pl" target="_blank" rel="noopener noreferrer">Prywatność Google</a>.</p><div class="buttons"><button type="button" data-choice="denied">Odrzuć</button><button type="button" data-choice="granted">Akceptuję</button></div></section>';
  const toggle = shadow.querySelector('.toggle'), panel = shadow.querySelector('.panel');
  function show(open) { panel.hidden = !open; toggle.hidden = open; toggle.setAttribute('aria-expanded', String(open)); }
  show(choice !== 'granted' && choice !== 'denied');
  toggle.addEventListener('click', () => { show(true); panel.querySelector('button').focus(); });
  function emit(name, params = {}) {
    if (enabled && typeof window.gtag === 'function') window.gtag('event', name, params);
  }
  function section() {
    const raw = document.querySelector('#stage')?.dataset.scene;
    const n = raw == null ? 0 : Number(raw);
    return Number.isInteger(n) && names[n] ? n : null;
  }
  function params(n) { return {section_id:String(n),section_name:names[n]}; }
  function finish() {
    if (current === null || since === null) return;
    const duration = Math.round(performance.now()-since);
    since = null;
    if (duration >= 250) emit('section_time', {...params(current),duration_ms:duration});
  }
  function activate(n) {
    if (!enabled || document.hidden || n === null) return;
    if (current === n) { if (since === null) since = performance.now(); return; }
    finish(); current=n; since=performance.now();
    emit('section_view',params(n));
    if(n===11) emit('contact_view',params(n));
    if(story.has(n)&&!started){started=true;emit('story_start',params(n));}
    checkEnding();
  }
  function changed() {
    if (!enabled || document.hidden) return;
    const n=section(); if (n===null) return;
    if(n===candidate && timer!==null) return;
    clearTimeout(timer);timer=null;candidate=n;
    if(n===current){if(since===null)since=performance.now();return;}
    finish();
    timer=setTimeout(()=>{timer=null;if(section()===n)activate(n);},500);
  }
  function checkEnding() {
    if(!enabled || completed || document.hidden || !story.has(section()))return;
    const end=document.querySelector('.story-ending');
    if(end && !end.hidden && !end.inert){completed=true;emit('story_complete',params(section()));}
  }
  function checkProject() {
    if(!enabled || document.hidden)return;
    const d=document.querySelector('#library'), detail=document.querySelector('#library-detail');
    const title=document.querySelector('#media-title')?.textContent.trim();
    if(!d?.open || !detail || detail.hidden || !title){project=null;return;}
    if(project===title)return;project=title;
    emit('project_open',{project_name:title.slice(0,100),section_name:names[section()]||'unknown'});
  }
  function watch(node, cb, options){if(!node)return;const o=new MutationObserver(cb);o.observe(node,options);observers.push(o);}
  function locationForAnalytics() {
    const source=new URL(location.href), safe=new URL(source.origin+source.pathname);
    for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id']) {
      const v=source.searchParams.get(k); if(v&&/^[a-zA-Z0-9._~ -]{1,100}$/.test(v)&&!/\d{7,}/.test(v))safe.searchParams.set(k,v);
    }
    return safe.href;
  }
  function start() {
    if(enabled)return;
    window['ga-disable-'+ID]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    window.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:locationForAnalytics()});
    const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(tag);
    enabled=true;
    watch(document.querySelector('#stage'),changed,{attributes:true,attributeFilter:['data-scene']});
    watch(document.querySelector('.story-ending'),checkEnding,{attributes:true,attributeFilter:['hidden','inert']});
    watch(document.querySelector('#library'),checkProject,{attributes:true,attributeFilter:['open']});
    watch(document.querySelector('#library-detail'),checkProject,{attributes:true,attributeFilter:['hidden']});
    watch(document.querySelector('#media-title'),checkProject,{childList:true,subtree:true,characterData:true});
    activate(section());checkProject();checkEnding();
  }
  function clearCookies(){
    const keys=document.cookie.split(';').map(s=>s.trim().split('=')[0]).filter(k=>k==='_ga'||k.startsWith('_ga_'));
    for(const k of keys)for(const path of ['/',location.pathname,'/portfolio/'])for(const domain of ['', '; domain='+location.hostname])document.cookie=k+'=; Max-Age=0; path='+path+domain+'; SameSite=Lax';
  }
  function decide(value){
    const wasEnabled=enabled;
    choice=value;try{localStorage.setItem(KEY,value);}catch(_){}
    show(false);
    if(value==='granted'){start();return;}
    enabled=false;window['ga-disable-'+ID]=true;clearTimeout(timer);observers.forEach(o=>o.disconnect());observers=[];clearCookies();
    if(wasEnabled)location.reload();
  }
  panel.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>decide(b.dataset.choice)));
  document.addEventListener('click',e=>{
    if(!enabled)return;
    const el=e.target instanceof Element?e.target:null;if(!el)return;
    const a=el.closest('a[href]');
    if(a){const href=a.getAttribute('href')||'';if(/^(mailto|tel):/i.test(href)){emit('contact_click',{contact_method:href.startsWith('mailto:')?'email':'phone'});return;}}
    if(el.closest('#film-play'))emit('video_open',{section_name:'film',player_type:'embedded'});
  },true);
  document.addEventListener('play',e=>{
    const v=e.target;
    if(!enabled||!(v instanceof HTMLVideoElement)||v.autoplay||v.loop||!v.controls)return;
    if(!v.closest('#library-detail,#tablet-player,.case-panel'))return;
    emit('video_play',{section_name:names[section()]||'unknown',...(project?{project_name:project.slice(0,100)}:{})});
  },true);
  document.addEventListener('visibilitychange',()=>{
    if(!enabled)return;
    if(document.hidden){clearTimeout(timer);timer=null;finish();}else{changed();checkProject();checkEnding();}
  });
  window.addEventListener('pagehide',()=>{if(enabled)finish();});
  window.addEventListener('pageshow',()=>{if(enabled)changed();});
  if(choice==='granted')start();
})();
