// Constructor + prototype untuk berbagi method.
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function() {
  return 'Halo, ' + this.name;
};
const p = new Person('Iman');
document.getElementById('app').textContent = p.greet();
