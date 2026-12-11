/* Khmer (default) / Chinese. Same saved choice as game.html (localStorage "lang"). */
const LANG=(()=>{try{const q=new URLSearchParams(location.search).get('lang');if(q==='zh'||q==='km'){localStorage.setItem('lang',q);return q}return localStorage.getItem('lang')==='zh'?'zh':'km'}catch(e){return 'km'}})();
const L=(km,zh)=>LANG==='zh'?zh:km;
/* myreasey.com remembers its own last language, so always tell it which one to open */
const REASEY='https://myreasey.com/?lang='+LANG;
document.documentElement.lang=L('km','zh-Hans');
/* story fonts: <script src="/assets/lang.js" data-story="reunion|chanda"> loads only the pair this language needs */
{const st=document.currentScript.dataset.story,F={reunion:L('Freehand','Long+Cang&family=LXGW+WenKai+TC'),chanda:L('Moulpali','ZCOOL+KuaiLe&family=LXGW+WenKai+TC')}[st];
if(F){document.documentElement.dataset.story=st;document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family='+F+'&display=swap"><link rel="stylesheet" href="/assets/story-fonts.css?v=2">')}}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('a[href^="https://myreasey.com"]').forEach(a=>a.href=REASEY);
  if(LANG==='zh'){
    document.querySelectorAll('[data-zh]').forEach(e=>e.innerHTML=e.dataset.zh);
    const t=document.documentElement.dataset.zhTitle;if(t)document.title=t;
  }
  /* small dropdown, bottom left (same look as game.html) */
  const s=document.createElement('style');
  s.textContent=`.lsw{position:fixed;z-index:20;left:max(12px,calc(50vw - var(--lsw-w,240px) + 12px));bottom:calc(12px + env(safe-area-inset-bottom));font:11px/1.5 R,Battambang,"PingFang SC","Noto Sans SC",sans-serif}
.lsw button{all:unset;box-sizing:border-box;cursor:pointer;white-space:nowrap}
.lsw button:focus-visible{outline:2px solid #f6c686;outline-offset:2px}
.lsw .cur{position:relative;display:flex;align-items:center;gap:4px;height:26px;padding:0 8px 0 6px;border-radius:13px;color:#f8e7bf;background:rgba(0,0,0,.5);border:1px solid rgba(246,198,134,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.lsw .cur:before{content:'';position:absolute;inset:-9px}
.lsw svg{width:13px;height:13px;fill:none;stroke:#f6c686;stroke-width:1.5}
.lsw i{font-style:normal;font-size:8px;opacity:.7;transition:transform .2s}.lsw.open i{transform:rotate(180deg)}
.lsw .menu{position:absolute;left:0;bottom:calc(100% + 6px);min-width:100%;display:flex;flex-direction:column;padding:3px;border-radius:10px;background:rgba(20,12,10,.94);border:1px solid rgba(246,198,134,.35);visibility:hidden;opacity:0;transform:translateY(4px);transition:.16s}
.lsw.open .menu{visibility:visible;opacity:1;transform:none}
.lsw .menu button{padding:8px 11px;border-radius:7px;color:rgba(248,231,191,.85);font-size:12px}
.lsw .menu button.on{background:linear-gradient(#f6c686,#c98f3a);color:#2a0606}`;
  document.head.appendChild(s);
  const d=document.createElement('div');d.className='lsw';
  d.innerHTML=`<button class="cur" aria-label="Language" aria-haspopup="true" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.6 2.6 3.9 5.6 3.9 9.2s-1.3 6.6-3.9 9.2M12 2.8C9.4 5.4 8.1 8.4 8.1 12s1.3 6.6 3.9 9.2"/></svg><span>${L('ខ្មែរ','中文')}</span><i>▾</i></button><div class="menu" role="menu"><button data-l="km" role="menuitem">ខ្មែរ</button><button data-l="zh" role="menuitem">中文</button></div>`;
  const cur=d.querySelector('.cur'),open=o=>{d.classList.toggle('open',o);cur.setAttribute('aria-expanded',o)};
  cur.onclick=e=>{e.stopPropagation();open(!d.classList.contains('open'))};
  document.addEventListener('click',()=>open(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
  d.querySelectorAll('.menu button').forEach(b=>{const on=b.dataset.l===LANG;b.classList.toggle('on',on);
    b.onclick=()=>{if(on)return;try{localStorage.setItem('lang',b.dataset.l)}catch(e){}const u=new URL(location.href);u.searchParams.delete('lang');location.href=u.toString()}});
  document.body.appendChild(d);
});
