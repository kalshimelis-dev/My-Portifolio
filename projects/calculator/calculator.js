function appendValue(value) {
  var display = document.getElementById('display');
  display.value += value;
}

function clearDisplay() {
  document.getElementById('display').value = '';
}

function deleteLast() {
  const display = document.getElementById('display');
  display.value = display.value.slice(0, -1);//last char index 0
}

function calculate() {
  var display = document.getElementById('display');
  try {
    let expression = display.value
      .replace(/sin\(/g, 'Math.sin(')
      .replace(/cos\(/g, 'Math.cos(')
      .replace(/tan\(/g, 'Math.tan(')
      .replace(/log\(/g, 'Math.log10(')
      .replace(/√\(/g, 'Math.sqrt(')
      .replace(/PI/g, 'Math.PI')
      .replace(/E/g, 'Math.E')
      .replace(/\^/g, '**');

    display.value = eval(expression);
  } catch (error) {
    display.value = 'Error';
  }
}

