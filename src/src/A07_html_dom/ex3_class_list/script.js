// Toggle class pada klik untuk mengubah tampilan.
const box = document.createElement('div');
box.textContent = 'toggle warna';
box.style.padding = '8px';
document.getElementById('app').appendChild(box);
box.addEventListener('click', function(){
  const on = box.classList.toggle('active');
  box.style.background = on ? '#3b82f6' : '';
});
