// Menampilkan ukuran jendela viewport secara dinamis.
function showSize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  document.getElementById('app').textContent = 'width=' + w + ' | height=' + h;
}
window.addEventListener('resize', showSize);
showSize();
