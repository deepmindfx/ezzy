import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { clsx } from 'clsx';
import type { InputProps } from '../../types';

const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder,
  label,
  error,
  disabled = false,
  value,
  onChange,
  className,
  required = false,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [, setIsFocused] = useState(false);

  const inputType = type === 'password' && showPassword ? 'text' : type;

  const inputClasses = clsx(
    'flex h-10 w-full rounded-md border bg-[#FAFAFA] px-3 py-2 text-sm text-gray-900 font-semibold transition-colors',
    'placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-offset-0',
    'disabled:cursor-not-allowed disabled:opacity-50',
    {
      'border-[#E2E8F0] focus:border-[#5FAE45] focus:ring-[#5FAE45]': !error,
      'border-red-500 focus:border-red-600 focus:ring-red-500': error,
    },
    className
  );

  const labelClasses = clsx(
    'block text-sm font-medium text-gray-700 mb-1',
    {
      'text-red-600': error,
    }
  );

  return (
    <div className="space-y-1">
      {label && (
        <label className={labelClasses}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type={inputType}
          className={inputClasses}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          required={required}
          {...props}
        />
        {type === 'password' && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-600" />
            ) : (
              <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
