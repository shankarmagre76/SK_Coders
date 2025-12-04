const num1Input = document.getElementById('number1');
const num2Input = document.getElementById('number2');
const operatorInput = document.getElementById('operator');
const resultInput = document.getElementById('result');
const calculateBtn = document.getElementById('calculate');
const buttons = document.querySelectorAll('.btn button');
const operatorButtons = document.querySelectorAll('.operator button');
const clearButton = document.querySelector('.btn button.clear');

let activeInput = num1Input;

buttons.forEach(button => {
    const value = button.textContent.trim();
    if (value !== 'Clear') {
        button.addEventListener('click', () => {
            if (activeInput) {
                activeInput.value += value;
            }
        });
    }
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const op = button.textContent.trim();
        operatorInput.value = op;
        activeInput = num2Input;
    });
});

calculateBtn.addEventListener('click', () => {
    const num1 = parseInt(num1Input.value);
    const num2 = parseInt(num2Input.value);
    const operator = operatorInput.value.trim();
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        alert("enter valid number");
        return;
    }

    switch (operator) {
        case '+': 
            result = num1 + num2; 
            break;
        case '-': 
            result = num1 - num2; 
            break;
        case '*': 
            result = num1 * num2; 
            break;
        case '/':
            if (num2 === 0) {
                alert("Cant Devide");
                return;
            }
            result = num1 / num2;
            break;
        default:
            alert("not valid");
            return;
    }

    resultInput.value = result;
});

clearButton.addEventListener('click', () => {
    num1Input.value = '';
    num2Input.value = '';
    operatorInput.value = '';
    resultInput.value = '';
    activeInput = num1Input;
});
