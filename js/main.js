const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],TINH=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- cửa sổ đọc báo cáo ---- */
const doc=$('#doc'),TR=$('.trang',doc),so=$('#so');let xem;
/* báo cáo là ảnh từng trang, cuộn tới đâu tải tới đó */
const mo=(ten,mau)=>{$('#doc-ten').textContent=ten;doc.style.background=mau;doc.showModal();document.documentElement.style.overflow='hidden';TR.scrollTop=0;TR.focus({preventScroll:true});if(!TINH)doc.animate([{transform:'translateY(70vh) rotate(-6deg)',opacity:.4},{transform:'none',opacity:1}],{duration:480,easing:'cubic-bezier(.2,1.15,.4,1)'})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-doc],[data-anh]');if(!b)return;const a=b.closest('.bai'),mau=getComputedStyle(a).getPropertyValue('--k');xem?.disconnect();so.textContent='';
if(b.dataset.anh){TR.innerHTML=`<img class="mot" src="${b.dataset.anh}" alt="${b.dataset.ten}">`;mo(b.dataset.ten,mau);return}
const i=b.dataset.doc,n=+b.dataset.n;TR.innerHTML=Array.from({length:n},(_,k)=>`<img src="assets/bai/${i}/${k+1}.webp" alt="Bài ${i}, trang ${k+1}" width="1200" height="1697" loading="lazy" data-k="${k+1}">`).join('');so.textContent=`Trang 1/${n}`;mo(`Bài ${i}. `+$('h3',a).textContent,mau);
xem=new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting)so.textContent=`Trang ${x.target.dataset.k}/${n}`}),{root:TR,rootMargin:'-49% 0px -49%'});$$('img',TR).forEach(x=>xem.observe(x))});
doc.addEventListener('click',e=>{if(e.target===doc||e.target.closest('[data-dong]'))doc.close()});
doc.addEventListener('close',()=>document.documentElement.style.overflow='');
/* ---- chồng bìa hồ sơ: chỉ dính khi màn hình đủ chỗ cho cả bìa, không thì cuộn thường ---- */
const chong=$('.chong'),BAI=$$('.bai');
const xep=()=>{chong.classList.remove('dinh');const d=parseFloat(getComputedStyle($('.bai')).getPropertyValue('--dt'))||0,cs=document.createElement('i');cs.style.cssText='position:absolute;height:var(--dt)';chong.append(cs);const dt=cs.offsetHeight;cs.remove();chong.classList.toggle('dinh',innerWidth>760&&Math.max(...BAI.map(b=>$('.than',b).offsetHeight))<=innerHeight-dt-10);chong.dt=dt};
xep();let hx=0;addEventListener('resize',()=>{clearTimeout(hx);hx=setTimeout(xep,150)});document.fonts?.ready.then(xep);
/* bấm vào tab thì tới đúng bìa, kể cả khi các bìa đang chồng lên nhau */
const toi=i=>{let y=chong.getBoundingClientRect().top+scrollY;const m=parseFloat(getComputedStyle(BAI[1]).marginTop);for(let k=0;k<i;k++)y+=BAI[k].offsetHeight+m;scrollTo({top:y-chong.dt,behavior:TINH?'auto':'smooth'})};
chong.addEventListener('click',e=>{const t=e.target.closest('.tab');if(t){e.preventDefault();toi(BAI.indexOf(t.parentElement))}});
/* ---- mục đang xem ---- */
const NA=$$('#nav nav a'),PH=NA.map(a=>$(a.hash));let cho=0;const o=()=>{cho=0;let k=-1;PH.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});NA.forEach((a,i)=>a.classList.toggle('dang',i===k))};addEventListener('scroll',()=>{cho||(cho=requestAnimationFrame(o))},{passive:true});o();
/* ---- đồ vật trên bảng kéo đi đâu cũng được ---- */
$$('.vat').forEach(v=>{let g=null,x=0,y=0;v.addEventListener('pointerdown',e=>{e.preventDefault();v.setPointerCapture(e.pointerId);g=[e.clientX-x,e.clientY-y];v.classList.add('cam')});v.addEventListener('pointermove',e=>{if(!g)return;x=e.clientX-g[0];y=e.clientY-g[1];v.style.setProperty('--dx',x+'px');v.style.setProperty('--dy',y+'px')});const th=()=>{if(!g)return;g=null;v.classList.remove('cam');if(!TINH)v.animate([{transform:'rotate(0)'},{transform:'rotate(-7deg)'},{transform:'rotate(4deg)'},{transform:'none'}],{duration:420,easing:'ease-out'})};v.addEventListener('pointerup',th);v.addEventListener('pointercancel',th)});
if(!TINH){document.documentElement.classList.add('hd');
/* thẻ nghiêng theo chuột, vệt sáng chạy qua */
const vt=$('.the-vung'),the=$('.the');let r=0,m;vt.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;m=e;r||(r=requestAnimationFrame(()=>{r=0;const b=vt.getBoundingClientRect(),x=(m.clientX-b.left)/b.width-.5,y=(m.clientY-b.top)/b.height-.5;the.style.setProperty('--ry',x*9+'deg');the.style.setProperty('--rx',-y*7+'deg');the.style.setProperty('--gx',(1-(x+.5))*140-20+'%')}))},{passive:true});vt.addEventListener('pointerleave',()=>{the.style.removeProperty('--ry');the.style.removeProperty('--rx');the.style.removeProperty('--gx')});
/* cuộn tới thì giấy được ghim lên */
const io=new IntersectionObserver(L=>L.forEach(({isIntersecting,target:e})=>{if(!isIntersecting)return;io.unobserve(e);e.classList.remove('cho');e.classList.add(e.matches('.the')?'cap-vao':'ghim-vao');if(e===the)$('.bong-the').classList.add('bong-chay');e.addEventListener('animationend',x=>{if(x.target===e)e.classList.remove('ghim-vao','cap-vao')})}),{rootMargin:'0px 0px -8%'});
$$('.the,.trai>div,.day .pol,.hinh>*,.ghi-chu>*,.thu').forEach(e=>{e.style.setProperty('--tt',[...e.parentElement.children].indexOf(e));if(e.getBoundingClientRect().top>innerHeight*.9){e.classList.add('cho');io.observe(e)}});
/* đồ vật rơi xuống bảng sau khi tờ giấy bị xé */
$$('.vat,.nut-ghi').forEach((v,i)=>v.animate([{scale:1.9,opacity:0},{scale:.94,opacity:1,offset:.7},{scale:1}],{duration:480,delay:1250+i*90,easing:'ease-out',fill:'backwards'}));
/* phần cảm ơn: socola chảy xuống khi cuộn tới, vụn rơi chỉ chạy lúc đang xem */
const co=$('#cam-on');if(co.getBoundingClientRect().top>innerHeight*.9)co.classList.add('cho-chay');
new IntersectionObserver(([x])=>co.classList.toggle('dang-xem',x.isIntersecting)).observe(co);
const ic=new IntersectionObserver(([x])=>{if(x.isIntersecting){ic.disconnect();co.classList.remove('cho-chay');co.classList.add('da-chay')}},{rootMargin:'0px 0px -22%'});ic.observe($('.so-co-la'));
/* bấm vào kem, bánh, socola thì vụn bắn ra */
const MAU=['#4a2818','#7a4a30','#fffaf0','#2f9470'];
$$('.qua').forEach(q=>q.addEventListener('click',()=>{if($$('.vun-no').length>50)return;const a=co.getBoundingClientRect(),b=q.getBoundingClientRect();for(let i=0;i<16;i++){const v=document.createElement('i'),g=Math.random()*6.28,d=70+Math.random()*110;v.className='vun-no';v.style.cssText=`left:${b.left-a.left+b.width/2}px;top:${b.top-a.top+b.height*.35}px;background:${MAU[i%4]}`;co.append(v);v.animate([{transform:'none'},{transform:`translate(${Math.cos(g)*d}px,${Math.sin(g)*d-60}px) rotate(200deg)`,offset:.45,easing:'ease-in'},{transform:`translate(${Math.cos(g)*d*1.25}px,${Math.sin(g)*d+150}px) rotate(420deg)`,opacity:0}],{duration:1100+Math.random()*400,easing:'ease-out'}).onfinish=()=>v.remove()}}));
}
