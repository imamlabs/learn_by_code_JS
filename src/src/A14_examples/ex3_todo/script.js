// Todo sangat sederhana: tambah dan centang.
const input = document.createElement('input');
input.placeholder = 'Apa yang akan kamu lakukan?';
const add = document.createElement('button');
add.textContent = 'Tambah';
const list = document.createElement('ul');
document.getElementById('app').appendChild(input);
document.getElementById('app').appendChild(add);
document.getElementById('app').appendChild(list);
add.addEventListener('click', function(){
  const text = input.value.trim();
  if (!text) { return; }
  const li = document.createElement('li');
  const cb = document.createElement('input');
  cb.type = 'checkbox';
  const span = document.createElement('span');
  span.textContent = ' ' + text;
  li.appendChild(cb);
  li.appendChild(span);
  list.appendChild(li);
  input.value = '';
});
