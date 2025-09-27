// Menampilkan URL saat ini dan tombol reload (dicegah benar-benar reload).
const p = document.createElement('p');
p.textContent = 'URL sekarang: ' + window.location.href;
document.getElementById('app').appendChild(p);
const btn = document.createElement('button');
btn.textContent = 'Reload (demo)';
btn.addEventListener('click', function(){
  // window.location.reload(); // Dinonaktifkan agar demo tidak menyegarkan halaman.
  alert('Di produksi, panggil window.location.reload()');
});
document.getElementById('app').appendChild(btn);
