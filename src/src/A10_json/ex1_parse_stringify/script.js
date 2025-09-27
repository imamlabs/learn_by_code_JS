// Mengubah objek ke JSON dan kembali lagi.
const obj = { name: 'Imam', age: 30 };
const text = JSON.stringify(obj);
const back = JSON.parse(text);
document.getElementById('app').textContent = text + ' -> ' + back.name;
