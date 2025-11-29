import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, TrendingDown, CheckCircle2, Bot } from 'lucide-react';
import { bills } from '../data/mockData';
import PageHeader from './PageHeader';
import FeatureGate from './FeatureGate';
import { useAuth } from '../context/AuthContext';

const BillNegotiation = () => {
  const { recordSuccessFee } = useAuth();
  const [negotiations, setNegotiations] = useState(
    bills.map((bill) => ({
      ...bill,
      status: 'pending',
      messages: [],
      currentOffer: bill.currentAmount,
    }))
  );
  const [activeNegotiation, setActiveNegotiation] = useState(null);
  const [isNegotiating, setIsNegotiating] = useState(false);

  const startNegotiation = (bill) => {
    setActiveNegotiation(bill.id);
    setIsNegotiating(true);

    const negotiation = negotiations.find((n) => n.id === bill.id);
    const messages = [
      {
        id: 1,
        sender: 'ai',
        text: `Hello! I'm calling on behalf of my client regarding their ${bill.service} account. I noticed the current rate is ₹${bill.currentAmount.toLocaleString('en-IN')} per month.`,
        timestamp: new Date(),
      },
    ];

    // Simulate negotiation conversation
    setTimeout(() => {
      messages.push({
        id: 2,
        sender: 'provider',
        text: 'Yes, that is our standard rate. How can I help you?',
        timestamp: new Date(),
      });
    }, 2000);

    setTimeout(() => {
      messages.push({
        id: 3,
        sender: 'ai',
        text: `I've found that competitors are offering similar services at ₹${bill.competitorPrice.toLocaleString('en-IN')}. My client has been a loyal customer. Can we match that rate?`,
        timestamp: new Date(),
      });
    }, 4000);

    setTimeout(() => {
      messages.push({
        id: 4,
        sender: 'provider',
        text: 'Let me check... I can offer you ₹35,000 per month. That\'s a ₹10,000 savings.',
        timestamp: new Date(),
      });
    }, 6000);

    setTimeout(() => {
      const newOffer = bill.currentAmount - bill.savingsPotential;
      setNegotiations((prev) =>
        prev.map((n) =>
          n.id === bill.id
            ? {
              ...n,
              status: 'success',
              messages: messages,
              currentOffer: newOffer,
            }
            : n
        )
      );
      setIsNegotiating(false);
    }, 8000);
  };

  const acceptOffer = (billId) => {
    const bill = negotiations.find((n) => n.id === billId);
    if (bill) {
      // Record success fee (10% of savings)
      const feeAmount = recordSuccessFee(
        bill.id,
        `${bill.provider} - ${bill.service}`,
        bill.savingsPotential
      );

      console.log(`Success fee recorded: ₹${feeAmount} (10% of ₹${bill.savingsPotential})`);
    }

    setNegotiations((prev) =>
      prev.map((n) =>
        n.id === billId ? { ...n, status: 'accepted' } : n
      )
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const totalSavings = negotiations
    .filter((n) => n.status === 'accepted' || n.status === 'success')
    .reduce((sum, n) => sum + n.savingsPotential, 0);

  return (
    <div className="space-y-6">
      <PageHeader title="Bill Negotiation" subtitle="AI agents negotiate lower rates on your behalf" />

      <FeatureGate feature="bill-negotiation-auto">
        <div className="min-h-screen p-4">
          <div className="max-w-4xl mx-auto">

            {/* Total Savings */}
            {totalSavings > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 mb-6 border-2 border-success/30"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Total Negotiated Savings</p>
                    <p className="text-3xl font-bold text-success font-mono">
                      {formatCurrency(totalSavings)}/month
                    </p>
                  </div>
                  <TrendingDown size={48} className="text-success" />
                </div>
              </motion.div>
            )}

            {/* Bills List */}
            <div className="space-y-4">
              {negotiations.map((bill) => (
                <div key={bill.id} className="glass-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {bill.provider} - {bill.service}
                      </h3>
                      <div className="space-y-1 text-sm text-gray-400">
                        <p>
                          Current: <span className="text-danger font-mono font-semibold">
                            {formatCurrency(bill.currentAmount)}
                          </span>
                        </p>
                        <p>
                          Competitor: <span className="text-success font-mono">
                            {formatCurrency(bill.competitorPrice)}
                          </span>
                        </p>
                        <p>
                          Potential Savings: <span className="text-primary font-mono font-semibold">
                            {formatCurrency(bill.savingsPotential)}/month
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="ml-4">
                      {bill.status === 'pending' && (
                        <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 rounded-full text-sm">
                          Pending
                        </span>
                      )}
                      {bill.status === 'success' && (
                        <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                          Offer Received
                        </span>
                      )}
                      {bill.status === 'accepted' && (
                        <span className="px-3 py-1 bg-success/20 text-success rounded-full text-sm">
                          Accepted
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Negotiation Chat */}
                  {activeNegotiation === bill.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mb-4 p-4 bg-slate-900/50 rounded-lg border border-white/5"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <Bot size={16} className="text-primary" />
                        <span className="text-sm font-semibold text-gray-300">
                          Live Negotiation
                        </span>
                      </div>
                      <div className="space-y-3 max-h-64 overflow-y-auto">
                        <AnimatePresence>
                          {bill.messages?.map((message) => (
                            <motion.div
                              key={message.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`flex ${message.sender === 'ai' ? 'justify-start' : 'justify-end'
                                }`}
                            >
                              <div
                                className={`max-w-[80%] rounded-lg p-3 ${message.sender === 'ai'
                                  ? 'bg-primary/20 text-white'
                                  : 'bg-slate-800 text-gray-200'
                                  }`}
                              >
                                <p className="text-sm">{message.text}</p>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                        {isNegotiating && (
                          <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="text-center text-gray-400 text-sm"
                          >
                            Negotiating...
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3">
                    {bill.status === 'pending' && (
                      <button
                        onClick={() => startNegotiation(bill)}
                        className="btn-primary flex-1"
                        disabled={isNegotiating}
                      >
                        Start Negotiation
                      </button>
                    )}
                    {bill.status === 'success' && (
                      <>
                        <button
                          onClick={() => acceptOffer(bill.id)}
                          className="flex-1 btn-primary bg-success hover:bg-success-dark flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 size={20} />
                          Accept Offer
                        </button>
                        <button
                          onClick={() => startNegotiation(bill)}
                          className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
                        >
                          Negotiate More
                        </button>
                      </>
                    )}
                    {bill.status === 'accepted' && (
                      <div className="flex-1 p-3 bg-success/10 border border-success/30 rounded-lg text-center">
                        <p className="text-success font-semibold">
                          New Rate: {formatCurrency(bill.currentOffer)}/month
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Savings: {formatCurrency(bill.savingsPotential)}/month
                        </p>
                        <p className="text-xs text-amber-400 mt-1">
                          Success Fee: {formatCurrency(bill.savingsPotential * 0.10)} (10%)
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FeatureGate>
    </div>
  );
};

export default BillNegotiation;
