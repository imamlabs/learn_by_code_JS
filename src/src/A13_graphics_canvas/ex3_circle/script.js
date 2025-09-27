// Menggambar lingkaran dengan arc().
const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
ctx.beginPath();
ctx.arc(120, 70, 40, 0, Math.PI * 2);
ctx.fillStyle = '#10b981';
ctx.fill();
