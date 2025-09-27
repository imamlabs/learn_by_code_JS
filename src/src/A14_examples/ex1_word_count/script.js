// Hitung jumlah kata dari textarea.
const ta = document.createElement('textarea');
ta.rows = 5;
ta.cols = 40;
const out = document.createElement('div');
document.getElementById('app').appendChild(ta);
document.getElementById('app').appendChild(out);
ta.addEventListener('input', function(){
  const text = ta.value;
  const words = text.trim() === '' ? [] : text.trim().split(/\s+/);
  out.textContent = 'Kata: ' + words.length;
});
