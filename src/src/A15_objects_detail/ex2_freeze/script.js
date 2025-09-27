// Membekukan objek agar tidak bisa diubah.
const user = { name: 'Ana' };
Object.freeze(user);
try {
  user.name = 'Budi';
} catch(e) {
  // Pada mode non-strict, assignment akan diam-diam gagal tanpa error.
}
document.getElementById('app').textContent = user.name;
