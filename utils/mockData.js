// Mock Data for the Reward Points Tier Calculator Dashboard

export const INITIAL_TRANSACTIONS = [
  {
    id: "TXN-1082",
    date: "2026-06-28",
    merchant: "Delta Air Lines",
    category: "travel",
    spendAmount: 850,
    basePoints: 4250,
    bonusPoints: 0,
    totalPoints: 4250
  },
  {
    id: "TXN-1081",
    date: "2026-06-27",
    merchant: "Whole Foods Market",
    category: "groceries",
    spendAmount: 220,
    basePoints: 660,
    bonusPoints: 0,
    totalPoints: 660
  },
  {
    id: "TXN-1080",
    date: "2026-06-25",
    merchant: "Apple Store Regent St",
    category: "shopping",
    spendAmount: 1299,
    basePoints: 2598,
    bonusPoints: 0,
    totalPoints: 2598
  },
  {
    id: "TXN-1079",
    date: "2026-06-24",
    merchant: "Steakhouse & Grill",
    category: "dining",
    spendAmount: 185,
    basePoints: 740,
    bonusPoints: 0,
    totalPoints: 740
  },
  {
    id: "TXN-1078",
    date: "2026-06-22",
    merchant: "Shell Fuel Station",
    category: "fuel",
    spendAmount: 75,
    basePoints: 112,
    bonusPoints: 0,
    totalPoints: 112
  },
  {
    id: "TXN-1077",
    date: "2026-06-20",
    merchant: "Netflix Subscription",
    category: "entertainment",
    spendAmount: 15,
    basePoints: 45,
    bonusPoints: 0,
    totalPoints: 45
  },
  {
    id: "TXN-1076",
    date: "2026-06-18",
    merchant: "Hilton Hotels & Resorts",
    category: "travel",
    spendAmount: 640,
    basePoints: 3200,
    bonusPoints: 0,
    totalPoints: 3200
  },
  {
    id: "TXN-1075",
    date: "2026-06-15",
    merchant: "Target Superstore",
    category: "shopping",
    spendAmount: 340,
    basePoints: 680,
    bonusPoints: 0,
    totalPoints: 680
  },
  {
    id: "TXN-1074",
    date: "2026-06-12",
    merchant: "Trader Joe's",
    category: "groceries",
    spendAmount: 150,
    basePoints: 450,
    bonusPoints: 0,
    totalPoints: 450
  },
  {
    id: "TXN-1073",
    date: "2026-06-10",
    merchant: "AMC Movie Theater",
    category: "entertainment",
    spendAmount: 45,
    basePoints: 135,
    bonusPoints: 0,
    totalPoints: 135
  },
  {
    id: "TXN-1072",
    date: "2026-06-08",
    merchant: "State Insurance Premium",
    category: "others",
    spendAmount: 300,
    basePoints: 300,
    bonusPoints: 0,
    totalPoints: 300
  },
  {
    id: "TXN-1071",
    date: "2026-06-05",
    merchant: "Uber Eats Delivery",
    category: "dining",
    spendAmount: 65,
    basePoints: 260,
    bonusPoints: 0,
    totalPoints: 260
  },
  {
    id: "TXN-1070",
    date: "2026-06-02",
    merchant: "Exxon Fuel Depot",
    category: "fuel",
    spendAmount: 80,
    basePoints: 120,
    bonusPoints: 0,
    totalPoints: 120
  }
];

export const FAQS = [
  {
    question: "How are the base reward points calculated?",
    answer: "Each purchase earns points based on the spending category. The default rates are: Travel (5 points/$), Dining (4 points/$), Groceries (3 points/$), Entertainment (3 points/$), Shopping (2 points/$), Fuel (1.5 points/$), and Others (1 point/$). Point calculations are rounded down to the nearest whole integer per transaction."
  },
  {
    question: "What are accelerated rewards and how do I qualify?",
    answer: "Accelerated rewards are bonus points awarded once your total combined spend in a single calendar month crosses the threshold of $5,000. All eligible expenditures above this $5,000 threshold earn an additional +2.0 bonus points per dollar spent across all categories."
  },
  {
    question: "Is there a maximum cap on reward points?",
    answer: "Yes, there is a monthly point earning cap of 15,000 points. Once your calculated base points and bonus points reach 15,000 within the billing month, no further points are accrued. Any points calculated above this cap are removed and shown as Capped Points."
  },
  {
    question: "Which transactions are ineligible for reward points?",
    answer: "Non-eligible transactions include cash advances, balance transfers, travelers check purchases, overdraft feeds, finance charges, and wallet reloads. These are automatically classified as Others or filtered out from calculator lists."
  },
  {
    question: "How does the rounding policy work?",
    answer: "Points are rounded down to the nearest whole number at the transaction/category level. For example, a $45.60 Groceries transaction at 3 points/$ yields 136 points instead of 136.8 points."
  },
  {
    question: "Can I adjust the rules, rates, and caps?",
    answer: "Yes! If you are a Bank Relationship Manager, you can navigate to the Settings page to adjust the multipliers, the monthly spend threshold, and the reward cap. The changes will be applied instantly to the dashboard metrics and calculations."
  }
];
