const lockScreen = document.getElementById("lockScreen");
const loveScreen = document.getElementById("loveScreen");
const unlockBtn = document.getElementById("unlockBtn");
const errorMsg = document.getElementById("errorMsg");
const music = document.getElementById("bgMusic");
const petals = document.getElementById("petals");

/* PASSWORD */
unlockBtn.onclick = () => {
  const pass = document.getElementById("passwordInput").value.toLowerCase();
  if (pass !== "8nov") {
    errorMsg.textContent = "Only my love knows this 💕";
    return;
  }

  lockScreen.classList.add("hidden");
  loveScreen.classList.remove("hidden");

  heartBurst();
  musicFade();
  startCountdown();
  typeLetter();
  startSlideshow();
};

/* HEART BURST */
function heartBurst() {
  for (let i = 0; i < 30; i++) {
    const h = document.createElement("div");
    h.className = "burst";
    h.innerText = "❤️";
    h.style.left = Math.random() * 100 + "vw";
    h.style.top = "50%";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1200);
  }
}

/* MUSIC */
function musicFade() {
  music.volume = 0;
  music.play();
  let v = 0;
  const fade = setInterval(() => {
    if (v < 0.6) music.volume = (v += 0.02);
    else clearInterval(fade);
  }, 200);
}

/* PETALS */
setInterval(() => {
  const p = document.createElement("span");
  p.innerText = "🌹";
  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = Math.random() * 5 + 5 + "s";
  petals.appendChild(p);
  setTimeout(() => p.remove(), 9000);
}, 400);

/* CURSOR HEART */
document.addEventListener("mousemove", e => {
  const c = document.getElementById("cursor-heart");
  c.style.left = e.clientX + "px";
  c.style.top = e.clientY + "px";
});

/* LOVE LETTER */
const letterText = `My Dearest Nishtha 💕

This Valentine’s Day isn’t just about love—
it’s about you.

You came into my life quietly,
but you changed everything completely.
With you, every moment feels softer,
every smile feels warmer,
and every dream feels closer.

You are my peace in chaos,
my smile on hard days,
and my favorite part of every day.
Loving you is the easiest thing
my heart has ever done.

On this Valentine’s Day,
and on every day after that,
I choose you—
again and again.

Happy Valentine’s Day, my love 💖

Forever Yours,
Dhruv💖`;
let i = 0;
function typeLetter() {
  if (i < letterText.length) {
    document.getElementById("letter").innerHTML += letterText[i++];
    setTimeout(typeLetter, 50);
  }
}

/* COUNTDOWN */
function startCountdown() {
  const el = document.getElementById("countdown");
  const target = new Date("Feb 14, 2026 00:00:00").getTime();
  setInterval(() => {
    const diff = target - Date.now();
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    el.innerText = `Valentine in ${d} days ❤️`;
  }, 1000);
}

/* SLIDESHOW */
const images = ["photos/1.JPG", "photos/2.JPG", "photos/3.JPG", "photos/4.JPG"];
let idx = 0;
function startSlideshow() {
  const img = document.getElementById("slide");
  setInterval(() => {
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = images[idx++ % images.length];
      img.style.opacity = 1;
    }, 800);
  }, 3000);
}