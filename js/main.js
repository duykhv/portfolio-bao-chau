(function(){
var $=function(s,g){return Array.prototype.slice.call((g||document).querySelectorAll(s))},Q=function(s,g){return(g||document).querySelector(s)},H=document.documentElement,tinh=matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate,IO='IntersectionObserver'in window,hero=Q('.hero'),sk=Q('.sk'),PI=Math.PI,R=Math.random,NHIP=1070,KV='.hero,.ro,.sk';
function hinh(n){var i=new Image();i.src='assets/sticker/'+n+'.svg';i.alt='';i.draggable=false;return i}
function doc(){return innerWidth<=innerHeight}
function U(){return doc()?Math.min(innerWidth/860,innerHeight/1660):Math.min(innerWidth/1720,innerHeight/1010)}
if(IO){var im=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('ngung',!e.isIntersecting);e.target.nhin=e.isIntersecting;if(e.isIntersecting)chay();else if(e.target===sk)tatNhac()})},{rootMargin:'40px'});$(KV).forEach(function(s){im.observe(s)})}
// ===== tach chu de tung chu nay len =====
function tach(e){var s=e.textContent;if(e.className==='td')e.setAttribute('aria-label',s);e.textContent='';s.split(' ').forEach(function(w,i){if(i)e.appendChild(document.createTextNode(' '));var g=document.createElement('span');g.setAttribute('aria-hidden','true');w.split('').forEach(function(c){var b=document.createElement('b');b.textContent=c;g.appendChild(b)});if(e.className==='td')e.appendChild(g);else while(g.firstChild)e.appendChild(g.firstChild)})}
Q('h1').setAttribute('aria-label','Đặng Hà Bảo Châu');$('.td,h1>span').forEach(tach);
function nhun(b,d){b.animate([{transform:'none'},{transform:'scale(1.2,.7)',offset:.22},{transform:'translateY(-30%) scale(.9,1.14)',offset:.5},{transform:'scale(1.1,.9)',offset:.78},{transform:'none'}],{duration:520,delay:d||0,easing:'ease-out'})}
function moc(e,d){$('b',e).forEach(function(b,i){b.animate([{scale:'0',translate:'0 60%'},{scale:'1.2',translate:'0 -12%',offset:.6},{scale:'1',translate:'0 0'}],{duration:440,delay:(d||0)+i*34,fill:'backwards',easing:'ease-out'})})}
if(!tinh)$('.td b,h1 b').forEach(function(b){b.addEventListener('pointerenter',function(){if(!b.getAnimations().length)nhun(b)})});
// ===== den quet: xoe tu san khau, bam theo con tro =====
var DEN=[],mx=0,my=0,luc=-1e9,chayR=0;
function tia(g,x,a,goc){var i=document.createElement('i');i.className='tia';i.style.left=g.closest('.sk')?x+'px':'calc('+x+'*var(--u))';g.appendChild(i);DEN.push({e:i,x:x,a:a,b:a,goc:goc,h:goc?goc:0,n:DEN.length,sk:!!g.closest('.sk'),soi:g.className==='soi'})}
[-640,-470,-300,-110,110,300,470,640].forEach(function(x){tia(Q('.hero .quat'),x,x/640*36)});
[-610,-490,490,610].forEach(function(x){tia(Q('.soi'),x,x<0?-4:4)});
[-420,-210,0,210,420].forEach(function(x){tia(Q('.sk .quat'),x,x/420*28)});
function dat(o,a){o.e.style.transform='rotate('+a.toFixed(2)+'deg)'}
DEN.forEach(function(o){dat(o,o.a)});
function quet(t){chayR=0;if(document.hidden)return;var h=hero.nhin!==false,k=sk.nhin!==false&&sk.classList.contains('den');if(!h&&!k)return;var u=U(),W=innerWidth,theo=t-luc<2600&&h,rh=theo?hero.getBoundingClientRect():0;
 DEN.forEach(function(o){if(o.sk?!k:!h)return;var m=o.b+Math.sin(t/(o.soi?1500:2100)+o.n*.9)*(o.soi?7:15);if(theo&&!o.sk&&!o.soi){var dx=mx-(W/2+o.x*u),dy=rh.bottom-210*u-my;m=m*.2+.8*Math.max(-62,Math.min(62,Math.atan2(dx,Math.max(dy,90))*180/PI))}o.a+=(m-o.a)*(theo?.085:.04);dat(o,o.a)});chayR=requestAnimationFrame(quet)}
