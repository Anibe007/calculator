const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'AC') {
      display.value = '';
    }
    else if (value === 'DEL') {
      display.value = display.value.slice(0, -1);
    }
    else if (value === '=') {
      try {
        display.value = eval(display.value) || '';
      } catch {
        display.value = 'Error';
      }
    }
    else if (value === '.') {
      // Get the current number (after last operator)
      const parts = display.value.split(/[\+\-\*\/%]/);
      const lastNumber = parts[parts.length - 1];

      if (!lastNumber.includes('.')) {
        if (lastNumber === '') {
          display.value += '0.';
        } else {
          display.value += '.';
        }
      }
    }
    else {
      display.value += value;
    }
  });
});