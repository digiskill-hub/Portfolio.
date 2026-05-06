(function(){
'use strict';
// Loader
var loader=document.getElementById('loader');
if(loader){window.addEventListener('load',function(){setTimeout(function(){loader.classList.add('hide');},900);});}
// Lazy load data-src images
document.querySelectorAll('img[data-src]').forEach(function(img){var t=new Image();t.onload=function(){img.src=img.dataset.src;img.classList.add('loaded');};t.src=img.dataset.src;});
// Hero img eager
var hi=document.getElementById('heroImg');
if(hi){var ti=new Image();ti.onload=function(){hi.style.opacity='0.8';};ti.src=hi.src;}
// Mobile menu
var mb=document.getElementById('mobBtn'),mm=document.getElementById('mobMenu'),mi=document.getElementById('mIcon');
if(mb){mb.addEventListener('click',function(){var o=mm.classList.toggle('open');mb.setAttribute('aria-expanded',String(o));mi.className=o?'fas fa-times':'fas fa-bars';});mm.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mm.classList.remove('open');mi.className='fas fa-bars';});});}
// Nav scroll
var nav=document.getElementById('mainNav');
if(nav){window.addEventListener('scroll',function(){nav.classList.toggle('scrolled',window.scrollY>40);},{passive:true});}
// Active nav link
var path=window.location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a, #mobMenu a').forEach(function(a){var href=a.getAttribute('href');if(href===path||(path===''&&href==='index.html')){a.classList.add('active');}});
// FAQ
document.querySelectorAll('.faq-q').forEach(function(q){q.addEventListener('click',function(){var item=q.closest('.faq-item'),was=item.classList.contains('open');document.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open');});if(!was){item.classList.add('open');q.setAttribute('aria-expanded','true');}});});
// Reveal
var els=document.querySelectorAll('.rev,.rev-l,.rev-r');function reveal(){els.forEach(function(el){if(el.getBoundingClientRect().top<window.innerHeight-70)el.classList.add('in');});}window.addEventListener('scroll',reveal,{passive:true});reveal();
// Scroll top
var st=document.getElementById('stBtn');if(st){window.addEventListener('scroll',function(){st.classList.toggle('show',window.scrollY>400);},{passive:true});st.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});}
// Year
var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
})();
