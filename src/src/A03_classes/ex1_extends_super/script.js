// Contoh pewarisan class modern.
class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return 'Halo, ' + this.name;
  }
}
class Student extends Person {
  constructor(name, major) {
    super(name);
    this.major = major;
  }
}
const s = new Student('Budi', 'Informatika');
document.getElementById('app').textContent = s.greet() + ' – ' + s.major;
