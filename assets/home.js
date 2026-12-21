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
const it=[...document.querySelectorAll('#oth figure')],MAX=8;if(it.length>MAX){it.slice(MAX).forEach(f=>f.classList.add('hid'));const b=document.createElement('button');b.className='showall cut';b.textContent='再看 '+(it.length-MAX)+' 件作品';b.onclick=()=>{it.forEach(f=>f.classList.remove('hid'));it[MAX].querySelector('h3').tabIndex=-1;it[MAX].querySelector('h3').focus({preventScroll:true});b.remove()};$('#oth').after(b)}
// 複製
document.querySelectorAll('.cp').forEach(b=>{const t=b.textContent;b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy)}catch(e){const x=document.createElement('textarea');x.value=b.dataset.copy;document.body.append(x);x.select();document.execCommand('copy');x.remove()}b.textContent='已複製';setTimeout(()=>b.textContent=t,1800)}});
const hid=new Set(),fo=new IntersectionObserver(es=>{es.forEach(e=>hid[e.isIntersecting?'add':'delete'](e.target));$('.fab').classList.toggle('hide',hid.size>0)});['.act','.ctl','.go','#contact'].forEach(s=>$(s)&&fo.observe($(s)));
// 圖片放大
const zs=[...document.querySelectorAll('.zoom')];if(zs.length){const d=document.createElement('dialog');d.className='lb';d.innerHTML='<img alt=""><p></p><button type="button">關閉</button>';document.body.append(d);d.onclick=e=>e.target.tagName!=='IMG'&&d.close();zs.forEach(z=>z.onclick=()=>{const m=z.querySelector('img');d.querySelector('img').src=z.dataset.full;d.querySelector('img').alt=m.alt;d.querySelector('p').textContent=m.alt;d.showModal()})}
})();
