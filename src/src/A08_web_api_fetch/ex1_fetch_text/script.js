// Mengambil teks dari file lokal menggunakan fetch.
fetch('data.txt')
  .then(r => r.text())
  .then(t => {
    document.getElementById('app').textContent = t;
  });
