// Dom Elements
const tempInput = document.getElementById('tempInput');
const unitSelect = document.getElementById('unitSelect');
const convertBtn = document.getElementById('convertBtn');
const errorMessage = document.getElementById('errorMessage');

const resCelsius = document.getElementById('resCelsius');
const resFahrenheit = document.getElementById('resFahrenheit');
const resKelvin = document.getElementById('resKelvin');

// Constants for Validation
const ABSOLUTE_ZERO_C = -273.15;

/**
 * Clear all output displays when validation fails
 */
function clearOutputs() {
    resCelsius.textContent = '-- °C';
    resFahrenheit.textContent = '-- °F';
    resKelvin.textContent = '-- K';
}

/**
 * Validates the input real-time and performs conversions if valid
 */
function performConversion() {
    const inputValue = tempInput.value.trim();

    // 1. Check for empty input
    if (inputValue === '') {
        errorMessage.textContent = 'Please enter a temperature value.';
        clearOutputs();
        return;
    }

    // 2. Validate numeric type (Allows negative values and decimals)
    const numericTemp = Number(inputValue);
    if (isNaN(numericTemp)) {
        errorMessage.textContent = 'Invalid input. Please enter a valid number.';
        clearOutputs();
        return;
    }

    // 3. Establish base temperature in Celsius for validation
    let tempInCelsius = 0;
    const chosenUnit = unitSelect.value;

    if (chosenUnit === 'C') {
        tempInCelsius = numericTemp;
    } else if (chosenUnit === 'F') {
        tempInCelsius = (numericTemp - 32) * (5 / 9);
    } else if (chosenUnit === 'K') {
        tempInCelsius = numericTemp - 273.15;
    }

    // 4. Edge Case Handling: Absolute Zero Violation
    if (tempInCelsius < ABSOLUTE_ZERO_C) {
        errorMessage.textContent = `Violation: Temperature cannot be below Absolute Zero (-273.15°C / 0K).`;
        clearOutputs();
        return;
    }

    // 5. Input is safe; clear previous error messaging
    errorMessage.textContent = '';

    // 6. Calculate all values based on explicit formulas
    let finalC, finalF, finalK;

    if (chosenUnit === 'C') {
        finalC = numericTemp;
        finalF = (numericTemp * 9 / 5) + 32;
        finalK = numericTemp + 273.15;
    } else if (chosenUnit === 'F') {
        finalC = tempInCelsius;
        finalF = numericTemp;
        finalK = tempInCelsius + 273.15;
    } else if (chosenUnit === 'K') {
        finalC = tempInCelsius;
        finalF = (tempInCelsius * 9 / 5) + 32;
        finalK = numericTemp;
    }

    // 7. Render values formatted nicely to 2 decimal places
    resCelsius.textContent = `${parseFloat(finalC.toFixed(2))} °C`;
    resFahrenheit.textContent = `${parseFloat(finalF.toFixed(2))} °F`;
    resKelvin.textContent = `${parseFloat(finalK.toFixed(2))} K`;
}

// Event Listeners
convertBtn.addEventListener('click', performConversion);

// Real-time error clearing as user types
tempInput.addEventListener('input', () => {
    if (tempInput.value.trim() === '') {
        errorMessage.textContent = '';
        clearOutputs();
    }
});