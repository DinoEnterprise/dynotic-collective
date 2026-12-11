(function(){
var nav=document.getElementById("nav"),burger=document.getElementById("burger"),sheet=document.getElementById("sheet"),main=document.querySelector("main"),footer=document.querySelector("footer");
document.getElementById("yr").textContent=new Date().getFullYear();
burger.innerHTML="<i></i><i></i><i></i>";
var lastY=0,hl=document.querySelector(".hero-l>div"),mk=document.querySelector(".mock"),sp=document.querySelector(".sline path"),st=document.querySelector(".steps"),tick=false;
function onScroll(){var y=window.scrollY,ih=innerHeight,r=(sp&&st)?st.getBoundingClientRect():null;nav.classList.toggle("sc",y>20);if(!sheet.classList.contains("open")){if(y>300&&y>lastY+4)nav.classList.add("hide");else if(y<lastY-4)nav.classList.remove("hide")}if(y<1000){if(hl)hl.style.translate="0 "+(y*.12)+"px";if(mk)mk.style.translate="0 "+(-y*.06)+"px"}if(r)sp.style.strokeDashoffset=1-Math.max(0,Math.min(1,(ih*.8-r.top)/(r.height+ih*.2)));lastY=y;tick=false}
onScroll();window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
function setMenu(o){sheet.classList.toggle("open",o);document.body.classList.toggle("menu-open",o);main.inert=o;footer.inert=o;burger.setAttribute("aria-expanded",String(o));burger.setAttribute("aria-label",o?"Close menu":"Open menu");burger.classList.toggle("on",o)}
burger.addEventListener("click",function(){setMenu(!sheet.classList.contains("open"))});
sheet.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){setMenu(false)})});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false)});
window.addEventListener("resize",function(){if(window.innerWidth>1000)setMenu(false)});

/* menu aktif: link #bagian di beranda ikut scroll, link halaman ikut alamat */
var links=[].slice.call(document.querySelectorAll(".nav-links a")),secs=[];
function np(p){p=p.replace(/index\.html$/,"").replace(/\.html$/,"").replace(/\/+$/,"");return p||"/"}
var path=np(location.pathname);
sheet.querySelectorAll(".s-link").forEach(function(a){if(np(a.getAttribute("href"))===path)a.classList.add("cur")});
links.forEach(function(a){var h=a.getAttribute("href"),m=h.match(/^\/?#(.+)$/);
if(m&&path==="/"){var s=document.getElementById(m[1]);if(s){a._s=s;secs.push(s)}}
else if(!m&&np(h)===path)a.classList.add("active")});
if("IntersectionObserver"in window){
var spy=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)links.forEach(function(a){if(a._s)a.classList.toggle("active",a._s===en.target)})})},{rootMargin:"-45% 0px -50% 0px"});
secs.forEach(function(s){spy.observe(s)});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting||en.boundingClientRect.top<0){var t=en.target;t.classList.add("show");io.unobserve(t);setTimeout(function(){t.style.transitionDelay=""},1400)}})},{threshold:0,rootMargin:"0px 0px 25% 0px"});
document.querySelectorAll(".bento,.steps,.values,.links,.faq").forEach(function(g){g.querySelectorAll(".rv").forEach(function(el,i){el.style.transitionDelay=Math.min(i*60,240)+"ms"})});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
}else document.querySelectorAll(".rv").forEach(function(el){el.classList.add("show")});

var pmx=0,pmy=0,pmt=null,pmq=false;document.addEventListener("pointermove",function(e){pmx=e.clientX;pmy=e.clientY;pmt=e.target;if(pmq)return;pmq=true;requestAnimationFrame(function(){pmq=false;var t=pmt&&pmt.closest&&pmt.closest(".tile,.step,.value,.link,.faq details");if(t){var r=t.getBoundingClientRect();t.style.setProperty("--mx",pmx-r.left+"px");t.style.setProperty("--my",pmy-r.top+"px")}})},{passive:true});
var mock=document.querySelector(".mock"),hero=document.querySelector(".hero");
if(mock&&hero&&matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches){var hq=false,hx=0,hy=0;hero.addEventListener("pointermove",function(e){hx=e.clientX;hy=e.clientY;if(hq)return;hq=true;requestAnimationFrame(function(){hq=false;var r=hero.getBoundingClientRect();mock.style.setProperty("--px",((hx-r.left)/r.width-.5)*2);mock.style.setProperty("--py",((hy-r.top)/r.height-.5)*2)})},{passive:true});hero.addEventListener("pointerleave",function(){mock.style.setProperty("--px",0);mock.style.setProperty("--py",0)})}
/* status rilisan */
var rsL=[].slice.call(document.querySelectorAll("#rs li")),chips=document.getElementById("chips"),rsI=0;
function rsSet(i){rsL.forEach(function(l,k){l.classList.toggle("done",k<i||(k===i&&i===3));l.classList.toggle("now",k===i&&i<3);l.classList.toggle("last",k===3&&i===3)});chips.classList.toggle("on",i===3)}
if(chips){if(matchMedia("(prefers-reduced-motion:reduce)").matches)rsSet(3);else{rsSet(0);setInterval(function(){if(document.hidden)return;rsI=(rsI+1)%5;rsSet(rsI>3?-1:rsI)},1500)}}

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
function loop(now){requestAnimationFrame(loop);if(document.hidden||document.body.classList.contains("menu-open")||now-lf<33)return;lf=now;draw()}
draw();if(!still)requestAnimationFrame(loop);

