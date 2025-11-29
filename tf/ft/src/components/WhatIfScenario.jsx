import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingDown, AlertTriangle, Target } from 'lucide-react';
import { savingsGoals, summaryStats } from '../data/mockData';

const WhatIfScenario = () => {
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [purchaseCategory, setPurchaseCategory] = useState('electronics');
  const [impact, setImpact] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const categories = [
    { value: 'electronics', label: 'Electronics', impactMultiplier: 1.2 },
    { value: 'clothing', label: 'Clothing', impactMultiplier: 0.8 },
    { value: 'dining', label: 'Dining Out', impactMultiplier: 1.0 },
    { value: 'travel', label: 'Travel', impactMultiplier: 1.5 },
    { value: 'entertainment', label: 'Entertainment', impactMultiplier: 0.9 },
    { value: 'luxury', label: 'Luxury Items', impactMultiplier: 1.8 },
  ];

  const calculateImpact = () => {
    const amount = Number(purchaseAmount);
    if (!amount || amount <= 0) return;

    setIsCalculating(true);
    setTimeout(() => {
      const amount = Number(purchaseAmount);
      const category = categories.find(c => c.value === purchaseCategory);
      const monthlyIncome = summaryStats.monthlyIncome;
      const monthlyExpenses = summaryStats.monthlyExpenses;
      const monthlySavings = summaryStats.monthlySavings;
      
      // Calculate impact on savings rate
      const newMonthlySavings = monthlySavings - amount;
      const newSavingsRate = (newMonthlySavings / monthlyIncome) * 100;
      const currentSavingsRate = (monthlySavings / monthlyIncome) * 100;
      
      // Impact on goals (delay in days)
      const avgGoalContribution = savingsGoals.reduce((sum, g) => sum + g.monthlyContribution, 0) / savingsGoals.length;
      const monthsDelayed = amount / avgGoalContribution;
      const daysDelayed = monthsDelayed * 30;
      
      // Impact on Freedom Fund
      const freedomFundDelay = (amount / (summaryStats.monthlyExpenses / 6)) * 30;
      
      // Long-term impact (1 year projection)
      const annualImpact = amount * 12; // If this becomes a recurring expense
      const investmentOpportunity = amount * 0.08 * 10; // 8% return over 10 years
      
      setImpact({
        purchaseAmount: amount,
        category: category.label,
        savingsRateChange: newSavingsRate - currentSavingsRate,
        newSavingsRate,
        goalDelay: daysDelayed,
        freedomFundDelay,
        annualImpact,
        investmentOpportunity,
        recommendation: newSavingsRate < 0.2 ? 'high' : newSavingsRate < 0.3 ? 'medium' : 'low',
      });
      
      setIsCalculating(false);
    }, 1500);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <Calculator size={48} className="text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gradient mb-2">
            "What-If" Scenario Modeling
          </h1>
          <p className="text-gray-400">
            See the long-term impact of your purchase decisions
          </p>
        </div>

        {/* Input Section */}
        <div className="glass-card p-6 mb-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Purchase Amount
              </label>
              <input
                type="number"
                value={purchaseAmount}
                onChange={(e) => setPurchaseAmount(Number(e.target.value))}
                placeholder="Enter amount"
                className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-lg text-white font-mono text-lg focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Category
              </label>
              <select
                value={purchaseCategory}
                onChange={(e) => setPurchaseCategory(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={calculateImpact}
              disabled={!purchaseAmount || Number(purchaseAmount) <= 0 || isCalculating}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCalculating ? 'Calculating Impact...' : 'Calculate Impact'}
            </button>
          </div>
        </div>

        {/* Impact Results */}
        {impact && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Alert Banner */}
            {impact.recommendation === 'high' && (
              <div className="glass-card p-4 border-2 border-danger/30 bg-danger/10">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="text-danger" size={24} />
                  <p className="text-danger font-semibold">
                    High Impact Warning: This purchase significantly affects your savings rate
                  </p>
                </div>
              </div>
            )}

            {/* Savings Rate Impact */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingDown className="text-primary" size={24} />
                Savings Rate Impact
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Current Savings Rate</p>
                  <p className="text-2xl font-bold text-success font-mono">
                    {((summaryStats.monthlySavings / summaryStats.monthlyIncome) * 100).toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">After Purchase</p>
                  <p className={`text-2xl font-bold font-mono ${
                    impact.newSavingsRate < 20 ? 'text-danger' : 
                    impact.newSavingsRate < 30 ? 'text-yellow-500' : 'text-success'
                  }`}>
                    {impact.newSavingsRate.toFixed(1)}%
                  </p>
                </div>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${
                    impact.newSavingsRate < 20 ? 'bg-danger' : 
                    impact.newSavingsRate < 30 ? 'bg-yellow-500' : 'bg-success'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${impact.newSavingsRate}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Goal Impact */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Target className="text-primary" size={24} />
                Impact on Goals
              </h2>
              <div className="space-y-3">
                <div className="p-4 bg-slate-900/30 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Average Goal Delay</p>
                  <p className="text-2xl font-bold text-danger font-mono">
                    {Math.round(impact.goalDelay)} days
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Your goals will be delayed by this amount
                  </p>
                </div>
                <div className="p-4 bg-slate-900/30 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Freedom Fund Delay</p>
                  <p className="text-2xl font-bold text-danger font-mono">
                    {Math.round(impact.freedomFundDelay)} days
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Days added to your "Days Until Freedom" countdown
                  </p>
                </div>
              </div>
            </div>

            {/* Long-Term Impact */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold mb-4">Long-Term Impact (10 Years)</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-900/30 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">If This Becomes Recurring</p>
                  <p className="text-xl font-bold text-danger font-mono">
                    {formatCurrency(impact.annualImpact)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Annual cost</p>
                </div>
                <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Investment Opportunity Cost</p>
                  <p className="text-xl font-bold text-primary font-mono">
                    {formatCurrency(impact.investmentOpportunity)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Potential returns lost</p>
                </div>
              </div>
            </div>

            {/* Recommendation */}
            <div className={`glass-card p-6 border-2 ${
              impact.recommendation === 'high' ? 'border-danger/30 bg-danger/10' :
              impact.recommendation === 'medium' ? 'border-yellow-500/30 bg-yellow-500/10' :
              'border-success/30 bg-success/10'
            }`}>
              <h3 className="text-lg font-semibold mb-2">Recommendation</h3>
              <p className="text-gray-300">
                {impact.recommendation === 'high' 
                  ? `This purchase of ${formatCurrency(impact.purchaseAmount)} will significantly impact your financial goals. Consider waiting or finding a more affordable alternative.`
                  : impact.recommendation === 'medium'
                  ? `This purchase will have a moderate impact. Consider if this aligns with your financial philosophy before proceeding.`
                  : `This purchase has minimal impact on your financial goals. Proceed if it aligns with your values.`
                }
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WhatIfScenario;

