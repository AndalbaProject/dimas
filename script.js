/* ============================================================
   Happy Birthday • interaksi
   Atur semua isi di CONFIG ini lalu simpan.
   ============================================================ */
const CONFIG = {
  name: "Sayang Dimas 🤍",
  dateLabel: "5 JULY 2003",
  stamp: "5 July",
  // kode rahasia (jumlah angka = jumlah titik di layar = 6). clue: tanggal spesial
  password: "050703",

  // ---------- surat ----------
  letter: [
    "Selamat ulang tahun yang ke-23 ya, sayangkuu. Hari ini bukan cuma soal bertambahnya angka usiamu, tapi soal aku yang makin bersyukur Tuhan pertemukan aku sama kamu 🤍",
    "Makasii yaa udah selalu jadi tempat aku pulang, jadi orang yang sabar ngadepin aku, dan jadi alasan aku senyum tiap hari. Bersama kamu, aku ngerti arti dicintai dengan tulus.",
    "Seperti lagu kita — aku rela mempertaruhkan apa pun buat kamu, karena bareng kamu aku ga pernah takut. Kamu bukan cuma kekasihku, tapi juga rumah, sahabat, dan separuh jiwaku.",
    "Di usia 23 ini, aku doain semoga Tuhan selalu jaga kamu. Semoga kamu sehat, bahagia, rezekinya lancar, dan setiap mimpi yang kamu perjuangkan pelan-pelan jadi kenyataan.",
    "Apa pun yang kamu lalui ke depan, ingat satu hal — aku akan selalu ada di sampingmu, genggam tanganmu, dan jalan bareng kamu. Hari ini ga boleh sedih, ga boleh overthinking ya, karena ini harinya kamu 🤭",
    "Dan satu hal lagi yang pengin aku sampaikan — maafin aku ya buat salah paham kemarin. Aku ga pernah niat bikin kamu kepikiran atau sedih. Buat aku, kamu jauh lebih berharga daripada ego atau salah paham sekecil apa pun. Makasih udah mau ngertiin aku, dan makasih udah tetap di sini. 🤍",
    "Happy 23rd birthday, sayang. You are, and always will be, worth every risk. I love you, hari ini, besok, dan seterusnya. 🎂🤍",
  ],
  letterSign: "Always yours 💕",

  // ---------- photo memories (pakai foto1..foto6 yang ada) ----------
  photos: [
    { img: "foto1.jpeg", cap: "Selamat ulang tahun ya, sayangku. Semoga semesta selalu baik sama kamu, sama seperti kamu yang selalu baik ke aku. Aku sayang kamu, hari ini, besok, dan seterusnya 💗🎂🥰" },
  ],

  // ---------- timeline ----------
  timeline: [
    { icon: "✨", tag: "Awal segalanya", title: "Pertama Kali Kita Bertemu", text: "Hari di mana duniaku mulai terasa berbeda, dan semuanya berubah jadi lebih berwarna." },
    { icon: "💬", tag: "Momen yang manis", title: "Obrolan Pertama Kita", text: "Kata-kata pertama, tawa pertama — awal dari ribuan cerita yang kita tulis bersama." },
    { icon: "🌙", tag: "Makin dekat", title: "Ngobrol Sampai Larut Malam", text: "Jam yang terasa seperti menit, ngobrolin apa aja dan ga ada habisnya bareng kamu." },
    { icon: "💗", tag: "Hari ini & selamanya", title: "Makin Sayang Tiap Hari", text: "Setiap momen bareng kamu jadi kenangan favorit baruku, sayang." },
  ],

  // ---------- playlist ----------
  songs: [
    { title: "Can't Help Falling In Love",   artist: "Elvis Presley",     src: "lagu1.mp3" },
  ],

  // ---------- jar notes ----------
  jarNotes: [
    "Kehadiran kamu aja udah cukup bikin hariku terasa lebih hangat, sayang.",
    "Cara kamu ketawa lepas itu selalu jadi hal favoritku.",
    "Kamu selalu dengerin aku — beneran dengerin — dan itu berarti banget buatku.",
    "Bareng kamu, hal-hal biasa pun jadi terasa istimewa.",
    "Kebaikanmu sampai ke orang-orang yang bahkan ga kamu sadari.",
    "Dekat sama kamu rasanya kayak pulang ke rumah.",
    "Kamu selalu ingetin aku tentang apa yang bener-bener penting dalam hidup.",
  ],

  // ---------- final wish ----------
  wish: "Happy 23rd birthday, {name}. Semoga hari-harimu selalu dipenuhi cinta, kebahagiaan, dan semua hal indah yang pantas kamu dapatkan. Aku bersyukur setiap hari bisa mengenal dan mencintai kamu. You are worth every risk. 🤍",
};