/* intro */
var cur=document.getElementById("curtain");
function go(){document.body.classList.add("go");cur.classList.add("out");setTimeout(function(){cur.style.display="none"},800)}
var seen=false;try{seen=sessionStorage.getItem("dc-seen")}catch(e){}
if(seen||still){cur.style.display="none";document.body.classList.add("go")}else{try{sessionStorage.setItem("dc-seen","1")}catch(e){}var t0=Date.now(),fr=(document.fonts&&document.fonts.ready)||Promise.resolve(),ld=document.readyState==="complete"?Promise.resolve():new Promise(function(r){window.addEventListener("load",r)});Promise.all([fr,ld]).then(function(){setTimeout(go,Math.max(0,600-(Date.now()-t0)))});setTimeout(go,2500)}

/* ===== chat / calc / steps / burst ===== */
var CH={
en:{hi:"Hi! 👋 Welcome to Dynotic support. What can we help you with?",ph:"Type a message…",idle:"Dynotic Collective",typ:"typing…",q:[
["My release isn't live yet","Original releases usually go live within 7-14 days, depending on each platform. Cover to Master submissions have no official estimate, some are approved quickly and others take longer."],
["Where can I see my royalties?","In your artist dashboard, once the platforms report them. There's no fixed schedule. If a specific report or payment looks off, email support and mention the release."],
["How does the Cover to Master split work?","60% goes to you, 30% to the rights holder and 10% to Dynotic. Pick a song from the Dynotic Licensed Song list and submit your cover or remix."],
["Is distribution really free?","Yes, distributing through Dynotic is free, and original releases earn you 80% royalties. You just need to own or hold the rights to your music."]]},
id:{hi:"Halo! 👋 Selamat datang di support Dynotic. Ada yang bisa kami bantu?",ph:"Tulis pesan…",idle:"Dynotic Collective",typ:"mengetik…",q:[
["Rilisanku belum tayang","Rilisan original biasanya tayang dalam 7-14 hari, tergantung tiap platform. Pengajuan Cover to Master tidak punya estimasi resmi, ada yang disetujui cepat, ada yang lebih lama."],
["Di mana lihat royaltiku?","Di dashboard artis, setelah platform melaporkannya. Tidak ada jadwal tetap. Kalau ada laporan atau pembayaran yang janggal, email support dan sebutkan rilisannya."],
["Pembagian Cover to Master gimana?","60% untukmu, 30% untuk pemegang hak, dan 10% untuk Dynotic. Pilih lagu dari daftar Lagu Berlisensi Dynotic lalu kirim cover atau remix-mu."],
["Distribusinya beneran gratis?","Ya, distribusi lewat Dynotic gratis, dan rilisan original memberi royalti 80%. Kamu cukup memiliki atau memegang hak atas musikmu."]]}};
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
function cancel(){if(!msgs)return;gen++;running=false;clearTyp();phin.classList.remove("typed");phin.textContent=C().ph}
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
function chatReset(){if(!msgs)return;cancel();msgs.textContent="";qi=0;cst.textContent=C().idle;put(C().hi,"adm");
if(reduce){C().q.forEach(function(q){put(q[0],"usr").querySelector(".tk").textContent="✓✓";put(q[1],"adm")})}else if(inV)setTimeout(autoRun,600)}
if(phoneEl&&"IntersectionObserver"in window)new IntersectionObserver(function(es){inV=es[0].isIntersecting;if(inV)setTimeout(autoRun,400);else cancel()},{threshold:.35}).observe(phoneEl);
document.addEventListener("visibilitychange",function(){if(!msgs)return;if(document.hidden)cancel();else if(inV)setTimeout(autoRun,500)});

