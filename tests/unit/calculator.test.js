const { calculatePeriodicCompoundInterest, calculateContinuousCompoundInterest } = require('../../src/js/calculator');

describe('calculatePeriodicCompoundInterest', () => {
  test('should correctly calculate periodic compound interest', () => {
    // P=10000, r=0.05, n=12, t=10 => A = 16470.09
    expect(calculatePeriodicCompoundInterest(10000, 0.05, 12, 10)).toBeCloseTo(16470.09);
  });
});

describe('calculateContinuousCompoundInterest', () => {
  test('should correctly calculate continuous compound interest', () => {
    // P=10000, r=0.05, t=10 => A = 16487.21
    expect(calculateContinuousCompoundInterest(10000, 0.05, 10)).toBeCloseTo(16487.21);
  });
});
