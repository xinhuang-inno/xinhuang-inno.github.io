(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const board=$('#board');if(board){const rng=$('#rng');let run=0;
const set=v=>{v=Math.max(0,Math.min(100,v));board.style.setProperty('--x',v*1.26-13);rng.value=v};
// 載入時掃過一次：設計圖 → 實物
if(still)set(46);else{set(100);const t0=performance.now()+500,d=1900;run=1;const f=t=>{if(!run)return;const k=Math.max(0,Math.min(1,(t-t0)/d)),e=1-Math.pow(1-k,3);set(100-54*e);k<1?requestAnimationFrame(f):run=0};requestAnimationFrame(f)}
rng.addEventListener('input',()=>{run=0;set(+rng.value)});
let down=false;const mv=e=>{const r=board.getBoundingClientRect();run=0;set((e.clientX-r.left)/r.width*100)};
board.addEventListener('pointerdown',e=>{down=true;board.setPointerCapture(e.pointerId);mv(e)});
board.addEventListener('pointermove',e=>down&&mv(e));for(const n of['pointerup','pointercancel'])board.addEventListener(n,()=>down=false);}
// 選單
const nav=$('#nav'),mb=$('.mbtn'),tog=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'關閉':'選單'};
mb.onclick=()=>tog(!nav.classList.contains('open'));$('#menu').onclick=e=>e.target.closest('a')&&tog(false);
// 影片：畫面內才播放
const play=v=>v.play().catch(()=>{}),dr=[...document.querySelectorAll('#drone video')],bt=[...document.querySelectorAll('.tabs button')];let see=false,cur=0;
if(dr.length){const ds=()=>dr.forEach((v,i)=>{v.classList.toggle('on',i===cur);see&&i===cur&&!still?play(v):v.pause()});
bt.forEach((b,i)=>b.onclick=()=>{cur=i;bt.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));dr[i].currentTime=0;ds();play(dr[i])});
new IntersectionObserver(e=>{see=e[0].isIntersecting;ds()},{threshold:.35}).observe($('#drone'));}
if(!still){const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?play(e.target):e.target.pause()),{threshold:.4});document.querySelectorAll('video.auto').forEach(v=>io.observe(v))}
// 其他作品超過 8 件：收合，按了才全部展開
document.querySelectorAll('.fold').forEach(g=>{const it=[...g.children],MAX=+g.dataset.max;if(it.length>MAX){it.slice(MAX).forEach(f=>f.classList.add('hid'));const b=document.createElement('button');b.className='showall cut';b.textContent='再看 '+(it.length-MAX)+' 件作品';b.onclick=()=>{it.forEach(f=>f.classList.remove('hid'));it[MAX].querySelector('h3').tabIndex=-1;it[MAX].querySelector('h3').focus({preventScroll:true});b.remove()};g.after(b)}});
// 複製
document.querySelectorAll('.cp').forEach(b=>{const t=b.textContent;b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy)}catch(e){const x=document.createElement('textarea');x.value=b.dataset.copy;document.body.append(x);x.select();document.execCommand('copy');x.remove()}b.textContent='已複製';setTimeout(()=>b.textContent=t,1800)}});
const hid=new Set(),fo=new IntersectionObserver(es=>{es.forEach(e=>hid[e.isIntersecting?'add':'delete'](e.target));$('.fab').classList.toggle('hide',hid.size>0)});['.act','.ctl','.go','#contact'].forEach(s=>$(s)&&fo.observe($(s)));
// 圖片放大
const zs=[...document.querySelectorAll('.zoom')];if(zs.length){const d=document.createElement('dialog');d.className='lb';d.innerHTML='<div class="lv"><button type="button" class="pv" aria-label="上一張">‹</button><img alt=""><button type="button" class="nx" aria-label="下一張">›</button></div><p></p><button type="button" class="cl">關閉</button>';document.body.append(d);const I=d.querySelector('img'),T=d.querySelector('p');let S=[],A=[],k=0;const show=()=>{I.src=S[k];I.alt=A[k];T.textContent=S.length>1?A[k]+'（'+(k+1)+' / '+S.length+'）':A[k];d.classList.toggle('many',S.length>1)},go=n=>{if(S.length>1){k=(k+n+S.length)%S.length;show()}};d.querySelector('.pv').onclick=e=>{e.stopPropagation();go(-1)};d.querySelector('.nx').onclick=e=>{e.stopPropagation();go(1)};d.onclick=e=>e.target.tagName!=='IMG'&&d.close();d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});let x0=null;I.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});I.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(dx<0?1:-1);x0=null});zs.forEach(z=>z.onclick=()=>{const m=z.querySelector('img');S=z.dataset.set?z.dataset.set.split('|'):[z.dataset.full];A=z.dataset.alts?z.dataset.alts.split('|'):[m.alt];k=0;show();d.showModal()})}
})();
