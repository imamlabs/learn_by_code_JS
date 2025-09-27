// Animasi bola sederhana dengan requestAnimationFrame.
const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
let x = 20;
let y = 20;
let vx = 2;
let vy = 1.5;
function step(){
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.beginPath();
  ctx.arc(x, y, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#ef4444';
  ctx.fill();
  x = x + vx;
  y = y + vy;
  if (x < 10 || x > cv.width - 10) { vx = -vx; }
  if (y < 10 || y > cv.height - 10) { vy = -vy; }
  requestAnimationFrame(step);
}
step();
