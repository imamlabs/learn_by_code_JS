// Membuat node baru dan menambahkannya ke DOM.
const ul = document.createElement('ul');
document.getElementById('app').appendChild(ul);
const li = document.createElement('li');
li.textContent = 'Item 1';
ul.appendChild(li);
