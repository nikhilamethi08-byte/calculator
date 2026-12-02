const display = document.querySelector("#display");
let current = "0";
let previous = null;
let operator = null;
let startNewNumber = false;

function updateDisplay() {
  display.value = current;
}

function calculate() {
  if (operator === null || previous === null) return;

  const a = Number(previous);
  const b = Number(current);
  let result;

  switch (operator) {
    case "+": result = a + b; break;
    case "-": result = a - b; break;
    case "*": result = a * b; break;
    case "/": result = b === 0 ? "Error" : a / b; break;
  }

  current = result === "Error"
    ? "Error"
    : String(Number(result.toPrecision(10)));

  previous = null;
  operator = null;
  startNewNumber = true;
  updateDisplay();
}

document.querySelector(".buttons").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;

  const { action, value } = button.dataset;

  if (action === "clear") {
    current = "0";
    previous = null;
    operator = null;
    startNewNumber = false;
  } else if (action === "backspace") {
    current = current.length > 1 ? current.slice(0, -1) : "0";
  } else if (action === "equals") {
    calculate();
    return;
  } else if (["+", "-", "*", "/"].includes(value)) {
    previous = current;
    operator = value;
    startNewNumber = true;
  } else if (value) {
    if (current === "Error" || startNewNumber) {
      current = value === "." ? "0." : value;
      startNewNumber = false;
    } else if (value === "." && current.includes(".")) {
      return;
    } else {
      current = current === "0" && value !== "." ? value : current + value;
    }
  }

  updateDisplay();
});