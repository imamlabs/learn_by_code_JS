// Iterable kustom dengan Symbol.iterator.
const numbers = {
  [Symbol.iterator]() {
    let i = 0;
    return {
      next() {
        if (i < 3) {
          return { value: i++, done: false };
        }
        return { done: true };
      }
    };
  }
};
let out = '';
for (const n of numbers) {
  out += n + ' ';
}
document.getElementById('app').textContent = out.trim();
