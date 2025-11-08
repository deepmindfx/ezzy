import React from 'react';
import { clsx } from 'clsx';

interface ResponsiveCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: boolean;
  hover?: boolean;
}

export default function ResponsiveCard({ 
  children, 
  className = '', 
  padding = 'md', 
  shadow = true,
  hover = false 
}: ResponsiveCardProps) {
  const paddingClasses = {
    sm: 'p-3 sm:p-4',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8'
  };

  return (
    <div
      className={clsx(
        'bg-white rounded-lg border border-gray-100',
        paddingClasses[padding],
        shadow && 'shadow-sm',
        hover && 'hover:shadow-md transition-shadow duration-200',
        className
      )}
    >
      {children}
    </div>
  );
}
