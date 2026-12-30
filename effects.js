const shape=id=>'<svg viewBox="-95 -95 190 190" aria-hidden="true"><use href="#'+id+'"/></svg>';
document.querySelectorAll('.flower').forEach(el=>el.innerHTML=shape(el.classList.contains("yellow")?"goldbloom":"bloom"));
const scene=[['bloom',1,14,12,32,2],['leaf',11,21,6,-36,0],['bloom',95,75,15,-24,1],['leaf',90,14,8,146,1],['star',85,29,4,5,0],['leaf',5,72,10,44,2],['star',20,70,4,0,0],['star',80,13,3,7,0],['leaf',78,79,5,-35,0],['star',34,22,4,9,0],['star',69,70,3,0,0],['bloom',22,85,6,45,1],['star',18,73,2,0,0],['star',87,26,2,0,0]];
document.querySelector('.decor').innerHTML=scene.map(([id,x,y,w,a,b],i)=>'<i style="left:'+x+'%;top:'+y+'%;width:'+w+'vw;--a:'+a+'deg;--blur:'+b+'px;--delay:-'+i*.7+'s">'+shape(id)+'</i>').join('');
const frame=document.querySelector('.frame'),nav=document.querySelector('nav'),menu=document.querySelector('#menu');
document.querySelector('main').onpointermove=e=>{
if(e.pointerType==='mouse'){
frame.style.setProperty('--x',12*(e.clientX/innerWidth-.5)+'deg');
frame.style.setProperty('--y',-12*(e.clientY/innerHeight-.5)+'deg');
}};
document.querySelector('main').onpointerleave=()=>frame.removeAttribute('style');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)};