/* split calculator */
var rng=document.getElementById("rng"),cvv=document.getElementById("cvv"),calcEl=document.querySelector(".calc");
var M={o:[80,0,0,20],c:[60,30,10,0]},cmode="o",calcUser=false,calcIn=false,calcRun=false,calcUpdate=function(){};
if(calcEl){
var segB=calcEl.querySelectorAll(".seg button"),segs=calcEl.querySelectorAll(".split span"),lgs=calcEl.querySelectorAll(".lg");
var fmt=function(v){return Math.round(v).toLocaleString(lang==="id"?"id-ID":"en-US")};
var tween=function(el,to,direct){var from=el._v||0;el._v=to;cancelAnimationFrame(el._r);var t0=performance.now(),d=(direct||reduce)?0:700;(function st(t){var k=d?Math.min(1,(t-t0)/d):1,e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)el._r=requestAnimationFrame(st)})(t0)};
calcUpdate=function(direct){var rev=+rng.value;tween(cvv,rev,true);M[cmode].forEach(function(p,i){segs[i].style.flexGrow=p;segs[i].textContent=p?p+"%":"";lgs[i].hidden=!p;tween(lgs[i].querySelector("b"),rev*p/100,direct)})};
segB.forEach(function(b){b.addEventListener("click",function(){calcUser=true;cmode=b.getAttribute("data-m");segB.forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))});calcUpdate()})});
rng.addEventListener("input",function(){calcUser=true;calcUpdate(true)});
var sweep=function(){if(calcRun)return;calcRun=true;var t0=performance.now(),to=1500;(function st(t){if(calcUser){calcRun=false;return}var k=reduce?1:Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);rng.value=Math.round((100+(to-100)*e)/100)*100;calcUpdate(true);if(k<1)requestAnimationFrame(st);else calcRun=false})(t0)};
calcUpdate(true);
if("IntersectionObserver"in window)new IntersectionObserver(function(es){calcIn=es[0].isIntersecting;if(calcIn&&!calcUser&&!calcRun&&rng.value==="100")sweep()},{threshold:.4}).observe(calcEl);
setInterval(function(){if(calcIn&&!calcUser&&!document.hidden&&!reduce&&!calcRun){cmode=cmode==="o"?"c":"o";segB.forEach(function(x){var on=x.getAttribute("data-m")===cmode;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))});calcUpdate()}},5500);
}

/* steps auto-cycle + click */
var stepEls=[].slice.call(document.querySelectorAll(".step")),si=-1,stUser=0,stIn=false;
function setStep(i){stepEls.forEach(function(e,k){e.classList.toggle("act",k===i)});si=i}
if(stepEls.length){
stepEls.forEach(function(e,k){e.setAttribute("tabindex","0");e.addEventListener("click",function(){setStep(k);stUser=Date.now()+9000});e.addEventListener("keydown",function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();setStep(k);stUser=Date.now()+9000}})});
if("IntersectionObserver"in window)new IntersectionObserver(function(es){stIn=es[0].isIntersecting;if(stIn&&si<0)setStep(0)},{threshold:.3}).observe(document.querySelector(".steps"));
setInterval(function(){if(stIn&&!document.hidden&&!reduce&&Date.now()>stUser)setStep((si+1)%stepEls.length)},2800);
}