/* ============================================================
   apply text content
   ============================================================ */
const $ = (id) => document.getElementById(id);
$("heroName").textContent = CONFIG.name;
$("letterName").textContent = CONFIG.name;
$("modalName").textContent = CONFIG.name;
$("heroDate").innerHTML = `${CONFIG.dateLabel} &nbsp;·&nbsp; THE MOST SPECIAL DAY`;
$("letterStamp").textContent = CONFIG.stamp;
$("wishText").textContent = CONFIG.wish.replace(/\{name\}/g, CONFIG.name);

$("letterBody").innerHTML =
  CONFIG.letter.map((p) => `<p>${p}</p>`).join("") +
  `<p class="sign">${CONFIG.letterSign}</p>`;

$("polaroids").innerHTML = CONFIG.photos
  .map((p, i) => {
    const r = (i % 2 ? 1 : -1) * (2 + (i % 3));
    return `<figure class="pola" data-i="${i}" style="--r:${r}deg">
      <span class="pic" style="background-image:url('${p.img}')"></span>
      <figcaption class="cap">${p.cap}</figcaption>
    </figure>`;
  })
  .join("");

$("timelineList") && ($("timelineList").innerHTML = CONFIG.timeline
  .map(
    (t) => `<div class="tl-card">
      <span class="tl-icon">${t.icon}</span>
      <p class="tl-tag">${t.tag}</p>
      <h3 class="tl-title">${t.title}</h3>
      <p class="tl-text">${t.text}</p>
    </div>`
  )
  .join(""));

/* ============================================================
   LOADER -> LOCK
   ============================================================ */
const loader = $("loader");
const lock = $("lock");
setTimeout(() => {
  loader.classList.add("fade");
  lock.classList.remove("hidden");
}, 2200);

/* ============================================================
   PASSWORD
   ============================================================ */
const pinDots = $("pinDots");
const keypad = $("keypad");
let pin = "";

function renderPin() {
  pinDots.querySelectorAll("span").forEach((d, i) => d.classList.toggle("filled", i < pin.length));
}
keypad.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.key === "del") pin = pin.slice(0, -1);
  else if (pin.length < CONFIG.password.length) pin += btn.dataset.key;
  renderPin();
  if (pin.length === CONFIG.password.length) setTimeout(checkPin, 160);
});
function checkPin() {
  if (pin === CONFIG.password) {
    lock.classList.add("hidden");
    startIntro();
  } else {
    pinDots.classList.add("shake");
    setTimeout(() => { pinDots.classList.remove("shake"); pin = ""; renderPin(); }, 500);
  }
}

/* ============================================================
   GIFT OPENING
   ============================================================ */
const gift = $("gift");
const giftbox = $("giftbox");
const main = $("main");

function showGift() {
  gift.classList.remove("hidden");
  giftbox.classList.add("shake-it");
}
giftbox.addEventListener("click", () => {
  if (giftbox.classList.contains("open")) return;
  giftbox.classList.remove("shake-it");
  giftbox.classList.add("open");
  burstPetals(40);
  startMusicOnce();
  setTimeout(() => {
    gift.classList.add("hidden");
    main.classList.remove("hidden");
    initReveal();
    window.scrollTo(0, 0);
  }, 1200);
});

/* ============================================================
   REVEAL ON SCROLL
   ============================================================ */
