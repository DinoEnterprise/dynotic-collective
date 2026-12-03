/* Dynotic Session Guard
   Pasang satu baris ini di halaman user (cukup di <head> atau sebelum </body>):
   <script src="https://app.dynoticcollective.com/assets/session-guard.js"></script>

   Opsional, lewati halaman tertentu (awalan path, pisah koma):
   <script src="https://app.dynoticcollective.com/assets/session-guard.js" data-skip="/oac,/khusus"></script>
   Matikan di satu halaman: <script>window.DYNOTIC_GUARD_OFF = true</script> sebelum baris di atas.

   Skrip ini mandiri: memuat Firebase sendiri kalau halamannya belum punya.
   Kalau akun dinonaktifkan / akses dicabut / data user dihapus, sesi langsung keluar. */
(function(){
  if(window.DYNOTIC_GUARD_OFF || window.__dynoticGuard) return;
  window.__dynoticGuard = true;

  var SITE = "dynotic"; // di Sixthgrade Labs ganti jadi "sixthgrade"
  var BASE = "https://app.dynoticcollective.com";
  var LOGIN_URL = BASE + "/login";
  var PENDING_URL = BASE + "/pending";
  var CONFIG = {
    apiKey: "AIzaSyBRSkmZXbTPNupefSmjXvlKLDNsaeQ2zag",
    authDomain: "dynopay-2513c.firebaseapp.com",
    databaseURL: "https://dynopay-2513c-default-rtdb.asia-southeast1.firebasedatabase.app"
  };

  /* halaman yang tidak boleh dijaga (publik / alur masuk) */
  var SKIP = ["/login", "/register", "/pending", "/forgot-password", "/verify-email"];
  var me = document.currentScript;
  if(me && me.getAttribute("data-skip")){
    me.getAttribute("data-skip").split(",").forEach(function(p){
      p = p.trim(); if(p) SKIP.push(p.charAt(0) === "/" ? p : "/" + p);
    });
  }
  var path = location.pathname.replace(/\.html$/i, "").replace(/\/+$/, "") || "/";
  for(var i = 0; i < SKIP.length; i++){
    if(path === SKIP[i] || path.indexOf(SKIP[i] + "/") === 0) return;
  }

  function load(src, cb){
    var s = document.createElement("script");
    s.src = src; s.onload = cb; s.onerror = function(){ /* gagal muat: jangan ganggu halaman */ };
    document.head.appendChild(s);
  }

  function ensureFirebase(cb){
    function ready(){
      if(!firebase.apps.length) firebase.initializeApp(CONFIG);
      cb();
    }
    if(window.firebase && firebase.auth && firebase.database) return ready();
    var V = "https://www.gstatic.com/firebasejs/9.23.0/";
    var go = function(){
      load(V + "firebase-app-compat.js", function(){
        load(V + "firebase-auth-compat.js", function(){
          load(V + "firebase-database-compat.js", ready);
        });
      });
    };
    go();
  }

  function start(){
    var auth = firebase.auth(), db = firebase.database();
    var ref = null, done = false;

    function stop(){ if(ref){ ref.off(); ref = null; } }
    function leave(url){ done = true; stop(); location.replace(url); }
    function kick(){
      if(done) return;
      done = true; stop();
      var go = function(){ location.replace(LOGIN_URL + "?reason=disabled"); };
      auth.signOut().then(go, go);
    }

    auth.onAuthStateChanged(function(user){
      stop();
      if(!user || done) return;
      ref = db.ref("users/" + user.uid);
      ref.on("value", function(snap){
        var d = snap.val();

        if(!d){
          /* admin mungkin tidak punya data di /users: cek dulu sebelum mengeluarkan */
          db.ref("admins/" + user.uid).once("value").then(function(a){
            if(!a.exists()) kick();
          }, kick);
          return;
        }

        if(d.status === "unverified" || d.status === "pending") return leave(PENDING_URL);
        if(d.status !== "active") return kick();

        var access = d.access || { dynotic:true, sixthgrade:false };
        if(access[SITE] !== true) kick();
      }, function(){ /* gagal baca: jangan paksa logout */ });
    });
  }

  ensureFirebase(start);
})();
