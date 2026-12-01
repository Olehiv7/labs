function findMax(a, b) {
  return a > b ? a : b;
}

const subtract = function (a, b) {
  return a - b;
};

const sqrt = (n) => Math.sqrt(n);

function geometricProgression(n, a, r = 1) {
  if (n <= 0) {
    return 0;
  }
  return a * Math.pow(r, n - 1) + geometricProgression(n - 1, a, r);
}

function createDivider(divisor) {
  return function (value) {
    return value / divisor;
  };
}

function applyOperation(a, b, func) {
  return func(a, b);
}

function processSet(set, callback) {
  for (const item of set) {
    callback(item);
  }
}

console.log("Завдання 1 (findMax):", findMax(14, 29));
console.log("Завдання 2 (subtract):", subtract(50, 18));
console.log("Завдання 3 (sqrt):", sqrt(144));
console.log("Завдання 4 (geometricProgression):", geometricProgression(4, 2, 3));

const divideBy2 = createDivider(2);
const divideBy5 = createDivider(5);
console.log("Завдання 5 (createDivider):", divideBy2(20), divideBy5(20));

const add = (x, y) => x + y;
const multiply = (x, y) => x * y;
console.log("Завдання 6 (add):", applyOperation(6, 4, add));
console.log("Завдання 6 (multiply):", applyOperation(6, 4, multiply));

const numbersSet = new Set([10, 20, 30, 40]);
console.log("Завдання 7 (processSet):");
processSet(numbersSet, (value) => {
  console.log(value * 2);
});