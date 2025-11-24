import React from 'react';
import { clsx } from 'clsx';

export function Input({ label, error, className, ...props }) {
  return (
    <div className={clsx('flex flex-col gap-1', className)}>
      {label && <label className="text-sm font-medium text-slate-700">{label}</label>}
      <input
        className="px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-piblo-blue/20 focus:border-piblo-blue transition-all disabled:bg-slate-50 disabled:text-slate-500"
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}