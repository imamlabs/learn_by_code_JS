// Method static dipanggil pada class, bukan pada instance.
class MathX {
  static add(a, b) {
    return a + b;
  }
}
document.getElementById('app').textContent = String(MathX.add(2,3));
