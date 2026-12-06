// Get the display element from the DOM
const display = document.getElementById('display');

/**
 * Appends values to the display while handling validation
 */
function appendValue(value) {
    // If display shows "Error", clear it before adding new numbers
    if (display.value === "Error") {
        display.value = "";
    }
    
    // Input Validation: Prevent multiple decimals in the same number
    if (value === '.' && display.value.includes('.')) {
        const parts = display.value.split(/[\+\-\*\/\%]/);
        if (parts[parts.length - 1].includes('.')) {
            return; // Ignore the second decimal point
        }
    }

    display.value += value;
}

/**
 * All Clear (AC) - Clears the entire display
 */
function clearAll() {
    display.value = "";
}

/**
 * Clear Entry (C) - Deletes the last entered character
 */
function clearEntry() {
    display.value = display.value.slice(0, -1);
}

/**
 * Calculates the final result
 */
function calculate() {
    try {
        let expression = display.value;
        
        // Don't calculate if display is empty
        if (expression === "") return;

        // Convert percentage (e.g., 50% becomes 50/100) for evaluation
        expression = expression.replace(/%/g, '/100');

        // Evaluate the mathematical string
        let result = eval(expression);

        // Error Handling: Division by zero or Infinity
        if (!isFinite(result)) {
            display.value = "Error";
            return;
        }

        // Round off long decimals to prevent overflow (e.g., 10/3)
        display.value = Math.round(result * 100000000) / 100000000;
        
    } catch (error) {
        // Catch syntax errors (e.g., if user enters "5++2")
        display.value = "Error";
    }
}

// ==========================================
// BONUS FEATURE: Keyboard Support
// ==========================================
document.addEventListener('keydown', function(event) {
    const key = event.key;

    // Numbers and Operators
    if (!isNaN(key) || ['+', '-', '*', '/', '.', '%'].includes(key)) {
        appendValue(key);
    } 
    // Enter key for Calculation
    else if (key === 'Enter' || key === '=') {
        event.preventDefault(); 
        calculate();
    } 
    // Backspace for Clear Entry (C)
    else if (key === 'Backspace') {
        clearEntry();
    } 
    // Escape for All Clear (AC)
    else if (key === 'Escape') {
        clearAll();
    }
});