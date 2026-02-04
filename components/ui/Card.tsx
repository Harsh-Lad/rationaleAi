import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'highlighted' | 'input';
  className?: string;
  onClick?: () => void;
}

export function Card({
  children,
  variant = 'default',
  className,
  onClick,
}: CardProps) {
  const variants = {
    default: 'bg-white rounded-3xl shadow-soft p-6 transition-all duration-300 hover:shadow-card',
    highlighted: 'bg-gradient-to-br from-primary-50 via-purple-50 to-secondary-50 rounded-3xl shadow-card p-6 border-2 border-primary-200 transition-all duration-300 hover:shadow-glow hover:scale-[1.02]',
    input: 'bg-white rounded-2xl shadow-soft p-4 border-2 border-dashed border-gray-300 hover:border-primary-400 hover:bg-primary-50/30 transition-all duration-300 cursor-pointer hover:shadow-card',
  };

  return (
    <div
      className={clsx(variants[variant], className, onClick && 'cursor-pointer')}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
