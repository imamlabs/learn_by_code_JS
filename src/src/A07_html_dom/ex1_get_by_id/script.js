// Mengubah konten elemen yang diambil dengan id.
const p = document.createElement('p');
p.id = 'demo';
p.textContent = 'Sebelum';
document.getElementById('app').appendChild(p);
document.getElementById('demo').textContent = 'Sesudah';
