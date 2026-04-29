const ecoScoreCalculator = require('../utils/ecoScoreCalculator');
const { RESOURCE_WEIGHTS } = require('../config/constants');

describe('Eco Score Calculator', () => {
  test('should calculate water score correctly', () => {
    const score = ecoScoreCalculator.calculateScore(
      RESOURCE_WEIGHTS.water, 30
    );
    expect(score).toBeLessThan(0); // Waste penalty
  });
});