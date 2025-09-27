// Tambahkan elemen baru tiap kali tombol diklik.
const btn = document.createElement('button');
btn.textContent = 'Klik saya';
document.getElementById('app').appendChild(btn);
btn.addEventListener('click', function(){
  const note = document.createElement('div');
  note.textContent = 'Klik pada ' + new Date().toLocaleTimeString();
  document.getElementById('app').appendChild(note);
});
