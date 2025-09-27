// Mengunci 'this' ke objek tertentu menggunakan bind.
const box = {
  value: 10,
  inc: function() {
    this.value = this.value + 1;
    return this.value;
  }
};
const inc = box.inc.bind(box);
document.getElementById('app').textContent = String(inc());
