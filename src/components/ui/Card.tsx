import React from 'react';
import { clsx } from 'clsx';
import type { CardProps } from '../../types';

const Card: React.FC<CardProps> = ({
  children,
  className,
  padding = 'md',
  shadow = true,
  ...props
}) => {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const cardClasses = clsx(
    'rounded-lg border border-gray-200 bg-white',
    {
      'shadow-card': shadow,
      'hover:shadow-card-hover transition-shadow': shadow,
    },
    paddingClasses[padding],
    className
  );

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

export default Card;
