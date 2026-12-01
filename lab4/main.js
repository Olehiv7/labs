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

function renderLab4() {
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

  const lines = [
    `1. findMax(14, 29) = ${maxResult}`,
    `2. subtract(50, 18) = ${subResult}`,
    `3. sqrt(144) = ${sqrtResult}`,
    `4. geometricProgression(4, 2, 3) = ${geomResult}`,
    `5. createDivider(2)(20) = ${divResult}`,
    `6. applyOperation(6, 4, add) = ${addResult}`,
    `6. applyOperation(6, 4, multiply) = ${mulResult}`,
    `7. processSet(Set, x => x * 2) = ${setResults.join(", ")}`
  ];

  const outputText = lines.join("\n");
  console.log(outputText);

  const outputEl = document.getElementById("console-output");
  if (outputEl) {
    outputEl.textContent = outputText;
  }

  const items = [
    { title: "Завдання 1: Максимум двох чисел", call: "findMax(14, 29)", value: String(maxResult) },
    { title: "Завдання 2: Різниця двох чисел", call: "subtract(50, 18)", value: String(subResult) },
    { title: "Завдання 3: Квадратний корінь", call: "sqrt(144)", value: String(sqrtResult) },
    { title: "Завдання 4: Геометрична прогресія", call: "geometricProgression(4, 2, 3)", value: String(geomResult) },
    { title: "Завдання 5: Замикання-дільник", call: "createDivider(2)(20)", value: String(divResult) },
    { title: "Завдання 6: Колбек додавання і множення", call: "applyOperation(6, 4, ...)", value: `${addResult}, ${mulResult}` },
    { title: "Завдання 7: Обробка Set колбеком", call: "processSet(Set, ...)", value: setResults.join(", ") }
  ];

  const listEl = document.getElementById("tasks-list");
  if (listEl) {
    listEl.innerHTML = "";
    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "task-row";

      const left = document.createElement("div");
      left.className = "task-title";
      left.innerHTML = `<strong>${item.title}</strong><code>${item.call}</code>`;

      const right = document.createElement("span");
      right.className = "task-value";
      right.textContent = item.value;

      row.appendChild(left);
      row.appendChild(right);
      listEl.appendChild(row);
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderLab4);
} else {
  renderLab4();
}