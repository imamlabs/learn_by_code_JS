// Getter/setter untuk mengontrol akses properti.
class Box {
  constructor(v) {
    this._v = v;
  }
  get value() {
    return this._v;
  }
  set value(v) {
    this._v = v;
  }
}
const b = new Box(10);
b.value = 12;
document.getElementById('app').textContent = String(b.value);
