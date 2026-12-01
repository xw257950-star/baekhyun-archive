if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let last=0;
 document.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||motion.matches||performance.now()-last<105)return;
  last=performance.now();
  const star=document.createElement('span');star.className='spark-trail';star.textContent='✧';star.setAttribute('aria-hidden','true');
  star.style.left=event.clientX+'px';star.style.top=event.clientY+'px';document.body.append(star);
  setTimeout(()=>star.remove(),700);
 },{passive:true});
}
