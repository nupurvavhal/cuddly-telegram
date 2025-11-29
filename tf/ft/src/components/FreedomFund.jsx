import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Target } from 'lucide-react';
import { summaryStats, loans } from '../data/mockData';
import NotificationSystem from './NotificationSystem';
import PageHeader from './PageHeader';

const FreedomFund = () => {
  const [daysUntilFreedom, setDaysUntilFreedom] = useState(summaryStats.daysUntilFreedom);
  const [brokenLinks, setBrokenLinks] = useState([]);
  const [isShaking, setIsShaking] = useState(false);
  const [particles, setParticles] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loanProgress, setLoanProgress] = useState(
    loans.map(loan => ({
      ...loan,
      monthsRemaining: Math.ceil(loan.remainingBalance / loan.emi),
      progress: ((loan.principal - loan.remainingBalance) / loan.principal) * 100,
    }))
  );
  const [shownMilestones, setShownMilestones] = useState(new Set());

  const totalLinks = loans.length;
  const activeLinks = totalLinks - brokenLinks.length;

  // Check for milestone notifications
  useEffect(() => {
    const newNotifications = [];
    const newShownMilestones = new Set(shownMilestones);

    loanProgress.forEach((loan, index) => {
      const isBroken = brokenLinks.includes(totalLinks - 1 - index);

      if (isBroken) {
        // Loan is complete - show completion notification
        const notificationKey = `${loan.id}-complete`;
        if (!shownMilestones.has(notificationKey)) {
          newNotifications.push({
            id: `complete-${loan.id}-${Date.now()}`,
            type: 'complete',
            title: '⛓️💥 CHAIN BREAKER UNLOCKED!',
            message: `Your ${loan.name} is officially GONE. You just gave yourself a permanent ₹${loan.emi.toLocaleString('en-IN')}/month raise. What shall we do with this newly freed cash flow?`,
            loanId: loan.id,
            loanName: loan.name,
            freedAmount: loan.emi,
            milestone: 'complete',
            action: {
              label: 'Redirect to Savings',
              onClick: () => {
                // Could redirect to goals or savings
                console.log('Redirect to savings');
              },
            },
          });
          newShownMilestones.add(notificationKey);
        }
      } else {
        const monthsRemaining = Math.ceil(loan.remainingBalance / loan.emi);

        // 6 months out
        if (monthsRemaining === 6) {
          const notificationKey = `${loan.id}-6months`;
          if (!shownMilestones.has(notificationKey)) {
            newNotifications.push({
              id: `6months-${loan.id}-${Date.now()}`,
              type: 'milestone',
              title: 'Halfway There! 🎯',
              message: `You've already crushed 50% of your ${loan.name}. Keep the momentum!`,
              loanId: loan.id,
              milestone: '6months',
            });
            newShownMilestones.add(notificationKey);
          }
        }

        // 3 months out (90 days)
        if (monthsRemaining === 3) {
          const notificationKey = `${loan.id}-3months`;
          if (!shownMilestones.has(notificationKey)) {
            newNotifications.push({
              id: `3months-${loan.id}-${Date.now()}`,
              type: 'victory',
              title: 'Home Stretch Alert! 🏁',
              message: `Only 90 days until your ${loan.name} is history. You can see the finish line!`,
              loanId: loan.id,
              milestone: '3months',
            });
            newShownMilestones.add(notificationKey);
          }
        }

        // Final month (1 month)
        if (monthsRemaining === 1) {
          const notificationKey = `${loan.id}-1month`;
          if (!shownMilestones.has(notificationKey)) {
            newNotifications.push({
              id: `1month-${loan.id}-${Date.now()}`,
              type: 'victory',
              title: 'ONE. LAST. PAYMENT. 💪',
              message: `Next month, that ₹${loan.emi.toLocaleString('en-IN')} belongs to *you*, not the bank. Get ready!`,
              loanId: loan.id,
              milestone: '1month',
            });
            newShownMilestones.add(notificationKey);
          }
        }
      }
    });

    if (newNotifications.length > 0) {
      setNotifications((prev) => [...newNotifications, ...prev]);
      setShownMilestones(newShownMilestones);
    }
  }, [loanProgress, brokenLinks, totalLinks]);

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleRageSave = () => {
    // Trigger shake animation
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 600);

    // Create particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 0.3,
    }));
    setParticles(newParticles);

    // Reduce countdown (reduce by 5-10 days)
    const reduction = Math.floor(Math.random() * 6) + 5;
    setDaysUntilFreedom((prev) => Math.max(0, prev - reduction));

    // Break one chain link if available
    if (brokenLinks.length < totalLinks) {
      setTimeout(() => {
        const linkToBreak = activeLinks - 1;
        setBrokenLinks((prev) => [...prev, linkToBreak]);

        // Update loan progress when link breaks
        setLoanProgress((prev) => {
          const updated = [...prev];
          const loanIndex = totalLinks - 1 - linkToBreak;
          if (updated[loanIndex] && loans[loanIndex]) {
            updated[loanIndex] = {
              ...updated[loanIndex],
              remainingBalance: 0,
              monthsRemaining: 0,
              progress: 100,
            };
          }
          return updated;
        });
      }, 300);
    }

    // Clear particles after animation
    setTimeout(() => {
      setParticles([]);
    }, 1000);
  };

  // SVG Chain Link Component
  const ChainLink = ({ index, isBroken }) => {
    if (isBroken) {
      return null;
    }

    return (
      <motion.svg
        width="80"
        height="80"
        viewBox="0 0 80 80"
        className="text-primary"
        initial={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0, rotate: 180 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        {/* Top link */}
        <ellipse
          cx="40"
          cy="25"
          rx="20"
          ry="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        {/* Bottom link */}
        <ellipse
          cx="40"
          cy="55"
          rx="20"
          ry="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        {/* Connecting sides */}
        <path
          d="M 20 25 L 20 55"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M 60 25 L 60 55"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
        />
        {/* Inner highlight */}
        <ellipse
          cx="40"
          cy="25"
          rx="12"
          ry="6"
          fill="currentColor"
          opacity="0.3"
        />
        <ellipse
          cx="40"
          cy="55"
          rx="12"
          ry="6"
          fill="currentColor"
          opacity="0.3"
        />
      </motion.svg>
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Freedom Fund" subtitle="Track your path to financial independence" />

      <div className="flex flex-col items-center justify-center p-4 relative">
        {/* Notification System */}
        <NotificationSystem
          notifications={notifications}
          onDismiss={dismissNotification}
        />
        {/* Days Until Freedom Countdown Clock */}
        <motion.div
          animate={isShaking ? { x: [0, -10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="text-center mb-4">
            <h2 className="text-3xl font-bold text-gradient mb-2 flex items-center justify-center gap-2">
              <Target size={32} />
              Days Until Freedom
            </h2>
            <p className="text-gray-400 text-sm">
              Your "Freedom Fund" goal: 6 months expenses
            </p>
          </div>

          {/* Large Countdown Number */}
          <motion.div
            key={daysUntilFreedom}
            initial={{ scale: 1.2, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="font-mono text-8xl font-bold text-gradient mb-4 text-center"
            style={{
              textShadow: '0 0 40px rgba(96, 165, 250, 0.5)',
            }}
          >
            {daysUntilFreedom}
          </motion.div>

          {/* Progress Bar */}
          <div className="w-96 max-w-full mx-auto h-3 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-primary-light"
              initial={{ width: '0%' }}
              animate={{
                width: `${Math.max(0, ((180 - daysUntilFreedom) / 180) * 100)}%`,
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <p className="text-gray-400 text-sm text-center mt-2">
            {Math.round(((180 - daysUntilFreedom) / 180) * 100)}% to freedom
          </p>
        </motion.div>

        {/* Chain Breaker Visualization */}
        <div className="glass-card p-8 mb-8">
          <h3 className="text-xl font-semibold mb-6 text-center">
            Debt Demolition - Chain Breaker
          </h3>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <AnimatePresence>
              {Array.from({ length: totalLinks }, (_, index) => {
                const linkIndex = totalLinks - 1 - index;
                const isBroken = brokenLinks.includes(linkIndex);
                return (
                  <ChainLink key={linkIndex} index={linkIndex} isBroken={isBroken} />
                );
              })}
            </AnimatePresence>
          </div>
          <p className="text-center text-gray-400 mt-4 text-sm">
            {activeLinks} of {totalLinks} links remaining
          </p>
        </div>

        {/* Rage Save Button */}
        <motion.button
          onClick={handleRageSave}
          disabled={daysUntilFreedom === 0 && brokenLinks.length === totalLinks}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary text-lg px-8 py-4 flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
        >
          <Zap size={24} />
          Rage Save
          <span className="text-sm opacity-80">
            (Accelerate Freedom)
          </span>

          {/* Particle Effects */}
          <AnimatePresence>
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute w-2 h-2 bg-primary rounded-full"
                initial={{
                  x: '50%',
                  y: '50%',
                  opacity: 1,
                  scale: 0,
                }}
                animate={{
                  x: `${particle.x}%`,
                  y: `${particle.y}%`,
                  opacity: 0,
                  scale: 1.5,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.8,
                  delay: particle.delay,
                  ease: 'easeOut',
                }}
                style={{
                  left: '50%',
                  top: '50%',
                }}
              />
            ))}
          </AnimatePresence>
        </motion.button>

        {/* Info Card */}
        <div className="mt-8 glass-card p-6 max-w-md w-full">
          <h4 className="text-lg font-semibold mb-4">Freedom Fund Status</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Target Amount</span>
              <span className="font-mono text-success font-semibold">
                ₹{summaryStats.monthlyExpenses * 6}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Current Savings</span>
              <span className="font-mono text-primary font-semibold">
                ₹{Math.round((180 - daysUntilFreedom) * (summaryStats.monthlyExpenses / 6)).toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Monthly Goal</span>
              <span className="font-mono text-gray-300 font-semibold">
                ₹{summaryStats.monthlySavings.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* Active Loans List */}
        <div className="mt-6 glass-card p-6 max-w-md w-full">
          <h4 className="text-lg font-semibold mb-4">Active Loans</h4>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {loanProgress.map((loan, index) => {
              const isBroken = brokenLinks.includes(totalLinks - 1 - index);
              const loanData = loans[index];
              return (
                <div
                  key={loan.id}
                  className={`p-3 bg-slate-900/30 rounded-lg border ${isBroken ? 'border-success/30 opacity-50' : 'border-white/5'
                    }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">{loan.name}</span>
                    {isBroken ? (
                      <span className="text-xs text-success">Paid Off</span>
                    ) : (
                      <span className="text-xs text-primary">
                        {loan.monthsRemaining} months left
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-400">
                      Remaining: ₹{loan.remainingBalance.toLocaleString('en-IN')}
                    </span>
                    <span className="font-mono text-danger">
                      EMI: ₹{loan.emi.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {!isBroken && loanData && (
                    <div className="mt-2">
                      <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-primary"
                          initial={{ width: 0 }}
                          animate={{
                            width: `${((loanData.principal - loan.remainingBalance) / loanData.principal) * 100}%`,
                          }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {Math.round(((loanData.principal - loan.remainingBalance) / loanData.principal) * 100)}% paid
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Celebration Message when complete */}
        <AnimatePresence>
          {daysUntilFreedom === 0 && brokenLinks.length === totalLinks && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-8 glass-card p-6 border-2 border-success/50"
            >
              <h3 className="text-2xl font-bold text-success text-center mb-2">
                🎉 Freedom Achieved! 🎉
              </h3>
              <p className="text-center text-gray-300">
                You've reached your financial independence goal!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FreedomFund;

