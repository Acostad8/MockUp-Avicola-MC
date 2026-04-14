import React from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';

const Toast = ({ message, type, onClose }) => {
  const icons = {
    success: CheckCircle,
    warning: AlertTriangle,
    error: AlertCircle,
  };

  const colors = {
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
  };

  const Icon = icons[type] || CheckCircle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      className={`fixed bottom-4 right-4 z-50 px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 ${colors[type]} text-white`}
    >
      <Icon size={20} />
      <span className="font-medium">{message}</span>
      <button 
        onClick={onClose} 
        className="ml-4 p-1 hover:bg-white/20 rounded-lg transition-colors"
      >
        <X size={18} />
      </button>
    </motion.div>
  );
};

export default Toast;