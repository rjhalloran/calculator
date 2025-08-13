let currentInput = ''
let previousInput = ''
let currentOperator = ''

const display = document.querySelector('#display');


function add(a, b) {
    return a  + b;
};

function subtract(a, b) {
    return a - b;
};

function multiply(a, b) {
    return a * b;
};

function divide(a, b) {
    return a / b;
};

function operate() {
    if (previousInput === '' || currentInput === '') {
        alert("no inputs");
        return;
    }
    let result;
    let previousNumber = parseFloat(previousInput);
    let currentNumber = parseFloat(currentInput);

    
    switch(currentOperator) {
        case '+':
            result = add(previousNumber, currentNumber);
            break;
        case '-':
            result = subtract(previousNumber, currentNumber);
            break;
        case '*':
            result = multiply(previousNumber, currentNumber);
            break;
        case '/':
            result = divide(previousNumber, currentNumber);
            break;
        default:
            return "Invalid arguments";
    };
    display.textContent = result;
    currentInput = result;
    previousInput = '';
    currentOperator = '';
    return result;
}


const numberButtons = document.querySelectorAll('.number-button');
numberButtons.forEach(button => button.addEventListener('click', () => {
    if (previousInput === '') {
        currentInput = '';
    }
    currentInput += button.textContent;
    display.textContent = currentInput;
}));

const operatorButtons = document.querySelectorAll('.operator-button');
operatorButtons.forEach(button => button.addEventListener('click', () => {
    if (currentInput === '') {
        currentOperator = button.textContent;
        return;
    }
    if (previousInput !== '') {
        operate();
    }
    previousInput = currentInput;
    currentInput = '';
    currentOperator = button.textContent;
}))

const equalsButton = document.querySelector('.equals-button');
equalsButton.addEventListener('click', () => operate());

const clearButton = document.querySelector('.clear-button');
clearButton.addEventListener('click', () => {
    currentInput = '';
    previousInput = '';
    currentOperator = '';
    display.textContent = '';
})