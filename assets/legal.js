(function(){
var nav=document.getElementById("nav"),burger=document.getElementById("burger"),sheet=document.getElementById("sheet"),main=document.querySelector("main"),footer=document.querySelector("footer");
document.getElementById("yr").textContent=new Date().getFullYear();
var lastY=0,tick=false;
function onScroll(){var y=window.scrollY;nav.classList.toggle("sc",y>20);if(!sheet.classList.contains("open")){if(y>300&&y>lastY+4)nav.classList.add("hide");else if(y<lastY-4)nav.classList.remove("hide")}lastY=y;tick=false}
onScroll();window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
function setMenu(o){sheet.classList.toggle("open",o);document.body.classList.toggle("menu-open",o);main.inert=o;footer.inert=o;burger.setAttribute("aria-expanded",String(o));burger.setAttribute("aria-label",o?"Close menu":"Open menu");burger.innerHTML='<svg class="i"><use href="#'+(o?"i-x":"i-menu")+'"/></svg>'}
burger.addEventListener("click",function(){setMenu(!sheet.classList.contains("open"))});
sheet.querySelectorAll("a").forEach(function(x){x.addEventListener("click",function(){setMenu(false)})});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false)});
window.addEventListener("resize",function(){if(window.innerWidth>1000)setMenu(false)});
if("IntersectionObserver"in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting||en.boundingClientRect.top<0){en.target.classList.add("show");io.unobserve(en.target)}})},{threshold:0,rootMargin:"0px 0px 25% 0px"});
document.querySelectorAll(".bento").forEach(function(g){g.querySelectorAll(".rv").forEach(function(el,i){el.style.transitionDelay=Math.min(i*50,300)+"ms"})});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)})}else document.querySelectorAll(".rv").forEach(function(el){el.classList.add("show")});
/* flow canvas (ringan: 12 garis, 30fps, DPR 1, berhenti saat tab tidak aktif) */
var cvs=document.getElementById("flow"),g=cvs.getContext("2d"),W,H,D=1,mx=.5,my=.5,tx=.5,ty=.5,T=0,lf=0,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
var lw=0,lh=0,rzT;function fit(){var w=innerWidth,h=innerHeight;if(w===lw&&Math.abs(h-lh)<160)return false;lw=w;lh=h;W=cvs.width=w;H=cvs.height=h;return true}
fit();window.addEventListener("resize",function(){clearTimeout(rzT);rzT=setTimeout(function(){if(fit())draw()},150)});
window.addEventListener("pointermove",function(e){tx=e.clientX/innerWidth;ty=e.clientY/innerHeight});
function draw(){
mx+=(tx-mx)*.08;my+=(ty-my)*.08;T+=.007;var ph=T+window.scrollY*.0012;
g.clearRect(0,0,W,H);
var gr=g.createRadialGradient(mx*W,my*H,0,mx*W,my*H,W*.55);gr.addColorStop(0,"rgba(160,142,248,.2)");gr.addColorStop(1,"rgba(160,142,248,0)");g.fillStyle=gr;g.fillRect(0,0,W,H);
var N=12,S=36;
for(var k=0;k<N;k++){
var f=k/(N-1);
g.beginPath();
for(var s=0;s<=S;s++){var u=s/S,y=H*(.12+f*.78)+Math.sin(u*3.2+ph*2+f*4.5)*H*.09+Math.sin(u*7.5-ph*3.2+f*2.4)*H*.03+Math.sin(u*1.3+ph+f*8)*H*.05-Math.exp(-Math.pow((u-mx)*4.5,2))*(my-.5)*H*.18*(1-Math.abs(f-.5)*1.2);if(s)g.lineTo(u*W,y);else g.moveTo(0,y)}
g.strokeStyle=k%4===0?"rgba(160,142,248,.55)":"rgba(160,142,248,.18)";g.lineWidth=k%4===0?2:1;g.stroke()}}
function loop(now){requestAnimationFrame(loop);if(document.hidden||now-lf<33)return;lf=now;draw()}
draw();if(!still)requestAnimationFrame(loop);

/* intro */
var cur=document.getElementById("curtain");
function go(){document.body.classList.add("go");cur.classList.add("out");setTimeout(function(){cur.style.display="none"},800)}
var seen=false;try{seen=sessionStorage.getItem("dc-seen")}catch(e){}
if(seen||still){cur.style.display="none";document.body.classList.add("go")}else{try{sessionStorage.setItem("dc-seen","1")}catch(e){}var t0=Date.now(),fr=(document.fonts&&document.fonts.ready)||Promise.resolve(),ld=document.readyState==="complete"?Promise.resolve():new Promise(function(r){window.addEventListener("load",r)});Promise.all([fr,ld]).then(function(){setTimeout(go,Math.max(0,600-(Date.now()-t0)))});setTimeout(go,2500)}


var ID={"Home": "Beranda", "Features": "Fitur", "How it works": "Cara kerja", "About": "Tentang", "Contact": "Kontak", "Login": "Masuk", "Get Started": "Mulai Sekarang", "Login to Artist Portal": "Masuk ke Portal Artis", "Support": "Dukungan", "Explore": "Jelajahi", "Artist Portal": "Portal Artis", "Privacy Policy": "Kebijakan Privasi", "Terms of Service": "Ketentuan Layanan", "Free music distribution for independent artists, built on collaboration, creativity, and mutual respect.": "Distribusi musik gratis untuk artis independen, dibangun atas kolaborasi, kreativitas, dan saling menghormati.", "Dynotic Collective. All rights reserved.": "Dynotic Collective. Hak cipta dilindungi.", "Simple. Honest. Independent.": "Sederhana. Jujur. Independen."};
function norm(s){return s.replace(/\s+/g," ").trim()}
var dEls=[].slice.call(document.querySelectorAll("[data-id]"));dEls.forEach(function(e){e._o=e.innerHTML});
var nodes=[],tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;return(p.nodeName==="SCRIPT"||p.nodeName==="STYLE"||!norm(n.nodeValue)||p.closest("[data-id]"))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
while(tw.nextNode())nodes.push({n:tw.currentNode,o:tw.currentNode.nodeValue});
function setLang(l){
nodes.forEach(function(x){var t=l==="id"?ID[norm(x.o)]:null;if(t){var m=x.o.match(/^(\s*)[\s\S]*?(\s*)$/);x.n.nodeValue=m[1]+t+m[2]}else x.n.nodeValue=x.o});
dEls.forEach(function(e){e.innerHTML=l==="id"?e.getAttribute("data-id"):e._o});
document.documentElement.lang=l;var b=document.body;document.title=b.getAttribute("data-title-"+l);
var md=document.querySelector('meta[name="description"]');if(md)md.setAttribute("content",b.getAttribute("data-desc-"+l));
document.querySelectorAll(".tool-lang").forEach(function(x){x.textContent=l==="id"?"ID":"EN"});
try{localStorage.setItem("dc-lang",l)}catch(e){}}
var lang="en";
try{lang=localStorage.getItem("dc-lang")||((navigator.language||"").toLowerCase().indexOf("id")===0?"id":"en")}catch(e){}
setLang(lang);
document.querySelectorAll(".tool-lang").forEach(function(x){x.addEventListener("click",function(){lang=lang==="en"?"id":"en";setLang(lang)})});
})();
