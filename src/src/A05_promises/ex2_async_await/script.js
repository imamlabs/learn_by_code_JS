// async/await membuat kode asinkron terlihat sinkron.
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
async function run() {
  await delay(200);
  document.getElementById('app').textContent = 'Selesai';
}
run();
