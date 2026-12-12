(function(){
var nav=document.getElementById("nav"),burger=document.getElementById("burger"),sheet=document.getElementById("sheet"),main=document.querySelector("main"),footer=document.querySelector("footer");
document.getElementById("yr").textContent=new Date().getFullYear();
var lastY=0,hl=document.querySelector(".hero-l>div"),mk=document.querySelector(".mock"),sp=document.querySelector(".sline path"),st=document.querySelector(".steps"),tick=false;
function onScroll(){var y=window.scrollY,ih=innerHeight,r=sp?st.getBoundingClientRect():null;nav.classList.toggle("sc",y>20);if(!sheet.classList.contains("open")){if(y>300&&y>lastY+4)nav.classList.add("hide");else if(y<lastY-4)nav.classList.remove("hide")}if(y<1000){hl.style.translate="0 "+(y*.12)+"px";mk.style.translate="0 "+(-y*.06)+"px"}if(r)sp.style.strokeDashoffset=1-Math.max(0,Math.min(1,(ih*.8-r.top)/(r.height+ih*.2)));lastY=y;tick=false}
onScroll();window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
function setMenu(o){sheet.classList.toggle("open",o);document.body.classList.toggle("menu-open",o);main.inert=o;footer.inert=o;burger.setAttribute("aria-expanded",String(o));burger.setAttribute("aria-label",o?"Close menu":"Open menu");burger.innerHTML='<svg class="i"><use href="#'+(o?"i-x":"i-menu")+'"/></svg>'}
burger.addEventListener("click",function(){setMenu(!sheet.classList.contains("open"))});
sheet.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){setMenu(false)})});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false)});
window.addEventListener("resize",function(){if(window.innerWidth>1000)setMenu(false)});
var links=document.querySelectorAll(".nav-links a"),secs=[];
links.forEach(function(a){var s=document.querySelector(a.getAttribute("href"));if(s)secs.push(s)});
if("IntersectionObserver"in window){
var spy=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)links.forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+en.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
secs.forEach(function(s){spy.observe(s)});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting||en.boundingClientRect.top<0){var t=en.target;t.classList.add("show");io.unobserve(t);setTimeout(function(){t.style.transitionDelay=""},1400)}})},{threshold:0,rootMargin:"0px 0px 25% 0px"});
document.querySelectorAll(".bento,.steps,.values,.links,.faq").forEach(function(g){g.querySelectorAll(".rv").forEach(function(el,i){el.style.transitionDelay=Math.min(i*60,240)+"ms"})});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
}else document.querySelectorAll(".rv").forEach(function(el){el.classList.add("show")});

var pmx=0,pmy=0,pmt=null,pmq=false;document.addEventListener("pointermove",function(e){pmx=e.clientX;pmy=e.clientY;pmt=e.target;if(pmq)return;pmq=true;requestAnimationFrame(function(){pmq=false;var t=pmt&&pmt.closest&&pmt.closest(".tile,.step,.value,.link,.faq details");if(t){var r=t.getBoundingClientRect();t.style.setProperty("--mx",pmx-r.left+"px");t.style.setProperty("--my",pmy-r.top+"px")}})},{passive:true});
var mock=document.querySelector(".mock"),hero=document.querySelector(".hero");
if(mock&&matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches){var hq=false,hx=0,hy=0;hero.addEventListener("pointermove",function(e){hx=e.clientX;hy=e.clientY;if(hq)return;hq=true;requestAnimationFrame(function(){hq=false;var r=hero.getBoundingClientRect();mock.style.setProperty("--px",((hx-r.left)/r.width-.5)*2);mock.style.setProperty("--py",((hy-r.top)/r.height-.5)*2)})},{passive:true});hero.addEventListener("pointerleave",function(){mock.style.setProperty("--px",0);mock.style.setProperty("--py",0)})}
/* status rilisan */
var rsL=[].slice.call(document.querySelectorAll("#rs li")),chips=document.getElementById("chips"),rsI=0;
function rsSet(i){rsL.forEach(function(l,k){l.classList.toggle("done",k<i||(k===i&&i===3));l.classList.toggle("now",k===i&&i<3);l.classList.toggle("last",k===3&&i===3)});chips.classList.toggle("on",i===3)}
if(matchMedia("(prefers-reduced-motion:reduce)").matches)rsSet(3);else{rsSet(0);setInterval(function(){if(document.hidden)return;rsI=(rsI+1)%5;rsSet(rsI>3?-1:rsI)},1500)}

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

