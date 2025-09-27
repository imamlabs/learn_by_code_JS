// Fungsi generator memudahkan membuat iterator.
function* count3() {
  yield 1;
  yield 2;
  yield 3;
}
let s = '';
for (const v of count3()) {
  s += v + ' ';
}
document.getElementById('app').textContent = s.trim();
