import React from 'react';

export const Skeleton = ({ className = '', variant = 'rectangular' }) => {
  const rounded = variant === 'circular' ? 'rounded-full' : 'rounded-2xl';
  return <div className={`shimmer-bg ${rounded} ${className}`} />;
};
