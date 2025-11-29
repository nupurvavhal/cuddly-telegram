// Business Model Constants
export const PRICING = {
    PRO_MONTHLY: 549,
    PRO_YEARLY: 5299,
    YEARLY_SAVINGS_PERCENT: 20,
    YEARLY_MONTHS: 12,
};

// Calculate yearly savings
export const YEARLY_SAVINGS = PRICING.PRO_MONTHLY * PRICING.YEARLY_MONTHS - PRICING.PRO_YEARLY;

// Success fee rate (10%)
export const SUCCESS_FEE_RATE = 0.10;

// Feature access definitions
export const FEATURES = {
    // Free tier features
    FREE: [
        'dashboard',
        'expense-tracking',
        'fraud-alerts',
        'philosophy-onboarding',
        'immune-system',
        'freedom-fund',
        'phishing-sniffer',
        'financial-mirror',
    ],

    // Pro tier features (requires subscription)
    PRO: [
        'bill-negotiation-auto',
        'subscription-management-auto',
        'smart-split-zkp',
        'what-if-scenario',
        'tax-prep-ai',
        'goal-micro-saving',
        'auto-investing',
    ],
};

// Feature display names
export const FEATURE_NAMES = {
    'bill-negotiation-auto': 'Auto Bill Negotiation',
    'subscription-management-auto': 'Auto Subscription Management',
    'smart-split-zkp': 'Smart Split with ZKP Privacy',
    'what-if-scenario': 'Advanced What-If Scenarios',
    'tax-prep-ai': 'AI Tax Preparation',
    'goal-micro-saving': 'Goal-Based Micro-Saving',
    'auto-investing': 'Auto-Investing',
};

// Plan display information
export const PLANS = {
    FREE: {
        name: 'Free Plan',
        price: 0,
        features: [
            'Basic Expense Tracking',
            'Fraud Alerts',
            'Philosophy Onboarding',
            'Immune System',
            'Freedom Fund',
            'Phishing Sniffer',
            'Financial Mirror',
        ],
    },
    PRO: {
        name: 'FinTwin Pro',
        monthlyPrice: PRICING.PRO_MONTHLY,
        yearlyPrice: PRICING.PRO_YEARLY,
        features: [
            'All Free Features',
            'Active Agents (Auto-Negotiate, Auto-Invest)',
            'ZKP Privacy Layers',
            'Advanced Scenario Modeling',
            'AI Tax Preparation',
            'Goal-Based Micro-Saving',
            'Priority Support',
        ],
    },
};

// localStorage keys
export const STORAGE_KEYS = {
    USER: 'fintwin_user',
    SUCCESS_FEES: 'fintwin_success_fees',
    NEGOTIATIONS: 'fintwin_negotiations',
    FEATURE_USAGE: 'fintwin_feature_usage',
    VERSION: 'fintwin_data_version',
};

// Current data schema version
export const DATA_VERSION = '1.0.0';
