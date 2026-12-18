const $=s=>document.querySelector(s), home=$('#home'),reader=$('#reader'),menu=$('#menu');
const phoneLayout=matchMedia('(max-width:720px)');
function placeTrust(){
 const trust=$('#trust');
 const delivery=$('#trust a[href="./trust/delivery.jpg"]');
 if(phoneLayout.matches){
  home.prepend($('.sales'));
  $('.proof').prepend(delivery);
  $('.proof').append($('.quotes'));
 }else{
  $('.cards').after(trust);
  trust.prepend($('.sales'));
  $('.reports').append(delivery);
  $('.proof').prepend($('.quotes'));
 }
}
placeTrust();
phoneLayout.addEventListener('change',placeTrust);
let active,index=0,origin;
history.scrollRestoration='manual';
function show(n){
 if(!active||n<0||n>4)return;
 index=n;
 active.querySelectorAll('article').forEach((a,i)=>a.setAttribute('aria-hidden',i!==n));
 const prev=active.querySelector('[data-step="-1"]');
 prev.disabled=n===0;
 history.replaceState({...history.state,shot:n},'');
}
const modules=[...home.querySelectorAll('details[name="posting"]')];
function expandModule(section){
 for(const other of modules)other.open=other===section;
}
home.addEventListener('click',event=>{
 const section=event.target.closest('details[name="posting"] > summary')?.parentElement;
 if(!section)return;
 event.preventDefault();
 if(section.open){section.open=false;return}
 expandModule(section);
 const box=section.getBoundingClientRect();
 if(box.top<$('header').offsetHeight || box.bottom>innerHeight)section.scrollIntoView({block:'start'});
});
function render(restore=false){
 menu.open=false;
 const hash=location.hash.slice(1);
 active=/^p[1-5]$/.test(hash)?$('[data-topic="'+hash+'"]'):null;
 $('.editorial-hero').hidden=!!active;home.hidden=!!active;reader.hidden=!active;
 document.querySelectorAll('[data-topic]').forEach(p=>p.hidden=p!==active);
 document.querySelectorAll('.tabs a').forEach(a=>{
 if(a.hash===location.hash)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 });
 if(active){
 active.querySelectorAll('details').forEach(el=>el.open=el.matches('.topic-overview'));
 show(restore?history.state?.shot||0:0);
 window.scrollTo(0,0);
 }else{
 if(hash==='trust'){(phoneLayout.matches?$('.sales'):$('#trust')).scrollIntoView();return}
 if(hash==='topics' && history.state?.homeY==null){(phoneLayout.matches?$('.mobile-heading'):home).scrollIntoView();return}
 const target=document.getElementById(hash);
 if(target&&home.contains(target)){
 const section=target.closest('details');
 if(section){expandModule(section);section.scrollIntoView();return}
 }
 window.scrollTo(0,history.state?.homeY||0);
 }
}
function visit(hash){
 const homeY=home.hidden?history.state?.homeY:scrollY;
 if(!home.hidden) history.replaceState({homeY},'');
 history[hash===location.hash?'replaceState':'pushState']({homeY},'',hash);
 render();
}
document.addEventListener('click',e=>{
 if(!menu.contains(e.target))menu.open=false;
 const link=e.target.closest('a[href^="#"]');
 if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();
 if(link.matches('#menu a[href="#topics"]')){menu.open=false;expandModule(null);history.pushState(null,'','#topics');render();return}
 if(link.matches('.editorial-button')){
  history.replaceState({homeY:scrollY},'');
  history.pushState(null,'','#topics');
  home.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  return;
 }
 visit(link.hash);return}
 const btn=e.target.closest('button');
 if(!btn||!active)return;
 if(btn.dataset.jump){
 show(+btn.dataset.jump);
 active.querySelector('.deck').scrollIntoView({block:'start'});
 window.scrollBy(0,-$('.tabs').offsetHeight-$('header').offsetHeight-6);
 }else if(index===4&&btn.dataset.step==='1')visit('#p'+(Number(active.dataset.topic.slice(1))%5+1));
 else show(index+Number(btn.dataset.step));
});
reader.addEventListener('pointerdown',e=>{
 origin=null;
 if(!e.isPrimary||e.button!==0||!e.target.closest('.deck')||e.target.closest('button'))return;
 origin=e;
 reader.setPointerCapture(e.pointerId);
});
reader.addEventListener('pointercancel',()=>origin=null);
reader.addEventListener('dragstart',e=>e.preventDefault());
reader.addEventListener('pointerup',e=>{
 if(!origin||e.pointerId!==origin.pointerId)return;
 const dx=e.clientX-origin.clientX,dy=e.clientY-origin.clientY;
 origin=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>1.35*Math.abs(dy))show(index+(dx<0?1:-1));
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu.open=false;
 if(active&&['ArrowRight','ArrowLeft'].includes(e.key))show(index+(e.key==='ArrowRight'?1:-1));
});
window.addEventListener('popstate',()=>render(true));
render(true);

const viewer=$('#viewer'), fullImage=viewer.querySelector('img');
home.addEventListener('click', event=>{
 const link=event.target.closest('#trust a, .sales');
 if(!link||event.ctrlKey||event.metaKey||event.shiftKey||!viewer.showModal)return;
 event.preventDefault();
 fullImage.src=link.href;
 fullImage.alt=link.querySelector('img').alt||'DreamCore mattress';
 viewer.classList.remove('zoom');
 viewer.showModal();
});
viewer.addEventListener('click',event=>{
 if(event.target!==fullImage){viewer.close();return}
 const frame=fullImage.parentElement, rect=fullImage.getBoundingClientRect();
 const x=(event.clientX-rect.left)/rect.width, y=(event.clientY-rect.top)/rect.height;
 if(viewer.classList.toggle('zoom')){
  frame.scrollLeft=x*fullImage.clientWidth-frame.clientWidth/2;
  frame.scrollTop=y*fullImage.clientHeight-frame.clientHeight/2+60;
 }
});
