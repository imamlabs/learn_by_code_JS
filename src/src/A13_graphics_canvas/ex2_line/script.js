// Menggambar garis.
const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
ctx.beginPath();
ctx.moveTo(20, 20);
ctx.lineTo(200, 120);
ctx.lineWidth = 3;
ctx.stroke();
