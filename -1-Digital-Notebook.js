// Simple calculator function
function calculate(a, b, operation) {
    if (operation === 'add') return a + b;
    if (operation === 'subtract') return a - b;
    if (operation === 'multiply') return a * b;
    if (operation === 'divide') return b !== 0 ? a / b : 'Error';
}

console.log(calculate(10, 5, 'add'));
