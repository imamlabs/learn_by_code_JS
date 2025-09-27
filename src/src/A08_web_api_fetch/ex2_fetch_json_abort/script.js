// Memuat JSON dan membatalkan jika perlu via AbortController.
const ctrl = new AbortController();
const timer = setTimeout(() => ctrl.abort(), 2000);
fetch('data.json', { signal: ctrl.signal })
  .then(r => r.json())
  .then(obj => {
    clearTimeout(timer);
    document.getElementById('app').textContent = JSON.stringify(obj);
  })
  .catch(err => {
    document.getElementById('app').textContent = 'Error: ' + err;
  });
