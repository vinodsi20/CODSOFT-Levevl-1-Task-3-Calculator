const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let operator = '';
let previousInput = '';

function updateDisplay(value) {
  display.textContent = value || '0';
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;
    const action = button.dataset.action;

    if (!action) {
      currentInput += value;
      updateDisplay(currentInput);
    } else {
      switch (action) {
        case 'clear':
          currentInput = '';
          previousInput = '';
          operator = '';
          updateDisplay('0');
          break;
        case 'delete':
          currentInput = currentInput.slice(0, -1);
          updateDisplay(currentInput);
          break;
        case 'add':
        case 'subtract':
        case 'multiply':
        case 'divide':
          if (currentInput === '') return;
          operator = action;
          previousInput = currentInput;
          currentInput = '';
          break;
        case 'equals':
          if (!operator || currentInput === '' || previousInput === '') return;
          const a = parseFloat(previousInput);
          const b = parseFloat(currentInput);
          let result = 0;

          switch (operator) {
            case 'add': result = a + b; break;
            case 'subtract': result = a - b; break;
            case 'multiply': result = a * b; break;
            case 'divide': result = b !== 0 ? a / b : 'Error'; break;
          }

          updateDisplay(result);
          currentInput = result.toString();
          operator = '';
          previousInput = '';
          break;
      }
    }
  });
});
