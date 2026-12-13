(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const c=document.createElement("canvas");c.id="bg";document.body.prepend(c);const x=c.getContext("2d");let W,H;
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();addEventListener("resize",size);
const P=Array.from({length:38},()=>({x:Math.random()*W,y:Math.random()*H,a:(Math.random()-.5)*.35,b:(Math.random()-.5)*.35}));
(function f(){x.clearRect(0,0,W,H);for(const p of P){p.x=(p.x+p.a+W)%W;p.y=(p.y+p.b+H)%H;x.fillStyle="#38e1c655";x.beginPath();x.arc(p.x,p.y,2.5,0,7);x.fill();for(const q of P){const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<110){x.strokeStyle=`rgba(110,168,255,${.16*(1-d/110)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}requestAnimationFrame(f)})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}));
document.querySelectorAll("main>.card,main>h2,.grid>.card,section,.el").forEach((e,i)=>{e.classList.add("rv");e.style.animationDelay=(e.classList.contains("el")?i%18*25:i%6*60)+"ms";io.observe(e)});
window.confeti=(n,el)=>{const r=el?el.getBoundingClientRect():{left:W/2,top:H/3};for(let i=0;i<n;i++){const s=document.createElement("i");s.className="cf";s.style.cssText=`left:${r.left+20}px;top:${r.top}px;background:hsl(${Math.random()*360} 90% 65%);--x:${(Math.random()-.5)*260}px;--y:${-Math.random()*180}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),1100)}};
const res=document.getElementById("res");if(res)new MutationObserver(()=>{if(res.textContent.includes("APROBADO"))confeti(90)}).observe(res,{childList:true})})();
