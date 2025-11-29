import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, X, Check, AlertCircle, TrendingDown, CheckCircle2 } from 'lucide-react';
import { subscriptions } from '../data/mockData';
import PageHeader from './PageHeader';

const SubscriptionManagement = () => {
  const [pendingActions, setPendingActions] = useState(
    subscriptions.filter((sub) => sub.recommendation === 'cancel')
  );
  const [completedActions, setCompletedActions] = useState([]);

  const handleApprove = (subscription) => {
    setPendingActions((prev) => prev.filter((s) => s.id !== subscription.id));
    setCompletedActions((prev) => [
      ...prev,
      { ...subscription, action: 'cancelled', timestamp: new Date() },
    ]);
  };

  const handleDeny = (subscription) => {
    setPendingActions((prev) => prev.filter((s) => s.id !== subscription.id));
    setCompletedActions((prev) => [
      ...prev,
      { ...subscription, action: 'kept', timestamp: new Date() },
    ]);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getDaysAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const calculateSavings = () => {
    return completedActions
      .filter((a) => a.action === 'cancelled')
      .reduce((sum, a) => sum + a.amount, 0);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Subscription Management" subtitle="I've analyzed your subscriptions and found opportunities to save" />

      <div className="min-h-screen p-4">
        <div className="max-w-4xl mx-auto">

          {/* Savings Summary */}
          {completedActions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 mb-6 border-2 border-success/30"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Total Savings</p>
                  <p className="text-3xl font-bold text-success font-mono">
                    {formatCurrency(calculateSavings())}
                  </p>
                </div>
                <TrendingDown size={48} className="text-success" />
              </div>
            </motion.div>
          )}

          {/* Pending Actions */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <AlertCircle className="text-primary" size={24} />
              Pending Actions
            </h2>
            <div className="space-y-4">
              <AnimatePresence>
                {pendingActions.map((subscription) => (
                  <motion.div
                    key={subscription.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="glass-card p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {subscription.name}
                        </h3>
                        <div className="space-y-1 text-sm text-gray-400">
                          <p>
                            Amount: <span className="text-danger font-mono font-semibold">
                              {formatCurrency(subscription.amount)}/{subscription.frequency}
                            </span>
                          </p>
                          <p>
                            Last used: <span className="text-gray-300">
                              {getDaysAgo(subscription.lastUsed)} days ago
                            </span>
                          </p>
                          <p>
                            Usage: <span className="text-yellow-500 capitalize">
                              {subscription.usageFrequency}
                            </span>
                          </p>
                          <p className="text-danger mt-2">
                            {subscription.reason}
                          </p>
                        </div>
                      </div>
                      <div className="ml-4 text-right">
                        <p className="text-2xl font-bold text-danger font-mono">
                          {formatCurrency(subscription.amount)}
                        </p>
                        <p className="text-xs text-gray-400">per {subscription.frequency}</p>
                      </div>
                    </div>

                    {/* Approve/Deny Buttons */}
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleApprove(subscription)}
                        className="flex-1 btn-primary bg-danger hover:bg-danger-dark flex items-center justify-center gap-2"
                      >
                        <X size={20} />
                        Approve Cancellation
                      </button>
                      <button
                        onClick={() => handleDeny(subscription)}
                        className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
                      >
                        <Check size={20} />
                        Keep Subscription
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {pendingActions.length === 0 && (
                <div className="glass-card p-8 text-center">
                  <CheckCircle2 size={48} className="text-success mx-auto mb-4" />
                  <p className="text-gray-400">All subscription actions completed!</p>
                </div>
              )}
            </div>
          </div>

          {/* Completed Actions */}
          {completedActions.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">Completed Actions</h2>
              <div className="space-y-3">
                {completedActions.map((action) => (
                  <div
                    key={action.id}
                    className="glass-card p-4 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold text-white">{action.name}</p>
                      <p className="text-sm text-gray-400">
                        {action.action === 'cancelled' ? 'Cancelled' : 'Kept'} •{' '}
                        {action.timestamp.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      {action.action === 'cancelled' ? (
                        <span className="text-success font-semibold">
                          -{formatCurrency(action.amount)}
                        </span>
                      ) : (
                        <span className="text-gray-400">Kept</span>
                      )}
                    </div>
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

export default SubscriptionManagement;