/* ===== chat / calc / steps / burst ===== */
var CH={
en:{hi:"Hi! 👋 Welcome to Dynotic support. What can we help you with?",ph:"Type a message…",idle:"Dynotic Collective",typ:"typing…",q:[
["My release isn't live yet","Digital Music Distribution releases usually go live within 7-14 days, depending on each platform. Cover to Master submissions have no official estimate, some are approved quickly and others take longer."],
["Where can I see my royalties?","In your artist dashboard, once the platforms report them. There's no fixed schedule. If a specific report or payment looks off, email support and mention the release."],
["How does the Cover to Master split work?","50% goes to you, 35% to the publisher and 15% to Dynotic. Pick a song from the Dynotic Licensed Song list and submit your cover or remix."],
["Is distribution really free?","Yes, there are no upfront fees, and Digital Music Distribution releases earn you 80% royalties (Dynotic keeps 20%). You just need to own or hold the rights to your music."]]},
id:{hi:"Halo! 👋 Selamat datang di support Dynotic. Ada yang bisa kami bantu?",ph:"Tulis pesan…",idle:"Dynotic Collective",typ:"mengetik…",q:[
["Rilisanku belum tayang","Rilisan Digital Music Distribution biasanya tayang dalam 7-14 hari, tergantung tiap platform. Pengajuan Cover to Master tidak punya estimasi resmi, ada yang disetujui cepat, ada yang lebih lama."],
["Di mana lihat royaltiku?","Di dashboard artis, setelah platform melaporkannya. Tidak ada jadwal tetap. Kalau ada laporan atau pembayaran yang janggal, email support dan sebutkan rilisannya."],
["Pembagian Cover to Master gimana?","50% untukmu, 35% untuk publisher, dan 15% untuk Dynotic. Pilih lagu dari daftar Lagu Berlisensi Dynotic lalu kirim cover atau remix-mu."],
["Distribusinya beneran gratis?","Ya, tidak ada biaya di muka, dan rilisan Digital Music Distribution memberi royalti 80% (Dynotic 20%). Kamu cukup memiliki atau memegang hak atas musikmu."]]}};
var msgs=document.getElementById("msgs"),cst=document.getElementById("cst"),phin=document.getElementById("phin"),sndEl=document.querySelector(".snd"),phoneEl=document.querySelector(".phone");
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var gen=0,inV=false,typEl=null,qi=0,running=false;
function C(){return CH[lang==="id"?"id":"en"]}
function clock(){var d=new Date();return("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}
function wait(ms,g){return new Promise(function(r){setTimeout(function(){r(g===gen)},ms)})}
function put(txt,side){var m=document.createElement("div");m.className="msg "+side;var p=document.createElement("span");p.textContent=txt;m.appendChild(p);var t=document.createElement("small");t.className="t";t.textContent=clock();if(side==="usr"){var k=document.createElement("b");k.className="tk";k.textContent="✓";t.appendChild(k);m._tk=k}m.appendChild(t);msgs.appendChild(m);while(msgs.children.length>9)msgs.removeChild(msgs.firstChild);return m}
function scrl(){msgs.scrollTo({top:msgs.scrollHeight,behavior:reduce?"auto":"smooth"})}
function clearTyp(){if(typEl){typEl.remove();typEl=null}cst.textContent=C().idle}
function typing(){clearTyp();typEl=document.createElement("div");typEl.className="msg adm typ";typEl.innerHTML="<i></i><i></i><i></i>";msgs.appendChild(typEl);cst.textContent=C().typ;scrl()}
function cancel(){gen++;running=false;clearTyp();phin.classList.remove("typed");phin.textContent=C().ph}
async function hello(g){typing();if(!await wait(800,g))return false;clearTyp();put(C().hi,"adm");scrl();return true}
async function typeIn(txt,g){phin.classList.add("typed");phin.textContent="";for(var i=1;i<=txt.length;i++){if(!await wait(34,g))return false;phin.textContent=txt.slice(0,i)}return true}
async function ask(i,g){var qa=C().q[i];
if(!await typeIn(qa[0],g))return false;if(!await wait(350,g))return false;
sndEl.classList.add("hit");var m=put(qa[0],"usr");phin.classList.remove("typed");phin.textContent=C().ph;scrl();
if(!await wait(450,g))return false;sndEl.classList.remove("hit");m._tk.textContent="✓✓";
if(!await wait(450,g))return false;m._tk.classList.add("read");
typing();if(!await wait(900+qa[1].length*9,g))return false;
clearTyp();put(qa[1],"adm");scrl();return true}
async function autoRun(){if(running||!inV||document.hidden||reduce)return;running=true;var g=gen;
if(!msgs.children.length){if(!await hello(g))return}
while(true){if(!await ask(qi%4,g))return;qi++;if(!await wait(3200,g))return;
if(qi%4===0){if(!await wait(1500,g))return;msgs.textContent="";if(!await hello(g))return}}}
function chatReset(){cancel();msgs.textContent="";qi=0;cst.textContent=C().idle;put(C().hi,"adm");
if(reduce){C().q.forEach(function(q){put(q[0],"usr").querySelector(".tk").textContent="✓✓";put(q[1],"adm")})}else if(inV)setTimeout(autoRun,600)}
if("IntersectionObserver"in window)new IntersectionObserver(function(es){inV=es[0].isIntersecting;if(inV)setTimeout(autoRun,400);else cancel()},{threshold:.35}).observe(phoneEl);
document.addEventListener("visibilitychange",function(){if(document.hidden)cancel();else if(inV)setTimeout(autoRun,500)});

/* split calculator */
var rng=document.getElementById("rng"),cvv=document.getElementById("cvv"),calcEl=document.querySelector(".calc"),segB=calcEl.querySelectorAll(".seg button"),segs=calcEl.querySelectorAll(".split span"),lgs=calcEl.querySelectorAll(".lg");
var M={o:[80,0,20,0],c:[50,35,15,0]},cmode="o",calcUser=false,calcIn=false,calcRun=false;
function fmt(v){return Math.round(v).toLocaleString(lang==="id"?"id-ID":"en-US")}
function tween(el,to,direct){var from=el._v||0;el._v=to;cancelAnimationFrame(el._r);var t0=performance.now(),d=(direct||reduce)?0:700;(function st(t){var k=d?Math.min(1,(t-t0)/d):1,e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)el._r=requestAnimationFrame(st)})(t0)}
var MD={en:{o:"Digital Music Distribution: releases outside Cover to Master. You keep 80% of the royalties and Dynotic takes 20%.",c:"Cover to Master: covers or remixes of licensed songs, with royalties shared between the artist, the publisher, and Dynotic."},id:{o:"Digital Music Distribution: rilisan di luar Cover to Master. Kamu mendapat 80% royalti dan Dynotic 20%.",c:"Cover to Master: cover atau remix lagu berlisensi, dengan royalti dibagi antara artis, publisher, dan Dynotic."}};
function calcUpdate(direct){var rev=+rng.value;document.getElementById("mdesc").textContent=MD[lang==="id"?"id":"en"][cmode];tween(cvv,rev,true);M[cmode].forEach(function(p,i){segs[i].style.flexGrow=p;segs[i].textContent=p?p+"%":"";lgs[i].hidden=!p;tween(lgs[i].querySelector("b"),rev*p/100,direct)})}
segB.forEach(function(b){b.addEventListener("click",function(){calcUser=true;cmode=b.getAttribute("data-m");segB.forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))});calcUpdate()})});
rng.addEventListener("input",function(){calcUser=true;calcUpdate(true)});
function sweep(){if(calcRun)return;calcRun=true;var t0=performance.now(),to=1500;(function st(t){if(calcUser){calcRun=false;return}var k=reduce?1:Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);rng.value=Math.round((100+(to-100)*e)/100)*100;calcUpdate(true);if(k<1)requestAnimationFrame(st);else calcRun=false})(t0)}
calcUpdate(true);
if("IntersectionObserver"in window)new IntersectionObserver(function(es){calcIn=es[0].isIntersecting;if(calcIn&&!calcUser&&!calcRun&&rng.value==="100")sweep()},{threshold:.4}).observe(calcEl);
setInterval(function(){if(calcIn&&!calcUser&&!document.hidden&&!reduce&&!calcRun){cmode=cmode==="o"?"c":"o";segB.forEach(function(x){var on=x.getAttribute("data-m")===cmode;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))});calcUpdate()}},5500);

