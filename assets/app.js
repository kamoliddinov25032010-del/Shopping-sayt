"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const root=document.documentElement;

/* Sarlavha harflari */
let n=0;
$$("h1[data-split]").forEach(h=>{
 h.setAttribute("aria-label",h.textContent.replace(/\s+/g," ").trim());
 const walk=node=>[...node.childNodes].forEach(c=>{
  if(c.nodeType===3){
   const f=document.createDocumentFragment();
   c.textContent.split(/(\s+)/).forEach(word=>{
    if(!word.trim()){f.append(word);return}
    const w=document.createElement("span");w.className="w";w.setAttribute("aria-hidden","true");
    [...word].forEach(ch=>{const s=document.createElement("span");s.className="ch";s.style.setProperty("--i",n++);s.textContent=ch;w.append(s)});
    f.append(w);
   });
   c.replaceWith(f);
  }else if(c.nodeName!=="BR")walk(c);
 });
 walk(h);
});

/* Har bir blok turiga alohida kirish effekti */
const effects=[
 [".stat",[{opacity:0,transform:"scale(.3) rotate(-12deg)"},{opacity:1,transform:"none"}]],
 [".feature",[{opacity:0,transform:"perspective(800px) rotateY(-80deg)"},{opacity:1,transform:"none"}]],
 [".process article",[{opacity:0,transform:"translateY(90px) skewY(8deg)"},{opacity:1,transform:"none"}]],
 [".skill",[{opacity:0,transform:"scale(1.35)",filter:"blur(14px)"},{opacity:1,transform:"none",filter:"blur(0)"}]],
 [".service",[{opacity:0,transform:"perspective(800px) rotateX(75deg) translateY(50px)"},{opacity:1,transform:"none"}]],
 [".price-card",[{opacity:0,transform:"translateY(110px) rotate(7deg)"},{opacity:1,transform:"none"}]],
 [".timeline-item",[{opacity:0,transform:"translateX(-140px)"},{opacity:1,transform:"none"}]],
 [".project-card",[{opacity:0,transform:"translateY(90px) scale(.85)",clipPath:"inset(100% 0 0 0 round 30px)"},{opacity:1,transform:"none",clipPath:"inset(0% 0 0 0 round 30px)"}]],
 [".about-card:nth-child(odd),.contact-actions>*",[{opacity:0,transform:"translateX(-90px) rotate(-5deg)"},{opacity:1,transform:"none"}]],
 [".about-card:nth-child(even),.meta-card",[{opacity:0,transform:"translateX(90px) rotate(5deg)"},{opacity:1,transform:"none"}]],
 [".section-head,.detail-cta,.lead",[{opacity:0,transform:"translateY(40px)",filter:"blur(8px)"},{opacity:1,transform:"none",filter:"blur(0)"}]]
];
if(!calm&&"IntersectionObserver"in window){
 const map=new Map();
 const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{
  const el=e.target;io.unobserve(el);
  const a=el.animate(map.get(el),{duration:850,delay:i*90,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"});
  el.classList.add("in");
  const count=el.querySelector("strong");
  if(el.matches(".stat,.meta-card")&&count)countUp(count);
 }),{threshold:.08});
 effects.forEach(([sel,frames])=>$$(sel).forEach(el=>{if(!map.has(el)){map.set(el,frames);el.classList.add("rv");io.observe(el)}}));
}
function countUp(el){
 const m=el.textContent.match(/^(\d+)(\+?)$/);if(!m)return;
 const t0=performance.now(),end=+m[1],pad=m[1].length;
 (function step(t){const p=Math.min(1,Math.max(0,(t-t0)/1400));el.textContent=String(Math.round(end*(1-(1-p)**3))).padStart(pad,"0")+m[2];if(p<1)requestAnimationFrame(step)})(t0);
}

/* Pufakchalar */
if(!calm)$$(".bubbles").forEach(band=>{
 for(let i=0;i<14;i++){const b=document.createElement("span");b.className="bubble";const s=8+Math.random()*34;
  b.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${9+Math.random()*14}s;animation-delay:-${Math.random()*20}s`;band.append(b)}
});

/* 3D egilish */
if(!calm&&matchMedia("(hover:hover)").matches)$$(".project-card").forEach(c=>{
 c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateX(${-y*9}deg) rotateY(${x*11}deg) translateY(-8px)`});
 c.addEventListener("pointerleave",()=>c.style.transform="");
});

