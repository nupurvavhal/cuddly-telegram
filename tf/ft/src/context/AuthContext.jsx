import { createContext, useContext, useState, useEffect } from 'react';
import { FEATURES, SUCCESS_FEE_RATE } from '../config/constants';
import {
    saveUserData,
    getUserData,
    saveSuccessFee,
    getSuccessFees,
    getTotalSuccessFees,
    trackFeatureUsage,
    clearAllData
} from '../utils/storage';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for persisted user
        const storedUser = getUserData();
        if (storedUser) {
            setUser(storedUser);
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // MVP: Simulate login - In a real app, verify with backend
        const mockUser = {
            id: 'user_' + Math.random().toString(36).substr(2, 9),
            name: email.split('@')[0],
            email: email,
            plan: 'free',
            billingCycle: null,
            joinedDate: new Date().toISOString(),
            subscriptionStartDate: null,
            subscriptionEndDate: null,
        };

        setUser(mockUser);
        saveUserData(mockUser);
        return true;
    };

    const signup = (name, email, password) => {
        const newUser = {
            id: 'user_' + Math.random().toString(36).substr(2, 9),
            name,
            email,
            plan: 'free',
            billingCycle: null,
            joinedDate: new Date().toISOString(),
            subscriptionStartDate: null,
            subscriptionEndDate: null,
        };

        setUser(newUser);
        saveUserData(newUser);
        return true;
    };

    const logout = () => {
        setUser(null);
        clearAllData();
    };

    const upgradePlan = (billingCycle) => {
        if (!user) return false;

        const now = new Date();
        const endDate = new Date(now);

        // Set subscription end date based on billing cycle
        if (billingCycle === 'monthly') {
            endDate.setMonth(endDate.getMonth() + 1);
        } else if (billingCycle === 'yearly') {
            endDate.setFullYear(endDate.getFullYear() + 1);
        }

        const updatedUser = {
            ...user,
            plan: 'pro',
            billingCycle,
            subscriptionStartDate: now.toISOString(),
            subscriptionEndDate: endDate.toISOString(),
        };

        setUser(updatedUser);
        saveUserData(updatedUser);
        return true;
    };

    const downgradeToFree = () => {
        if (!user) return false;

        const updatedUser = {
            ...user,
            plan: 'free',
            billingCycle: null,
            subscriptionStartDate: null,
            subscriptionEndDate: null,
        };

        setUser(updatedUser);
        saveUserData(updatedUser);
        return true;
    };

    // Check if user has access to a specific feature
    const hasFeatureAccess = (featureName) => {
        if (!user) return false;

        // Free users have access to free features
        if (FEATURES.FREE.includes(featureName)) {
            return true;
        }

        // Pro users have access to all features
        if (user.plan === 'pro' && FEATURES.PRO.includes(featureName)) {
            return true;
        }

        return false;
    };

    // Track when a user accesses a feature
    const accessFeature = (featureName) => {
        trackFeatureUsage(featureName);
    };

    // Record a success fee from bill negotiation
    const recordSuccessFee = (billId, billName, savingsAmount) => {
        const feeAmount = savingsAmount * SUCCESS_FEE_RATE;

        const fee = {
            billId,
            billName,
            savingsAmount,
            feeAmount,
            feeRate: SUCCESS_FEE_RATE,
        };

        saveSuccessFee(fee);
        return feeAmount;
    };

    // Get all success fees
    const getSuccessFeesData = () => {
        return getSuccessFees();
    };

    // Get total success fees amount
    const getTotalSuccessFeesAmount = () => {
        return getTotalSuccessFees();
    };

    // Calculate total user savings (before fees)
    const getTotalSavings = () => {
        const fees = getSuccessFees();
        return fees.reduce((total, fee) => total + fee.savingsAmount, 0);
    };

    // Update user profile data
    const updateUserData = (data) => {
        if (!user) return false;

        const updatedUser = { ...user, ...data };
        setUser(updatedUser);
        saveUserData(updatedUser);
        return true;
    };

    // Check if subscription is active
    const isSubscriptionActive = () => {
        if (!user || user.plan !== 'pro') return false;

        if (!user.subscriptionEndDate) return false;

        const endDate = new Date(user.subscriptionEndDate);
        const now = new Date();

        return endDate > now;
    };

    const value = {
        user,
        loading,
        login,
        signup,
        logout,
        upgradePlan,
        downgradeToFree,
        hasFeatureAccess,
        accessFeature,
        recordSuccessFee,
        getSuccessFeesData,
        getTotalSuccessFeesAmount,
        getTotalSavings,
        updateUserData,
        isSubscriptionActive,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

