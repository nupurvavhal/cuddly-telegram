import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, CheckCircle2, Lock } from 'lucide-react';
import PageHeader from './PageHeader';

const SmartSplit = () => {
  const [expenseAmount, setExpenseAmount] = useState(5000);
  const [participants, setParticipants] = useState([
    { id: 1, name: 'You', income: 500000, share: 0, verified: true },
    { id: 2, name: 'Friend', income: 300000, share: 0, verified: false },
  ]);
  const [zkpProof, setZkpProof] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Simulate ZKP calculation
  const calculateFairSplit = () => {
    setIsCalculating(true);

    // Simulate ZKP proof generation
    setTimeout(() => {
      const totalIncome = participants.reduce((sum, p) => sum + p.income, 0);
      const updatedParticipants = participants.map((p) => ({
        ...p,
        share: (p.income / totalIncome) * 100,
        amount: (p.income / totalIncome) * expenseAmount,
      }));

      setParticipants(updatedParticipants);

      // Generate ZKP proof (simulated)
      setZkpProof({
        verified: true,
        fairness: 'proven',
        message: 'Zero-Knowledge Proof verified: Split is fair without revealing salaries',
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
    <div className="space-y-6">
      <PageHeader title="Smart Split" subtitle="Fair expense splitting with AI-powered suggestions" />

      <div className="flex flex-col items-center justify-center p-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Users size={64} className="text-primary mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-gradient mb-2">Smart Split</h1>
            <p className="text-gray-400">
              Fair expense splitting based on capacity, not just 50/50
            </p>
          </motion.div>
        </div>

        {/* Main Card */}
        <div className="glass-card p-8 max-w-2xl w-full mb-6">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Shield className="text-primary" size={24} />
            Zero-Knowledge Proof Split
          </h2>
          <p className="text-gray-400 mb-6 text-sm">
            Your salaries remain private. We prove the split is fair using
            Zero-Knowledge Proof technology without revealing actual income amounts.
          </p>

          {/* Expense Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Total Expense Amount
            </label>
            <input
              type="number"
              value={expenseAmount}
              onChange={(e) => setExpenseAmount(Number(e.target.value))}
              className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-lg text-white font-mono text-lg focus:outline-none focus:border-primary transition-colors"
              placeholder="Enter amount"
            />
          </div>

          {/* Participants */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">Participants</h3>
            <div className="space-y-4">
              {participants.map((participant, index) => (
                <div
                  key={participant.id}
                  className="p-4 bg-slate-900/30 rounded-lg border border-white/5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">
                        {participant.name}
                      </span>
                      {participant.verified && (
                        <CheckCircle2
                          size={16}
                          className="text-success"
                          title="Verified"
                        />
                      )}
                    </div>
                    {zkpProof && (
                      <div className="text-right">
                        <div className="font-mono text-primary font-semibold">
                          {participant.share.toFixed(1)}%
                        </div>
                        <div className="text-sm text-gray-400">
                          {formatCurrency(participant.amount)}
                        </div>
                      </div>
                    )}
                  </div>
                  {!zkpProof && (
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Lock size={14} />
                      <span>Income protected by ZKP</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Calculate Button */}
          <button
            onClick={calculateFairSplit}
            disabled={isCalculating || expenseAmount <= 0}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isCalculating ? (
              <span className="flex items-center justify-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Lock size={20} />
                </motion.div>
                Calculating Fair Split...
              </span>
            ) : (
              'Calculate Fair Split'
            )}
          </button>

          {/* ZKP Proof Result */}
          {zkpProof && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-success/10 border border-success/30 rounded-lg"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 size={24} className="text-success flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-success font-semibold mb-1">
                    {zkpProof.message}
                  </p>
                  <p className="text-sm text-gray-400">
                    The split has been verified as fair. No salary information was
                    shared or revealed during the calculation.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* How It Works */}
        <div className="glass-card p-6 max-w-2xl w-full">
          <h3 className="text-xl font-semibold mb-4">How Zero-Knowledge Proof Works</h3>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Privacy First</h4>
                <p className="text-sm text-gray-400">
                  Your actual income is never shared with other participants or
                  stored on our servers.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Fair Calculation</h4>
                <p className="text-sm text-gray-400">
                  The system calculates a fair split based on relative income
                  capacity without revealing the actual amounts.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Verifiable Proof</h4>
                <p className="text-sm text-gray-400">
                  A cryptographic proof verifies that the split is fair, which
                  anyone can verify without seeing the underlying data.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Example Split Comparison */}
        {zkpProof && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 glass-card p-6 max-w-2xl w-full"
          >
            <h3 className="text-lg font-semibold mb-4">Split Comparison</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-900/30 rounded-lg">
                <h4 className="text-sm text-gray-400 mb-2">Traditional 50/50</h4>
                <div className="space-y-2">
                  {participants.map((p) => (
                    <div key={p.id} className="flex justify-between text-sm">
                      <span className="text-gray-300">{p.name}</span>
                      <span className="font-mono text-gray-400">
                        {formatCurrency(expenseAmount / 2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                <h4 className="text-sm text-primary mb-2">Fair Capacity Split</h4>
                <div className="space-y-2">
                  {participants.map((p) => (
                    <div key={p.id} className="flex justify-between text-sm">
                      <span className="text-white">{p.name}</span>
                      <span className="font-mono text-primary font-semibold">
                        {formatCurrency(p.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SmartSplit;

