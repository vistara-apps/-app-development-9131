import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, Shield, TrendingUp } from 'lucide-react';

export const AlertToast = ({ alert, onDismiss, variant = 'inline' }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (variant === 'inline') {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onDismiss, 300);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [variant, onDismiss]);

  const getIcon = () => {
    switch (alert.type) {
      case 'verification':
        return <Shield className="w-5 h-5 text-accent" />;
      case 'price':
        return <TrendingUp className="w-5 h-5 text-primary" />;
      default:
        return <Bell className="w-5 h-5 text-text-secondary" />;
    }
  };

  const toastContent = (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      className="bg-surface border border-border rounded-lg p-4 shadow-lg max-w-sm"
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {getIcon()}
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-sm">{alert.title}</h4>
          <p className="text-text-secondary text-sm mt-1">{alert.message}</p>
          {alert.timestamp && (
            <p className="text-text-secondary text-xs mt-2">
              {new Date(alert.timestamp).toLocaleTimeString()}
            </p>
          )}
        </div>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(onDismiss, 300);
          }}
          className="flex-shrink-0 text-text-secondary hover:text-text transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );

  if (variant === 'modal') {
    return (
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => {
              setIsVisible(false);
              setTimeout(onDismiss, 300);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface border border-border rounded-lg p-6 max-w-md w-full"
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  {getIcon()}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{alert.title}</h3>
                  <p className="text-text-secondary mt-2">{alert.message}</p>
                  {alert.details && (
                    <div className="mt-4 space-y-2">
                      {alert.details.map((detail, index) => (
                        <p key={index} className="text-sm text-text-secondary">
                          {detail}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setIsVisible(false);
                    setTimeout(onDismiss, 300);
                  }}
                  className="btn-secondary"
                >
                  Dismiss
                </button>
                {alert.action && (
                  <button
                    onClick={alert.action.handler}
                    className="btn-primary"
                  >
                    {alert.action.label}
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {isVisible && toastContent}
    </AnimatePresence>
  );
};