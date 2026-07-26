import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

export const Drawer = ({ isOpen, onClose, title, children }) => {
  const { theme } = useFinance();
  const isDark = theme === 'dark';
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/20 backdrop-blur-sm"
          />
          <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`w-screen max-w-md border-l p-6 overflow-y-auto flex flex-col justify-between ${isDark ? 'bg-slate-900 border-slate-800 shadow-[0_30px_90px_-30px_rgba(2,8,23,0.95)]' : 'bg-white border-paper-300 shadow-2xl'}`}
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-paper-200">
                  <h2 className="text-xl font-bold text-ink">{title}</h2>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-xl text-ink-muted hover:text-ink hover:bg-paper-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {children}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
