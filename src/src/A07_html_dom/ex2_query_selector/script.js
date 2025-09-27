// Memilih elemen dengan selektor CSS.
const div = document.createElement('div');
div.className = 'box';
document.getElementById('app').appendChild(div);
const el = document.querySelector('.box');
el.textContent = 'Dipilih via .box';