/* click burst */
document.addEventListener("click",function(e){if(reduce||!e.target.closest||!e.target.closest(".btn,.tile,.step,.value,.link,.pl,.seg button"))return;
for(var i=0;i<9;i++){(function(i){var q=document.createElement("i");q.className="px";q.style.left=e.clientX+"px";q.style.top=e.clientY+"px";q.style.background=["#a08ef8","#8670ee","#c9bfff","#6753c4"][i%4];document.body.appendChild(q);var a=Math.random()*6.28,d=40+Math.random()*60;var an=q.animate([{transform:"translate(-50%,-50%) scale(1) rotate(0deg)",opacity:1},{transform:"translate(calc(-50% + "+Math.cos(a)*d+"px),calc(-50% + "+Math.sin(a)*d+"px)) scale(.2) rotate("+Math.round(Math.random()*360)+"deg)",opacity:0}],{duration:650+Math.random()*300,easing:"cubic-bezier(.16,1,.3,1)"});an.onfinish=function(){q.remove()}})(i)}});
function onLang(){chatReset();calcUpdate(true)}
var ID={
/* legal pages */
"The rules for using Dynotic Collective.":"Aturan memakai Dynotic Collective.",
"Effective June 2023":"Berlaku sejak Juni 2023",
"Print / Save PDF":"Cetak / Simpan PDF",
"Agreement":"Persetujuan",
"By creating an account or using our website and artist portal, you agree to these terms. Please also read our":"Dengan membuat akun atau memakai website dan portal artis kami, kamu menyetujui ketentuan ini. Baca juga",
"Your account":"Akunmu",
"Give accurate information, keep your login details safe, and tell us if someone else uses your account. You are responsible for activity under it. Users under 18 need permission from a parent or guardian.":"Berikan informasi yang benar, jaga data masukmu, dan beri tahu kami jika akunmu dipakai orang lain. Kamu bertanggung jawab atas aktivitas di akunmu. Pengguna di bawah 18 tahun memerlukan izin orang tua atau wali.",
"Your music and rights":"Musik dan hakmu",
"You keep ownership of your music. You must own or hold the rights to everything you release, including samples and artwork. You give us a non-exclusive permission to copy, deliver, and promote your releases only as needed to distribute them.":"Musikmu tetap milikmu. Kamu harus memiliki atau memegang hak atas semua yang dirilis, termasuk sample dan artwork. Kamu memberi kami izin non-eksklusif untuk menyalin, mengirim, dan mempromosikan rilisanmu sebatas yang diperlukan untuk distribusi.",
"Distribution":"Distribusi",
"Distribution is free. Original releases usually go live within 7-14 days, depending on each platform. Releases are reviewed, and platforms have their own rules, so approval and release dates are not guaranteed.":"Distribusi gratis. Rilisan original biasanya tayang dalam 7-14 hari, tergantung tiap platform. Rilisan akan direview dan tiap platform punya aturan sendiri, sehingga persetujuan dan tanggal tayang tidak dijamin.",
"Covers and remixes are allowed only for songs on the Dynotic Licensed Song list. Royalties are split 60% to the artist, 30% to the rights holder, and 10% to Dynotic. There is no official review time estimate.":"Cover dan remix hanya boleh untuk lagu di daftar Lagu Berlisensi Dynotic. Royalti dibagi 60% untuk artis, 30% untuk pemegang hak, dan 10% untuk Dynotic. Tidak ada estimasi resmi waktu review.",
"Royalties and payment":"Royalti dan pembayaran",
"Original releases earn 80% royalties for the artist. Reports appear in your dashboard once received from the platforms, with no fixed schedule. Payouts follow the method, minimum amount, and conditions shown in the artist portal.":"Rilisan original memberi artis royalti 80%. Laporan muncul di dashboard setelah diterima dari platform, tanpa jadwal tetap. Pencairan mengikuti metode, batas minimum, dan syarat yang tertera di portal artis.",
"Prohibited use":"Larangan",
"Releasing content you do not have the rights to.":"Merilis konten yang haknya tidak kamu miliki.",
"Artificial streams, bots, or other manipulation.":"Stream palsu, bot, atau manipulasi lainnya.",
"Content that is unlawful, hateful, or impersonates others.":"Konten yang melanggar hukum, mengandung kebencian, atau meniru identitas orang lain.",
"Disrupting or accessing the service without permission.":"Mengganggu atau mengakses layanan tanpa izin.",
"Takedowns and termination":"Penurunan rilisan dan penutupan akun",
"We may reject or remove releases, hold related royalties while a claim or manipulation is checked, or suspend accounts that break these terms. You may ask us to take down your releases or close your account by emailing":"Kami dapat menolak atau menurunkan rilisan, menahan royalti terkait selama klaim atau manipulasi diperiksa, atau menangguhkan akun yang melanggar ketentuan ini. Kamu dapat meminta rilisan diturunkan atau akun ditutup lewat",
". Platforms may need time to remove content.":". Platform mungkin perlu waktu untuk menghapus konten.",
"Liability":"Tanggung jawab",
"The service is provided as available. We are not responsible for decisions or outages of third-party platforms. Nothing here limits rights or liability that cannot be limited by law.":"Layanan disediakan sebagaimana tersedia. Kami tidak bertanggung jawab atas keputusan atau gangguan platform pihak ketiga. Tidak ada bagian di sini yang membatasi hak atau tanggung jawab yang menurut hukum tidak boleh dibatasi.",
"Changes and law":"Perubahan dan hukum",
"We will give notice of important changes to these terms. These terms are governed by the laws of the Republic of Indonesia.":"Perubahan penting pada ketentuan ini akan kami beri tahukan. Ketentuan ini tunduk pada hukum Republik Indonesia.",
"Questions about these terms:":"Pertanyaan soal ketentuan ini:",
"How Dynotic Collective collects, uses, and protects your data.":"Cara Dynotic Collective mengumpulkan, memakai, dan melindungi datamu.",
"Who we are":"Siapa kami",
"Dynotic Collective is an independent music community offering music distribution, catalog management, and artist support. This policy covers our website and artist portal. Contact:":"Dynotic Collective adalah komunitas musik independen yang menyediakan distribusi musik, manajemen katalog, dan dukungan artis. Kebijakan ini berlaku untuk website dan portal artis kami. Kontak:",
"Data we collect":"Data yang kami kumpulkan",
"Account data: name, artist name, email address, and login details.":"Data akun: nama, nama artis, alamat email, dan data masuk.",
"Profile and release data: music files, artwork, titles, credits, and other release information you upload.":"Data profil dan rilisan: file musik, artwork, judul, kredit, dan informasi rilisan lain yang kamu unggah.",
"Royalty and payment data: earnings reports from platforms and the payout details needed to pay you, such as account holder name and bank or e-wallet account.":"Data royalti dan pembayaran: laporan pendapatan dari platform dan data pencairan yang diperlukan untuk membayarmu, seperti nama pemilik rekening serta rekening bank atau e-wallet.",
"Support messages you send by email or Instagram.":"Pesan bantuan yang kamu kirim lewat email atau Instagram.",
"Technical data such as IP address, browser, and device, recorded when you access the service.":"Data teknis seperti alamat IP, browser, dan perangkat, yang tercatat saat kamu mengakses layanan.",
"Why we use it":"Untuk apa data dipakai",
"We process your data to create and manage your account, distribute your releases, calculate and report royalties, answer support requests, keep the service secure, and meet legal obligations. The basis is your consent, our agreement with you, or a legal obligation.":"Kami memproses datamu untuk membuat dan mengelola akun, mendistribusikan rilisan, menghitung dan melaporkan royalti, menjawab permintaan bantuan, menjaga keamanan layanan, dan memenuhi kewajiban hukum. Dasarnya adalah persetujuanmu, perjanjian kami denganmu, atau kewajiban hukum.",
"Who we share it with":"Kepada siapa data dibagikan",
"We share data only as needed to run the service: with streaming platforms and distribution partners (release data), with rights holders for Cover to Master releases, with service providers such as hosting and payment processing, and with authorities when the law requires it. We do not sell your personal data.":"Data dibagikan hanya sejauh diperlukan untuk menjalankan layanan: kepada platform streaming dan mitra distribusi (data rilisan), pemegang hak untuk rilisan Cover to Master, penyedia jasa seperti hosting dan pembayaran, serta pihak berwenang jika diwajibkan hukum. Kami tidak menjual data pribadimu.",
"Storage on your device":"Penyimpanan di perangkatmu",
"This website stores your language choice and whether you have seen the intro animation in your browser. Fonts are loaded from Google Fonts, so Google receives your IP address when the page loads.":"Website ini menyimpan pilihan bahasa dan status apakah animasi pembuka sudah tampil di browser kamu. Font dimuat dari Google Fonts, sehingga Google menerima alamat IP kamu saat halaman dibuka.",
"Retention and security":"Masa simpan dan keamanan",
"We keep your data for as long as your account is active and afterwards only as long as needed to settle royalties, handle claims, and meet legal obligations. We take reasonable measures to protect it, although no system is completely secure.":"Data disimpan selama akunmu aktif dan setelahnya hanya selama diperlukan untuk menyelesaikan royalti, menangani klaim, dan memenuhi kewajiban hukum. Kami mengambil langkah yang wajar untuk melindunginya, walaupun tidak ada sistem yang sepenuhnya aman.",
"Your rights":"Hak kamu",
"Subject to applicable law, including Indonesia's Law No. 27 of 2022 on Personal Data Protection, you may:":"Sesuai hukum yang berlaku, termasuk UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, kamu berhak:",
"get information about how your data is used;":"mendapat informasi tentang pemakaian datamu;",
"access and get a copy of your data;":"mengakses dan memperoleh salinan datamu;",
"correct or update it;":"memperbaiki atau memperbaruinya;",
"ask us to stop processing or delete it;":"meminta pemrosesan dihentikan atau data dihapus;",
"withdraw your consent;":"menarik persetujuan;",
"restrict or object to certain processing;":"membatasi atau menolak pemrosesan tertentu;",
"receive your data in a machine-readable format;":"menerima datamu dalam format yang bisa dibaca mesin;",
"claim compensation for unlawful processing.":"menuntut ganti rugi atas pemrosesan yang melanggar hukum.",
"To use these rights, email":"Untuk memakai hak ini, email",
"Age":"Usia",
"The service is intended for users aged 18 or older. Younger users need permission from a parent or guardian.":"Layanan ini ditujukan untuk pengguna berusia 18 tahun ke atas. Pengguna di bawah itu memerlukan izin orang tua atau wali.",
"Changes":"Perubahan",
"We will tell you about important changes to this policy before they apply.":"Perubahan penting pada kebijakan ini akan kami beri tahukan sebelum berlaku.",

"Features":"Fitur","How it works":"Cara kerja","About":"Tentang","Contact":"Kontak","Login":"Masuk","Get Started":"Mulai Sekarang","Login to Artist Portal":"Masuk ke Portal Artis",
"Your Music.":"Musikmu.","Your Journey.":"Perjalananmu.","Our Community.":"Komunitas Kita.",
"A place where independent artists grow, share their work, and build their musical journey together. Simple, honest, and independent.":"Tempat artis independen bertumbuh, membagikan karya, dan membangun perjalanan bermusik bersama. Sederhana, jujur, dan independen.",
"Discover Dynotic":"Kenali Dynotic","Free distribution. Open for independent artists everywhere.":"Distribusi gratis. Terbuka untuk artis independen di mana saja.",
"More than just music distribution.":"Lebih dari sekadar distribusi musik.","A supportive environment where artists and their creative journeys matter.":"Lingkungan yang suportif, tempat artis dan perjalanan kreatifnya dihargai.",
"Music Distribution":"Distribusi Musik","Free music distribution to digital streaming platforms, helping artists reach listeners around the world.":"Distribusi musik gratis ke platform streaming digital, membantu artis menjangkau pendengar di seluruh dunia.",
"Artist Community":"Komunitas Artis","A collaborative space where independent artists connect, share experiences, and support one another.":"Ruang kolaboratif tempat artis independen terhubung, berbagi pengalaman, dan saling mendukung.",
"Catalog Management":"Manajemen Katalog","Organized tools to help you maintain and manage your distributed music.":"Alat terorganisir untuk merawat dan mengelola musik yang sudah didistribusikan.",
"Artist Support":"Dukungan Artis","Help with distribution questions, release issues, and other technical matters.":"Bantuan untuk pertanyaan distribusi, masalah rilis, dan kendala teknis lainnya.",
"Royalty Information":"Informasi Royalti","Original releases earn 80% royalties for the artist. Reports and revenue information are available in your dashboard.":"Rilisan original memberi artis royalti 80%. Laporan dan informasi pendapatan tersedia di dashboard.",
"Independent Spirit":"Semangat Independen","Supporting independent creativity through a community built on collaboration and mutual respect.":"Mendukung kreativitas independen lewat komunitas yang dibangun atas kolaborasi dan saling menghormati.",
"Cover or remix licensed songs. Legally.":"Cover atau remix lagu berlisensi. Secara legal.","Choose from the Dynotic Licensed Song list and release your own cover or remix with royalties already cleared.":"Pilih dari daftar Lagu Berlisensi Dynotic dan rilis cover atau remix-mu dengan royalti yang sudah beres.",
"Pick a song from the licensed list, submit your cover or remix, and we handle the rest. Review time varies, with no official estimate.":"Pilih lagu dari daftar berlisensi, kirim cover atau remix-mu, sisanya kami urus. Waktu review bervariasi, tanpa estimasi resmi.",
"60 / 30 / 10 split":"Pembagian 60 / 30 / 10","60% to the artist, 30% to the rights holder, and 10% to Dynotic.":"60% untuk artis, 30% untuk pemegang hak, dan 10% untuk Dynotic.",
"From sign-up to release, kept simple.":"Dari pendaftaran sampai rilis, dibuat sederhana.",
"Create your account":"Buat akunmu","Sign up to join the Dynotic community and start your artist journey.":"Daftar untuk bergabung dengan komunitas Dynotic dan mulai perjalanan artismu.",
"Log in to the portal":"Masuk ke portal","Sign in to your artist dashboard and set up your profile.":"Masuk ke dashboard artis dan atur profilmu.",
"Create a release":"Buat rilisan","Upload your music and details, then submit it for distribution.":"Unggah musik dan detailnya, lalu kirim untuk distribusi.",
"Track your catalog":"Pantau katalogmu","Manage your releases and follow your royalty information in one place.":"Kelola rilisan dan ikuti informasi royalti di satu tempat.",
"Built around artists.":"Dibangun untuk artis.","Driven by music.":"Digerakkan oleh musik.",
"Dynotic Collective is an independent music community focused on supporting artists and their musical projects. We believe that music should be a journey built through creativity, collaboration, and trust — not just numbers.":"Dynotic Collective adalah komunitas musik independen yang fokus mendukung artis dan proyek musik mereka. Kami percaya musik adalah perjalanan yang dibangun lewat kreativitas, kolaborasi, dan kepercayaan, bukan sekadar angka.",
"Artist-centered":"Berpusat pada artis","Putting artists and their creative journey at the heart of our community.":"Menempatkan artis dan perjalanan kreatifnya di jantung komunitas kami.",
"Simple & transparent":"Sederhana & transparan","Clear communication and a straightforward approach to working together.":"Komunikasi yang jelas dan cara kerja yang lugas.",
"Independent by nature":"Independen sejak awal","A community that values independent creativity and collaboration.":"Komunitas yang menghargai kreativitas dan kolaborasi independen.",
"Ready to release your music?":"Siap merilis musikmu?","Create your account, upload your first release, and become part of a community built around independent artists.":"Buat akun, unggah rilisan pertamamu, dan jadi bagian dari komunitas yang dibangun untuk artis independen.",
"Stuck? Just ask.":"Bingung? Tanya aja.","Watch how a conversation with Dynotic support goes. This is a sample chat, real answers come from our team.":"Lihat bagaimana percakapan dengan support Dynotic berjalan. Ini contoh chat, jawaban sebenarnya datang dari tim kami.","Message on Instagram":"Chat via Instagram","Support":"Dukungan",
"See how the split works":"Lihat cara pembagiannya","Original release":"Rilisan original","Example revenue":"Contoh pendapatan","Artist":"Artis","Rights holder":"Pemegang hak","Remaining":"Sisa","Illustration only. Actual earnings depend on the platforms and your releases.":"Hanya ilustrasi. Pendapatan sebenarnya tergantung platform dan rilisanmu.",
"Quick answers.":"Jawaban singkat.","Who can join Dynotic Collective?":"Siapa yang bisa bergabung di Dynotic Collective?",
"Dynotic is open to independent artists. You must own or hold the rights to the music you release. Create an account to get started, and reach out to support if you need help.":"Dynotic terbuka untuk artis independen. Kamu harus memiliki atau memegang hak atas musik yang dirilis. Buat akun untuk memulai, dan hubungi support jika butuh bantuan.",
"Is distribution free?":"Apakah distribusinya gratis?","Yes. Music distribution through Dynotic is free. Original releases earn 80% royalties for the artist.":"Ya. Distribusi musik lewat Dynotic gratis. Rilisan original memberi artis royalti 80%.",
"What can I do in the artist portal?":"Apa yang bisa dilakukan di portal artis?","Set up your profile, create and submit releases for distribution, manage your catalog, and follow the royalty reports and revenue information available for your releases.":"Mengatur profil, membuat dan mengirim rilisan untuk distribusi, mengelola katalog, serta mengikuti laporan royalti dan informasi pendapatan rilisanmu.",
"What is Cover to Master?":"Apa itu Cover to Master?","A way to release covers or remixes of songs from the Dynotic Licensed Song list. Royalties are split 60% artist, 30% rights holder, 10% Dynotic.":"Cara merilis cover atau remix lagu dari daftar Lagu Berlisensi Dynotic. Royalti dibagi 60% artis, 30% pemegang hak, 10% Dynotic.",
"How long until my release goes live?":"Berapa lama sampai rilisanku tayang?","Original releases usually go live within 7-14 days, depending on each platform. Cover to Master submissions have no official estimate. Some are approved quickly, others take longer.":"Rilisan original biasanya tayang dalam 7-14 hari, tergantung tiap platform. Pengajuan Cover to Master tidak punya estimasi resmi. Ada yang disetujui cepat, ada yang lebih lama.",
"Where can I see my royalties?":"Di mana saya bisa melihat royalti?","Royalty reports and revenue information appear in your artist dashboard once received from the platforms. There is no fixed reporting schedule. For questions about a specific report or payment, reach out to support.":"Laporan royalti dan informasi pendapatan muncul di dashboard artis setelah diterima dari platform. Tidak ada jadwal laporan tetap. Untuk pertanyaan soal laporan atau pembayaran tertentu, hubungi support.",
"How do I get help?":"Bagaimana cara mendapat bantuan?","Email support@dynoticcollective.com or message us on Instagram at @dynoticcollective for distribution questions, release issues, and technical matters.":"Email support@dynoticcollective.com atau kirim pesan di Instagram @dynoticcollective untuk pertanyaan distribusi, masalah rilis, dan kendala teknis.",
"Let's stay connected.":"Tetap terhubung.","Questions about Dynotic Collective, music distribution, or your existing catalog? Reach out through our official channels.":"Ada pertanyaan soal Dynotic Collective, distribusi musik, atau katalogmu? Hubungi lewat kanal resmi kami.",
"Artist Portal":"Portal Artis","Access your artist dashboard":"Akses dashboard artismu",
"An independent music community supporting artists and their creative journeys through collaboration, creativity, and mutual respect.":"Komunitas musik independen yang mendukung artis dan perjalanan kreatifnya lewat kolaborasi, kreativitas, dan saling menghormati.",
"Explore":"Jelajahi","Privacy Policy":"Kebijakan Privasi","Terms of Service":"Ketentuan Layanan","Dynotic Collective. All rights reserved.":"Dynotic Collective. Hak cipta dilindungi.","Simple. Honest. Independent.":"Sederhana. Jujur. Independen.",
"YOUR RELEASE":"RILISANMU","Your First Release":"Rilisan Pertamamu","Submitted":"Terkirim","In review":"Direview","Approved":"Disetujui","Live":"Tayang"};
var META={title:["Dynotic Collective | Independent Music Community","Dynotic Collective | Komunitas Musik Independen"],desc:["A community built to support independent artists through music distribution, catalog management, and collaboration.","Komunitas untuk mendukung artis independen lewat distribusi musik, manajemen katalog, dan kolaborasi."]};
function norm(s){return s.replace(/\s+/g," ").trim()}
document.querySelectorAll(".hero h1 .l b").forEach(function(e){e.setAttribute("data-split","chars")});
document.querySelectorAll(".h2,.cta h2,.big>span").forEach(function(e){e.setAttribute("data-split","words")});
var nodes=[],tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode.nodeName;return(p==="SCRIPT"||p==="STYLE"||!norm(n.nodeValue))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
while(tw.nextNode())nodes.push({n:tw.currentNode,p:tw.currentNode.parentNode,o:tw.currentNode.nodeValue});
function buildSplits(){nodes.forEach(function(x){var m=x.p.getAttribute&&x.p.getAttribute("data-split");if(!m)return;var txt=norm(x.n.nodeValue),i=0;x.p.setAttribute("aria-label",txt);x.p.textContent="";txt.split(" ").forEach(function(w,wi){var ws=document.createElement("span");ws.className=m==="chars"?"w":"w wm";ws.setAttribute("aria-hidden","true");if(m==="chars"){w.split("").forEach(function(c){var q=document.createElement("span");q.className="ch";q.style.setProperty("--i",i++);q.textContent=c;ws.appendChild(q)})}else{var q=document.createElement("i");q.className="wi";q.style.setProperty("--i",wi);q.textContent=w;ws.appendChild(q)}x.p.appendChild(ws);x.p.appendChild(document.createTextNode(" "))})})}
function setLang(l){
nodes.forEach(function(x){var t=l==="id"?ID[norm(x.o)]:null;if(t){var m=x.o.match(/^(\s*)[\s\S]*?(\s*)$/);x.n.nodeValue=m[1]+t+m[2]}else x.n.nodeValue=x.o});
buildSplits();onLang();var i=l==="id"?1:0,bd=document.body.dataset;document.documentElement.lang=l;
document.title=i?(bd.titleId||META.title[1]):(bd.titleEn||META.title[0]);
document.querySelector('meta[name="description"]').setAttribute("content",i?(bd.descId||META.desc[1]):(bd.descEn||META.desc[0]));
document.querySelectorAll(".tool-lang").forEach(function(b){b.textContent=l==="id"?"ID":"EN"});
try{localStorage.setItem("dc-lang",l)}catch(e){}}
var lang="en";
try{lang=localStorage.getItem("dc-lang")||((navigator.language||"").toLowerCase().indexOf("id")===0?"id":"en")}catch(e){}
setLang(lang);
document.querySelectorAll(".tool-lang").forEach(function(b){b.addEventListener("click",function(){lang=lang==="en"?"id":"en";setLang(lang)})});
})();
