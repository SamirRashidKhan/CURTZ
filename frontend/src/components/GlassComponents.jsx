import React from 'react';
import { clsx } from 'clsx';

export function GlassCard({ 
  children, 
  className, 
  hover = true,
  padding = 'default',
  ...props 
}) {
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    default: 'p-5',
    lg: 'p-6',
  };

  return (
    <div
      className={clsx(
        'glass-card rounded-xl border',
        hover && 'glass-card-hover',
        paddingClasses[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function GlassButton({ 
  children, 
  variant = 'primary',
  size = 'default',
  className,
  ...props 
}) {
  const variants = {
    primary: 'glass-btn-primary',
    secondary: 'glass-btn-secondary',
    ghost: 'glass-btn-ghost',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    default: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={clsx(
        'glass-btn',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function GlassPanel({ children, className, ...props }) {
  return (
    <div
      className={clsx('glass-panel rounded-2xl border', className)}
      {...props}
    >
      {children}
    </div>
  );
}
