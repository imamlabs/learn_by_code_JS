// Membuat objek baru dengan prototipe kustom.
const proto = { greet: function(){ return 'Halo ' + this.name; } };
const obj = Object.create(proto);
obj.name = 'Ana';
document.getElementById('app').textContent = obj.greet();