function chay(){if(!tinh&&!chayR)chayR=requestAnimationFrame(quet)}
document.addEventListener('visibilitychange',function(){chay();if(document.hidden)tatNhac()});
// ===== khan gia =====
function khan(g,W,u,cao){g.textContent='';var ds=[];[[150,-40,122],[196,-114,158]].forEach(function(h,k){var n=Math.ceil(W/(h[2]*u))+1,du=W/(n-1);for(var j=0;j<n;j++){var i=document.createElement('i'),m=hinh('khan'+((j*5+k*2)%6+1));i.style.cssText='width:'+(h[0]*u).toFixed(0)+'px;left:'+(j*du-h[0]*u/2+(k?du*.4:0)).toFixed(0)+'px;bottom:'+(h[1]*u).toFixed(0)+'px;--i:'+(j+k*3);i.appendChild(m);g.appendChild(i);ds.push({m:m,x:j*du+(k?du*.4:0),t:0})}});return ds}
function nhay(o,cao,tre){var t=performance.now();if(tinh||t-o.t<520)return;o.t=t;o.m.animate([{transform:'none'},{transform:'scale(1.06,.9)',offset:.18},{transform:'translateY(-'+cao+'%) scale(.96,1.05)',offset:.5},{transform:'none'}],{duration:540,delay:tre||0,easing:'ease-out'})}
function songKG(ds,cao){ds.forEach(function(o){nhay(o,cao||24,o.x*.55)})}
var KGh=[],KGs=[],rk=0;function dungKG(){if(rk===innerWidth+'x'+innerHeight)return;rk=innerWidth+'x'+innerHeight;KGh=khan(Q('.hero .dong'),innerWidth,U());KGs=khan(Q('.sk .dong'),sk.clientWidth,innerWidth<641?.5:.66)}
dungKG();var hk=0;addEventListener('resize',function(){clearTimeout(hk);hk=setTimeout(dungKG,200)});
if(!tinh)hero.addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;luc=performance.now();if(my>innerHeight*.68)KGh.forEach(function(o){if(Math.abs(o.x-mx)<90*U()+20)nhay(o,20)})},{passive:true});
// ===== man keo =====
function man1(g,mo,ms,tre){var a=$('.rem',g),h=g===hero&&doc()?.1:.18;a.forEach(function(r){var tu=getComputedStyle(r).transform;r.getAnimations().forEach(function(x){x.cancel()});r.style.transform='scaleX('+(mo?h:1)+')';if(!tinh)r.animate([{transform:tu==='none'?'scaleX(1)':tu},{transform:'scaleX('+(mo?h*.75:1.03)+')',offset:.82},{transform:'scaleX('+(mo?h:1)+')'}],{duration:ms||1100,delay:tre||0,fill:'backwards',easing:'cubic-bezier(.6,0,.25,1)'})});g.dong=!mo}
$('.hero .rem').forEach(function(r){r.addEventListener('click',function(){man1(hero,hero.dong,1000)})});
// ===== phao giay =====
var GI=['giay1','giay2','giay3','giay4','giay5'];
function no(x,y,n,xa,len){if(tinh)return;for(var i=0;i<n;i++)(function(i){var t=hinh(GI[i%5]),a=len?-PI/2+(R()-.5)*1.5:PI*2*i/n+R()*.5,d=xa*(.5+R()*.8),s=.35+R()*.6,X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d;t.className='no2';document.body.appendChild(t);t.animate([{transform:'translate('+(x-20)+'px,'+(y-20)+'px) scale(0)'},{transform:'translate('+(X-20)+'px,'+(Y-20)+'px) scale('+s+') rotate('+(R()*300-150)+'deg)',opacity:1,offset:len?.35:.45,easing:'ease-in'},{transform:'translate('+(X+(R()-.5)*120-20)+'px,'+(Y+(len?xa*1.1:80))+'px) scale('+s*.8+') rotate('+(R()*900-450)+'deg)',opacity:0}],{duration:len?2100+R()*900:850+R()*350,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=function(){t.remove()}})(i)}
addEventListener('pointerdown',function(e){if(e.button===0&&!e.target.closest('dialog,.tro,.led,.deo'))no(e.clientX,e.clientY,6,70)});
function vui(e){e.classList.add('vui');setTimeout(function(){e.classList.remove('vui')},900)}
function dien(){var r=Q('.led').getBoundingClientRect(),u=U();no(r.left,r.bottom,17,460*u,1);no(r.right,r.bottom,17,460*u,1);songKG(KGh,30);$('.q').forEach(vui);$('h1 b').forEach(function(b,i){nhun(b,i*40)})}
if(!tinh)Q('.led').addEventListener('click',dien);
// ===== mat nhin theo chuot, chop mat =====
var cho2=0,nx=0,ny=0,mat=$('.ng').map(function(e){return[e,e.closest(KV)]});
function nhin(){cho2=0;mat.filter(function(m){return m[1]&&m[1].nhin!==false}).map(function(m){var r=m[0].ownerSVGElement.getBoundingClientRect(),x=nx-r.left-r.width/2,y=ny-r.top-r.height*.35,d=Math.hypot(x,y)||1,k=Math.min(1,d/120);return[m[0],x/d*k*4.5,y/d*k*4]}).forEach(function(m){m[0].style.transform='translate('+m[1].toFixed(1)+'px,'+m[2].toFixed(1)+'px)'})}
if(!tinh){addEventListener('pointermove',function(e){nx=e.clientX;ny=e.clientY;if(!cho2)cho2=requestAnimationFrame(nhin)},{passive:true});
setInterval(function(){if(document.hidden)return;var k=$('.thu').filter(function(e){var v=e.closest(KV);return v&&v.nhin});if(!k.length)return;var e=k[R()*k.length|0];e.classList.add('nhay');setTimeout(function(){e.classList.remove('nhay')},170)},900)}
// ===== mo man =====
if(!tinh){$('.hero .rem').forEach(function(r){r.style.transform='scaleX(1)'});man1(hero,true,1500,450);$('.hero .rem').forEach(function(r){r.getAnimations()[0].effect.setKeyframes([{transform:'scaleX(1)'},{transform:'scaleX('+(doc()?.075:.135)+')',offset:.82},{transform:'scaleX('+(doc()?.1:.18)+')'}])});
 moc(Q('.w1'),1450);moc(Q('.w2'),1650);[Q('.led .cd'),Q('.pf'),Q('.nganh')].forEach(function(e,i){e.animate([{opacity:0,scale:'.5'},{opacity:1,scale:'1.07',offset:.65},{opacity:1,scale:'1'}],{duration:460,delay:[1200,2050,2200][i],fill:'backwards',easing:'ease-out'})});
 $('.q').forEach(function(s,i){s.animate([{translate:'0 130%',opacity:0},{translate:'0 -14%',opacity:1,offset:.65},{translate:'0 0',opacity:1}],{duration:640,delay:1500+i*130,fill:'backwards',easing:'ease-out'});s.addEventListener('click',function(){vui(s);s.animate([{transform:'none'},{transform:'scale(1.12,.82)',offset:.25},{transform:'translateY(-34%) scale(.94,1.08)',offset:.55},{transform:'none'}],{duration:560,easing:'ease-out'});var r=s.getBoundingClientRect();no(r.left+r.width/2,r.top+r.height*.2,9,150*U())})});
 setTimeout(function(){songKG(KGh,26)},1700);
 var ro=Q('.roi'),K=[],W=hero.clientWidth,h=hero.clientHeight;for(var i=0;i<(W<700?7:16);i++){var f=hinh(GI[i%5]),x=W*R(),s=.4+R()*.5;ro.appendChild(f);K.push(f.animate([{transform:'translate('+x+'px,-60px) scale('+s+')'},{transform:'translate('+(x+50)+'px,'+h*.33+'px) scale('+s+') rotate(200deg)',offset:.33},{transform:'translate('+(x-40)+'px,'+h*.66+'px) scale('+s+') rotate(-60deg)',offset:.66},{transform:'translate('+(x+30)+'px,'+(h+60)+'px) scale('+s+') rotate(240deg)'}],{duration:11000+R()*8000,delay:-R()*18000,iterations:Infinity}))}
 if(IO)new IntersectionObserver(function(e){K.forEach(function(a){e[0].isIntersecting?a.play():a.pause()})}).observe(hero)}
// ===== day den: bong bat sang lan luot =====
$('.day button').forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('sang');if(!tinh)b.animate([{rotate:'0deg'},{rotate:'22deg',offset:.25},{rotate:'-15deg',offset:.5},{rotate:'8deg',offset:.75},{rotate:'0deg'}],{duration:800,easing:'ease-in-out'})})});
if(tinh)$('.day button').forEach(function(b){b.classList.add('sang')});
// ===== the deo dung dua, keo duoc =====
(function(){var g=Q('.deo'),a=0,v=0,on=0,giu=null,px=null;if(tinh)return;
 function b(){v+=-a*.012;v*=.975;if(giu!==null){v+=(giu-a)*.09;v*=.8}a+=v;g.style.transform='rotate('+a.toFixed(2)+'deg)';if(giu!==null||Math.abs(a)>.03||Math.abs(v)>.01)requestAnimationFrame(b);else{on=0;a=v=0;g.style.transform=''}}
 function kich(){if(!on){on=1;requestAnimationFrame(b)}}g.vao=function(){v+=1.6;kich()};
 g.addEventListener('pointermove',function(e){if(giu===null&&px!==null){v+=Math.max(-14,Math.min(14,e.clientX-px))*.022;kich()}px=e.clientX},{passive:true});g.addEventListener('pointerleave',function(){px=null});
 g.addEventListener('pointerdown',function(e){var p=g.parentNode.getBoundingClientRect(),cx=p.left+g.offsetLeft+g.offsetWidth/2,cy=p.top,g0=Math.atan2(cx-e.clientX,e.clientY-cy)*180/PI-a;giu=a;g.classList.add('giu');kich();function di(z){giu=Math.max(-32,Math.min(32,Math.atan2(cx-z.clientX,Math.max(60,z.clientY-cy))*180/PI-g0))}function tha(){giu=null;g.classList.remove('giu');removeEventListener('pointermove',di);removeEventListener('pointerup',tha);removeEventListener('pointercancel',tha)}addEventListener('pointermove',di);addEventListener('pointerup',tha);addEventListener('pointercancel',tha)})})();
