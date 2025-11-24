import React from 'react';

export function Spinner({ size = 'sm', className = '' }) {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div
        className={`${sizeClasses[size]} border-4 border-slate-200 border-t-piblo-blue rounded-full animate-spin`}
      />
    </div>
  );
}