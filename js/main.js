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
})();