/* steps auto-cycle + click */
var stepEls=[].slice.call(document.querySelectorAll(".step")),si=-1,stUser=0,stIn=false;
function setStep(i){stepEls.forEach(function(e,k){e.classList.toggle("act",k===i)});si=i}
stepEls.forEach(function(e,k){e.setAttribute("tabindex","0");e.addEventListener("click",function(){setStep(k);stUser=Date.now()+9000});e.addEventListener("keydown",function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();setStep(k);stUser=Date.now()+9000}})});
if("IntersectionObserver"in window)new IntersectionObserver(function(es){stIn=es[0].isIntersecting;if(stIn&&si<0)setStep(0)},{threshold:.3}).observe(document.querySelector(".steps"));
setInterval(function(){if(stIn&&!document.hidden&&!reduce&&Date.now()>stUser)setStep((si+1)%stepEls.length)},2800);

/* click burst */
document.addEventListener("click",function(e){if(reduce||!e.target.closest||!e.target.closest(".btn,.tile,.step,.value,.link,.pl,.seg button"))return;
for(var i=0;i<9;i++){(function(i){var q=document.createElement("i");q.className="px";q.style.left=e.clientX+"px";q.style.top=e.clientY+"px";q.style.background=["#a08ef8","#8670ee","#c9bfff","#6753c4"][i%4];document.body.appendChild(q);var a=Math.random()*6.28,d=40+Math.random()*60;var an=q.animate([{transform:"translate(-50%,-50%) scale(1) rotate(0deg)",opacity:1},{transform:"translate(calc(-50% + "+Math.cos(a)*d+"px),calc(-50% + "+Math.sin(a)*d+"px)) scale(.2) rotate("+Math.round(Math.random()*360)+"deg)",opacity:0}],{duration:650+Math.random()*300,easing:"cubic-bezier(.16,1,.3,1)"});an.onfinish=function(){q.remove()}})(i)}});
function onLang(){chatReset();calcUpdate(true)}
var ID={
"Two ways to release.":"Dua cara merilis.","Choose the path that fits your music.":"Pilih jalur yang cocok untuk musikmu.","Music distribution":"Distribusi musik","Music licensing":"Lisensi musik","No upfront fees":"Tanpa biaya di muka","Learn more":"Pelajari",
"Send your music to Spotify, Apple Music, YouTube Music, TikTok, and more. Keep 80% of your royalties and follow every release in your artist dashboard.":"Kirim musikmu ke Spotify, Apple Music, YouTube Music, TikTok, dan lainnya. Dapatkan 80% royalti dan pantau setiap rilisan di dashboard artismu.",
"Release a cover or remix of songs from the Dynotic Licensed Song list, with royalties split 50% artist, 35% publisher, 15% Dynotic. Follow every update in your dashboard.":"Rilis cover atau remix lagu dari daftar Lagu Berlisensi Dynotic, dengan royalti dibagi 50% artis, 35% publisher, 15% Dynotic. Pantau setiap perkembangan di dashboard-mu.",
"Home":"Beranda","Features":"Fitur","How it works":"Cara kerja","About":"Tentang","Contact":"Kontak","Login":"Masuk","Get Started":"Mulai Sekarang","Login to Artist Portal":"Masuk ke Portal Artis",
"Distribute Your":"Distribusikan","Music to Digital":"Musikmu ke","Platforms":"Platform Digital","Worldwide.":"di Dunia.",
"Get your songs onto Spotify, Apple Music, YouTube Music, TikTok and more.":"Rilis lagumu di Spotify, Apple Music, YouTube Music, TikTok, dan lainnya.",
"Discover Dynotic":"Kenali Dynotic","Free to join. Keep 80% royalties on Digital Music Distribution releases.":"Gratis untuk bergabung. Dapatkan royalti 80% untuk rilisan Digital Music Distribution.",
"Everything an independent artist needs to release.":"Semua yang dibutuhkan artis independen untuk merilis.","Upload once, reach Spotify, Apple Music and more, and keep 80% of your royalties. Support is there when you need it.":"Unggah sekali, tayang di Spotify, Apple Music dan lainnya, dan dapatkan 80% royalti. Dukungan siap membantu saat kamu butuh.",
"Music Distribution":"Distribusi Musik","Free music distribution to digital streaming platforms, helping artists reach listeners around the world.":"Distribusi musik gratis ke platform streaming digital, membantu artis menjangkau pendengar di seluruh dunia.",
"Catalog Management":"Manajemen Katalog","Organized tools to help you maintain and manage your distributed music.":"Alat terorganisir untuk merawat dan mengelola musik yang sudah didistribusikan.",
"Artist Support":"Dukungan Artis","Help with distribution questions, release issues, and other technical matters.":"Bantuan untuk pertanyaan distribusi, masalah rilis, dan kendala teknis lainnya.",
"Royalty Information":"Informasi Royalti","Digital Music Distribution releases earn 80% royalties for the artist. Reports and revenue information are available in your dashboard.":"Rilisan Digital Music Distribution memberi artis royalti 80%. Laporan dan informasi pendapatan tersedia di dashboard.",
"Independent Spirit":"Semangat Independen","Supporting independent creativity through collaboration and mutual respect.":"Mendukung kreativitas independen lewat kolaborasi dan saling menghormati.",
"Cover or remix licensed songs. Legally.":"Cover atau remix lagu berlisensi. Secara legal.","Choose from the Dynotic Licensed Song list and release your own cover or remix with royalties already cleared.":"Pilih dari daftar Lagu Berlisensi Dynotic dan rilis cover atau remix-mu dengan royalti yang sudah beres.",
"Pick a song from the licensed list, submit your cover or remix, and we handle the rest. Review time varies, with no official estimate.":"Pilih lagu dari daftar berlisensi, kirim cover atau remix-mu, sisanya kami urus. Waktu review bervariasi, tanpa estimasi resmi.",
"50 / 35 / 15 split":"Pembagian 50 / 35 / 15","50% to the artist, 35% to the publisher, and 15% to Dynotic.":"50% untuk artis, 35% untuk publisher, dan 15% untuk Dynotic.",
"From sign-up to release, kept simple.":"Dari pendaftaran sampai rilis, dibuat sederhana.",
"Create your account":"Buat akunmu","Sign up to Dynotic and start your artist journey.":"Daftar di Dynotic dan mulai perjalanan artismu.",
"Log in to the portal":"Masuk ke portal","Sign in to your artist dashboard and set up your profile.":"Masuk ke dashboard artis dan atur profilmu.",
"Create a release":"Buat rilisan","Upload your music and details, then submit it for distribution.":"Unggah musik dan detailnya, lalu kirim untuk distribusi.",
"Track your catalog":"Pantau katalogmu","Manage your releases and follow your royalty information in one place.":"Kelola rilisan dan ikuti informasi royalti di satu tempat.",
"Built around artists.":"Dibangun untuk artis.","Driven by music.":"Digerakkan oleh musik.",
"Dynotic Collective is a free music distribution service for independent artists, built to support them and their musical projects. We believe that music should be a journey built through creativity, collaboration, and trust — not just numbers.":"Dynotic Collective adalah layanan distribusi musik gratis untuk artis independen, dibuat untuk mendukung artis dan proyek musik mereka. Kami percaya musik adalah perjalanan yang dibangun lewat kreativitas, kolaborasi, dan kepercayaan, bukan sekadar angka.",
"Artist-centered":"Berpusat pada artis","Putting artists and their creative journey at the heart of everything we do.":"Menempatkan artis dan perjalanan kreatifnya di jantung semua yang kami lakukan.",
"Simple & transparent":"Sederhana & transparan","Clear communication and a straightforward approach to working together.":"Komunikasi yang jelas dan cara kerja yang lugas.",
"Independent by nature":"Independen sejak awal","We value independent creativity and collaboration.":"Kami menghargai kreativitas dan kolaborasi independen.",
"Ready to release your music?":"Siap merilis musikmu?","Create your account, upload your first release, and reach listeners around the world.":"Buat akun, unggah rilisan pertamamu, dan jangkau pendengar di seluruh dunia.",
"Stuck? Just ask.":"Bingung? Tanya aja.","Watch how a conversation with Dynotic support goes. This is a sample chat, real answers come from our team.":"Lihat bagaimana percakapan dengan support Dynotic berjalan. Ini contoh chat, jawaban sebenarnya datang dari tim kami.","Message on Instagram":"Chat via Instagram","Support":"Dukungan",
"See how the split works":"Lihat cara pembagiannya","Digital Music Distribution":"Digital Music Distribution","Example revenue":"Contoh pendapatan","Artist":"Artis","Publisher":"Publisher","Remaining":"Sisa","Illustration only. Actual earnings depend on the platforms and your releases.":"Hanya ilustrasi. Pendapatan sebenarnya tergantung platform dan rilisanmu.",
"Quick answers.":"Jawaban singkat.","Which streaming platforms can I distribute to?":"Ke platform streaming mana saja aku bisa distribusi?","Dynotic distributes your music to platforms such as Spotify, Apple Music, YouTube Music, TikTok, and Amazon Music, among others.":"Dynotic mendistribusikan musikmu ke platform seperti Spotify, Apple Music, YouTube Music, TikTok, dan Amazon Music, serta lainnya.","Who can join Dynotic Collective?":"Siapa yang bisa bergabung di Dynotic Collective?",
"Dynotic is open to independent artists and labels. You must own or hold the rights to the music you release. Create an account to get started, and reach out to support if you need help.":"Dynotic terbuka untuk artis independen dan label. Kamu harus memiliki atau memegang hak atas musik yang dirilis. Buat akun untuk memulai, dan hubungi support jika butuh bantuan.",
"Is Dynotic music distribution really free?":"Apakah distribusi musik di Dynotic benar-benar gratis?","Yes, there are no upfront fees to distribute through Dynotic. Dynotic takes a share of royalties instead: Digital Music Distribution releases earn the artist 80%.":"Ya, tidak ada biaya di muka untuk distribusi lewat Dynotic. Dynotic mengambil bagian dari royalti: rilisan Digital Music Distribution memberi artis 80%.",
"What can I do in the artist portal?":"Apa yang bisa dilakukan di portal artis?","Set up your profile, create and submit releases for distribution, manage your catalog, and follow the royalty reports and revenue information available for your releases.":"Mengatur profil, membuat dan mengirim rilisan untuk distribusi, mengelola katalog, serta mengikuti laporan royalti dan informasi pendapatan rilisanmu.",
"What is Cover to Master?":"Apa itu Cover to Master?","A way to release covers or remixes of songs from the Dynotic Licensed Song list. Royalties are split 50% artist, 35% publisher, 15% Dynotic.":"Cara merilis cover atau remix lagu dari daftar Lagu Berlisensi Dynotic. Royalti dibagi 50% artis, 35% publisher, 15% Dynotic.",
"How long until my release goes live?":"Berapa lama sampai rilisanku tayang?","Digital Music Distribution releases usually go live within 7-14 days, depending on each platform. Cover to Master submissions have no official estimate. Some are approved quickly, others take longer.":"Rilisan Digital Music Distribution biasanya tayang dalam 7-14 hari, tergantung tiap platform. Pengajuan Cover to Master tidak punya estimasi resmi. Ada yang disetujui cepat, ada yang lebih lama.",
"Where can I see my royalties?":"Di mana saya bisa melihat royalti?","Royalty reports and revenue information appear in your artist dashboard once received from the platforms. There is no fixed reporting schedule. For questions about a specific report or payment, reach out to support.":"Laporan royalti dan informasi pendapatan muncul di dashboard artis setelah diterima dari platform. Tidak ada jadwal laporan tetap. Untuk pertanyaan soal laporan atau pembayaran tertentu, hubungi support.",
"How do I get help?":"Bagaimana cara mendapat bantuan?","Email support@dynoticcollective.com or message us on Instagram at @dynoticcollective for distribution questions, release issues, and technical matters.":"Email support@dynoticcollective.com atau kirim pesan di Instagram @dynoticcollective untuk pertanyaan distribusi, masalah rilis, dan kendala teknis.",
"Let's stay connected.":"Tetap terhubung.","Questions about Dynotic Collective, music distribution, or your existing catalog? Reach out through our official channels.":"Ada pertanyaan soal Dynotic Collective, distribusi musik, atau katalogmu? Hubungi lewat kanal resmi kami.",
"Artist Portal":"Portal Artis","Access your artist dashboard":"Akses dashboard artismu",
"Free music distribution for independent artists, built on collaboration, creativity, and mutual respect.":"Distribusi musik gratis untuk artis independen, dibangun atas kolaborasi, kreativitas, dan saling menghormati.",
"Explore":"Jelajahi","Privacy Policy":"Kebijakan Privasi","Terms of Service":"Ketentuan Layanan","Dynotic Collective. All rights reserved.":"Dynotic Collective. Hak cipta dilindungi.","Simple. Honest. Independent.":"Sederhana. Jujur. Independen.",
"YOUR RELEASE":"RILISANMU","Your First Release":"Rilisan Pertamamu","Submitted":"Terkirim","In review":"Direview","Approved":"Disetujui","Live":"Tayang"};
var META={title:["Dynotic Collective | Free Music Distribution – Distribusi Musik Gratis","Dynotic Collective | Distribusi Musik Gratis untuk Artis Independen"],desc:["Free music distribution for independent artists and labels. Distribusi musik gratis ke Spotify, Apple Music, YouTube Music, TikTok. Keep 80% royalties on Digital Music Distribution.","Distribusi musik gratis untuk artis independen dan label ke Spotify, Apple Music, YouTube Music, dan TikTok. Dapatkan royalti 80% untuk rilisan Digital Music Distribution. Daftar gratis di Dynotic Collective."]};
function norm(s){return s.replace(/\s+/g," ").trim()}
document.querySelectorAll(".hero h1 .l b").forEach(function(e){e.setAttribute("data-split","chars")});
document.querySelectorAll(".h2,.cta h2,.big>span").forEach(function(e){e.setAttribute("data-split","words")});
var nodes=[],tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode.nodeName;return(p==="SCRIPT"||p==="STYLE"||!norm(n.nodeValue))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
while(tw.nextNode())nodes.push({n:tw.currentNode,p:tw.currentNode.parentNode,o:tw.currentNode.nodeValue});
function buildSplits(){nodes.forEach(function(x){var m=x.p.getAttribute&&x.p.getAttribute("data-split");if(!m)return;var txt=norm(x.n.nodeValue),i=0;x.p.setAttribute("aria-label",txt);x.p.textContent="";txt.split(" ").forEach(function(w,wi){var ws=document.createElement("span");ws.className=m==="chars"?"w":"w wm";ws.setAttribute("aria-hidden","true");if(m==="chars"){w.split("").forEach(function(c){var q=document.createElement("span");q.className="ch";q.style.setProperty("--i",i++);q.textContent=c;ws.appendChild(q)})}else{var q=document.createElement("i");q.className="wi";q.style.setProperty("--i",wi);q.textContent=w;ws.appendChild(q)}x.p.appendChild(ws);x.p.appendChild(document.createTextNode(" "))})})}
function setLang(l){
nodes.forEach(function(x){var t=l==="id"?ID[norm(x.o)]:null;if(t){var m=x.o.match(/^(\s*)[\s\S]*?(\s*)$/);x.n.nodeValue=m[1]+t+m[2]}else x.n.nodeValue=x.o});
buildSplits();onLang();var i=l==="id"?1:0;document.documentElement.lang=l;document.title=META.title[i];
document.querySelector('meta[name="description"]').setAttribute("content",META.desc[i]);
document.querySelectorAll(".tool-lang").forEach(function(b){b.textContent=l==="id"?"ID":"EN"});
try{localStorage.setItem("dc-lang",l)}catch(e){}}
var lang="en";
try{lang=localStorage.getItem("dc-lang")||((navigator.language||"").toLowerCase().indexOf("id")===0?"id":"en")}catch(e){}
setLang(lang);
document.querySelectorAll(".tool-lang").forEach(function(b){b.addEventListener("click",function(){lang=lang==="en"?"id":"en";setLang(lang)})});
})();
