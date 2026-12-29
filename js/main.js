const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],GIAM=matchMedia('(prefers-reduced-motion:reduce)').matches,TINH=GIAM&&!document.documentElement.classList.contains('bat');
/* máy đang tắt hiệu ứng thì trang đứng yên, có nút để người xem tự bật hoặc tắt lại */
if(GIAM){document.body.insertAdjacentHTML('beforeend',`<button type="button" id="bat">${TINH?'Bật hiệu ứng':'Tắt hiệu ứng'}</button>`);$('#bat').onclick=()=>{try{localStorage.setItem('hieu-ung',TINH?'1':'0')}catch{}const u=new URL(location);TINH?u.searchParams.set('hieuung','1'):u.searchParams.delete('hieuung');u.hash='';location.replace(u)};if(!TINH)setTimeout(()=>$('#bat').remove(),6000)}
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
/* ===== chuyển động theo cuộn: gom hết vào một vòng rAF, chỉ đổi transform ===== */
const kep=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),em=v=>v<.5?4*v*v*v:1-(-2*v+2)**3/2,ra=v=>1-(1-v)**3;
const dau=$('#dau'),bang=$('.bang'),ctu=$('.canh-tu'),nguoi=$('.nguoi'),chu=$('.chu'),dv=$('.do-vat'),cua=$('#cua'),ct=$('.ct'),cp=$('.cp'),HS=$$('.hs'),POL=$$('.pol'),day=$('.day');
document.body.insertAdjacentHTML('beforeend','<div id="tien" aria-hidden="true"><i></i><b></b></div>');const ti=$('#tien i'),tb=$('#tien b');
let vh=1,vw=1,D={},ys=scrollY,yt=ys,vt2=0,chay=0,mx=0,my=0,tx=0,ty=0;
const do_=()=>{vh=innerHeight;vw=document.documentElement.clientWidth;const T=e=>e.getBoundingClientRect().top+scrollY;D={dau:dau.offsetHeight,cua:T(cua),cuaH:cua.offsetHeight-vh,day:T(day),max:document.documentElement.scrollHeight-vh};let y=T(chong);const m=parseFloat(getComputedStyle(BAI[1]).marginTop);D.bai=BAI.map((b,k)=>{const r=y;y+=b.offsetHeight+m;return r});D.dinh=chong.classList.contains('dinh');chong.D=D;gay()};
const datBia=()=>{const p=kep(ys/D.dau);if(p>=1&&dau.dataset.x==='1')return;dau.dataset.x=p>=1?'1':'';
bang.style.transform=`perspective(1700px) translate3d(0,${ys*.13}px,0) scale(${1-p*.2}) rotateX(${(-my*3+p*16).toFixed(2)}deg) rotateY(${(mx*4).toFixed(2)}deg)`;ctu.style.transform=`translate3d(${-mx*10}px,${ys*.22}px,0) scale(1.03)`;
nguoi.style.transform=`translate3d(${mx*-20}px,${p*vh*.1}px,0) scale(${1+p*.22})`;nguoi.style.transformOrigin='50% 100%';chu.style.transform=`translate3d(${mx*12}px,${my*8-p*vh*.2}px,0) scale(${1+p*.3}) rotate(${-p*5}deg)`;dv.style.transform=`translate3d(${mx*26}px,${my*18}px,0)`;};
const datCua=()=>{const p=(ys-D.cua)/D.cuaH;if(p<-1.2||p>1.6)return;const o=em(kep(p/.62));ct.style.transform=`rotateY(${-o*108}deg)`;cp.style.transform=`rotateY(${o*108}deg)`;const hep=vw<=760||vw/vh<=.8;
HS.forEach((h,i)=>{const q=ra(kep((p-.2-i*.045)/.42)),c=hep?(i%3-1):i-2.5;h.style.transform=`translate3d(0,${((1-q)*95*vh/100+(hep?0:c*c*vw*.0062)).toFixed(1)}px,0) rotate(${(c*(hep?2.5:3.4)*q+(1-q)*(i%2?22:-22)).toFixed(2)}deg)`})};
const datBai=()=>{if(!D.dinh)return;for(let i=0;i<BAI.length-1;i++){const t=D.bai[i+1]-ys,q=kep((vh-t)/(vh-chong.dt));if(q===BAI[i].q)continue;BAI[i].q=q;BAI[i].style.transformOrigin='50% 0';const s=q<1?Math.sin(Math.PI*q):0;BAI[i].style.transform=s?`scale(${(1-s*.07).toFixed(4)}) rotate(${((i%2?1:-1)*s*1.4).toFixed(2)}deg)`:''}};
let gd=0;const datDay=()=>{if(Math.abs(D.day-ys-vh/2)>vh*1.3)return;const g=kep(vt2*.16,-13,13);gd+=(g-gd)*.14;POL.forEach((e,i)=>e.style.transform=`rotate(${(gd*(1+i*.22)).toFixed(2)}deg)`)};
const vong=()=>{const c=ys;ys+=(yt-ys)*.17;if(Math.abs(yt-ys)<.3)ys=yt;vt2=ys-c;mx+=(tx-mx)*.09;my+=(ty-my)*.09;if(Math.abs(tx-mx)<.002)mx=tx;if(Math.abs(ty-my)<.002)my=ty;datBia();datCua();datBai();datDay();const r=kep(ys/D.max);ti.style.transform=`scaleX(${r})`;tb.style.transform=`translateX(${r*vw}px) rotate(${r*1080}deg)`;
if(ys!==yt||mx!==tx||my!==ty||Math.abs(gd)>.03)chay=requestAnimationFrame(vong);else chay=0};
const gay=()=>{chay||(chay=requestAnimationFrame(vong))};addEventListener('scroll',()=>{yt=scrollY;if(Math.abs(yt-ys)>vh*2.5)ys=yt;gay()},{passive:true});
let hd=0;const doLai=()=>{clearTimeout(hd);hd=setTimeout(do_,180)};addEventListener('resize',doLai);new ResizeObserver(doLai).observe($('main'));do_();
HS.forEach(h=>h.addEventListener('click',()=>toi(+h.dataset.toi)));
/* chuột: bìa nghiêng nhẹ, sao rơi theo con trỏ */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){dau.addEventListener('pointermove',e=>{tx=e.clientX/vw-.5;ty=e.clientY/vh-.5;gay()},{passive:true});dau.addEventListener('pointerleave',()=>{tx=ty=0;gay()});
const SC=Array.from({length:14},(_,i)=>{const s=document.createElement('i');s.className='sao-chuot';s.style.background=['#ffca2b','#ff6b6b','#fff6e9','#7cc7ee'][i%4];document.body.append(s);return s});let k=0,lx=0,ly=0;
addEventListener('pointermove',e=>{if(e.pointerType==='touch'||doc.open||Math.hypot(e.clientX-lx,e.clientY-ly)<48)return;lx=e.clientX;ly=e.clientY;const a=Math.random()*60-30;SC[k++%14].animate([{transform:`translate(${lx}px,${ly}px) scale(.2)`,opacity:1},{transform:`translate(${lx+a*.5}px,${ly+14}px) scale(1) rotate(90deg)`,opacity:1,offset:.3},{transform:`translate(${lx+a}px,${ly+70}px) scale(.1) rotate(260deg)`,opacity:0}],{duration:800,easing:'ease-out'})},{passive:true})}
/* tiêu đề nảy từng chữ */
const cat=e=>{const t=e.textContent;let c=0;const h=t.split(' ').map(w=>`<span class="tu-chu">${[...w].map(x=>`<i style="--c:${c++}">${x}</i>`).join('')}</span>`).join(' ');e.innerHTML=`<span class="an">${t}</span><span aria-hidden="true">${h}</span>`};
const ij=new IntersectionObserver(L=>L.forEach(({isIntersecting,target:e})=>{if(!isIntersecting)return;ij.unobserve(e);e.classList.remove('chu-cho','ky-cho','cho');e.classList.add(e.matches('.chu-ky')?'ky-chay':e.matches('.loi>*')?'luot-vao':'chu-nay')}),{rootMargin:'0px 0px -12%'});
[$('.hi span'),...$$('.vang-to')].forEach(e=>{cat(e);e.classList.add('chu-cho');ij.observe(e)});
const kyt=$('.chu-ky');kyt.classList.add('ky-cho');ij.observe(kyt);
$$('.loi>*').forEach(e=>{e.style.setProperty('--tt',[...e.parentElement.children].indexOf(e));e.classList.add('cho');ij.observe(e)});
}
