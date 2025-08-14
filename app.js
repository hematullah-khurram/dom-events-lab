/*-------------------------------- Constants --------------------------------*/
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

/*-------------------------------- Variables --------------------------------*/
let firstValue = '';
let secondValue = '';
let currentOperator = null;
let shouldResetDisplay = false;

/*------------------------ Cached Element References ------------------------*/
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('.equals');

/*----------------------------- Event Listeners -----------------------------*/
numberButtons.forEach(btn =>
  btn.addEventListener('click', () => appendNumber(btn.innerText))
);

operatorButtons.forEach(btn =>
  btn.addEventListener('click', () => handleOperator(btn.innerText))
);

equalsButton.addEventListener('click', evaluate);

/*-------------------------------- Functions --------------------------------*/
function appendNumber(num) {
  if (display.innerText === '' || shouldResetDisplay) {
    display.innerText = num;
    shouldResetDisplay = false;
  } else {
    display.innerText += num;
  }
}

function handleOperator(op) {
  if (op === 'C') {
    clearCalculator();
    return;
  }
  if (currentOperator !== null) evaluate();
  firstValue = display.innerText;
  currentOperator = op;
  shouldResetDisplay = true;
}

function evaluate() {
  if (currentOperator === null || shouldResetDisplay) return;
  secondValue = display.innerText;
  display.innerText = operate(currentOperator, firstValue, secondValue);
  currentOperator = null;
}

function operate(operator, a, b) {
  a = Number(a);
  b = Number(b);
  switch (operator) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : 'Error';
  }
}

function clearCalculator() {
  display.innerText = '';
  firstValue = '';
  secondValue = '';
  currentOperator = null;
  shouldResetDisplay = false;
}