import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Tag, CheckCircle2, TrendingUp } from 'lucide-react';
import { transactions } from '../data/mockData';

const TaxPrep = () => {
  const [taggedTransactions, setTaggedTransactions] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Tax-deductible categories and keywords
  const taxCategories = {
    'Medical Expenses': {
      keywords: ['medical', 'hospital', 'pharmacy', 'doctor', 'clinic', 'medicine'],
      deductible: true,
      limit: 50000,
    },
    'Home Loan Interest': {
      keywords: ['home loan', 'housing loan', 'emi', 'mortgage'],
      deductible: true,
      limit: 200000,
    },
    'Education': {
      keywords: ['education', 'tuition', 'school', 'college', 'course'],
      deductible: true,
      limit: 100000,
    },
    'Charitable Donations': {
      keywords: ['donation', 'charity', 'ngo', 'foundation'],
      deductible: true,
      limit: 50000,
    },
    'Professional Development': {
      keywords: ['training', 'certification', 'workshop', 'seminar', 'conference'],
      deductible: true,
      limit: 40000,
    },
    'Investment': {
      keywords: ['mutual fund', 'elss', 'ppf', 'nsc', 'tax saving'],
      deductible: true,
      limit: 150000,
    },
  };

  const processTransactions = () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      const tagged = transactions
        .filter(txn => txn.type === 'debit')
        .map(txn => {
          const category = Object.keys(taxCategories).find(cat => {
            const keywords = taxCategories[cat].keywords;
            return keywords.some(keyword => 
              txn.merchant.toLowerCase().includes(keyword) ||
              txn.category.toLowerCase().includes(keyword)
            );
          });

          if (category) {
            return {
              ...txn,
              taxCategory: category,
              isDeductible: taxCategories[category].deductible,
              limit: taxCategories[category].limit,
            };
          }
          return null;
        })
        .filter(t => t !== null);

      setTaggedTransactions(tagged);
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

  const getTotalByCategory = () => {
    const totals = {};
    taggedTransactions.forEach(txn => {
      if (totals[txn.taxCategory]) {
        totals[txn.taxCategory] += txn.amount;
      } else {
        totals[txn.taxCategory] = txn.amount;
      }
    });
    return totals;
  };

  const getTotalDeductible = () => {
    return taggedTransactions.reduce((sum, txn) => sum + txn.amount, 0);
  };

  const categoryTotals = getTotalByCategory();

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <FileText size={48} className="text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gradient mb-2">
            Automated Tax Prep
          </h1>
          <p className="text-gray-400">
            AI-powered background tagging of tax-deductible expenses
          </p>
        </div>

        {/* Action Card */}
        <div className="glass-card p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-2">Transaction Analysis</h2>
              <p className="text-gray-400 text-sm">
                {taggedTransactions.length > 0 
                  ? `${taggedTransactions.length} tax-deductible transactions found`
                  : 'Scan your transactions for tax-deductible expenses'
                }
              </p>
            </div>
            <button
              onClick={processTransactions}
              disabled={isProcessing}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isProcessing ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Tag size={20} />
                  </motion.div>
                  Processing...
                </>
              ) : (
                <>
                  <Tag size={20} />
                  Tag Transactions
                </>
              )}
            </button>
          </div>
        </div>

        {/* Summary */}
        {taggedTransactions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 mb-6 border-2 border-success/30"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Total Tax-Deductible Amount</p>
                <p className="text-3xl font-bold text-success font-mono">
                  {formatCurrency(getTotalDeductible())}
                </p>
              </div>
              <TrendingUp size={48} className="text-success" />
            </div>
          </motion.div>
        )}

        {/* Category Breakdown */}
        {Object.keys(categoryTotals).length > 0 && (
          <div className="glass-card p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Category Breakdown</h2>
            <div className="space-y-3">
              {Object.entries(categoryTotals).map(([category, total]) => {
                const limit = taxCategories[category]?.limit || 0;
                const percentage = Math.min((total / limit) * 100, 100);
                return (
                  <div key={category} className="p-4 bg-slate-900/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-white">{category}</span>
                      <span className="font-mono text-primary font-semibold">
                        {formatCurrency(total)}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full ${
                          percentage >= 100 ? 'bg-danger' : 
                          percentage >= 80 ? 'bg-yellow-500' : 'bg-success'
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Limit: {formatCurrency(limit)} • {percentage.toFixed(0)}% used
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tagged Transactions */}
        {taggedTransactions.length > 0 && (
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold mb-4">Tagged Transactions</h2>
            <div className="space-y-3">
              {taggedTransactions.map((txn) => (
                <div
                  key={txn.id}
                  className="p-4 bg-slate-900/30 rounded-lg border border-white/5"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 size={16} className="text-success" />
                        <span className="font-semibold text-white">{txn.merchant}</span>
                        <span className="px-2 py-1 bg-primary/20 text-primary rounded-full text-xs">
                          {txn.taxCategory}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400">
                        {txn.category} • {new Date(txn.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-success font-semibold">
                        {formatCurrency(txn.amount)}
                      </p>
                      <p className="text-xs text-gray-500">Tax-deductible</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info */}
        {taggedTransactions.length === 0 && !isProcessing && (
          <div className="glass-card p-6 text-center">
            <Tag size={48} className="text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">
              Click "Tag Transactions" to automatically identify tax-deductible expenses
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaxPrep;

