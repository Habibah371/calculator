const display = document.getElementById('display');

// Function to append numbers/operators
function append(value) {
    if (display.innerText === '0' && value !== '.') {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

// Clear display
function clearDisplay() {
    display.innerText = '0';
}

// Delete last character
function deleteLast() {
    if (display.innerText.length === 1) {
        display.innerText = '0';
    } else {
        display.innerText = display.innerText.slice(0, -1);
    }
}

// Calculate result
function calculate() {
    try {
        // Replace % with /100
        const expression = display.innerText.replace(/%/g, '/100');
        const result = eval(expression);
        display.innerText = result;
    } catch (error) {
        display.innerText = 'Error';
    }
}