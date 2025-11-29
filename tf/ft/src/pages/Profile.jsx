import { useAuth } from '../context/AuthContext';
import { Check, Shield, Zap, LogOut, TrendingUp, DollarSign, Calendar } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { PRICING } from '../config/constants';

const Profile = () => {
    const {
        user,
        logout,
        upgradePlan,
        getTotalSavings,
        getTotalSuccessFeesAmount,
        getSuccessFeesData,
        isSubscriptionActive
    } = useAuth();

    if (!user) return null;

    const isPro = user.plan === 'pro';
    const totalSavings = getTotalSavings();
    const totalFees = getTotalSuccessFeesAmount();
    const successFees = getSuccessFeesData();
    const subscriptionActive = isSubscriptionActive();

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="space-y-8">
            <PageHeader title="My Profile" subtitle="Manage your account and subscription" />

            {/* User Info Card */}
            <div className="glass-card p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-2xl font-bold text-white">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">{user.name}</h2>
                        <p className="text-slate-400">{user.email}</p>
                        <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium mt-2 ${isPro ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}>
                            {isPro ? <Zap size={12} /> : <Shield size={12} />}
                            {isPro ? 'FinTwin Pro' : 'Free Plan'}
                        </div>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-red-400 transition-colors"
                    title="Sign Out"
                >
                    <LogOut size={24} />
                </button>
            </div>

            {/* Savings & Fees Summary */}
            {(totalSavings > 0 || totalFees > 0) && (
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Total Savings */}
                    <div className="glass-card p-6 border-2 border-success/30">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-sm text-gray-400 mb-1">Total Savings</p>
                                <p className="text-3xl font-bold text-success font-mono">
                                    {formatCurrency(totalSavings)}
                                </p>
                            </div>
                            <TrendingUp size={48} className="text-success" />
                        </div>
                        <p className="text-xs text-gray-500">
                            Amount saved through bill negotiations
                        </p>
                    </div>

                    {/* Success Fees */}
                    <div className="glass-card p-6 border-2 border-amber-500/30">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-sm text-gray-400 mb-1">Success Fees (10%)</p>
                                <p className="text-3xl font-bold text-amber-400 font-mono">
                                    {formatCurrency(totalFees)}
                                </p>
                            </div>
                            <DollarSign size={48} className="text-amber-400" />
                        </div>
                        <p className="text-xs text-gray-500">
                            FinTwin's earnings from your savings
                        </p>
                    </div>
                </div>
            )}

            {/* Subscription Status (Pro users only) */}
            {isPro && (
                <div className="glass-card p-6 border-2 border-amber-500/30">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Calendar size={20} className="text-amber-500" />
                        Subscription Status
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <p className="text-sm text-gray-400 mb-1">Plan</p>
                            <p className="text-white font-semibold">
                                FinTwin Pro ({user.billingCycle === 'yearly' ? 'Yearly' : 'Monthly'})
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400 mb-1">Started</p>
                            <p className="text-white font-semibold">
                                {formatDate(user.subscriptionStartDate)}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400 mb-1">Renews</p>
                            <p className={`font-semibold ${subscriptionActive ? 'text-green-400' : 'text-red-400'}`}>
                                {formatDate(user.subscriptionEndDate)}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Subscription Plans */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Free Plan */}
                <div className={`glass-card p-6 border-2 ${!isPro ? 'border-blue-500/50' : 'border-transparent'}`}>
                    <div className="mb-4">
                        <h3 className="text-xl font-bold text-white">Free Plan</h3>
                        <p className="text-slate-400 text-sm">Essential financial tracking</p>
                    </div>
                    <div className="text-3xl font-bold text-white mb-6">₹0<span className="text-sm font-normal text-slate-500">/month</span></div>

                    <ul className="space-y-3 mb-8">
                        <li className="flex items-center gap-2 text-slate-300">
                            <Check size={16} className="text-green-500" /> Basic Expense Tracking
                        </li>
                        <li className="flex items-center gap-2 text-slate-300">
                            <Check size={16} className="text-green-500" /> Fraud Alerts
                        </li>
                        <li className="flex items-center gap-2 text-slate-300">
                            <Check size={16} className="text-green-500" /> Philosophy Onboarding
                        </li>
                    </ul>

                    {!isPro && (
                        <button className="w-full py-2 rounded-lg bg-slate-800 text-slate-400 font-medium cursor-default">
                            Current Plan
                        </button>
                    )}
                </div>

                {/* Pro Plan */}
                <div className={`glass-card p-6 border-2 relative overflow-hidden ${isPro ? 'border-amber-500/50' : 'border-transparent'}`}>
                    {!isPro && (
                        <div className="absolute top-0 right-0 bg-gradient-to-l from-blue-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                            RECOMMENDED
                        </div>
                    )}

                    <div className="mb-4">
                        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">FinTwin Pro</h3>
                        <p className="text-slate-400 text-sm">Autonomous financial agents</p>
                    </div>

                    <div className="flex items-baseline gap-1 mb-1">
                        <span className="text-3xl font-bold text-white">{formatCurrency(PRICING.PRO_MONTHLY)}</span>
                        <span className="text-sm text-slate-500">/month</span>
                    </div>
                    <div className="text-sm text-slate-400 mb-6">or <span className="text-green-400 font-medium">{formatCurrency(PRICING.PRO_YEARLY)}/year</span> (Save 20%)</div>

                    <ul className="space-y-3 mb-8">
                        <li className="flex items-center gap-2 text-white">
                            <Check size={16} className="text-amber-500" /> <span className="font-medium">Active Agents</span> (Auto-Invest, Auto-Negotiate)
                        </li>
                        <li className="flex items-center gap-2 text-white">
                            <Check size={16} className="text-amber-500" /> ZKP Privacy Layers
                        </li>
                        <li className="flex items-center gap-2 text-white">
                            <Check size={16} className="text-amber-500" /> Advanced Scenario Modeling
                        </li>
                        <li className="flex items-center gap-2 text-white">
                            <Check size={16} className="text-amber-500" /> Priority Support
                        </li>
                    </ul>

                    {isPro ? (
                        <button className="w-full py-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 font-medium cursor-default">
                            Active Plan
                        </button>
                    ) : (
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => upgradePlan('monthly')}
                                className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors"
                            >
                                Monthly
                            </button>
                            <button
                                onClick={() => upgradePlan('yearly')}
                                className="py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium transition-colors shadow-lg shadow-blue-500/25"
                            >
                                Yearly
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Success Fees Info */}
            <div className="glass-card p-6 border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-2">Success Fees</h3>
                <p className="text-slate-400 text-sm mb-4">
                    For our "Bill Negotiation Agent", we only make money when you save money.
                    FinTwin takes a <span className="text-white font-medium">10% success fee</span> of the first month's savings only when we successfully lower your bill.
                </p>

                {successFees.length > 0 && (
                    <div className="mt-4">
                        <h4 className="text-sm font-semibold text-white mb-3">Recent Success Fees</h4>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                            {successFees.slice(0, 5).map((fee) => (
                                <div key={fee.id} className="p-3 bg-slate-900/30 rounded-lg flex items-center justify-between">
                                    <div>
                                        <p className="text-white font-medium text-sm">{fee.billName}</p>
                                        <p className="text-xs text-gray-400">
                                            Saved: {formatCurrency(fee.savingsAmount)} • Fee: {formatCurrency(fee.feeAmount)}
                                        </p>
                                    </div>
                                    <span className="text-xs text-gray-500">
                                        {new Date(fee.date).toLocaleDateString()}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
