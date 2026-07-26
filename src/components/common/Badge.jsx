import React from 'react';
import { useFinance } from '../../context/FinanceContext';

export const Badge = ({ children, variant = 'default', className = '', size = 'md' }) => {
  const { theme } = useFinance();
  const isDark = theme === 'dark';
  const baseStyles = 'inline-flex items-center gap-1.5 font-medium rounded-full border transition-colors';

  const variants = {
    default: isDark ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-paper-200 text-ink-muted border-paper-300',
    sage: isDark ? 'bg-emerald-950/70 text-emerald-300 border-emerald-800/80' : 'bg-sage-50 text-sage-700 border-sage-200',
    peach: isDark ? 'bg-rose-950/70 text-rose-300 border-rose-800/80' : 'bg-peach-50 text-peach-500 border-peach-200',
    sky: isDark ? 'bg-sky-950/70 text-sky-300 border-sky-800/80' : 'bg-sky-50 text-sky-400 border-sky-200',
    lavender: isDark ? 'bg-violet-950/70 text-violet-300 border-violet-800/80' : 'bg-lavender-50 text-lavender-400 border-lavender-200',
    mint: isDark ? 'bg-teal-950/70 text-teal-300 border-teal-800/80' : 'bg-mint-50 text-mint-400 border-mint-200',
    butter: isDark ? 'bg-amber-950/70 text-amber-300 border-amber-800/80' : 'bg-butter-50 text-butter-400 border-butter-200',
  };

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3.5 py-1.5'
  };

  return (
    <span className={`${baseStyles} ${variants[variant] || variants.default} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};
