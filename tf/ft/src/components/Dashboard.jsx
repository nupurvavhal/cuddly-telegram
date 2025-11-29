import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, AlertTriangle, MessageCircle, CreditCard, Shield, MessageSquare, Target, Zap, Calculator, Camera, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { summaryStats, loans, transactions } from '../data/mockData';

const Dashboard = () => {
  // Get initial EMI from loans data (sum of all EMIs)
  const initialEMI = loans.reduce((sum, loan) => sum + loan.emi, 0);
  const [emiAmount, setEmiAmount] = useState(initialEMI);
  const [rippleKey, setRippleKey] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleRateHike = () => {
    setIsAnimating(true);
    setRippleKey((prev) => prev + 1);
    
    // Increase EMI by 5% on each rate hike
    setTimeout(() => {
      setEmiAmount((prev) => Math.round(prev * 1.05));
      setIsAnimating(false);
    }, 800);
  };

  // Net Worth data from mock data
  const netWorth = summaryStats.netWorth;
  const formattedNetWorth = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(netWorth);

  // Recent transactions (last 5)
  const recentTransactions = transactions
    .filter(txn => txn.type === 'debit')
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Net Worth Card */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-300">Net Worth</h2>
          <TrendingUp className="text-success" size={20} />
        </div>
        <div className="font-mono text-3xl font-bold text-gradient">
          {formattedNetWorth}
        </div>
        <p className="text-sm text-gray-400 mt-2">Total assets minus liabilities</p>
      </div>

      {/* Economic Radar Widget */}
      <div className="glass-card p-6 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-300 flex items-center gap-2">
              <AlertTriangle className="text-primary" size={20} />
              Economic Radar
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Monitor macro-economic indicators
            </p>
          </div>
        </div>

        {/* Ripple Animation Container */}
        <div className="relative h-64 mb-6 rounded-lg overflow-hidden bg-slate-900/50 border border-white/5">
          {/* Center point where ripple originates */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-danger rounded-full z-10"></div>

          {/* Ripple effects */}
          <AnimatePresence>
            {isAnimating && (
              <>
                <motion.div
                  key={`ripple-1-${rippleKey}`}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-danger/50"
                  initial={{ width: 0, height: 0, opacity: 0.8 }}
                  animate={{
                    width: 300,
                    height: 300,
                    opacity: 0,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.8,
                    ease: 'easeOut',
                  }}
                />
                <motion.div
                  key={`ripple-2-${rippleKey}`}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-danger/40"
                  initial={{ width: 0, height: 0, opacity: 0.6 }}
                  animate={{
                    width: 400,
                    height: 400,
                    opacity: 0,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 1,
                    ease: 'easeOut',
                    delay: 0.1,
                  }}
                />
                <motion.div
                  key={`ripple-3-${rippleKey}`}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-danger/30"
                  initial={{ width: 0, height: 0, opacity: 0.4 }}
                  animate={{
                    width: 500,
                    height: 500,
                    opacity: 0,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 1.2,
                    ease: 'easeOut',
                    delay: 0.2,
                  }}
                />
              </>
            )}
          </AnimatePresence>

          {/* Impact visualization lines */}
          <div className="absolute inset-0">
            <svg className="w-full h-full">
              <motion.line
                x1="50%"
                y1="50%"
                x2="20%"
                y2="20%"
                stroke="rgba(239, 68, 68, 0.3)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: isAnimating ? 1 : 0 }}
                transition={{ duration: 0.6 }}
              />
              <motion.line
                x1="50%"
                y1="50%"
                x2="80%"
                y2="20%"
                stroke="rgba(239, 68, 68, 0.3)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: isAnimating ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              />
              <motion.line
                x1="50%"
                y1="50%"
                x2="20%"
                y2="80%"
                stroke="rgba(239, 68, 68, 0.3)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: isAnimating ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              />
              <motion.line
                x1="50%"
                y1="50%"
                x2="80%"
                y2="80%"
                stroke="rgba(239, 68, 68, 0.3)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: isAnimating ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />
            </svg>
          </div>
        </div>

        {/* EMI Display */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Current EMI</span>
            <motion.span
              key={emiAmount}
              className="font-mono text-2xl font-bold text-danger"
              initial={{ scale: 1.2, color: '#ef4444' }}
              animate={{ scale: 1, color: '#ef4444' }}
              transition={{ duration: 0.3 }}
            >
              ₹{emiAmount.toLocaleString('en-IN')}
            </motion.span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-danger"
              initial={{ width: '60%' }}
              animate={{ width: `${Math.min((emiAmount / 50000) * 100, 100)}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Simulate Rate Hike Button */}
        <button
          onClick={handleRateHike}
          disabled={isAnimating}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAnimating ? 'Simulating...' : 'Simulate Rate Hike'}
        </button>

        {/* Defensive Mode Suggestion */}
        {emiAmount > 30000 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 bg-danger/10 border border-danger/20 rounded-lg"
          >
            <p className="text-sm text-danger flex items-center gap-2">
              <AlertTriangle size={16} />
              <span>
                <strong>Defensive Mode</strong> recommended: Consider pausing
                discretionary goals
              </span>
            </p>
          </motion.div>
        )}
      </div>

      {/* Recent Transactions */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-gray-300 mb-4">
          Recent Transactions
        </h2>
        <div className="space-y-3">
          {recentTransactions.map((txn) => (
            <div
              key={txn.id}
              className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg border border-white/5"
            >
              <div className="flex-1">
                <p className="text-white font-medium">{txn.merchant}</p>
                <p className="text-gray-400 text-sm">
                  {txn.category} • {new Date(txn.date).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-danger font-semibold">
                  -₹{txn.amount.toLocaleString('en-IN')}
                </p>
                {txn.isRecurring && (
                  <p className="text-xs text-gray-500">
                    {txn.recurringFrequency}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Quick Access Grid */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-gray-300 mb-4">
          Autonomous Features
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to="/philosophy"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <MessageCircle className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Philosophy</p>
            <p className="text-xs text-gray-400">Onboarding</p>
          </Link>
          <Link
            to="/subscriptions"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <CreditCard className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Subscriptions</p>
            <p className="text-xs text-gray-400">Auto-Manage</p>
          </Link>
          <Link
            to="/phishing"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <Shield className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Phishing</p>
            <p className="text-xs text-gray-400">Sniffer</p>
          </Link>
          <Link
            to="/bills"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <MessageSquare className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Bills</p>
            <p className="text-xs text-gray-400">Negotiate</p>
          </Link>
          <Link
            to="/goals"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <Target className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Goals</p>
            <p className="text-xs text-gray-400">Micro-Save</p>
          </Link>
          <Link
            to="/freedom"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <Zap className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Freedom</p>
            <p className="text-xs text-gray-400">Fund</p>
          </Link>
          <Link
            to="/split"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <MessageCircle className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Smart Split</p>
            <p className="text-xs text-gray-400">ZKP</p>
          </Link>
          <Link
            to="/immune"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <Shield className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Immune</p>
            <p className="text-xs text-gray-400">System</p>
          </Link>
          <Link
            to="/whatif"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <Calculator className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">What-If</p>
            <p className="text-xs text-gray-400">Scenario</p>
          </Link>
          <Link
            to="/mirror"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <Camera className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Mirror</p>
            <p className="text-xs text-gray-400">AR Scan</p>
          </Link>
          <Link
            to="/tax"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <FileText className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Tax Prep</p>
            <p className="text-xs text-gray-400">Auto-Tag</p>
          </Link>
          <Link
            to="/credit"
            className="p-4 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:scale-105"
          >
            <TrendingUp className="text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-white">Credit</p>
            <p className="text-xs text-gray-400">Booster</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