/* Tugma to'lqini */
document.addEventListener("pointerdown",e=>{
 const b=e.target.closest(".btn");if(!b||calm)return;
 const r=b.getBoundingClientRect(),s=r.width*2.2,i=document.createElement("span");i.className="ripple";
 i.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.append(i);setTimeout(()=>i.remove(),700);
});

/* Sahifadan chiqish */
document.addEventListener("click",e=>{
 const a=e.target.closest("a[href]");
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank"||calm)return;
 const u=new URL(a.href,location.href);
 if(u.origin!==location.origin||u.protocol!==location.protocol||(u.pathname===location.pathname&&u.hash))return;
 e.preventDefault();root.classList.add("leaving");$("#navlinks")?.classList.remove("open");
 setTimeout(()=>location.href=a.href,720);
});
addEventListener("pageshow",e=>{if(e.persisted)root.classList.remove("leaving")});

/* Skroll */
const onScroll=()=>{
 const max=root.scrollHeight-innerHeight;
 $(".progress").style.transform=`scaleX(${max>0?scrollY/max:0})`;
 $("#backtop").classList.toggle("show",scrollY>500);
};
addEventListener("scroll",onScroll,{passive:true});onScroll();
$("#backtop").onclick=()=>scrollTo({top:0,behavior:"smooth"});
$(".menu-btn").onclick=e=>e.currentTarget.setAttribute("aria-expanded",$("#navlinks").classList.toggle("open"));

/* Xabar va telefon */
let timer;
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>t.classList.remove("show"),2500)}
async function copyPhone(){try{await navigator.clipboard.writeText("+998889822227");toast("Telefon raqami nusxalandi")}catch{toast("Raqam: +998 88 982 22 27")}}

/* So'rov oynasi */
function openRequest(type="Yangi loyiha"){$("#modalTitle").textContent=type;$("#modal").classList.add("show");document.body.classList.add("lock");setTimeout(()=>$("#requestName").focus(),150)}
function closeModal(){$("#modal").classList.remove("show");document.body.classList.remove("lock")}
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
$("#modalForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=$("#requestName").value.trim(),contact=$("#requestContact").value.trim(),details=$("#requestDetails").value.trim();
 if(!name||!contact){toast("Ism va aloqa ma’lumotlarini kiriting");return}
 const msg=["Yangi loyiha so‘rovi","","Loyiha: "+$("#modalTitle").textContent,"Ism: "+name,"Aloqa: "+contact,"Tafsilotlar: "+(details||"Hozircha kiritilmagan")].join("\n");
 open("https://t.me/share/url?url=&text="+encodeURIComponent(msg),"_blank","noopener,noreferrer");
 closeModal();toast("Telegram orqali yuborish oynasi ochildi");
});

/* Demo oynasi (havolalar Google uchun oddiy <a> bo'lib qoladi) */
const viewer=$("#viewer"),frame=$("#embeddedDemoFrame");
document.addEventListener("click",e=>{
 const c=e.target.closest(".project-card");
 if(!c||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 e.preventDefault();
 const r=c.getBoundingClientRect();
 viewer.style.setProperty("--x",(e.clientX||r.left+r.width/2)+"px");viewer.style.setProperty("--y",(e.clientY||r.top+r.height/2)+"px");
 $("#embeddedDemoName").textContent=c.querySelector("h3").textContent;
 $("#openFull").href=c.href;frame.src=c.href;
 viewer.classList.add("open");viewer.inert=false;document.body.classList.add("demo-open");
},true);
function closeDemo(){viewer.classList.remove("open");viewer.inert=true;document.body.classList.remove("demo-open");setTimeout(()=>{if(!viewer.classList.contains("open"))frame.src="about:blank"},750)}
addEventListener("keydown",e=>{if(e.key==="Escape")viewer.classList.contains("open")?closeDemo():closeModal()});

/* Qidiruv */
$("#portfolioSearch")?.addEventListener("input",e=>{
 const q=e.target.value.trim().toLowerCase();let found=0;
 $$("#portfolioGrid .project-card").forEach(c=>{const ok=c.textContent.toLowerCase().includes(q);if(ok){found++;if(c.hidden){c.classList.add("pop","in")}}c.hidden=!ok});
 $("#noResult").hidden=found>0;
});

/* Rasm yuklanmasa */
$$("img").forEach(i=>{const hide=()=>i.style.visibility="hidden";i.addEventListener("error",hide);if(i.complete&&!i.naturalWidth&&i.loading!=="lazy")hide()});
