const rippleCanvas = document.getElementById('ripple');
const spectrumCanvas = document.getElementById('spectrum');
if (!rippleCanvas || !spectrumCanvas) throw new Error('ambient canvases missing');

const rCtx = rippleCanvas.getContext('2d');
const sCtx = spectrumCanvas.getContext('2d');

function resize() {
  rippleCanvas.width = window.innerWidth;
  rippleCanvas.height = window.innerHeight;
  spectrumCanvas.width = window.innerWidth;
  spectrumCanvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const drops = [
  { x: 0.12, y: 0.08, maxR: 220, delay: 0 },
  { x: 0.85, y: 0.06, maxR: 280, delay: 1800 },
  { x: 0.55, y: 0.15, maxR: 180, delay: 3500 },
  { x: 0.25, y: 0.45, maxR: 240, delay: 800 },
  { x: 0.78, y: 0.55, maxR: 200, delay: 5000 },
  { x: 0.92, y: 0.30, maxR: 160, delay: 2600 },
  { x: 0.08, y: 0.70, maxR: 260, delay: 4200 },
  { x: 0.45, y: 0.80, maxR: 190, delay: 1200 },
  { x: 0.68, y: 0.88, maxR: 220, delay: 6000 },
  { x: 0.30, y: 0.20, maxR: 170, delay: 3000 },
];

let rippleStart = null;
function drawRipple(ts) {
  requestAnimationFrame(drawRipple);
  if (!rippleStart) rippleStart = ts;
  const elapsed = ts - rippleStart;
  const W = rippleCanvas.width, H = rippleCanvas.height;
  rCtx.clearRect(0, 0, W, H);
  for (const d of drops) {
    const t = ((elapsed - d.delay) % 9000) / 9000;
    if (t < 0) continue;
    const r = t * d.maxR;
    const alpha = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
    rCtx.beginPath();
    rCtx.arc(d.x * W, d.y * H, r, 0, Math.PI * 2);
    rCtx.strokeStyle = `rgba(168,135,74,${alpha * 0.09})`;
    rCtx.lineWidth = 1.5;
    rCtx.stroke();
    if (r > 30) {
      rCtx.beginPath();
      rCtx.arc(d.x * W, d.y * H, r * 0.65, 0, Math.PI * 2);
      rCtx.strokeStyle = `rgba(168,135,74,${alpha * 0.05})`;
      rCtx.lineWidth = 1;
      rCtx.stroke();
    }
  }
}

let idlePhase = 0;
function drawIdle() {
  requestAnimationFrame(drawIdle);
  idlePhase += 0.022;
  const W = spectrumCanvas.width, H = spectrumCanvas.height;
  sCtx.clearRect(0, 0, W, H);
  const bars = 80, barW = W / bars, centerY = H * 0.82;
  for (let i = 0; i < bars; i++) {
    const t = idlePhase + i * 0.18;
    const h = (Math.sin(t) * 0.5 + 0.5) * 18 + 2;
    const alpha = 0.12 + (Math.sin(t + 1) * 0.5 + 0.5) * 0.1;
    sCtx.fillStyle = `rgba(91,127,166,${alpha})`;
    sCtx.fillRect(i * barW + barW * 0.15, centerY - h, barW * 0.55, h * 2);
  }
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  requestAnimationFrame(drawRipple);
  requestAnimationFrame(drawIdle);
}
