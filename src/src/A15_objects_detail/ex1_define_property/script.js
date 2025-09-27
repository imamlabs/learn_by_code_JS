// Menambahkan properti dengan pengendalian descriptor.
const obj = {};
Object.defineProperty(obj, 'id', {
  value: 123,
  writable: false,
  enumerable: true,
  configurable: false
});
document.getElementById('app').textContent = JSON.stringify(obj);
