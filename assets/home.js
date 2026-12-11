/* "Home" pill for every story page. Load at the end of <body>, after the page has set <html lang>.
   data-side="right" puts it on the right; data-w = page width in px. */
(()=>{const me=document.currentScript,w=(me.dataset.w||480)/2,right=me.dataset.side==='right',zh=document.documentElement.lang.startsWith('zh');
const s=document.createElement('style');
s.textContent=`.homeBtn{position:fixed;z-index:60;top:calc(10px + env(safe-area-inset-top));${right?'right':'left'}:max(10px,calc(50vw - ${w}px + 10px));display:flex;align-items:center;gap:6px;height:40px;padding:0 14px 0 11px;border-radius:20px;color:#f8e7bf;background:rgba(0,0,0,.55);border:1px solid rgba(246,198,134,.45);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font:14px/1 ${zh?'"PingFang SC","Noto Sans SC",sans-serif':'Battambang,R,sans-serif'};text-decoration:none;white-space:nowrap;-webkit-tap-highlight-color:transparent}
.homeBtn:before{content:'';position:absolute;inset:-6px}
.homeBtn:active{background:rgba(246,198,134,.35)}.homeBtn:focus-visible{outline:2px solid #f6c686;outline-offset:2px}
.homeBtn svg{width:18px;height:18px;fill:none;stroke:#f6c686;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:359px){.homeBtn span{display:none}.homeBtn{padding:0 11px}}
body:has(#site.on) .homeBtn,body:has(#exBack.on) .homeBtn{display:none}`;
document.head.appendChild(s);
const a=document.createElement('a');a.className='homeBtn';a.href='/';a.setAttribute('aria-label',zh?'首页':'ទំព័រដើម');
a.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 9.5V20a1 1 0 001 1h12a1 1 0 001-1V9.5"/><path d="M10 21v-6h4v6"/></svg><span>${zh?'首页':'ទំព័រដើម'}</span>`;
a.addEventListener('click',e=>e.stopPropagation());
document.body.appendChild(a)})();