// ===== sticker hai ben le =====
var dan=Q('.dan'),SK=['ve','loa','not','taingh','duquay','mic','phao','bang','den','bong','dan','vecon','anh','que','leu','dam','the','ly','trong','sao','guong','loatay','phim','may','vong','phimbang','song','dongho'],rongcu=0,is=IO&&!tinh?new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('lu',e.isIntersecting&&!!e.target.dataset.l)})}):null;
function rai(){var W=H.clientWidth,M=dan.parentNode,r=M.getBoundingClientRect(),le=r.left+16;if(W===rongcu)return;rongcu=W;if(is)is.disconnect();dan.textContent='';if(le<100)return;
 var cot=Math.max(1,Math.floor(le/205)),o=le/cot,cao=M.offsetHeight,f=document.createDocumentFragment(),n=0,rd=function(k){var v=Math.sin(k*127.1+3.7)*43758.5;return v-Math.floor(v)};
 for(var b=0;b<2;b++)for(var c=0;c<cot;c++)for(var y=60+(c%2)*170+b*80,h=0;y<cao-190;y+=340,h++){n++;var s=Math.min(o-10,126+rd(n)*56),g=hinh(SK[(h*9+c*5+b*13)%SK.length]),x=c*o+(o-s)*rd(n+500);g.className='st';g.style.cssText='width:'+s.toFixed(0)+'px;height:'+s.toFixed(0)+'px;top:'+(y+rd(n+90)*80).toFixed(0)+'px;'+(b?'right':'left')+':'+(x-r.left).toFixed(0)+'px;--r:'+(rd(n+40)*32-16).toFixed(0)+'deg';if(n%3===0)g.dataset.l=1;f.appendChild(g);if(is)is.observe(g)}
 dan.appendChild(f)}
