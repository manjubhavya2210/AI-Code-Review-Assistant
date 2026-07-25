import React from 'react';

const SkeletonLoader = ({ height = 'h-6', width = 'w-full', className = '' }) => {
  return (
    <div
      className={`animate-pulse bg-brand-border/40 rounded-lg ${height} ${width} ${className}`}
    />
  );
};

export default SkeletonLoader;
