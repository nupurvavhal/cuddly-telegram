import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, CheckCircle2, AlertCircle, Zap } from 'lucide-react';
import { loans, summaryStats } from '../data/mockData';

const CreditScoreBooster = () => {
  const [actions, setActions] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentScore, setCurrentScore] = useState(720);
  const [projectedScore, setProjectedScore] = useState(720);

  const analyzeCreditOptimization = () => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const newActions = [];
      let scoreBoost = 0;

      // Check credit utilization
      const totalCreditLimit = 500000; // Mock
      const totalCreditUsed = loans
        .filter(l => l.name === 'Credit Card Debt')
        .reduce((sum, l) => sum + l.remainingBalance, 0);
      const utilization = (totalCreditUsed / totalCreditLimit) * 100;

      if (utilization > 30) {
        const recommendedPayment = totalCreditUsed - (totalCreditLimit * 0.25);
        newActions.push({
          id: 1,
          type: 'utilization',
          title: 'Optimize Credit Utilization',
          description: `Your credit utilization is ${utilization.toFixed(1)}%. Pay ₹${recommendedPayment.toLocaleString('en-IN')} to bring it below 25%`,
          action: `Pay ₹${recommendedPayment.toLocaleString('en-IN')} on credit card`,
          impact: '+15 points',
          priority: 'high',
          deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        });
        scoreBoost += 15;
      }

      // Check payment timing
      const upcomingPayments = loans.filter(l => {
        const nextPayment = new Date(l.nextPaymentDate);
        const daysUntil = Math.ceil((nextPayment - new Date()) / (1000 * 60 * 60 * 24));
        return daysUntil > 0 && daysUntil <= 5;
      });

      upcomingPayments.forEach((loan, idx) => {
        newActions.push({
          id: 2 + idx,
          type: 'timing',
          title: 'Strategic Payment Timing',
          description: `Pay ${loan.name} EMI 3 days early to show consistent payment behavior`,
          action: `Pay ₹${loan.emi.toLocaleString('en-IN')} on ${new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString()}`,
          impact: '+5 points',
          priority: 'medium',
          deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        });
        scoreBoost += 5;
      });

      // Check credit mix
      const hasDiversifiedCredit = loans.length >= 3;
      if (!hasDiversifiedCredit) {
        newActions.push({
          id: 10,
          type: 'mix',
          title: 'Diversify Credit Mix',
          description: 'Consider adding a different type of credit (e.g., personal loan) to improve credit mix',
          action: 'Apply for a small personal loan',
          impact: '+10 points',
          priority: 'low',
          deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        });
        scoreBoost += 10;
      }

      // Check account age
      newActions.push({
        id: 11,
        type: 'age',
        title: 'Maintain Account History',
        description: 'Keep oldest accounts open to maintain credit history length',
        action: 'Keep all accounts active',
        impact: '+3 points',
        priority: 'low',
        deadline: null,
      });
      scoreBoost += 3;

      setActions(newActions);
      setProjectedScore(currentScore + scoreBoost);
      setIsAnalyzing(false);
    }, 2000);
  };

  const markActionComplete = (actionId) => {
    setActions(prev => prev.filter(a => a.id !== actionId));
    // Simulate score increase
    const action = actions.find(a => a.id === actionId);
    if (action) {
      const points = parseInt(action.impact.replace('+', '').replace(' points', ''));
      setCurrentScore(prev => Math.min(prev + points, 850));
      setProjectedScore(prev => Math.min(prev + points, 850));
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-danger border-danger/30 bg-danger/10';
      case 'medium':
        return 'text-yellow-500 border-yellow-500/30 bg-yellow-500/10';
      default:
        return 'text-primary border-primary/30 bg-primary/10';
    }
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <TrendingUp size={48} className="text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gradient mb-2">
            Credit Score Booster
          </h1>
          <p className="text-gray-400">
            Micro-actions to optimize your credit score strategically
          </p>
        </div>

        {/* Credit Score Display */}
        <div className="glass-card p-6 mb-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-400 mb-1">Current Score</p>
              <p className="text-4xl font-bold text-white font-mono">
                {currentScore}
              </p>
              <div className="mt-2 h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentScore / 850) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Projected Score</p>
              <p className="text-4xl font-bold text-success font-mono">
                {projectedScore}
              </p>
              <div className="mt-2 h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-success"
                  initial={{ width: 0 }}
                  animate={{ width: `${(projectedScore / 850) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-sm text-gray-400">
              Potential Improvement: <span className="text-success font-semibold">
                +{projectedScore - currentScore} points
              </span>
            </p>
          </div>
        </div>

        {/* Analyze Button */}
        <div className="glass-card p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-2">Credit Optimization</h2>
              <p className="text-gray-400 text-sm">
                {actions.length > 0 
                  ? `${actions.length} optimization actions available`
                  : 'Analyze your credit profile for optimization opportunities'
                }
              </p>
            </div>
            <button
              onClick={analyzeCreditOptimization}
              disabled={isAnalyzing}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Zap size={20} />
                  </motion.div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Zap size={20} />
                  Analyze Credit
                </>
              )}
            </button>
          </div>
        </div>

        {/* Actions List */}
        {actions.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Recommended Actions</h2>
            {actions.map((action) => (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`glass-card p-6 border-2 ${getPriorityColor(action.priority)}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-white">{action.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        action.priority === 'high' ? 'bg-danger/20 text-danger' :
                        action.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-500' :
                        'bg-primary/20 text-primary'
                      }`}>
                        {action.priority}
                      </span>
                    </div>
                    <p className="text-gray-300 mb-2">{action.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-gray-400" />
                        <span className="text-gray-400">
                          {action.deadline 
                            ? `Due: ${action.deadline.toLocaleDateString()}`
                            : 'Ongoing'
                          }
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} className="text-success" />
                        <span className="text-success font-semibold">{action.impact}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex-1 p-3 bg-slate-900/50 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Action Required</p>
                    <p className="text-white font-medium">{action.action}</p>
                  </div>
                  <button
                    onClick={() => markActionComplete(action.id)}
                    className="ml-4 btn-primary flex items-center gap-2"
                  >
                    <CheckCircle2 size={20} />
                    Mark Complete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {actions.length === 0 && !isAnalyzing && (
          <div className="glass-card p-8 text-center">
            <AlertCircle size={48} className="text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">
              Click "Analyze Credit" to find optimization opportunities
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreditScoreBooster;

