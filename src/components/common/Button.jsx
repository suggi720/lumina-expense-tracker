import React from 'react';
import { motion } from 'framer-motion';
import { useFinance } from '../../context/FinanceContext';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  ...props
}) => {
  const { theme } = useFinance();
  const isDark = theme === 'dark';
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-2xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]';

  const variants = {
    primary: isDark ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-[0_12px_30px_-12px_rgba(16,185,129,0.55)]' : 'bg-sage-500 hover:bg-sage-600 text-white shadow-soft-sm hover:shadow-soft-md',
    secondary: isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700' : 'bg-paper-200 hover:bg-paper-300 text-ink hover:text-ink-light',
    sageSoft: isDark ? 'bg-emerald-950/70 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-800/80' : 'bg-sage-50 hover:bg-sage-100 text-sage-700 border border-sage-200',
    peachSoft: isDark ? 'bg-rose-950/70 hover:bg-rose-900/80 text-rose-300 border border-rose-800/80' : 'bg-peach-50 hover:bg-peach-100 text-peach-500 border border-peach-200',
    outline: isDark ? 'border border-slate-700 hover:border-slate-600 bg-slate-900/70 text-slate-100 hover:bg-slate-800' : 'border border-paper-300 hover:border-paper-400 bg-white text-ink hover:bg-paper-50',
    ghost: isDark ? 'hover:bg-slate-800 text-slate-300 hover:text-slate-100' : 'hover:bg-paper-200 text-ink-muted hover:text-ink',
    danger: isDark ? 'bg-rose-500 hover:bg-rose-400 text-slate-950 shadow-[0_12px_30px_-12px_rgba(244,63,94,0.45)]' : 'bg-peach-500 hover:bg-peach-600 text-white shadow-soft-sm'
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5 rounded-3xl'
  };

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />}
    </motion.button>
  );
};
