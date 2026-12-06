const giftBtn = document.getElementById("giftBtn");
const boringBtn = document.getElementById("boringBtn");
const taunt = document.getElementById("taunt");
const stage1 = document.getElementById("stage1");
const stage2 = document.getElementById("stage2");
const cakeEmoji = document.getElementById("cakeEmoji");
const candleStatus = document.getElementById("candleStatus");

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

// Confetti Animation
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
