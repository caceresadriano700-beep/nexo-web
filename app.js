(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var els=document.querySelectorAll('.rv');
if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});els.forEach(function(e){io.observe(e)});}
var tabs=[].slice.call(document.querySelectorAll('.tab')),panes=[].slice.call(document.querySelectorAll('.pane')),cur=0,timer,paused=false;
function go(i){cur=i;tabs.forEach(function(t,k){t.classList.toggle('on',k===i);t.setAttribute('aria-selected',k===i)});panes.forEach(function(p,k){p.classList.toggle('on',k===i)})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){paused=true;clearInterval(timer);go(i)})});
var sim=document.querySelector('.sim');
if(sim&&!reduce){sim.addEventListener('mouseenter',function(){paused=true});sim.addEventListener('mouseleave',function(){paused=false});
timer=setInterval(function(){if(!paused&&!document.hidden)go((cur+1)%tabs.length)},5500);}
document.querySelectorAll('details').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)document.querySelectorAll('details').forEach(function(o){if(o!==d)o.open=false})})});
})();