import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, AlertTriangle, X } from 'lucide-react';
import { threats } from '../data/mockData';
import PageHeader from './PageHeader';

const ImmuneSystem = () => {
  // Get active threats from mock data
  const activeThreat = threats.find(t => t.status === 'active');
  const [isThreat, setIsThreat] = useState(!!activeThreat);
  const [showModal, setShowModal] = useState(!!activeThreat);
  const [isLocking, setIsLocking] = useState(false);
  const [currentThreat] = useState(activeThreat || threats[0]);

  const handleSimulateThreat = () => {
    setIsThreat(true);
    setShowModal(true);
  };

  const handleDeployDefense = () => {
    setIsLocking(true);

    // Simulate locking process
    setTimeout(() => {
      setIsLocking(false);
      setIsThreat(false);
      setShowModal(false);
    }, 2000);
  };

  const handleCloseModal = () => {
    if (!isLocking) {
      setShowModal(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Immune System" subtitle="Active fraud defense and identity protection" />

      <div className="flex flex-col items-center justify-center p-4">
        {/* Large Shield Icon Header */}
        <div className="mb-8">
          <motion.div
            animate={{
              scale: isThreat ? [1, 1.1, 1] : [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative"
          >
            <Shield
              size={120}
              className={`${isThreat ? 'text-danger' : 'text-success'
                } transition-colors duration-500`}
              style={{
                filter: isThreat
                  ? 'drop-shadow(0 0 30px rgba(239, 68, 68, 0.8))'
                  : 'drop-shadow(0 0 30px rgba(34, 197, 94, 0.8))',
              }}
            />

            {/* Pulsing glow effect */}
            <motion.div
              className={`absolute inset-0 rounded-full ${isThreat ? 'bg-danger/20' : 'bg-success/20'
                }`}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                width: '120px',
                height: '120px',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
          </motion.div>

          <motion.h1
            className="text-2xl font-bold mt-4 text-center"
            animate={{
              color: isThreat ? '#ef4444' : '#22c55e',
            }}
            transition={{ duration: 0.5 }}
          >
            {isThreat ? 'Threat Detected' : 'System Secure'}
          </motion.h1>
          <p className="text-gray-400 text-center mt-2">
            Financial Immune System Active
          </p>
        </div>

        {/* Hidden Developer Button - Triple click to reveal */}
        <div className="mt-8 opacity-20 hover:opacity-100 transition-opacity">
          <button
            onClick={handleSimulateThreat}
            disabled={isThreat || isLocking}
            className="text-xs text-gray-500 hover:text-gray-300 px-3 py-1 rounded border border-gray-700 hover:border-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            [Dev] Simulate Threat
          </button>
        </div>

        {/* Red Modal Overlay - Impossible Travel Warning */}
        <AnimatePresence>
          {showModal && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleCloseModal}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
              />

              {/* Modal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-danger/10 border-2 border-danger rounded-2xl p-8 max-w-md w-full backdrop-blur-md relative">
                  {/* Close button */}
                  {!isLocking && (
                    <button
                      onClick={handleCloseModal}
                      className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                    >
                      <X size={20} />
                    </button>
                  )}

                  {/* Alert Icon */}
                  <div className="flex justify-center mb-6">
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                      }}
                    >
                      <AlertTriangle
                        size={64}
                        className="text-danger"
                        style={{
                          filter: 'drop-shadow(0 0 20px rgba(239, 68, 68, 0.8))',
                        }}
                      />
                    </motion.div>
                  </div>

                  {/* Warning Content */}
                  {!isLocking ? (
                    <>
                      <h2 className="text-2xl font-bold text-danger text-center mb-4">
                        High Threat Alert
                      </h2>
                      <div className="bg-danger/20 border border-danger/30 rounded-lg p-4 mb-6">
                        <p className="text-danger font-semibold mb-2">
                          {currentThreat?.description || 'Threat Detected'}
                        </p>
                        <p className="text-gray-300 text-sm mb-2">
                          {currentThreat?.type === 'impossible_travel' && currentThreat?.details ? (
                            <>
                              Transaction detected in {currentThreat.details.transaction1.location} at {currentThreat.details.transaction1.time},
                              followed by another transaction in {currentThreat.details.transaction2.location} at {currentThreat.details.transaction2.time}.
                              This pattern indicates potential fraudulent activity.
                              <div className="mt-2 pt-2 border-t border-danger/20">
                                <p className="text-xs text-gray-400">
                                  Distance: {currentThreat.details.distance} • Time difference: {currentThreat.details.timeDifference}
                                </p>
                                <p className="text-xs text-danger mt-1">
                                  Risk Score: {currentThreat.riskScore}/100
                                </p>
                              </div>
                            </>
                          ) : (
                            currentThreat?.description || 'A suspicious pattern has been detected in your transactions.'
                          )}
                        </p>
                      </div>

                      {/* Deploy Defense Button */}
                      <button
                        onClick={handleDeployDefense}
                        className="w-full bg-danger hover:bg-danger-dark text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-glow-danger flex items-center justify-center gap-2"
                      >
                        <Shield size={20} />
                        Deploy Defense
                      </button>
                    </>
                  ) : (
                    /* Locking Animation */
                    <div className="text-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="inline-block mb-4"
                      >
                        <Lock size={48} className="text-primary" />
                      </motion.div>
                      <h2 className="text-xl font-bold text-primary mb-2">
                        Locking...
                      </h2>
                      <p className="text-gray-400 text-sm">
                        Securing your accounts and generating virtual card
                      </p>
                      <div className="mt-6 space-y-2">
                        <motion.div
                          className="h-1 bg-primary/20 rounded-full overflow-hidden"
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 2 }}
                        >
                          <motion.div
                            className="h-full bg-primary"
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 2 }}
                          />
                        </motion.div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Status Information Card */}
        <div className="mt-8 glass-card p-6 max-w-md w-full">
          <h3 className="text-lg font-semibold mb-4">System Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Anomaly Detection</span>
              <span className="text-success font-semibold">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Card Protection</span>
              <span
                className={`font-semibold ${isThreat ? 'text-danger' : 'text-success'
                  }`}
              >
                {isThreat ? 'Locked' : 'Unlocked'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Active Threats</span>
              <span className="text-gray-300 font-mono text-sm">
                {threats.filter(t => t.status === 'active').length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Total Threats Detected</span>
              <span className="text-gray-300 font-mono text-sm">
                {threats.length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Last Scan</span>
              <span className="text-gray-300 font-mono text-sm">
                {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>

        {/* Threats List */}
        {threats.length > 0 && (
          <div className="mt-6 glass-card p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">Threat History</h3>
            <div className="space-y-3">
              {threats.map((threat) => (
                <div
                  key={threat.id}
                  className={`p-3 rounded-lg border ${threat.status === 'active'
                      ? 'bg-danger/10 border-danger/30'
                      : 'bg-slate-900/30 border-white/5'
                    }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">{threat.description}</span>
                    <span
                      className={`text-xs px-2 py-1 rounded ${threat.severity === 'high'
                          ? 'bg-danger/20 text-danger'
                          : 'bg-yellow-500/20 text-yellow-500'
                        }`}
                    >
                      {threat.severity}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Risk Score</span>
                    <span className="font-mono text-danger">{threat.riskScore}/100</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-1">
                    <span className="text-gray-400">Status</span>
                    <span
                      className={
                        threat.status === 'active' ? 'text-danger' : 'text-success'
                      }
                    >
                      {threat.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImmuneSystem;

