const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let W, H;

function resizeCanvas() {
  W = canvas.width = canvas.clientWidth;
  H = canvas.height = canvas.clientHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Confetti Particles
const colors = ['#ff4d4f', '#ffbb00', '#7afcff', '#9be15d', '#ff7ab6', '#ff9a9e'];
let confetti = [];

function makeConfetti(x, y, amount = 40) {
  for (let i = 0; i < amount; i++) {
    confetti.push({
      x: x || (Math.random() * W),
      y: y || (-10),
      vx: (Math.random() - 0.5) * 6,
      vy: Math.random() * 6 + 2,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 10
    });
  }
}

let running = false;
function updateConfetti() {
  ctx.clearRect(0, 0, W, H);
  for (let i = confetti.length - 1; i >= 0; i--) {
    const p = confetti[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.12;
    p.rot += p.vr;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot * Math.PI / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();

    if (p.y > H + 50) confetti.splice(i, 1);
  }
  if (running) requestAnimationFrame(updateConfetti);
}

let audioElement = null;

function playMelody() {
  if (audioElement) {
    audioElement.pause();
    audioElement.currentTime = 0;
  }
  audioElement = new Audio('happy.mp3'); // happy.mp3 ফাইল index.html এর সাথে একই ফোল্ডারে থাকতে হবে
  audioElement.play();
}

function stopMelody() {
  if (audioElement) {
    audioElement.pause();
    audioElement.currentTime = 0;
    console.log("Audio stopped")
  }
}

// ============ Controls ============
const partyBtn = document.getElementById('partyBtn');
const stopBtn = document.getElementById('stopBtn');
const nameInput = document.getElementById('nameInput');
const messageChange = document.getElementById('messageChange');
const downloadBtn = document.getElementById('downloadBtn');
const themeSelect = document.getElementById('themeSelect');

// Start Party
partyBtn.addEventListener('click', () => {
  running = true;
  updateConfetti();
  makeConfetti(undefined, 100, 80);
  playMelody();

  let bursts = 0;
  const interval = setInterval(() => {
    makeConfetti(undefined, 60, 40);
    bursts++;
    if (bursts >58) clearInterval(interval);
  }, 700);
});

// Stop Party
stopBtn.addEventListener('click', () => {
  running = false;
  confetti = [];
  stopMelody();
});

// Change Message with Name
messageChange.addEventListener('click', () => {
  const n = nameInput.value.trim();
  const big = document.getElementById('bigMsg');
  const sub = document.getElementById('subMsg');

  if (n) {
    big.textContent = `শুভ জন্মদিন, ${n}! 🎉`;
    sub.textContent = `${n}, আজকের দিনটা তোমার—ভালো লাগলে হাসো, চিৎকার করে বলো, আর কেক কেটে ফেলো!`;
  } else {
    big.textContent = 'শুভ জন্মদিন, প্রিয় ছোট্ট বন্ধু! 🎂';
    sub.textContent = 'তুমি আজকের পার্টির রাজা/রানী — মজা করো, হাসো আর কেক কেটে আনন্দ করো!';
  }
});


downloadBtn.addEventListener('click', () => {
  const html = '<!doctype html>\\n' + document.documentElement.outerHTML;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'birthday-party.html';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

themeSelect.addEventListener('change', (e) => {
  const t = e.target.value;
  if (t === 'pastel') {
    document.body.style.background = 'linear-gradient(180deg,#f6d365,#fda085)';
  } else if (t === 'neon') {
    document.body.style.background = 'linear-gradient(180deg,#0f0c29,#302b63,#24243e)';
  } else {
    document.body.style.background = 'radial-gradient(circle at 10% 10%, #062a3b 0%, #0b2433 15%, #1b0f3b 60%),linear-gradient(180deg,#06121d, #081124 100%)';
  }
});

// Keyboard Shortcut (P = Party)
window.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'p') {
    partyBtn.click();
  }
});

// Initial Confetti Burst
setTimeout(() => {
  makeConfetti(W / 2, 50, 50);
  if (!running) updateConfetti();
}, 300);
