import React from 'react';
import { Check, X, AlertTriangle, Info } from 'lucide-react';
import { clsx } from 'clsx';
import Button from './Button';
import type { StatusIndicatorProps } from '../../types';

const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  text,
  actionButton,
}) => {
  const statusConfig = {
    success: {
      icon: Check,
      iconClasses: 'text-white bg-green-500',
      textClasses: 'text-green-600',
    },
    error: {
      icon: X,
      iconClasses: 'text-white bg-red-500',
      textClasses: 'text-red-600',
    },
    warning: {
      icon: AlertTriangle,
      iconClasses: 'text-white bg-yellow-500',
      textClasses: 'text-yellow-600',
    },
    info: {
      icon: Info,
      iconClasses: 'text-white bg-blue-500',
      textClasses: 'text-blue-600',
    },
  };

  const config = statusConfig[status];
  const IconComponent = config.icon;

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className={clsx('rounded-full p-1', config.iconClasses)}>
          <IconComponent className="h-4 w-4" />
        </div>
        <span className={clsx('text-sm font-medium', config.textClasses)}>
          {text}
        </span>
      </div>
      {actionButton && (
        <Button
          variant="ghost"
          size="sm"
          onClick={actionButton.onClick}
          className="ml-4"
        >
          {actionButton.text}
        </Button>
      )}
    </div>
  );
};

export default StatusIndicator;
