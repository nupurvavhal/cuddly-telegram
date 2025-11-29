import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Lock, Zap, X, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRICING, FEATURE_NAMES } from '../config/constants';

const UpgradeModal = ({ isOpen, onClose, featureName }) => {
    const { upgradePlan } = useAuth();
    const navigate = useNavigate();
    const [selectedPlan, setSelectedPlan] = useState('yearly');

    const handleUpgrade = () => {
        upgradePlan(selectedPlan);
        onClose();
        // Optionally navigate to profile or show success message
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const monthlySavings = (PRICING.PRO_MONTHLY * 12 - PRICING.PRO_YEARLY) / 12;

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-2xl glass-card p-8 border-2 border-primary/30"
                >
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>

                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 mb-4">
                            <Lock size={32} className="text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-gradient mb-2">
                            Unlock {FEATURE_NAMES[featureName] || 'Premium Feature'}
                        </h2>
                        <p className="text-slate-400">
                            Upgrade to FinTwin Pro to access this feature and more
                        </p>
                    </div>

                    {/* Plan Selection */}
                    <div className="grid md:grid-cols-2 gap-4 mb-8">
                        {/* Monthly Plan */}
                        <button
                            onClick={() => setSelectedPlan('monthly')}
                            className={`p-6 rounded-lg border-2 transition-all ${selectedPlan === 'monthly'
                                    ? 'border-primary bg-primary/10'
                                    : 'border-white/10 hover:border-white/20'
                                }`}
                        >
                            <div className="text-left">
                                <div className="text-sm text-slate-400 mb-1">Monthly</div>
                                <div className="text-3xl font-bold text-white mb-2">
                                    {formatCurrency(PRICING.PRO_MONTHLY)}
                                    <span className="text-sm font-normal text-slate-500">/month</span>
                                </div>
                                <div className="text-xs text-slate-500">Billed monthly</div>
                            </div>
                        </button>

                        {/* Yearly Plan */}
                        <button
                            onClick={() => setSelectedPlan('yearly')}
                            className={`p-6 rounded-lg border-2 transition-all relative ${selectedPlan === 'yearly'
                                    ? 'border-amber-500 bg-amber-500/10'
                                    : 'border-white/10 hover:border-white/20'
                                }`}
                        >
                            <div className="absolute -top-3 right-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                SAVE 20%
                            </div>
                            <div className="text-left">
                                <div className="text-sm text-slate-400 mb-1">Yearly</div>
                                <div className="text-3xl font-bold text-white mb-2">
                                    {formatCurrency(PRICING.PRO_YEARLY)}
                                    <span className="text-sm font-normal text-slate-500">/year</span>
                                </div>
                                <div className="text-xs text-green-400">
                                    Save {formatCurrency(monthlySavings)}/month
                                </div>
                            </div>
                        </button>
                    </div>

                    {/* Features List */}
                    <div className="mb-8 p-6 bg-slate-900/50 rounded-lg border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Zap size={20} className="text-amber-500" />
                            What You Get with Pro
                        </h3>
                        <ul className="space-y-3">
                            {[
                                'Active Agents (Auto-Negotiate Bills, Auto-Invest)',
                                'ZKP Privacy Layers for Secure Transactions',
                                'Advanced What-If Scenario Modeling',
                                'AI-Powered Tax Preparation',
                                'Goal-Based Micro-Saving',
                                'Priority Support',
                            ].map((feature, index) => (
                                <li key={index} className="flex items-start gap-3 text-slate-300">
                                    <Check size={20} className="text-amber-500 flex-shrink-0 mt-0.5" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Success Fee Info */}
                    <div className="mb-8 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                        <p className="text-sm text-blue-300">
                            <strong>Success Fee Model:</strong> When our Bill Negotiation Agent saves you money,
                            we take a small 10% success fee from the first month's savings only.
                            You only pay when you save!
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-colors"
                        >
                            Maybe Later
                        </button>
                        <button
                            onClick={handleUpgrade}
                            className="flex-1 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold transition-all shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2"
                        >
                            Upgrade Now
                            <ArrowRight size={20} />
                        </button>
                    </div>

                    {/* Note */}
                    <p className="text-center text-xs text-slate-500 mt-4">
                        MVP Demo: No payment required. Upgrade is instant for testing.
                    </p>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default UpgradeModal;
