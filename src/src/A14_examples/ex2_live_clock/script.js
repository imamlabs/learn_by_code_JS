// Jam digital yang terus diperbarui setiap detik.
const box = document.createElement('div');
box.style.fontSize = '24px';
document.getElementById('app').appendChild(box);
function tick(){
  box.textContent = new Date().toLocaleTimeString();
}
setInterval(tick, 1000);
tick();
