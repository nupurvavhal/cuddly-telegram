import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Scan, X, Target, TrendingDown, AlertTriangle } from 'lucide-react';
import { savingsGoals, summaryStats } from '../data/mockData';

const FinancialMirror = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedProduct, setScannedProduct] = useState(null);
  const [impact, setImpact] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Mock product database
  const productDatabase = [
    { id: 1, name: 'iPhone 15 Pro', price: 134900, category: 'electronics' },
    { id: 2, name: 'MacBook Pro M3', price: 199900, category: 'electronics' },
    { id: 3, name: 'Designer Jacket', price: 25000, category: 'clothing' },
    { id: 4, name: 'Premium Headphones', price: 35000, category: 'electronics' },
    { id: 5, name: 'Luxury Watch', price: 150000, category: 'luxury' },
    { id: 6, name: 'Gaming Console', price: 55000, category: 'entertainment' },
  ];

  const startScan = () => {
    setIsScanning(true);
    // Simulate camera access
    setTimeout(() => {
      // Simulate product detection (random for demo)
      const randomProduct = productDatabase[Math.floor(Math.random() * productDatabase.length)];
      setScannedProduct(randomProduct);
      calculateImpact(randomProduct);
      setIsScanning(false);
    }, 2000);
  };

  const calculateImpact = (product) => {
    const monthlyIncome = summaryStats.monthlyIncome;
    const monthlySavings = summaryStats.monthlySavings;
    const newMonthlySavings = monthlySavings - (product.price / 12); // Assuming monthly payment
    const newSavingsRate = (newMonthlySavings / monthlyIncome) * 100;
    const currentSavingsRate = (monthlySavings / monthlyIncome) * 100;
    
    const avgGoalContribution = savingsGoals.reduce((sum, g) => sum + g.monthlyContribution, 0) / savingsGoals.length;
    const monthsDelayed = (product.price / 12) / avgGoalContribution;
    const daysDelayed = monthsDelayed * 30;
    
    const freedomFundDelay = ((product.price / 12) / (summaryStats.monthlyExpenses / 6)) * 30;
    const investmentOpportunity = product.price * 0.08 * 10;

    setImpact({
      savingsRateChange: newSavingsRate - currentSavingsRate,
      newSavingsRate,
      goalDelay: daysDelayed,
      freedomFundDelay,
      investmentOpportunity,
      recommendation: newSavingsRate < 0.2 ? 'high' : newSavingsRate < 0.3 ? 'medium' : 'low',
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const resetScan = () => {
    setScannedProduct(null);
    setImpact(null);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <Camera size={48} className="text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gradient mb-2">
            Financial Mirror
          </h1>
          <p className="text-gray-400">
            Point your camera at a product to see its financial impact
          </p>
        </div>

        {/* Scanner Interface */}
        <div className="glass-card p-6 mb-6">
          <div className="relative aspect-video bg-slate-900 rounded-lg overflow-hidden border-2 border-white/10">
            {!scannedProduct ? (
              <>
                {/* Camera View Simulation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {isScanning ? (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-center"
                    >
                      <Scan size={64} className="text-primary mx-auto mb-4" />
                      <p className="text-white font-semibold">Scanning Product...</p>
                      <div className="mt-4 flex gap-2 justify-center">
                        <motion.div
                          className="w-2 h-2 bg-primary rounded-full"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 0.6, repeat: Infinity }}
                        />
                        <motion.div
                          className="w-2 h-2 bg-primary rounded-full"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                        />
                        <motion.div
                          className="w-2 h-2 bg-primary rounded-full"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                        />
                      </div>
                    </motion.div>
                  ) : (
                    <div className="text-center">
                      <div className="relative inline-block">
                        <div className="w-64 h-64 border-4 border-primary/50 rounded-lg border-dashed"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <Scan size={48} className="text-primary/50" />
                        </div>
                      </div>
                      <p className="text-gray-400 mt-4">Point camera at product</p>
                    </div>
                  )}
                </div>
                
                {/* Scan Button */}
                {!isScanning && (
                  <button
                    onClick={startScan}
                    className="absolute bottom-4 left-1/2 transform -translate-x-1/2 btn-primary flex items-center gap-2"
                  >
                    <Camera size={20} />
                    Start Scan
                  </button>
                )}
              </>
            ) : (
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <button
                  onClick={resetScan}
                  className="absolute top-4 right-4 w-10 h-10 bg-slate-900/80 rounded-full flex items-center justify-center hover:bg-slate-800 transition-colors"
                >
                  <X size={20} className="text-white" />
                </button>
                
                <div className="mt-8">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {scannedProduct.name}
                  </h2>
                  <p className="text-3xl font-bold text-primary font-mono">
                    {formatCurrency(scannedProduct.price)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Impact Display */}
        {scannedProduct && impact && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Alert */}
            {impact.recommendation === 'high' && (
              <div className="glass-card p-4 border-2 border-danger/30 bg-danger/10">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="text-danger" size={24} />
                  <p className="text-danger font-semibold">
                    High Impact: This purchase significantly affects your goals
                  </p>
                </div>
              </div>
            )}

            {/* Savings Impact */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <TrendingDown className="text-primary" size={20} />
                Impact on Savings
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Monthly Payment</p>
                  <p className="text-xl font-bold text-danger font-mono">
                    {formatCurrency(scannedProduct.price / 12)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">New Savings Rate</p>
                  <p className={`text-xl font-bold font-mono ${
                    impact.newSavingsRate < 20 ? 'text-danger' : 
                    impact.newSavingsRate < 30 ? 'text-yellow-500' : 'text-success'
                  }`}>
                    {impact.newSavingsRate.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Goal Impact */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Target className="text-primary" size={20} />
                Goal Delays
              </h3>
              <div className="space-y-3">
                <div className="p-4 bg-slate-900/30 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Average Goal Delay</p>
                  <p className="text-2xl font-bold text-danger font-mono">
                    {Math.round(impact.goalDelay)} days
                  </p>
                </div>
                <div className="p-4 bg-slate-900/30 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Freedom Fund Delay</p>
                  <p className="text-2xl font-bold text-danger font-mono">
                    {Math.round(impact.freedomFundDelay)} days
                  </p>
                </div>
              </div>
            </div>

            {/* Investment Opportunity */}
            <div className="glass-card p-6 border-2 border-primary/30 bg-primary/10">
              <h3 className="text-lg font-semibold mb-2">Investment Opportunity Cost</h3>
              <p className="text-3xl font-bold text-primary font-mono mb-2">
                {formatCurrency(impact.investmentOpportunity)}
              </p>
              <p className="text-sm text-gray-400">
                Potential returns lost over 10 years (8% annual return)
              </p>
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
                  ? `Buying this ${scannedProduct.name} will delay your financial goals significantly. Consider if this aligns with your values.`
                  : impact.recommendation === 'medium'
                  ? `This purchase has moderate impact. Ensure it fits your financial philosophy.`
                  : `This purchase has minimal impact on your goals.`
                }
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default FinancialMirror;

