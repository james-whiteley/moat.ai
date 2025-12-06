export type DifficultyLevel = 'standard' | 'overgrown' | 'obstructed';

export type PricingRules = {
  baseFee: number;
  pricePerSqM: number;
  difficultyMultiplierOvergrown: number;
  difficultyMultiplierObstructed: number;
};

const precision = 100;

export function calculatePrice(
  areaSqM: number,
  rules: PricingRules,
  difficulty: DifficultyLevel = 'standard',
) {
  const multiplier = (() => {
    if (difficulty === 'overgrown') {
      return rules.difficultyMultiplierOvergrown;
    }
    if (difficulty === 'obstructed') {
      return rules.difficultyMultiplierObstructed;
    }
    return 1;
  })();

  const raw = rules.baseFee + areaSqM * rules.pricePerSqM * multiplier;
  return Math.round(raw * precision) / precision;
}
