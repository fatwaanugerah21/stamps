function isPrimeNumber(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  const sqrt = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= sqrt; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function getLabel(n) {
  if (isPrimeNumber(n)) return [];
  if (n % 15 === 0) return "FooBar,";
  if (n % 3 === 0) return "Foo,";
  if (n % 5 === 0) return "Bar,";
  return n + ",";
}

const numbers = Array.from({ length: 100 }, (_, i) => i + 1);

const line = numbers
  .map((_, idx) => 100 - idx)
  .flatMap(getLabel)
  .join(" ");

console.log(line);
