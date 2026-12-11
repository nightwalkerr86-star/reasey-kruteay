/* Keeps visitors on the newest version without any version number to bump.
   When a page opens, or someone comes back to an old tab, compare its ETag with the server's and reload if it changed.
   data-safe = reloading never loses anything here. Other pages reload only if untouched, or left for 10+ minutes. */
(()=>{
  const safe='safe' in document.currentScript.dataset,page=location.pathname,KEY='fresh:'+page;
  const tag=r=>r.ok&&!r.redirected?(r.headers.get('etag')||'').replace(/^W\//,''):'';
  const live=()=>fetch(page,{method:'HEAD',cache:'no-store'}).then(tag);
  let mine='',touched=false,hiddenAt=0,busy=false;
  ['pointerdown','keydown'].forEach(e=>addEventListener(e,()=>touched=true,{capture:true,passive:true}));
  const typing=()=>{const a=document.activeElement;return !!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.value)};
  async function check(away){
    if(busy||!mine)return;busy=true;
    try{
      const now=await live();
      if(now&&now!==mine&&!typing()&&(safe||!touched||away>6e5)&&sessionStorage.getItem(KEY)!==now){
        sessionStorage.setItem(KEY,now);   /* at most one reload per new version */
        location.reload();
      }
    }catch(e){}
    busy=false;
  }
  /* force-cache returns the copy this page was opened from, even if it is old */
  fetch(location.pathname+location.search,{cache:'force-cache'}).then(r=>{mine=tag(r);check(0)}).catch(()=>{});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else check(hiddenAt?Date.now()-hiddenAt:0)});
  addEventListener('pageshow',e=>{if(e.persisted)check(hiddenAt?Date.now()-hiddenAt:0)});
})();
