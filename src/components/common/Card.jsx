import React from 'react';
import { motion } from 'framer-motion';
import { useFinance } from '../../context/FinanceContext';

export const Card = ({ children, className = '', hover = true, onClick, padding = 'p-6' }) => {
  const { theme } = useFinance();
  const isDark = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hover ? { y: -3, transition: { duration: 0.2 } } : {}}
      onClick={onClick}
      className={`rounded-[28px] border backdrop-blur-sm transition-all duration-300 ${isDark ? 'border-slate-800 bg-slate-900/90 text-slate-100 shadow-[0_22px_45px_-20px_rgba(2,8,23,0.9)]' : 'border-paper-300 bg-white text-ink shadow-soft-sm hover:shadow-soft-md'} ${padding} ${className}`}
    >
      {children}
    </motion.div>
  );
};
