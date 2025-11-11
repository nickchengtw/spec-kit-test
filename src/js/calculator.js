// Pure calculation functions
function calculatePeriodicCompoundInterest(principal, annualRate, compoundingFrequency, years) {
  // Basic validation for non-positive inputs which would result in 0 or invalid calculations.
  if (principal <= 0 || annualRate < 0 || compoundingFrequency <= 0 || years <= 0) {
    return 0;
  }
  const rate = annualRate;
  const amount = principal * Math.pow(1 + rate / compoundingFrequency, compoundingFrequency * years);
  return amount;
}

function calculateContinuousCompoundInterest(principal, annualRate, years) {
  // Basic validation for non-positive inputs which would result in 0 or invalid calculations.
  if (principal <= 0 || annualRate < 0 || years <= 0) {
    return 0;
  }
  const rate = annualRate;
  const amount = principal * Math.exp(rate * years);
  return amount;
}

// DOM manipulation and event handling
document.addEventListener('DOMContentLoaded', () => {
  const principalInput = document.getElementById('principal');
  const annualRateInput = document.getElementById('annualRate');
  const compoundingFrequencyInput = document.getElementById('compoundingFrequency');
  const yearsInput = document.getElementById('years');

  const periodicResultEl = document.getElementById('periodicResult');
  const continuousResultEl = document.getElementById('continuousResult');
  const differenceResultEl = document.getElementById('differenceResult');

  function calculateAndDisplay() {
    const principal = parseFloat(principalInput.value);
    // Convert annual rate from percentage to decimal for calculations
    const annualRate = parseFloat(annualRateInput.value) / 100;
    const compoundingFrequency = parseInt(compoundingFrequencyInput.value);
    const years = parseFloat(yearsInput.value);

    // Input validation: Ensure all inputs are valid numbers and within acceptable ranges.
    // For example, principal, frequency, and years must be positive, and rate cannot be negative.
    if (isNaN(principal) || isNaN(annualRate) || isNaN(compoundingFrequency) || isNaN(years) ||
        principal <= 0 || annualRate < 0 || compoundingFrequency <= 0 || years <= 0) {
      periodicResultEl.textContent = '請輸入有效的正數';
      continuousResultEl.textContent = '請輸入有效的正數';
      differenceResultEl.textContent = '-';
      return;
    }

    const periodicAmount = calculatePeriodicCompoundInterest(principal, annualRate, compoundingFrequency, years);
    const continuousAmount = calculateContinuousCompoundInterest(principal, annualRate, years);
    const difference = Math.abs(periodicAmount - continuousAmount);

    periodicResultEl.textContent = `$${periodicAmount.toFixed(2)}`;
    continuousResultEl.textContent = `$${continuousAmount.toFixed(2)}`;
    differenceResultEl.textContent = `$${difference.toFixed(2)}`;
  }

  // Add event listeners to all inputs to trigger calculation on input change
  [principalInput, annualRateInput, compoundingFrequencyInput, yearsInput].forEach(input => {
    input.addEventListener('input', calculateAndDisplay);
  });

  // Initial calculation on page load to display default values
  calculateAndDisplay();
});


// Export for tests if running in Node.js environment
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    calculatePeriodicCompoundInterest,
    calculateContinuousCompoundInterest
  };
}