rai();var hr=0;addEventListener('resize',function(){clearTimeout(hr);hr=setTimeout(rai,200)});
if(!tinh)document.addEventListener('click',function(e){if(e.target.classList.contains('st')&&!e.target.closest('a,button'))e.target.animate([{scale:'1'},{scale:'.7',offset:.2},{scale:'1.3',rotate:'200deg',offset:.6},{scale:'1',rotate:'360deg'}],{duration:620,easing:'ease-out'})});
// ===== hien dan khi cuon =====
if(!tinh&&IO){var ds=$('.td,.deo,.gtc>:not(.td),.nd li,.ro,.bon section,.cuon,.nguon li,.dt figure,.cr li,.so8 li,.mc figure,.nk li,.cap>div,.gd li,.b5 .cao,.ng7 figure,.goi,.day,.pad button'),hien=function(e,tre){e.classList.remove('an');
 if(e.matches('.td')){moc(e);return}
 if(e.matches('.deo')){e.vao();return}
 if(e.matches('.day')){Q('path',e).animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1000,fill:'backwards',easing:'cubic-bezier(.5,0,.3,1)'});$('button',e).forEach(function(b,i){b.animate([{scale:'0'},{scale:'1.3',offset:.6},{scale:'1'}],{duration:340,delay:150+i*70,fill:'backwards',easing:'ease-out'});setTimeout(function(){b.classList.add('sang')},700+i*110)});return}
 if(e.matches('.ro')){Q('svg',e).animate([{transform:'translateY(100%)'},{transform:'translateY(-7%)',offset:.7},{transform:'none'}],{duration:700,delay:250,fill:'backwards',easing:'ease-out'});return}
 if(e.matches('.nd li,.nk li,.nguon li')){e.animate([{opacity:0,translate:'0 -34px',rotate:'-5deg'},{opacity:1,translate:'0 5px',rotate:'1.5deg',offset:.7},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:480,delay:tre||0,fill:'backwards',easing:'ease-out'});return}
 e.animate([{opacity:0,translate:'0 26px'},{opacity:1,translate:'0 0'}],{duration:500,delay:tre||0,fill:'backwards',easing:'ease-out'})},
 io=new IntersectionObserver(function(es){var k=0;es.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);hien(x.target,k++*60)}})},{rootMargin:'0px 0px -7% 0px'});ds.forEach(function(e){if(e.getBoundingClientRect().top>innerHeight*.9){e.classList.add('an');io.observe(e)}})}
