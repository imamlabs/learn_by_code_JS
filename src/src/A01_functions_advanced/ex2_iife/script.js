// IIFE berjalan segera setelah didefinisikan.
(function(){
  const p = document.createElement('p');
  p.textContent = 'Ini berjalan langsung!';
  document.getElementById('app').appendChild(p);
})();
