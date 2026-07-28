import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Notification = ({ type = 'error', message = '', onClose, duration = 4000 }) => {
  useEffect(() => {
    if (!message) return;

    // Only run timer if a valid onClose function was provided
    if (typeof onClose === 'function') {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [message, duration, onClose]);

  if (!message) return null;

  const config = {
    success: {
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
      accent: 'bg-emerald-500'
    },
    error: {
      bg: 'bg-rose-50 border-rose-200 text-rose-900',
      icon: <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />,
      accent: 'bg-rose-500'
    },
    info: {
      bg: 'bg-blue-50 border-blue-200 text-blue-900',
      icon: <Info className="w-5 h-5 text-blue-600 shrink-0" />,
      accent: 'bg-blue-500'
    }
  };

  const currentConfig = config[type] || config.error;

  return (
    <div className="fixed top-5 right-5 z-50 max-w-sm w-full transition-all duration-300 animate-in slide-in-from-top-5 fade-in">
      <div className={`relative flex items-center gap-3 p-4 rounded-2xl border shadow-lg backdrop-blur-md ${currentConfig.bg}`}>
        
        {/* Accent line */}
        <div className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full ${currentConfig.accent}`} />

        {/* Icon */}
        {currentConfig.icon}

        {/* Message */}
        <div className="flex-1 pr-2">
          <p className="text-xs font-semibold capitalize tracking-wide opacity-80 mb-0.5">
            {type}
          </p>
          <p className="text-sm font-medium leading-tight">
            {message}
          </p>
        </div>

        {/* Close Button (Safely checks if onClose is a function before invoking) */}
        {typeof onClose === 'function' && (
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-black/5 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Notification;