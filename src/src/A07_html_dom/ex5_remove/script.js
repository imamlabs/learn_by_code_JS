// Menghapus elemen dari DOM.
const p = document.createElement('p');
p.textContent = 'Akan dihapus';
document.getElementById('app').appendChild(p);
p.remove();
