/* Loyiha sahifalari uchun kirish effektlari va portfolioga qaytish tugmasi */
(function(){
 var me=document.currentScript, kind=+me.dataset.fx||0;
 if(window.top===window){
  var a=document.createElement("a");a.href="../portfolio.html";a.textContent="← Portfolio";
  a.style.cssText="position:fixed;left:14px;bottom:14px;z-index:2147483000;padding:11px 17px;border-radius:40px;background:#00FFFF;color:#003153;font:800 13px system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 24px #0006";
  document.body.appendChild(a);
 }
 if(matchMedia("(prefers-reduced-motion: reduce)").matches||!Element.prototype.animate||!window.IntersectionObserver)return;
 var K=[["translateY(60px)","none"],["translateX(-70px)","none"],["scale(.82)","none"],["perspective(900px) rotateX(35deg) translateY(50px)","none"],["translateX(70px) rotate(3deg)","none"],["translateY(40px) skewY(4deg)","none"]];
 document.body.animate([{opacity:0},{opacity:1}],{duration:600});
 var io=new IntersectionObserver(function(es){
  es.filter(function(e){return e.isIntersecting}).forEach(function(e,i){
   io.unobserve(e.target);
   var f=K[kind%K.length];
   /* "composite:add" sahifaning o'z transformlarini saqlaydi */
   e.target.animate([{opacity:0,transform:f[0]},{opacity:getComputedStyle(e.target).opacity,transform:f[1]}],{duration:800,delay:Math.min(i,6)*80,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards",composite:"replace"});
  });
 },{threshold:.1});
 document.querySelectorAll('h2,section img,article,[class*="card"]').forEach(function(el){
  var s=getComputedStyle(el);
  if(s.position!=="fixed"&&s.transform==="none"&&!el.closest("nav,header,[class*=modal],[class*=drawer]"))io.observe(el);
 });
})();
