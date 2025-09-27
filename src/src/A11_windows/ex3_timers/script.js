// Contoh timer satu kali dan berulang.
const out = document.createElement('div');
document.getElementById('app').appendChild(out);
setTimeout(function(){
  out.textContent = 'setTimeout 500ms tercapai';
}, 500);
let t = 3;
const label = document.createElement('div');
document.getElementById('app').appendChild(label);
const timer = setInterval(function(){
  label.textContent = 'interval: ' + t + '...';
  t = t - 1;
  if (t < 0) {
    clearInterval(timer);
    label.textContent = 'selesai';
  }
}, 300);
