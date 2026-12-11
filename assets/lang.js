/* Khmer (default) / Chinese. Same saved choice as game.html (localStorage "lang"). */
const LANG=(()=>{try{const q=new URLSearchParams(location.search).get('lang');if(q==='zh'||q==='km'){localStorage.setItem('lang',q);return q}return localStorage.getItem('lang')==='zh'?'zh':'km'}catch(e){return 'km'}})();
const L=(km,zh)=>LANG==='zh'?zh:km;
/* myreasey.com remembers its own last language, so always tell it which one to open */
const REASEY='https://myreasey.com/?lang='+LANG;
document.documentElement.lang=L('km','zh-Hans');
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('a[href^="https://myreasey.com"]').forEach(a=>a.href=REASEY);
  if(LANG==='zh'){
    document.querySelectorAll('[data-zh]').forEach(e=>e.innerHTML=e.dataset.zh);
    const t=document.documentElement.dataset.zhTitle;if(t)document.title=t;
  }
  const s=document.createElement('style');
  s.textContent='.lsw{position:fixed;z-index:20;top:14px;right:max(14px,calc(50vw - 226px));display:flex;padding:3px;border-radius:99px;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}.lsw button{border:0;background:none;color:#ccc;font:13px/1.5 R,Battambang,"PingFang SC","Noto Sans SC",sans-serif;padding:5px 11px;min-height:32px;border-radius:99px;cursor:pointer}.lsw button.on{background:rgba(255,255,255,.2);color:#fff}';
  document.head.appendChild(s);
  const d=document.createElement('div');d.className='lsw';d.setAttribute('role','group');d.setAttribute('aria-label','Language');
  d.innerHTML='<button data-l="km">ខ្មែរ</button><button data-l="zh">中文</button>';
  d.querySelectorAll('button').forEach(b=>{const on=b.dataset.l===LANG;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
    b.onclick=()=>{if(on)return;try{localStorage.setItem('lang',b.dataset.l)}catch(e){}const u=new URL(location.href);u.searchParams.delete('lang');location.href=u.toString()}});
  document.body.appendChild(d);
});
