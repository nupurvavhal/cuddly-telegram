import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, TrendingUp, Zap, CheckCircle2 } from 'lucide-react';
import { savingsGoals, summaryStats } from '../data/mockData';
import PageHeader from './PageHeader';

const GoalMicroSaving = () => {
  const [goals, setGoals] = useState(savingsGoals);
  const [autoSavings, setAutoSavings] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const detectSurplus = () => {
    // Simulate surplus detection
    const monthlySurplus = summaryStats.monthlyIncome - summaryStats.monthlyExpenses;
    return Math.max(0, monthlySurplus * 0.1); // 10% of surplus as "safe" amount
  };

  const handleAutoSave = () => {
    setIsProcessing(true);
    const surplus = detectSurplus();

    setTimeout(() => {
      // Distribute surplus across active goals
      const activeGoals = goals.filter((g) => g.status === 'active');
      const amountPerGoal = Math.floor(surplus / activeGoals.length);

      const newAutoSavings = activeGoals.map((goal) => ({
        id: Date.now() + Math.random(),
        goalId: goal.id,
        goalName: goal.name,
        amount: amountPerGoal,
        timestamp: new Date(),
      }));

      setAutoSavings((prev) => [...newAutoSavings, ...prev]);

      // Update goals
      setGoals((prev) =>
        prev.map((goal) => {
          if (goal.status === 'active') {
            const newAmount = goal.currentAmount + amountPerGoal;
            return {
              ...goal,
              currentAmount: newAmount,
              status: newAmount >= goal.targetAmount ? 'completed' : 'active',
            };
          }
          return goal;
        })
      );

      setIsProcessing(false);
    }, 2000);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getProgress = (goal) => {
    return Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  };

  const totalAutoSaved = autoSavings.reduce((sum, saving) => sum + saving.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader title="Goal-Based Micro-Saving" subtitle="Automatically siphons safe amounts into your goals when surplus is detected" />

      <div className="min-h-screen p-4">
        <div className="max-w-4xl mx-auto">

          {/* Auto-Save Summary */}
          {totalAutoSaved > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 mb-6 border-2 border-success/30"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Total Auto-Saved</p>
                  <p className="text-3xl font-bold text-success font-mono">
                    {formatCurrency(totalAutoSaved)}
                  </p>
                </div>
                <TrendingUp size={48} className="text-success" />
              </div>
            </motion.div>
          )}

          {/* Surplus Detection & Auto-Save */}
          <div className="glass-card p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold mb-2">Cash Flow Surplus</h2>
                <p className="text-gray-400 text-sm">
                  Detected safe amount to allocate: {formatCurrency(detectSurplus())}
                </p>
              </div>
              <button
                onClick={handleAutoSave}
                disabled={isProcessing || detectSurplus() === 0}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Zap size={20} />
                    </motion.div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Zap size={20} />
                    Auto-Save to Goals
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Goals List */}
          <div className="space-y-4 mb-6">
            <h2 className="text-2xl font-semibold">Your Goals</h2>
            {goals.map((goal) => (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-white">{goal.name}</h3>
                      {goal.status === 'completed' && (
                        <CheckCircle2 size={20} className="text-success" />
                      )}
                    </div>
                    <div className="space-y-1 text-sm text-gray-400">
                      <p>
                        Target: <span className="text-white font-semibold">
                          {formatCurrency(goal.targetAmount)}
                        </span>
                      </p>
                      <p>
                        Current: <span className="text-primary font-mono font-semibold">
                          {formatCurrency(goal.currentAmount)}
                        </span>
                      </p>
                      <p>
                        Monthly: <span className="text-gray-300">
                          {formatCurrency(goal.monthlyContribution)}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary font-mono">
                      {getProgress(goal).toFixed(0)}%
                    </p>
                    <p className="text-xs text-gray-400">Progress</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="h-3 bg-slate-800 rounded-full overflow-hidden mb-2">
                  <motion.div
                    className={`h-full ${goal.status === 'completed' ? 'bg-success' : 'bg-primary'
                      }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${getProgress(goal)}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>

                {goal.status === 'completed' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-3 p-3 bg-success/10 border border-success/30 rounded-lg"
                  >
                    <p className="text-success font-semibold text-sm">
                      🎉 Goal Achieved!
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Recent Auto-Savings */}
          {autoSavings.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Auto-Savings</h3>
              <div className="space-y-3">
                {autoSavings.slice(0, 5).map((saving) => (
                  <div
                    key={saving.id}
                    className="p-3 bg-slate-900/30 rounded-lg flex items-center justify-between"
                  >
                    <div>
                      <p className="text-white font-medium">{saving.goalName}</p>
                      <p className="text-xs text-gray-400">
                        {saving.timestamp.toLocaleString()}
                      </p>
                    </div>
                    <span className="font-mono text-success font-semibold">
                      +{formatCurrency(saving.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GoalMicroSaving;

