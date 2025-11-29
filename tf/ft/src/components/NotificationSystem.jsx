import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Zap, Target, TrendingUp } from 'lucide-react';

const NotificationSystem = ({ notifications, onDismiss }) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-md">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 300, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 300, scale: 0.9 }}
            className="glass-card p-4 border-2 border-primary/30 bg-primary/10 relative"
          >
            <button
              onClick={() => onDismiss(notification.id)}
              className="absolute top-2 right-2 text-gray-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
            
            <div className="flex items-start gap-3 pr-6">
              {notification.type === 'victory' && (
                <motion.div
                  animate={{ rotate: [0, 10, -10, 10, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Zap size={24} className="text-primary" />
                </motion.div>
              )}
              {notification.type === 'milestone' && (
                <Target size={24} className="text-success" />
              )}
              {notification.type === 'complete' && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  <CheckCircle2 size={24} className="text-success" />
                </motion.div>
              )}
              {notification.type === 'suggestion' && (
                <TrendingUp size={24} className="text-primary" />
              )}
              
              <div className="flex-1">
                <h3 className="font-bold text-white mb-1">{notification.title}</h3>
                <p className="text-sm text-gray-300">{notification.message}</p>
                {notification.action && (
                  <button
                    onClick={notification.action.onClick}
                    className="mt-2 text-xs text-primary hover:text-primary-light font-semibold"
                  >
                    {notification.action.label} →
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default NotificationSystem;

