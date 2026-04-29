// Eco Score Weights (liters, units, kg)
const RESOURCE_WEIGHTS = {
  water: { unit: 'liters', maxDaily: 50, wasteThreshold: 20 },
  electricity: { unit: 'kWh', maxDaily: 5, wasteThreshold: 2 },
  waste: { unit: 'kg', maxDaily: 1, wasteThreshold: 0.5 }
};

// IVR Menu Options
const IVR_OPTIONS = {
  1: 'water_report',
  2: 'electricity_report',
  3: 'waste_report',
  4: 'eco_score',
  5: 'community_stats',
  9: 'language_select'
};

// Local languages
const LANGUAGES = {
  1: 'hi', // Hindi
  2: 'mr', // Marathi
  3: 'ta', // Tamil
  4: 'te'  // Telugu
};

module.exports = {
  RESOURCE_WEIGHTS,
  IVR_OPTIONS,
  LANGUAGES
};