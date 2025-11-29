import { STORAGE_KEYS, DATA_VERSION } from '../config/constants';

/**
 * Storage utility for managing localStorage data
 * Provides centralized data persistence for the MVP
 */

// Save user data
export const saveUserData = (user) => {
    try {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        localStorage.setItem(STORAGE_KEYS.VERSION, DATA_VERSION);
        return true;
    } catch (error) {
        console.error('Error saving user data:', error);
        return false;
    }
};

// Get user data
export const getUserData = () => {
    try {
        const userData = localStorage.getItem(STORAGE_KEYS.USER);
        return userData ? JSON.parse(userData) : null;
    } catch (error) {
        console.error('Error getting user data:', error);
        return null;
    }
};

// Save success fee
export const saveSuccessFee = (fee) => {
    try {
        const fees = getSuccessFees();
        fees.push({
            ...fee,
            id: `fee_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            date: new Date().toISOString(),
        });
        localStorage.setItem(STORAGE_KEYS.SUCCESS_FEES, JSON.stringify(fees));
        return true;
    } catch (error) {
        console.error('Error saving success fee:', error);
        return false;
    }
};

// Get all success fees
export const getSuccessFees = () => {
    try {
        const fees = localStorage.getItem(STORAGE_KEYS.SUCCESS_FEES);
        return fees ? JSON.parse(fees) : [];
    } catch (error) {
        console.error('Error getting success fees:', error);
        return [];
    }
};

// Calculate total success fees
export const getTotalSuccessFees = () => {
    const fees = getSuccessFees();
    return fees.reduce((total, fee) => total + fee.amount, 0);
};

// Save bill negotiation
export const saveNegotiation = (negotiation) => {
    try {
        const negotiations = getNegotiations();
        negotiations.push({
            ...negotiation,
            id: `neg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            date: new Date().toISOString(),
        });
        localStorage.setItem(STORAGE_KEYS.NEGOTIATIONS, JSON.stringify(negotiations));
        return true;
    } catch (error) {
        console.error('Error saving negotiation:', error);
        return false;
    }
};

// Get all negotiations
export const getNegotiations = () => {
    try {
        const negotiations = localStorage.getItem(STORAGE_KEYS.NEGOTIATIONS);
        return negotiations ? JSON.parse(negotiations) : [];
    } catch (error) {
        console.error('Error getting negotiations:', error);
        return [];
    }
};

// Track feature usage
export const trackFeatureUsage = (featureName) => {
    try {
        const usage = getFeatureUsage();
        usage[featureName] = (usage[featureName] || 0) + 1;
        localStorage.setItem(STORAGE_KEYS.FEATURE_USAGE, JSON.stringify(usage));
        return true;
    } catch (error) {
        console.error('Error tracking feature usage:', error);
        return false;
    }
};

// Get feature usage stats
export const getFeatureUsage = () => {
    try {
        const usage = localStorage.getItem(STORAGE_KEYS.FEATURE_USAGE);
        return usage ? JSON.parse(usage) : {};
    } catch (error) {
        console.error('Error getting feature usage:', error);
        return {};
    }
};

// Clear all data
export const clearAllData = () => {
    try {
        Object.values(STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
        return true;
    } catch (error) {
        console.error('Error clearing data:', error);
        return false;
    }
};

// Export all data (for backup/debugging)
export const exportData = () => {
    try {
        const data = {
            version: DATA_VERSION,
            user: getUserData(),
            successFees: getSuccessFees(),
            negotiations: getNegotiations(),
            featureUsage: getFeatureUsage(),
            exportDate: new Date().toISOString(),
        };
        return JSON.stringify(data, null, 2);
    } catch (error) {
        console.error('Error exporting data:', error);
        return null;
    }
};

// Get storage size (approximate)
export const getStorageSize = () => {
    try {
        let total = 0;
        Object.values(STORAGE_KEYS).forEach(key => {
            const item = localStorage.getItem(key);
            if (item) {
                total += item.length;
            }
        });
        return {
            bytes: total,
            kb: (total / 1024).toFixed(2),
            mb: (total / (1024 * 1024)).toFixed(2),
        };
    } catch (error) {
        console.error('Error calculating storage size:', error);
        return { bytes: 0, kb: 0, mb: 0 };
    }
};
