import React from 'react';
import { clsx } from 'clsx';

interface StatusCardProps {
  title: string;
  status: 'success' | 'warning' | 'error' | 'info';
  statusText: string;
  icon: React.ReactNode;
  actionButton?: {
    text: string;
    onClick: () => void;
    disabled?: boolean;
  };
  className?: string;
}

export default function StatusCard({ 
  title, 
  status, 
  statusText, 
  icon, 
  actionButton,
  className = '' 
}: StatusCardProps) {
  const statusConfig = {
    success: {
      bg: 'bg-green-500',
      text: 'text-green-600',
      button: 'bg-gray-100 text-gray-400 cursor-not-allowed'
    },
    warning: {
      bg: 'bg-yellow-500',
      text: 'text-yellow-600',
      button: 'bg-yellow-500 text-white hover:bg-yellow-600'
    },
    error: {
      bg: 'bg-red-500',
      text: 'text-red-600',
      button: 'bg-red-500 text-white hover:bg-red-600'
    },
    info: {
      bg: 'bg-blue-500',
      text: 'text-blue-600',
      button: 'bg-blue-500 text-white hover:bg-blue-600'
    }
  };

  const config = statusConfig[status];

  return (
    <div className={clsx(
      'bg-gray-50 rounded-lg p-4 h-32 flex flex-col justify-between',
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            {icon}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{title}</p>
            <p className={clsx('text-xs font-bold mt-1', config.text)}>{statusText}</p>
          </div>
        </div>
        <div className={clsx('w-8 h-8 rounded-full flex items-center justify-center', config.bg)}>
          {status === 'success' && (
            <svg className="w-5 h-5 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
          {status === 'error' && (
            <svg className="w-5 h-5 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          )}
        </div>
      </div>
      <hr className="border-gray-200 my-3" />
      {actionButton && (
        <button
          onClick={actionButton.onClick}
          disabled={actionButton.disabled}
          className={clsx(
            'w-24 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
            actionButton.disabled ? config.button : config.button
          )}
        >
          {actionButton.text}
        </button>
      )}
    </div>
  );
}
