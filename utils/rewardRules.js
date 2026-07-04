// Configuration for Reward Points Tier Calculator

export const DEFAULT_RATES = {
  fuel: 1.5,
  groceries: 3.0,
  dining: 4.0,
  shopping: 2.0,
  travel: 5.0,
  entertainment: 3.0,
  others: 1.0
};

export const DEFAULT_SETTINGS = {
  threshold: 5000,
  cap: 15000,
  bonusRate: 2.0, // Additional points per $ spent above threshold
  categoryRates: { ...DEFAULT_RATES }
};

/**
 * Calculates reward points based on spends and config rules
 * @param {Object} spends - Category spends { fuel, groceries, ... }
 * @param {Object} config - Config settings { threshold, cap, bonusRate, categoryRates }
 * @returns {Object} Result metrics
 */
export function calculateRewards(spends, config = DEFAULT_SETTINGS) {
  const { threshold, cap, bonusRate, categoryRates } = config;
  
  // Normalize spends, ensuring all are non-negative numbers, defaulting empty to 0
  const normalizedSpends = {};
  let totalSpend = 0;
  
  Object.keys(categoryRates).forEach(cat => {
    const val = parseFloat(spends[cat]);
    normalizedSpends[cat] = isNaN(val) || val < 0 ? 0 : val;
    totalSpend += normalizedSpends[cat];
  });
  
  // Calculate Base Points per category (Math.floor on each category)
  const categoryBreakdown = {};
  let totalBasePoints = 0;
  
  Object.keys(categoryRates).forEach(cat => {
    const spend = normalizedSpends[cat];
    const rate = categoryRates[cat];
    const basePoints = Math.floor(spend * rate);
    categoryBreakdown[cat] = {
      spend,
      rate,
      basePoints,
      bonusPoints: 0,
      totalPoints: basePoints
    };
    totalBasePoints += basePoints;
  });
  
  // Calculate Accelerated Bonus Points
  let eligibleSpendAboveThreshold = 0;
  let totalBonusPoints = 0;
  const thresholdCrossed = totalSpend > threshold;
  
  if (thresholdCrossed) {
    eligibleSpendAboveThreshold = totalSpend - threshold;
    totalBonusPoints = Math.floor(eligibleSpendAboveThreshold * bonusRate);
    
    // Distribute bonus points proportionally to categories for visual breakdown
    if (totalSpend > 0) {
      let remainingBonus = totalBonusPoints;
      const categories = Object.keys(categoryRates);
      
      categories.forEach((cat, index) => {
        if (index === categories.length - 1) {
          // Last category gets the remainder to avoid rounding issues
          categoryBreakdown[cat].bonusPoints = remainingBonus;
          categoryBreakdown[cat].totalPoints = categoryBreakdown[cat].basePoints + remainingBonus;
        } else {
          const share = Math.floor((normalizedSpends[cat] / totalSpend) * totalBonusPoints);
          categoryBreakdown[cat].bonusPoints = share;
          categoryBreakdown[cat].totalPoints = categoryBreakdown[cat].basePoints + share;
          remainingBonus -= share;
        }
      });
    }
  }
  
  const rawTotalPoints = totalBasePoints + totalBonusPoints;
  
  // Apply Monthly Reward Points Cap
  const capReached = rawTotalPoints >= cap;
  const totalPointsEarned = capReached ? cap : rawTotalPoints;
  const pointsRemovedDueToCap = capReached ? (rawTotalPoints - cap) : 0;
  const remainingRewardPointsAllowed = capReached ? 0 : (cap - totalPointsEarned);
  
  // Determine Reward Tier
  let tier = 'Bronze';
  if (totalSpend >= 8000) {
    tier = 'Platinum';
  } else if (totalSpend >= 5000) {
    tier = 'Gold';
  } else if (totalSpend >= 2500) {
    tier = 'Silver';
  }
  
  return {
    spends: normalizedSpends,
    totalSpend,
    totalBasePoints,
    totalBonusPoints,
    rawTotalPoints,
    totalPointsEarned,
    pointsRemovedDueToCap,
    remainingRewardPointsAllowed,
    thresholdCrossed,
    eligibleSpendAboveThreshold,
    capReached,
    tier,
    categoryBreakdown
  };
}

/**
 * Format currency
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Format points
 */
export function formatPoints(points) {
  return new Intl.NumberFormat('en-US').format(points);
}