else $('.day button').forEach(function(b){b.classList.add('sang')});
// ===== chuyen phan: tam ve lon roi xuong roi bi xe doi =====
var man=Q('.man'),mt=Q('.mt'),mp=Q('.mp'),ban=0;
$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(ev){var h=a.getAttribute('href');if(tinh||ban||a.classList.contains('bo')||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;ev.preventDefault();ban=1;var d=Q(h==='#'?'body':h),k=h.match(/bai-(\d)/),ten=k?'Bài '+k[1]:h==='#'?'Bảo Châu':h==='#tong-ket'?'Tổng kết':'Giới thiệu';$('b',man).forEach(function(b){b.textContent=ten});man.style.visibility='visible';
 [mt,mp].forEach(function(e,i){var x=e.animate([{transform:'translateY(-112%)'},{transform:'translateY(1.5%)',offset:.8},{transform:'none'}],{duration:480,fill:'both',easing:'cubic-bezier(.5,0,.3,1)'});if(i)x.onfinish=function(){H.style.scrollBehavior='auto';if(h==='#')scrollTo(0,0);else d.scrollIntoView();H.style.scrollBehavior='';history.pushState(null,'',h==='#'?location.pathname:h);if(h!=='#'){d.setAttribute('tabindex','-1');d.focus({preventScroll:true});d.style.outline='none'}cuon();
  [mt,mp].forEach(function(e,i){var m=i?1:-1;e.animate([{transform:'none'},{transform:'translateX('+m*1.5+'%) rotate('+m*1.2+'deg)',offset:.22},{transform:'translate('+m*125+'%,16%) rotate('+m*17+'deg)'}],{duration:760,delay:260,fill:'both',easing:'cubic-bezier(.6,0,.4,1)'}).onfinish=function(){if(i){man.style.visibility='hidden';ban=0}}})}})})});
