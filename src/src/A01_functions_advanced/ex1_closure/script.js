// Closure counter sederhana.
function makeCounter() {
  let n = 0;
  return function() {
    n = n + 1;
    return n;
  };
}
const next = makeCounter();
const app = document.getElementById('app');
app.textContent = String(next()) + ', ' + String(next());
