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

const maxResult = findMax(14, 29);
const subResult = subtract(50, 18);
const sqrtResult = sqrt(144);
const geomResult = geometricProgression(4, 2, 3);

const divideBy2 = createDivider(2);
const divResult = divideBy2(20);

const add = (x, y) => x + y;
const multiply = (x, y) => x * y;
const addResult = applyOperation(6, 4, add);
const mulResult = applyOperation(6, 4, multiply);

const numbersSet = new Set([10, 20, 30]);
const setResults = [];
processSet(numbersSet, (value) => {
  setResults.push(value * 2);
});

const consoleLines = [
  `1. Максимум з 14 і 29: ${maxResult}`,
  `2. Різниця 50 - 18: ${subResult}`,
  `3. Квадратний корінь з 144: ${sqrtResult}`,
  `4. Геометрична прогресія (n=4, a=2, r=3): ${geomResult}`,
  `5. Ділення 20 на 2 через замикання: ${divResult}`,
  `6. Додавання 6 + 4: ${addResult}`,
  `6. Множення 6 * 4: ${mulResult}`,
  `7. Обробка Set:`,
  ...setResults.map((val) => `    Елемент * 2 = ${val}`)
];

const terminalText = consoleLines.join("\n");
console.log(terminalText);

const consoleOutputEl = document.getElementById("console-output");
if (consoleOutputEl) {
  consoleOutputEl.textContent = terminalText;
}

const tasksData = [
  {
    title: "Завдання 1: Іменована функція — максимум двох чисел",
    call: "findMax(14, 29)",
    badge: String(maxResult)
  },
  {
    title: "Завдання 2: Function Expression — віднімання чисел",
    call: "subtract(50, 18)",
    badge: String(subResult)
  },
  {
    title: "Завдання 3: Стрілкова функція — квадратний корінь",
    call: "sqrt(144)",
    badge: String(sqrtResult)
  },
  {
    title: "Завдання 4: Рекурсія — сума геометричної прогресії",
    call: "geometricProgression(4, 2, 3)",
    badge: String(geomResult)
  },
  {
    title: "Завдання 5: Замикання (Closure) — фабрика дільників",
    call: "createDivider(2)(20)",
    badge: String(divResult)
  },
  {
    title: "Завдання 6: Callback функція вищого порядку",
    call: "applyOperation(6, 4, add / multiply)",
    badge: `${addResult}, ${mulResult}`
  },
  {
    title: "Завдання 7: Ітерація колекції Set з колбеком",
    call: "processSet(Set, ...)",
    badge: setResults.join(", ")
  }
];

const tasksListEl = document.getElementById("tasks-list");
if (tasksListEl) {
  tasksData.forEach((task) => {
    const row = document.createElement("div");
    row.className = "task-row";

    const desc = document.createElement("div");
    desc.className = "task-desc";
    desc.innerHTML = `<strong>${task.title}</strong> <code>${task.call}</code>`;

    const pill = document.createElement("span");
    pill.className = "result-pill";
    pill.textContent = task.badge;

    row.appendChild(desc);
    row.appendChild(pill);
    tasksListEl.appendChild(row);
  });
}