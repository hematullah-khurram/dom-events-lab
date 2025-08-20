/* ================== Calculator Constants ================== */
const screen = document.querySelector(".display");

/* ================== State Variables ================== */
let firstNum = null;       
let secondNum = "";        
let operator = null;       
let overwrite = false;   

/* ================== Cached DOM Elements ================== */
const digitKeys = document.querySelectorAll(".number");
const opKeys = document.querySelectorAll(".operator");
const equalKey = document.querySelector(".equals");
const clearKey = document.querySelector(".clear");

/* ================== Event Listeners ================== */
digitKeys.forEach(key => key.addEventListener("click", () => inputDigit(key.textContent)));
opKeys.forEach(key => key.addEventListener("click", () => setOperator(key.textContent)));
equalKey.addEventListener("click", runCalculation);
clearKey.addEventListener("click", resetAll);

/* ================== Functions ================== */

function inputDigit(digit) {
  if (screen.textContent === "0" || overwrite) {
    screen.textContent = digit;
    overwrite = false;
  } else {
    screen.textContent += digit;
  }
  secondNum = screen.textContent;
}

// Stores operator and prepares for next number
function setOperator(op) {
  if (firstNum === null) {
    firstNum = screen.textContent;
  } else if (operator) {
    firstNum = compute(firstNum, secondNum, operator);
    screen.textContent = firstNum;
  }
  operator = op;
  overwrite = true;
}

// Performs the calculation
function runCalculation() {
  if (operator === null || firstNum === null) return;
  screen.textContent = compute(firstNum, secondNum, operator);
  firstNum = null;
  operator = null;
  overwrite = true;
}

// Math logic
function compute(a, b, op) {
  a = parseFloat(a);
  b = parseFloat(b);

  switch (op) {
    case "+": return (a + b).toString();
    case "-": return (a - b).toString();
    case "*": return (a * b).toString();
    case "/": return b === 0 ? "Error" : (a / b).toString();
    default: return b;
  }
}

// Clears everything
function resetAll() {
  firstNum = null;
  secondNum = "";
  operator = null;
  overwrite = false;
  screen.textContent = "0";
}