// ===== thanh dieu huong + tien do =====
var nav=$('.thanh nav>a'),so=$('.so a'),cho=0,tien=Q('.tien');
function cuon(){cho=0;var y=innerHeight*.35,T=nav.concat(so).map(function(a){return Q(a.getAttribute('href')).getBoundingClientRect().top}),j=-1,i=-1,m=H.scrollHeight-innerHeight;if(T[1]<=y)j=1;else{for(var k=0;k<6;k++)if(T[k+2]<=y)i=k;if(i<0&&T[0]<=y)j=0}tien.style.setProperty('--t',(m>0?Math.min(1,scrollY/m):0).toFixed(4));
 [[nav,j],[so,i]].forEach(function(p){p[0].forEach(function(a,k){a.classList.toggle('dang',k===p[1]);if(k===p[1])a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})})}
addEventListener('scroll',function(){if(!cho)cho=requestAnimationFrame(cuon)},{passive:true});addEventListener('resize',cuon);cuon();
// ===== ban dieu khien san khau =====
var eq=Q('.eq'),bay=Q('.bay'),AC=null,ra=null,hen=0,not=0,tg=0;
for(var z=0;z<18;z++){var ei=document.createElement('i');ei.style.cssText='--g:'+(260+z*97%310)+'ms;--e:-'+(z*83%400)+'ms;--z:'+(.35+(z*37%60)/100).toFixed(2);eq.appendChild(ei)}
function nut(k){return Q('[data-pad='+k+']')}
function danh(b,on){nut(b).setAttribute('aria-pressed',on)}
// nhac tu tong hop: trong, bass, giai dieu, 112 nhip/phut
function keu(f,t,d,l,w){var o=AC.createOscillator(),g=AC.createGain();o.type=w;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(l,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(ra);o.start(t);o.stop(t+d+.02);return o}
var HA=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]],GD=[3,1,2,3,0,2,3,2],hz=function(m){return 440*Math.pow(2,(m-69)/12)};
function ghi(){while(tg<AC.currentTime+.35){var c=HA[(not>>3)%4],b=not%8;keu(hz(c[GD[b]]+12),tg,.32,.13,'triangle');if(b%2===0){var o=keu(120,tg,.17,.42,'sine');o.frequency.exponentialRampToValueAtTime(42,tg+.13);keu(hz(c[0]-12),tg,.3,.16,'sawtooth')}not++;tg+=60/112/2}}
function batNhac(){var A=window.AudioContext||window.webkitAudioContext;sk.classList.add('nhac');danh('nhac',true);if(!A)return;if(!AC){AC=new A();ra=AC.createGain();ra.gain.value=.5;var l=AC.createBiquadFilter();l.type='lowpass';l.frequency.value=3600;ra.connect(l);l.connect(AC.destination)}AC.resume();ra.gain.setTargetAtTime(.5,AC.currentTime,.02);not=0;tg=AC.currentTime+.06;clearInterval(hen);ghi();hen=setInterval(ghi,120)}
function tatNhac(){if(!hen&&!(sk&&sk.classList.contains('nhac')))return;clearInterval(hen);hen=0;sk.classList.remove('nhac');danh('nhac',false);if(AC)ra.gain.setTargetAtTime(0,AC.currentTime,.05)}
var LAM={den:function(){var b=sk.classList.toggle('den');danh('den',b);chay()},nhac:function(){sk.classList.contains('nhac')?tatNhac():batNhac()},man:function(){man1(sk,sk.dong,900);danh('man',!!sk.dong)},
phao:function(){var r=sk.getBoundingClientRect();no(r.left+r.width*.12,r.bottom-70,15,r.height*.95,1);no(r.right-r.width*.12,r.bottom-70,15,r.height*.95,1)},
khoi:function(){if(tinh)return;for(var i=0;i<14;i++)(function(i){var b=document.createElement('b'),s=130+R()*150,x=sk.clientWidth*(i%2?1-i*.03:i*.03),m=i%2?-1:1;b.style.cssText='width:'+s+'px;height:'+s*.7+'px;left:'+(x-s/2)+'px;bottom:'+(20+R()*30)+'px';bay.appendChild(b);b.animate([{opacity:0,transform:'scale(.3)'},{opacity:.95,offset:.25},{opacity:0,transform:'translate('+m*(160+R()*340)+'px,-'+(20+R()*90)+'px) scale(1.7)'}],{duration:3200+R()*1600,delay:i*70,fill:'both',easing:'ease-out'}).onfinish=function(){b.remove()}})(i)},
bong:function(){if(tinh)return;for(var i=0;i<16;i++)(function(){var b=document.createElement('u'),s=24+R()*46,x=R()*sk.clientWidth,h=sk.clientHeight;b.style.cssText='width:'+s+'px;height:'+s+'px;left:'+x+'px;bottom:-60px';bay.appendChild(b);b.animate([{transform:'none'},{transform:'translate('+(R()*80-40)+'px,-'+h*.55+'px)',offset:.55},{transform:'translate('+(R()*120-60)+'px,-'+(h+90)+'px)'}],{duration:3000+R()*2400,delay:R()*900,fill:'both',easing:'ease-in-out'}).onfinish=function(){b.remove()}})()},
song:function(){songKG(KGs,34);$('.nv .thu').forEach(vui)},
dien:function(){if(!sk.dong){man1(sk,false,500)}LAM.khoi();setTimeout(function(){if(!sk.classList.contains('den'))LAM.den();man1(sk,true,1300);danh('man',false);if(!sk.classList.contains('nhac')&&sk.nhin!==false)batNhac()},tinh?0:800);setTimeout(function(){LAM.phao();LAM.song();LAM.bong()},tinh?0:1900)}};
$('.pad button').forEach(function(b){b.addEventListener('click',function(){LAM[b.dataset.pad]()});if(!/den|nhac|man/.test(b.dataset.pad))b.removeAttribute('aria-pressed')});
man1(sk,true,1);
// ===== xem bao cao, phong to anh =====
var d=Q('#xem'),k=Q('.khung',d);
function mo(n,ds,mot){Q('#xem-ten').textContent=n;k.textContent='';k.classList.toggle('mot',mot);ds.forEach(function(s,i){var g=new Image();g.alt=mot?n:n+', trang '+(i+1);if(!mot){g.width=1100;g.height=1424;g.loading=i>1?'lazy':'eager'}g.src=s;k.appendChild(g)});H.style.overflow='hidden';d.showModal();k.scrollTop=0;if(!tinh)d.animate([{opacity:0,transform:'translateY(60px) scale(.94)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.3,1.4,.5,1)'})}
$('[data-bao]').forEach(function(b){b.addEventListener('click',function(){var ds=[];for(var p=1;p<=+b.dataset.trang;p++)ds.push('assets/trang/b'+b.dataset.bao+'-'+p+'.webp');mo('Báo cáo Bài '+b.dataset.bao,ds,false)})});
$('[data-anh]').forEach(function(b){b.addEventListener('click',function(){mo(Q('img',b).alt,[b.dataset.anh],true)})});
Q('#dong').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('close',function(){H.style.overflow='';k.textContent=''});
chay();
})();
