// AJAX gaya lama menggunakan XMLHttpRequest.
const xhr = new XMLHttpRequest();
xhr.open('GET', 'data.txt');
xhr.onload = function() {
  document.getElementById('app').textContent = xhr.responseText;
};
xhr.send();