function initReveal() {
  const obs = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

/* ============================================================
   PHOTO LIGHTBOX
   ============================================================ */
const lightbox = $("lightbox");
const lbImg = $("lbImg");
const lbCap = $("lbCap");
$("polaroids").addEventListener("click", (e) => {
  const pola = e.target.closest(".pola");
  if (!pola) return;
  const p = CONFIG.photos[+pola.dataset.i];
  lbImg.src = p.img;
  lbCap.textContent = p.cap;
  lightbox.classList.remove("hidden");
});
function closeLightbox() { lightbox.classList.add("hidden"); }
$("lbClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

/* ============================================================
   DIGITAL BOUQUET
   ============================================================ */
const flowerMsg = $("flowerMsg");
const vaseStage = $("vaseStage");
document.querySelectorAll(".flower").forEach((f) => {
  f.addEventListener("click", () => {
    vaseStage.classList.add("gathered");
    flowerMsg.style.opacity = "0";
    setTimeout(() => {
      flowerMsg.textContent = f.dataset.msg;
      flowerMsg.style.opacity = "1";
    }, 200);
    burstPetals(8, f);
  });
});

/* ============================================================
   PLAYLIST
   ============================================================ */
const bgm = $("bgm");
const songListEl = $("songList");
const npTitle = $("npTitle");
const npArtist = $("npArtist");
const disc = $("disc");
const playBtn = $("playBtn");
const progressEl = $("progress");
const progressFill = $("progressFill");
let current = -1;

function renderSongs() {
  songListEl.innerHTML = "";
  CONFIG.songs.forEach((s, i) => {
    const li = document.createElement("li");
    li.className = "song" + (i === current ? " playing" : "");
    li.innerHTML =
      `<span class="s-num">${i + 1}</span>` +
      `<span class="s-meta"><span class="s-title">${s.title}</span><span class="s-artist">${s.artist || ""}</span></span>` +
      `<span class="s-eq"><i></i><i></i><i></i></span>`;
    li.addEventListener("click", () => loadTrack(i, true));
    songListEl.appendChild(li);
  });
}
function loadTrack(i, play) {
  current = (i + CONFIG.songs.length) % CONFIG.songs.length;
  const s = CONFIG.songs[current];
  npTitle.textContent = s.title;
  npArtist.textContent = s.artist || "";
  const src = s.src || "song.mp3";
  if (!bgm.src.endsWith(src)) bgm.src = src;
  renderSongs();
  if (play) bgm.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
}
function setPlaying(on) {
  playBtn.textContent = on ? "⏸" : "▶";
  disc.classList.toggle("spin", on);
  songListEl.classList.toggle("is-playing", on);
}
function tryPlayMusic() {
  bgm.volume = 0.5;
  if (!bgm.currentSrc.endsWith("lagu1.mp3")) bgm.src = "lagu1.mp3";
  bgm.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
}
playBtn.addEventListener("click", () => {
  if (bgm.paused) bgm.play().then(() => setPlaying(true)).catch(() => {});
  else { bgm.pause(); setPlaying(false); }
});
$("prevBtn").addEventListener("click", () => loadTrack(current - 1, true));
$("nextBtn").addEventListener("click", () => loadTrack(current + 1, true));
bgm.addEventListener("timeupdate", () => {
  if (bgm.duration) progressFill.style.width = (bgm.currentTime / bgm.duration) * 100 + "%";
});
bgm.addEventListener("ended", () => loadTrack(current + 1, true));
progressEl.addEventListener("click", (e) => {
  if (!bgm.duration) return;
  const r = progressEl.getBoundingClientRect();
  bgm.currentTime = ((e.clientX - r.left) / r.width) * bgm.duration;
});
renderSongs();
loadTrack(0, false);

/* ---------- mulai musik secepat mungkin ---------- */
let musicStarted = false;
function startMusicOnce() {
  if (musicStarted) return;
  musicStarted = true;
  tryPlayMusic();
}
/* coba langsung saat halaman dibuka (mungkin diblok browser) */
window.addEventListener("load", () => {
  bgm.volume = 0.5;
  bgm.play().then(() => { musicStarted = true; setPlaying(true); }).catch(() => {});
});
/* kalau diblok, mulai pada interaksi pertama (sentuh layar / klik / tekan tombol) */
["pointerdown", "touchstart", "keydown", "click"].forEach((ev) =>
  document.addEventListener(ev, startMusicOnce, { passive: true })
);

/* ============================================================
   SHAKE THE JAR
   ============================================================ */
const jar = $("jar");
const shakeBtn = $("shakeBtn");
const jarNote = $("jarNote");
let lastNote = -1;
shakeBtn.addEventListener("click", () => {
  jar.classList.add("shaking");
  jarNote.classList.remove("show");
  shakeBtn.disabled = true;
  setTimeout(() => {
    jar.classList.remove("shaking");
    let i;
    do { i = Math.floor(Math.random() * CONFIG.jarNotes.length); }
    while (i === lastNote && CONFIG.jarNotes.length > 1);
    lastNote = i;
    jarNote.textContent = "🫙 " + CONFIG.jarNotes[i];
    jarNote.classList.add("show");
    burstPetals(10);
    shakeBtn.disabled = false;
  }, 900);
});

/* ============================================================
   CELEBRATE MODAL
   ============================================================ */
const hbdModal = $("hbdModal");
$("celebrateBtn").addEventListener("click", () => {
  hbdModal.classList.remove("hidden");
  modalFlowerBurst();
  burstPetals(60);
  goldConfetti(90);
});
$("closeModal").addEventListener("click", () => hbdModal.classList.add("hidden"));

/* ============================================================
   FLOWER PETALS
   ============================================================ */
const petals = $("petals");
const PETALS = ["🌸", "🌷", "🌼", "🌻", "🌹", "💮", "🏵️"];

function spawnPetal(x) {
  const p = document.createElement("span");
  p.className = "petal";
  p.textContent = PETALS[(Math.random() * PETALS.length) | 0];
  p.style.left = (x != null ? x : Math.random() * 100) + "%";
  p.style.fontSize = 14 + Math.random() * 18 + "px";
  p.style.animationDuration = 5 + Math.random() * 5 + "s";
  petals.appendChild(p);
  setTimeout(() => p.remove(), 11000);
}
function burstPetals(count, fromEl) {
  let x = null;
  if (fromEl) {
    const r = fromEl.getBoundingClientRect();
    x = ((r.left + r.width / 2) / window.innerWidth) * 100;
  }
  for (let i = 0; i < count; i++) setTimeout(() => spawnPetal(x), i * 40);
}
/* ambient */
setInterval(() => spawnPetal(), 1400);
spawnPetal();

/* modal flower burst */
function modalFlowerBurst() {
  const wrap = $("modalFlowers");
  wrap.innerHTML = "";
  for (let i = 0; i < 26; i++) {
    const f = document.createElement("span");
    f.textContent = PETALS[(Math.random() * PETALS.length) | 0];
    f.style.position = "absolute";
    f.style.left = Math.random() * 100 + "%";
    f.style.top = "-30px";
    f.style.fontSize = 16 + Math.random() * 16 + "px";
    f.style.animation = `fall ${4 + Math.random() * 4}s linear forwards`;
    f.style.animationDelay = Math.random() * 1.5 + "s";
    wrap.appendChild(f);
  }
}

/* music toggle via floating not needed; play starts on gift open */

/* ============================================================
   ✨ LUXURY FX
   ============================================================ */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- starfield ---------- */
(function buildStars() {
  const wrap = $("fxStars");
  if (!wrap) return;
  const n = reduceMotion ? 0 : 70;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.setProperty("--tw", 3 + Math.random() * 5 + "s");
    s.style.setProperty("--mo", 0.4 + Math.random() * 0.6);
    s.style.animationDelay = Math.random() * 5 + "s";
    const sz = 1 + Math.random() * 2;
    s.style.width = sz + "px";
    s.style.height = sz + "px";
    wrap.appendChild(s);
  }
})();

/* ---------- scroll progress bar ---------- */
const fxProgress = $("fxProgress");
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  fxProgress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
}, { passive: true });

