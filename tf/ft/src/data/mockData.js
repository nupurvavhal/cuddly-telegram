// Mock data for FinTwin application based on PRD requirements

// Generate dates relative to today
const today = new Date();
const getDate = (daysAgo) => {
  const date = new Date(today);
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

// Transactions
export const transactions = [
  // Recent transactions
  {
    id: 'txn_001',
    amount: 2500,
    merchant: 'Starbucks',
    category: 'Food & Dining',
    date: getDate(1),
    location: 'Mumbai, Maharashtra',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
  },
  {
    id: 'txn_002',
    amount: 15000,
    merchant: 'Amazon Prime',
    category: 'Subscription',
    date: getDate(2),
    location: 'Online',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
    isRecurring: true,
    recurringFrequency: 'monthly',
  },
  {
    id: 'txn_003',
    amount: 850,
    merchant: 'Uber',
    category: 'Transportation',
    date: getDate(3),
    location: 'Mumbai, Maharashtra',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
  },
  {
    id: 'txn_004',
    amount: 1200,
    merchant: 'Netflix',
    category: 'Subscription',
    date: getDate(5),
    location: 'Online',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
    isRecurring: true,
    recurringFrequency: 'monthly',
  },
  {
    id: 'txn_005',
    amount: 45000,
    merchant: 'Airtel Broadband',
    category: 'Bills',
    date: getDate(7),
    location: 'Online',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
    isRecurring: true,
    recurringFrequency: 'monthly',
  },
  {
    id: 'txn_006',
    amount: 3500,
    merchant: 'Spotify',
    category: 'Subscription',
    date: getDate(10),
    location: 'Online',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
    isRecurring: true,
    recurringFrequency: 'monthly',
  },
  {
    id: 'txn_007',
    amount: 50000,
    merchant: 'Salary Credit',
    category: 'Income',
    date: getDate(0),
    location: 'Bank Transfer',
    type: 'credit',
    status: 'completed',
  },
  {
    id: 'txn_008',
    amount: 25000,
    merchant: 'EMI - Home Loan',
    category: 'Loan Payment',
    date: getDate(5),
    location: 'Auto Debit',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
    isRecurring: true,
    recurringFrequency: 'monthly',
  },
  // Impossible Travel Pattern (Threat)
  {
    id: 'txn_009',
    amount: 5000,
    merchant: 'Restaurant XYZ',
    category: 'Food & Dining',
    date: getDate(0) + 'T14:30:00Z', // 2:30 PM
    location: 'Mumbai, Maharashtra',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
    isSuspicious: true,
  },
  {
    id: 'txn_010',
    amount: 3500,
    merchant: 'Gas Station ABC',
    category: 'Transportation',
    date: getDate(0) + 'T15:15:00Z', // 3:15 PM (45 minutes later)
    location: 'Delhi, NCR',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
    isSuspicious: true,
    threatType: 'impossible_travel',
  },
  {
    id: 'txn_011',
    amount: 8500,
    merchant: 'Grocery Store',
    category: 'Groceries',
    date: getDate(2),
    location: 'Mumbai, Maharashtra',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
  },
  {
    id: 'txn_012',
    amount: 12000,
    merchant: 'Jio Mobile',
    category: 'Bills',
    date: getDate(12),
    location: 'Online',
    type: 'debit',
    cardLast4: '4532',
    status: 'completed',
    isRecurring: true,
    recurringFrequency: 'monthly',
  },
];

// Threats and Anomalies
export const threats = [
  {
    id: 'threat_001',
    type: 'impossible_travel',
    severity: 'high',
    status: 'active',
    detectedAt: getDate(0),
    description: 'Impossible Travel Detected',
    details: {
      transaction1: {
        location: 'Mumbai, Maharashtra',
        time: '2:30 PM',
        amount: 5000,
        merchant: 'Restaurant XYZ',
      },
      transaction2: {
        location: 'Delhi, NCR',
        time: '3:15 PM',
        amount: 3500,
        merchant: 'Gas Station ABC',
      },
      timeDifference: '45 minutes',
      distance: '1400 km',
    },
    riskScore: 95,
    actionRequired: true,
  },
  {
    id: 'threat_002',
    type: 'unusual_spending',
    severity: 'medium',
    status: 'resolved',
    detectedAt: getDate(5),
    description: 'Unusual spending pattern detected',
    details: {
      amount: 50000,
      category: 'Shopping',
      deviation: '300% above average',
    },
    riskScore: 65,
    actionRequired: false,
  },
];

// Subscriptions (for autonomous management)
export const subscriptions = [
  {
    id: 'sub_001',
    name: 'Netflix',
    amount: 1200,
    frequency: 'monthly',
    nextBillingDate: getDate(-25), // 5 days from now
    category: 'Entertainment',
    status: 'active',
    lastUsed: getDate(15),
    usageFrequency: 'low', // low, medium, high
    recommendation: 'cancel',
    reason: 'Not used in last 15 days',
  },
  {
    id: 'sub_002',
    name: 'Amazon Prime',
    amount: 15000,
    frequency: 'yearly',
    nextBillingDate: getDate(-330), // 35 days from now
    category: 'Shopping',
    status: 'active',
    lastUsed: getDate(2),
    usageFrequency: 'high',
    recommendation: 'keep',
  },
  {
    id: 'sub_003',
    name: 'Spotify Premium',
    amount: 3500,
    frequency: 'monthly',
    nextBillingDate: getDate(-20), // 10 days from now
    category: 'Entertainment',
    status: 'active',
    lastUsed: getDate(1),
    usageFrequency: 'high',
    recommendation: 'keep',
  },
  {
    id: 'sub_004',
    name: 'Adobe Creative Cloud',
    amount: 2500,
    frequency: 'monthly',
    nextBillingDate: getDate(-28), // 2 days from now
    category: 'Software',
    status: 'active',
    lastUsed: getDate(45),
    usageFrequency: 'low',
    recommendation: 'cancel',
    reason: 'Not used in last 45 days',
  },
];

// Bills (for proactive negotiation)
export const bills = [
  {
    id: 'bill_001',
    provider: 'Airtel Broadband',
    service: 'Internet',
    currentAmount: 45000,
    previousAmount: 45000,
    frequency: 'monthly',
    nextDueDate: getDate(-23), // 7 days from now
    competitorPrice: 35000,
    savingsPotential: 10000,
    negotiationStatus: 'pending',
    lastNegotiated: null,
  },
  {
    id: 'bill_002',
    provider: 'Jio Mobile',
    service: 'Mobile Plan',
    currentAmount: 12000,
    previousAmount: 12000,
    frequency: 'monthly',
    nextDueDate: getDate(-18), // 12 days from now
    competitorPrice: 999,
    savingsPotential: 201,
    negotiationStatus: 'pending',
    lastNegotiated: null,
  },
];

// Savings Goals
export const savingsGoals = [
  {
    id: 'goal_001',
    name: 'Goa Trip',
    targetAmount: 50000,
    currentAmount: 25000,
    targetDate: getDate(-90), // 90 days from now
    monthlyContribution: 5000,
    status: 'active',
    priority: 'high',
  },
  {
    id: 'goal_002',
    name: 'Emergency Fund',
    targetAmount: 300000,
    currentAmount: 150000,
    targetDate: getDate(-180), // 180 days from now
    monthlyContribution: 25000,
    status: 'active',
    priority: 'critical',
  },
  {
    id: 'goal_003',
    name: 'New Laptop',
    targetAmount: 80000,
    currentAmount: 40000,
    targetDate: getDate(-60), // 60 days from now
    monthlyContribution: 10000,
    status: 'active',
    priority: 'medium',
  },
];

// Loans/Debts (for Chain Breaker)
export const loans = [
  {
    id: 'loan_001',
    name: 'Home Loan',
    principal: 5000000,
    remainingBalance: 3500000,
    emi: 25000,
    interestRate: 8.5,
    tenure: 20,
    nextPaymentDate: getDate(-25), // 5 days from now
    status: 'active',
  },
  {
    id: 'loan_002',
    name: 'Car Loan',
    principal: 800000,
    remainingBalance: 450000,
    emi: 15000,
    interestRate: 9.5,
    tenure: 5,
    nextPaymentDate: getDate(-20), // 10 days from now
    status: 'active',
  },
  {
    id: 'loan_003',
    name: 'Personal Loan',
    principal: 300000,
    remainingBalance: 120000,
    emi: 8000,
    interestRate: 12,
    tenure: 3,
    nextPaymentDate: getDate(-15), // 15 days from now
    status: 'active',
  },
  {
    id: 'loan_004',
    name: 'Credit Card Debt',
    principal: 50000,
    remainingBalance: 35000,
    emi: 5000,
    interestRate: 24,
    tenure: 1,
    nextPaymentDate: getDate(-10), // 20 days from now
    status: 'active',
  },
  {
    id: 'loan_005',
    name: 'Education Loan',
    principal: 2000000,
    remainingBalance: 1800000,
    emi: 20000,
    interestRate: 7.5,
    tenure: 15,
    nextPaymentDate: getDate(-5), // 25 days from now
    status: 'active',
  },
];

// Phishing Examples (for Phishing Sniffer)
export const phishingExamples = [
  {
    id: 'phish_001',
    text: 'URGENT: Your account will be suspended in 24 hours. Click here to verify: http://fake-bank.com/verify',
    riskScore: 95,
    verdict: 'high_risk',
    indicators: [
      'Urgency language',
      'Suspicious URL',
      'Account suspension threat',
      'Request for immediate action',
    ],
  },
  {
    id: 'phish_002',
    text: 'Congratulations! You won ₹1,00,000. Claim your prize now: http://prize-claim.com/win',
    riskScore: 88,
    verdict: 'high_risk',
    indicators: [
      'Too good to be true',
      'Unsolicited prize',
      'Suspicious domain',
      'Request for personal information',
    ],
  },
  {
    id: 'phish_003',
    text: 'Your package delivery failed. Update your address: https://delivery-service.com/update',
    riskScore: 72,
    verdict: 'medium_risk',
    indicators: [
      'Delivery failure claim',
      'Request for personal information',
      'Generic greeting',
    ],
  },
];

// Economic Indicators (for Economic Radar)
export const economicIndicators = [
  {
    id: 'indicator_001',
    type: 'interest_rate',
    name: 'RBI Repo Rate',
    currentValue: 6.5,
    previousValue: 6.25,
    change: 0.25,
    impact: 'high',
    description: 'Interest rate increased by 0.25%',
    date: getDate(7),
  },
  {
    id: 'indicator_002',
    type: 'tech_layoffs',
    name: 'Tech Industry Layoffs',
    currentValue: 15000,
    previousValue: 5000,
    change: 10000,
    impact: 'medium',
    description: 'Major tech companies announced layoffs',
    date: getDate(3),
  },
  {
    id: 'indicator_003',
    type: 'inflation',
    name: 'CPI Inflation',
    currentValue: 5.8,
    previousValue: 5.5,
    change: 0.3,
    impact: 'medium',
    description: 'Consumer price index increased',
    date: getDate(14),
  },
];

// User Profile (Philosophy)
export const userProfile = {
  name: 'Alex Kumar',
  riskTolerance: 'moderate',
  philosophy: 'Freedom > Luxury',
  monthlyIncome: 500000,
  monthlyExpenses: 320000,
  savingsRate: 0.36,
  goals: ['Financial Independence', 'Early Retirement'],
  values: ['Freedom', 'Security', 'Growth'],
};

// Summary Statistics
export const summaryStats = {
  netWorth: 1250000,
  totalAssets: 3500000,
  totalLiabilities: 2250000,
  monthlyIncome: 500000,
  monthlyExpenses: 320000,
  monthlySavings: 180000,
  activeSubscriptions: 4,
  activeLoans: 5,
  activeThreats: 1,
  daysUntilFreedom: 127,
};

export default {
  transactions,
  threats,
  subscriptions,
  bills,
  savingsGoals,
  loans,
  phishingExamples,
  economicIndicators,
  userProfile,
  summaryStats,
};

