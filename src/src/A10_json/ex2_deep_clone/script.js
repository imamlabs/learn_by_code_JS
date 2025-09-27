// Kloning sederhana objek bersarang menggunakan JSON.
const a = { x: 1, nested: { y: 2 } };
const clone = JSON.parse(JSON.stringify(a));
clone.nested.y = 9;
document.getElementById('app').textContent = a.nested.y + ' | ' + clone.nested.y;
