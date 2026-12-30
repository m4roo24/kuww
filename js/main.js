// ============================================================
// CONFIG — EDIT HERE
// ============================================================
const RELEASE_DATE = new Date("2027-01-20T18:00:00+03:00"); // Jan 20, 18:00 Iraq time

// 👇 Paste the official download link here when you get it.
// Leave it EMPTY ("") to keep the download button locked until you add it.
const DOWNLOAD_LINK = "";
// ============================================================

const $ = (id) => document.getElementById(id);
const toast = (msg) => {
  const t = $("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._to);
  t._to = setTimeout(() => t.classList.remove("show"), 3200);
};

// ---------- COUNTDOWN ----------
const pad = (n) => String(n).padStart(2, "0");
let timerInterval;
function tick() {
  const diff = RELEASE_DATE - new Date();
  if (diff <= 0) {
    $("cd-days").textContent = "00";
    $("cd-hours").textContent = "00";
    $("cd-mins").textContent = "00";
    $("cd-secs").textContent = "00";
    setDownloadLive();
    clearInterval(timerInterval);
    return;
  }
  const s = Math.floor(diff / 1000);
  $("cd-days").textContent = pad(Math.floor(s / 86400));
  $("cd-hours").textContent = pad(Math.floor(s / 3600) % 24);
  $("cd-mins").textContent = pad(Math.floor(s / 60) % 60);
  $("cd-secs").textContent = pad(s % 60);
}

// ---------- DOWNLOAD ----------
function setDownloadLive() {
  const btn = $("dl-btn"), status = $("dl-status"), note = $("dl-note");
  if (!btn) return;
  if (DOWNLOAD_LINK) {
    status.textContent = "RELEASED — DOWNLOAD AVAILABLE";
    status.classList.add("live");
    btn.textContent = "DOWNLOAD NOW";
    btn.href = DOWNLOAD_LINK;
    btn.classList.remove("disabled");
    note.textContent = "The game is out. Grab it while it's hot, soldier.";
  } else {
    status.textContent = "RELEASED — LINK COMING SOON";
    status.classList.add("live");
    btn.textContent = "DOWNLOAD SOON";
    note.textContent = "The game has released! The owner will add the official download link here shortly.";
  }
}
if ($("dl-btn")) {
  $("dl-btn").addEventListener("click", (e) => {
    if (!DOWNLOAD_LINK || DOWNLOAD_LINK === "#") {
      e.preventDefault();
      toast("Download unlocks when the game releases.");
    }
  });
}

// ---------- PARTICLE BACKGROUND (embers & dust) ----------
const canvas = $("bg-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let W, H, parts = [];
  const COLORS = ["#e11d2e", "#f2c94c", "#ffffff", "#239f40"];
  function resize() {
    W = canvas.width = innerWidth;
    H = canvas.height = innerHeight;
  }
  addEventListener("resize", resize);
  resize();
  const COUNT = 90;
  for (let i = 0; i < COUNT; i++) {
    parts.push({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 2.2 + 0.6,
      vy: -(Math.random() * 0.35 + 0.08),
      vx: (Math.random() - 0.5) * 0.25,
      a: Math.random() * 0.5 + 0.15,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      tw: Math.random() * Math.PI * 2,
    });
  }
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.y += p.vy; p.x += p.vx; p.tw += 0.02;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  })();
}

// ---------- SCROLL REVEAL ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible"));
}, { threshold: 0.12 });
document.querySelectorAll(".card, .section-head, .download-panel").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});

// ---------- START ----------
tick();
timerInterval = setInterval(tick, 1000);