/* ---------- cursor spotlight + sparkle trail ---------- */
const fxSpot = $("fxSpotlight");
let lastSpark = 0;
if (!reduceMotion && matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", (e) => {
    fxSpot.classList.add("on");
    fxSpot.style.left = e.clientX + "px";
    fxSpot.style.top = e.clientY + "px";
    const now = performance.now();
    if (now - lastSpark > 60) { lastSpark = now; spawnSpark(e.clientX, e.clientY); }
  }, { passive: true });
  window.addEventListener("pointerleave", () => fxSpot.classList.remove("on"));
}
const SPARKS = ["✦", "✧", "⋆", "·", "✶"];
function spawnSpark(x, y) {
  const s = document.createElement("span");
  s.className = "spark";
  s.textContent = SPARKS[(Math.random() * SPARKS.length) | 0];
  s.style.left = x + (Math.random() * 16 - 8) + "px";
  s.style.top = y + (Math.random() * 16 - 8) + "px";
  s.style.color = Math.random() > 0.5 ? "#e0b85c" : "#bcd7f5";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 900);
}

/* ---------- 3D tilt on cards ---------- */
function enableTilt() {
  if (reduceMotion || !matchMedia("(pointer:fine)").matches) return;
  document.querySelectorAll(".letter-card, .pola, .tl-card, .player").forEach((el) => {
    if (el.dataset.tilt) return;
    el.dataset.tilt = "1";
    el.classList.add("tilt");
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const base = el.classList.contains("pola") ? (getComputedStyle(el).getPropertyValue("--r") || "0deg") : "0deg";
      el.style.transform = `perspective(800px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) rotate(${base}) scale(1.02)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}
window.addEventListener("load", enableTilt);
const _initReveal = initReveal;
initReveal = function () { _initReveal(); enableTilt(); };

/* ---------- gold confetti burst (canvas) ---------- */
function goldConfetti(count) {
  if (reduceMotion) return;
  const c = document.createElement("canvas");
  c.style.cssText = "position:fixed;inset:0;z-index:185;pointer-events:none";
  c.width = innerWidth; c.height = innerHeight;
  document.body.appendChild(c);
  const ctx = c.getContext("2d");
  const colors = ["#e0b85c", "#fff6dd", "#bcd7f5", "#7fa8dc", "#ffffff"];
  const parts = Array.from({ length: count }, () => ({
    x: innerWidth / 2, y: innerHeight / 2,
    vx: (Math.random() - 0.5) * 14,
    vy: Math.random() * -15 - 4,
    g: 0.32 + Math.random() * 0.12,
    s: 5 + Math.random() * 7,
    rot: Math.random() * 6.28,
    vr: (Math.random() - 0.5) * 0.4,
    col: colors[(Math.random() * colors.length) | 0],
    life: 0,
  }));
  let frame = 0;
  (function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    frame++;
    parts.forEach((p) => {
      p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.rot += p.vr; p.life++;
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, 1 - frame / 130);
      ctx.fillStyle = p.col;
      ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
      ctx.restore();
    });
    if (frame < 130) requestAnimationFrame(tick);
    else c.remove();
  })();
}

/* ============================================================
   🎬 CINEMATIC INTRO  (countdown → words → bear)
   ============================================================ */
const introEl = $("intro");
const cdEl = $("countdown");
const wordsEl = $("words");
const bearScene = $("bearScene");
const INTRO_WORDS = ["HAPPY", "BIRTHDAY", "DIMAS", "TO", "YOU"];
let rainStop = null;

function startIntro() {
  introEl.classList.remove("hidden");
  startMusicOnce();
  rainStop = startDigitalRain();
  runCountdown();
}

function runCountdown() {
  const seq = ["3", "2", "1"];
  let i = 0;
  const step = () => {
    if (i >= seq.length) { showWords(); return; }
    cdEl.textContent = seq[i];
    cdEl.classList.remove("tick");
    void cdEl.offsetWidth; // restart animation
    cdEl.classList.add("tick");
    i++;
    setTimeout(step, 1000);
  };
  step();
}

function showWords() {
  cdEl.textContent = "";
  cdEl.classList.remove("tick");
  wordsEl.innerHTML = INTRO_WORDS
    .map((w, i) => `<span class="w${w === "DIMAS" ? " nm" : ""}" data-i="${i}">${w}</span>`)
    .join("");
  const spans = [...wordsEl.querySelectorAll(".w")];
  spans.forEach((s, i) => setTimeout(() => s.classList.add("show"), i * 650));

  const total = spans.length * 650 + 700;
  setTimeout(() => {
    wordsEl.classList.add("fade-out");
    setTimeout(showBear, 450);
  }, total);
}

function showBear() {
  wordsEl.classList.add("hidden");
  bearScene.classList.add("show");
  goldConfetti(70);
  burstPetals(30);
  bearScene.addEventListener("click", endIntro, { once: true });
  // auto-continue after a while if not tapped
  bearScene._auto = setTimeout(endIntro, 5200);
}

function endIntro() {
  if (bearScene._auto) clearTimeout(bearScene._auto);
  if (rainStop) rainStop();
  introEl.classList.add("hidden");
  showGift();
}

/* ---------- digital rain (matrix-style, magenta) ---------- */
function startDigitalRain() {
  const canvas = $("rainCanvas");
  if (!canvas) return () => {};
  const ctx = canvas.getContext("2d");
  let w, h, cols, drops, raf;
  const glyphs = "01アイウエオカキ❤♡01ABCDEF<>*+".split("");
  const FS = 16;
  function resize() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    cols = Math.floor(w / FS);
    drops = Array(cols).fill(0).map(() => Math.random() * -50);
  }
  resize();
  window.addEventListener("resize", resize);
  function draw() {
    ctx.fillStyle = "rgba(5,1,10,0.16)";
    ctx.fillRect(0, 0, w, h);
    ctx.font = FS + "px monospace";
    for (let i = 0; i < cols; i++) {
      const ch = glyphs[(Math.random() * glyphs.length) | 0];
      const x = i * FS, y = drops[i] * FS;
      ctx.fillStyle = Math.random() > 0.97 ? "#ffd9f6" : "#ff2bd6";
      ctx.fillText(ch, x, y);
      if (y > h && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 0.6 + Math.random() * 0.5;
    }
    raf = requestAnimationFrame(draw);
  }
  if (!reduceMotion) draw();
  return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
}
