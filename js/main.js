(function(){'use strict';
var Q=function(s){return document.querySelector(s)},A=function(s){return [].slice.call(document.querySelectorAll(s))},H=document.documentElement,d=Q('#xem'),k=Q('.khung');
// to sang muc dang xem tren thanh dieu huong
var ma=A('.thanh a'),dich=ma.map(function(a){return Q(a.getAttribute('href'))}),cho=0;
function xet(){cho=0;var n=-1;dich.forEach(function(e,i){if(e.getBoundingClientRect().top<innerHeight*.2)n=i});if(innerHeight+scrollY>=H.scrollHeight-4)n=dich.length-1;ma.forEach(function(a,i){a.classList.toggle('nay',i===n);if(i===n)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
addEventListener('scroll',function(){if(!cho)cho=requestAnimationFrame(xet)},{passive:true});addEventListener('resize',xet);xet();
// xem bao cao, phong to anh
function mo(n,ds,mot){Q('#xem-ten').textContent=n;k.textContent='';k.classList.toggle('mot',mot);ds.forEach(function(s,i){var g=new Image();g.alt=mot?n:n+', trang '+(i+1);if(!mot){g.width=1100;g.height=1424;g.loading=i>1?'lazy':'eager'}g.src=s;k.appendChild(g)});H.style.overflow='hidden';d.showModal();k.scrollTop=0}
A('[data-bao]').forEach(function(b){b.onclick=function(){var i=b.dataset.bao,ds=[];for(var t=1;t<=+b.dataset.trang;t++)ds.push('assets/trang/b'+i+'-'+t+'.webp');mo('Báo cáo Bài '+i,ds,false)}});
A('.mo').forEach(function(b){b.onclick=function(){mo(b.querySelector('img').alt,[b.dataset.anh],true)}});
Q('#dong').onclick=function(){d.close()};d.onclick=function(e){if(e.target===d)d.close()};d.addEventListener('close',function(){H.style.overflow='';k.textContent=''});

// ===== hieu ung =====
var it=matchMedia('(prefers-reduced-motion:reduce)').matches,R=function(a,b){return a+Math.random()*(b-a)},NAY='cubic-bezier(.3,1.8,.5,1)';
// giay mau roi (DOM, tu xoa)
function giay(x,y,n){if(it)return;var m=['#FF76B3','#EE3F8C','#B596F5','#FFD27A','#FFFFFF'];for(var i=0;i<n;i++){var e=document.createElement('i'),a=R(0,6.28),v=R(60,210),w=R(8,17);e.className='giay';e.style.cssText='width:'+w+'px;height:'+(i%3?w:w*.5)+'px;border-radius:'+(i%2?'50%':'4px')+';background:'+m[i%5];document.body.appendChild(e);
var t=function(k,dy,s){return'translate('+(x+Math.cos(a)*v*k)+'px,'+(y+Math.sin(a)*v*k+dy)+'px) rotate('+k*R(300,700)+'deg) scale('+s+')'};e.animate([{transform:t(0,0,.4)},{transform:t(.85,-20,1),offset:.35,easing:'ease-in'},{transform:t(1.05,240,.7),opacity:.1}],{duration:R(1000,1700),easing:'cubic-bezier(.1,.8,.4,1)',fill:'forwards'}).onfinish=function(){this.effect.target.remove()}}}
var tam=function(e){var r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
// vat the xoay: anh 24 goc
function khung(e,g){var f=((Math.round(g)%24)+24)%24;if(e._f===f)return;e._f=f;e.style.backgroundPosition=(f%6)*20+'% '+Math.floor(f/6)*100/3+'%'}
var xo=A('.xo'),thay=new Set(),io=new IntersectionObserver(function(l){l.forEach(function(x){x.isIntersecting?thay.add(x.target):thay.delete(x.target)});chay()},{rootMargin:'80px'}),rf=0,cuonY=scrollY;
xo.forEach(function(e){e._g=0;e._v=0;io.observe(e)});
function buoc(){rf=0;var y=scrollY,dy=y-cuonY,con=false;cuonY=y;thay.forEach(function(e){if(e._k)return;if(!it&&e.classList.contains('keo'))e._v+=dy*.0016;var dich=e._h?.32:0;e._v+=(dich-e._v)*.06;e._g+=e._v;
if(!dich&&Math.abs(e._v)<.06){e._v=0;var r=Math.round(e._g/24)*24;if(Math.abs(r-e._g)>.4){e._g+=(r-e._g)*.09;con=true}}else con=true;khung(e,e._g)});if(con)chay()}
function chay(){if(!rf)rf=requestAnimationFrame(buoc)}addEventListener('scroll',chay,{passive:true});
A('.xo.keo').forEach(function(e){var x0,g0,xt;e.onpointerdown=function(v){x0=xt=v.clientX;g0=e._g;e._k=1;e.setPointerCapture(v.pointerId)};e.onpointermove=function(v){if(!e._k){return}e._v=(v.clientX-xt)*.08;xt=v.clientX;e._g=g0+(v.clientX-x0)/13;khung(e,e._g)};e.onpointerup=e.onpointercancel=function(){e._k=0;chay()}});
// the bai tap: nghieng theo chuot, vat the quay
A('.nd a').forEach(function(a){var o=a.querySelector('.xo');a.onpointermove=function(v){if(it||v.pointerType==='touch')return;var r=a.getBoundingClientRect();a.style.setProperty('--ry',((v.clientX-r.left)/r.width-.5)*14+'deg');a.style.setProperty('--rx',-((v.clientY-r.top)/r.height-.5)*12+'deg')};a.onpointerenter=function(){if(!it){o._h=1;chay()}};a.onpointerleave=function(){o._h=0;a.style.removeProperty('--rx');a.style.removeProperty('--ry');chay()}});
// keo tha do choi, tha tay thi bat ve cho cu
A('.do').forEach(function(e){var s=e.firstChild,x,y,k=0;e.onpointerdown=function(v){if(v.button)return;k=1;x=v.clientX;y=v.clientY;e.setPointerCapture(v.pointerId);e.style.zIndex=5};e.onpointermove=function(v){if(k)s.style.transform='translate('+(v.clientX-x)+'px,'+(v.clientY-y)+'px) scale(1.12)'};e.onpointerup=e.onpointercancel=function(){if(!k)return;k=0;var c=s.style.transform||'scale(.8)';s.style.transform='';e.style.zIndex='';if(!it)s.animate([{transform:c},{transform:'none'}],{duration:900,easing:'cubic-bezier(.2,1.9,.4,1)'})}});
// hero: chieu sau theo chuot
var hero=Q('.hero'),kh=Q('.khung3'),hs=A('.canh .do'),mx=0,my=0,hr=0;
if(!it&&matchMedia('(hover:hover)').matches)hero.addEventListener('pointermove',function(v){mx=v.clientX/innerWidth-.5;my=v.clientY/innerHeight-.5;if(!hr)hr=requestAnimationFrame(function(){hr=0;hs.forEach(function(e){var s=+e.dataset.s;e.style.setProperty('--px',-mx*46*s+'px');e.style.setProperty('--py',-my*34*s+'px')});kh.style.setProperty('--ry',mx*18+'deg');kh.style.setProperty('--rx',-my*12+'deg')})});
hs.forEach(function(e){e.style.transition='transform .5s ease-out'});
// chu bong bay: phong len khi mo trang, re vao thi nun, bam thi no
A('.ch').forEach(function(c,i){var g=c.firstChild;if(it)return;g.animate([{transform:'scale(0,.1)'},{transform:'scale(1.16,.86)',offset:.55},{transform:'scale(.95,1.07)',offset:.78},{transform:'none'}],{duration:820,delay:180+i*75,easing:'ease-out',fill:'backwards'});
c.onpointerenter=function(){if(g._b)return;g.animate([{transform:'none'},{transform:'scale(1.2,.74)'},{transform:'scale(.88,1.18) translateY(-7%)'},{transform:'scale(1.05,.95)'},{transform:'none'}],{duration:650,easing:'ease-out'})};
c.onclick=function(){if(g._b)return;g._b=1;var t=tam(g);giay(t[0],t[1],16);g.animate([{transform:'none',opacity:1},{transform:'scale(1.5)',opacity:0,offset:.1},{transform:'scale(0)',opacity:0,offset:.42},{transform:'scale(.05)',opacity:1,offset:.43},{transform:'scale(1.15,.88)',opacity:1,offset:.8},{transform:'none',opacity:1}],{duration:1700}).onfinish=function(){g._b=0}}});
if(!it)[Q('.khung3'),Q('.bucd')].forEach(function(e,i){e.animate([{translate:'0 '+(i?60:-90)+'%',opacity:0},{translate:'0 0',opacity:1}],{duration:950,delay:i?0:320,easing:'cubic-bezier(.3,1.35,.5,1)',fill:'backwards'})});
// bong bay bay len sau noi dung, bam thi no
if(!it){var tr=Q('.troi');for(var i=0;i<(innerWidth<900?3:7);i++)(function(i){var b=document.createElement('button'),w=R(64,120);b.tabIndex=-1;b.style.width=w+'px';b.innerHTML='<img src="assets/3d/bay'+(i%3===2?2:'')+'.webp" alt="" draggable="false">';tr.appendChild(b);
function bay(dau){var le=Math.max(0,(innerWidth-1180)/2-w*.7),x=R(-w*.45,le);b.style.left=(i%2?innerWidth-w-x:x)+'px';b.firstChild.style.opacity='';var a=b.animate([{transform:'translate(0,0) rotate(-5deg)'},{transform:'translate('+R(-40,40)+'px,-65vh) rotate(6deg)'},{transform:'translate(0,-135vh) rotate(-4deg)'}],{duration:R(17000,28000)});if(dau)a.currentTime=R(0,15000);a.onfinish=function(){bay()};
b.onclick=function(){var t=tam(b);giay(t[0],t[1],18);b.onclick=null;b.firstChild.animate([{transform:'none',opacity:1},{transform:'scale(1.5)',opacity:0}],{duration:130,fill:'forwards'}).onfinish=function(){this.cancel();a.cancel();setTimeout(bay,R(600,2500))}}}bay(1)})(i)}
// chuyen muc: bong hong phong to roi thu lai
var ban=0,toi='';function den(h){var e=h==='#'?null:Q(h);window.scrollTo({top:e?e.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(H).scrollPaddingTop):0,behavior:'instant'});cuonY=scrollY;history.replaceState(null,'',h==='#'?location.pathname+location.search:h);if(e){e.tabIndex=-1;e.focus({preventScroll:true});e.style.outline='none'}}
A('.thanh a,.nd a,.hero .nut,footer a').forEach(function(a){a.addEventListener('click',function(v){var h=a.getAttribute('href');if(it)return;v.preventDefault();toi=h;if(ban){if(ban===2)den(h);return}ban=1;var m=document.createElement('div'),t=v.clientX||v.clientY?[v.clientX,v.clientY]:tam(a),r=Math.hypot(Math.max(t[0],innerWidth-t[0]),Math.max(t[1],innerHeight-t[1]))+20;m.className='man3';
var so=h.match(/bai-(\d)/),ten=so?'b'+so[1]:h==='#gioi-thieu'?'mic':h==='#tong-ket'?'sao':'tim';
['#FF9FCB','#FFC4DE'].forEach(function(c){var i=document.createElement('i');i.style.cssText='left:'+(t[0]-r)+'px;top:'+(t[1]-r)+'px;width:'+2*r+'px;height:'+2*r+'px;background:'+c;m.appendChild(i)});var o=document.createElement('span');o.className='xo';o.style.setProperty('--a','url(../assets/3d/x-'+ten+'.webp)');m.appendChild(o);document.body.appendChild(m);
var c=m.children;[0,1].forEach(function(i){c[i].animate([{transform:'scale(0)'},{transform:'scale(1)'}],{duration:430,delay:i*90,easing:'cubic-bezier(.5,0,.3,1)',fill:'both'})});
o.animate([{transform:'scale(0)'},{transform:'scale(1.1)',offset:.35},{transform:'scale(1)',offset:.7},{transform:'scale(0)'}],{duration:980,delay:170,easing:'ease-out',fill:'both'});
var b0=performance.now();(function q(){if(!m.isConnected)return;khung(o,(performance.now()-b0)/38);requestAnimationFrame(q)})();
setTimeout(function(){ban=2;den(toi);m.style.pointerEvents='none';c[0].style.visibility='hidden';c[1].animate([{transform:'scale(1)',borderRadius:'50%'},{transform:'scale(0)',borderRadius:'50%'}],{duration:520,delay:360,easing:'cubic-bezier(.6,0,.4,1)',fill:'both'}).onfinish=function(){m.remove();ban=0}},560)})});
// hop qua
var qua=Q('.qua');function moq(){qua.classList.add('mo3');var t=tam(qua);giay(t[0],t[1]-30,46)}
if(it)qua.classList.add('mo3');else new IntersectionObserver(function(l,o){if(l[0].isIntersecting){o.disconnect();setTimeout(moq,450)}},{threshold:.75}).observe(qua);
qua.onclick=function(){if(it)return;if(qua.classList.contains('mo3')){qua.classList.remove('mo3');setTimeout(moq,650)}else moq()};
// khong chay hoat canh ngoai man hinh
var ng=new IntersectionObserver(function(l){l.forEach(function(x){x.target.classList.toggle('nghi',!x.isIntersecting)})},{rootMargin:'100px'});A('.hero,.muc').forEach(function(e){ng.observe(e)});

})();
