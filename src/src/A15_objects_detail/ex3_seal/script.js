// Menyegel objek: boleh ubah nilai, tapi tidak bisa tambah/hapus properti.
const obj = { a: 1 };
Object.seal(obj);
obj.a = 2;
delete obj.a;
document.getElementById('app').textContent = JSON.stringify(obj);
