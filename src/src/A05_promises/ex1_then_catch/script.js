// Menjalankan pekerjaan asinkron lalu menanganinya dengan then/catch.
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
delay(300)
  .then(() => {
    document.getElementById('app').textContent = 'Done';
  })
  .catch(err => {
    document.getElementById('app').textContent = 'Error: ' + err;
  });
