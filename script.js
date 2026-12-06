const giftBtn = document.getElementById("giftBtn");
const boringBtn = document.getElementById("boringBtn");
const taunt = document.getElementById("taunt");
const stage1 = document.getElementById("stage1");
const stage2 = document.getElementById("stage2");
const cakeEmoji = document.getElementById("cakeEmoji");
const candleStatus = document.getElementById("candleStatus");
const muteBtn = document.getElementById("muteBtn");

let dodgeCount = 0;
const maxDodges = 5;
const taunts = [
  "Too slow! Try again 😜",
  "Are those reflexes slowing down with age?",
  "Missed it! Stretch those fingers first.",
  "Almost had it... grandma speed!",
  "Okay fine, click it now 😂"
];

function dodgeButton() {
  if (dodgeCount < maxDodges) {
    const x = Math.floor(Math.random() * 200) - 100;
    const y = Math.floor(Math.random() * 200) - 100;
    giftBtn.style.transform = `translate(${x}px, ${y}px)`;
    taunt.innerText = taunts[dodgeCount];
    dodgeCount++;
  } else {
    giftBtn.style.transform = "translate(0, 0)";
  }
}

giftBtn.addEventListener("mouseover", dodgeButton);
giftBtn.addEventListener("touchstart", (e) => {
  if (dodgeCount < maxDodges) {
    e.preventDefault();
    dodgeButton();
  }
});

boringBtn.addEventListener("click", () => {
  taunt.innerText = "Nice try. You still have to age like the rest of us!";
});

giftBtn.addEventListener("click", () => {
  stage1.classList.add("hidden");
  stage2.classList.remove("hidden");
  startConfetti();
  playBirthdaySong();
});

let blownOut = false;
cakeEmoji.addEventListener("click", () => {
  if (!blownOut) {
    blownOut = true;
    cakeEmoji.innerText = "🍰";
    candleStatus.innerText = "💨 Wish made! Now eat your cake before your metabolism slows down even more.";
    startConfetti();
  }
});

// === BUILT-IN BIRTHDAY MUSIC ===
let audioCtx = null;
let isMuted = false;
let songTimeout = null;

const notes = [
  { f: 261.63, d: 0.3 }, { f: 261.63, d: 0.3 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 0.6 }, { f: 349.23, d: 0.6 }, { f: 329.63, d: 1.0 },
  { f: 261.63, d: 0.3 }, { f: 261.63, d: 0.3 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 0.6 }, { f: 392.00, d: 0.6 }, { f: 349.23, d: 1.0 },
  { f: 261.63, d: 0.3 }, { f: 261.63, d: 0.3 }, { f: 523.25, d: 0.6 }, { f: 440.00, d: 0.6 }, { f: 349.23, d: 0.6 }, { f: 329.63, d: 0.6 }, { f: 293.66, d: 1.0 },
  { f: 466.16, d: 0.3 }, { f: 466.16, d: 0.3 }, { f: 440.00, d: 0.6 }, { f: 349.23, d: 0.6 }, { f: 392.00, d: 0.6 }, { f: 349.23, d: 1.2 }
];

function playBirthdaySong() {
  if (isMuted) return;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  let time = audioCtx.currentTime;
  notes.forEach((note) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(note.f, time);

    gain.gain.setValueAtTime(0.15, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + note.d);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(time);
    osc.stop(time + note.d);
    time += note.d + 0.05;
  });

  const totalDuration = notes.reduce((sum, n) => sum + n.d + 0.05, 0) * 1000;
  songTimeout = setTimeout(playBirthdaySong, totalDuration + 500);
}

muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;
  if (isMuted) {
    clearTimeout(songTimeout);
    if (audioCtx) audioCtx.suspend();
    muteBtn.innerText = "🔇 Unmute Music";
  } else {
    if (audioCtx) audioCtx.resume();
    playBirthdaySong();
    muteBtn.innerText = "🔊 Mute Music";
  }
});

// === CONFETTI ANIMATION ===
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const colors = ["#ff477e", "#ffde59", "#72efdd", "#4ea8de", "#b5179e"];

function startConfetti() {
  for (let i = 0; i < 120; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10 + 5,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, index) => {
    p.y += Math.cos(p.d) + 2;
    p.x += Math.sin(p.d);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.r, p.r * 1.5);

    if (p.y > canvas.height) {
      particles[index].y = -10;
      particles[index].x = Math.random() * canvas.width;
    }
  });
  requestAnimationFrame(animateConfetti);
}

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
