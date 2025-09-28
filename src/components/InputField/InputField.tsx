import React, { useState, useId, forwardRef } from 'react';
import { Eye, EyeOff, X, Loader2 } from 'lucide-react';
import { InputFieldProps } from '../../types';

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      value = '',
      onChange,
      label,
      placeholder,
      helperText,
      errorMessage,
      disabled = false,
      invalid = false,
      loading = false,
      variant = 'outlined',
      size = 'md',
      type = 'text',
      showClear = true,
      showPasswordToggle = false,
      className = '',
      id,
      name,
      required = false,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [focused, setFocused] = useState(false);
    const generatedId = useId();
    const inputId = id || generatedId;

    const actualType = type === 'password' && showPassword ? 'text' : type;
    const hasError = invalid || !!errorMessage;
    const hasValue = value.length > 0;
    const showClearButton = showClear && hasValue && !disabled && !loading;
    const showToggleButton = showPasswordToggle && type === 'password' && !loading;

    const handleClear = () => {
      if (onChange) {
        const event = {
          target: { value: '' },
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(event);
      }
    };

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    // Size-based classes
    const sizeClasses = {
      sm: {
        input: 'px-3 py-2 text-sm',
        label: 'text-sm',
        helper: 'text-xs',
        icon: 'w-4 h-4',
      },
      md: {
        input: 'px-4 py-3 text-base',
        label: 'text-sm',
        helper: 'text-sm',
        icon: 'w-5 h-5',
      },
      lg: {
        input: 'px-5 py-4 text-lg',
        label: 'text-base',
        helper: 'text-base',
        icon: 'w-6 h-6',
      },
    };

    const currentSize = sizeClasses[size];

    return (
      <div className={`relative w-full ${className}`}>
        {label && (
          <label
            htmlFor={inputId}
            className={`
              block mb-2 font-medium ${currentSize.label} transition-colors duration-200
              ${hasError ? 'text-red-600 dark:text-red-400' : focused ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'}
            `}
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            name={name}
            type={actualType}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled || loading}
            required={required}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`
              w-full rounded-lg transition-all duration-200 outline-none
              ${currentSize.input}
              ${hasError 
                ? 'border-2 border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-400' 
                : focused 
                  ? 'border-2 border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-blue-400 dark:focus:ring-blue-400' 
                  : 'border-2 border-gray-300 dark:border-gray-600'}
              bg-white dark:bg-gray-800
              text-gray-900 dark:text-gray-100
              placeholder-gray-400 dark:placeholder-gray-500
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
              ${(showClearButton || showToggleButton) ? 'pr-12' : ''}
            `}
            aria-invalid={hasError}
            aria-describedby={
              hasError ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
            }
            {...props}
          />

          {loading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <Loader2 className={`${currentSize.icon} text-gray-400 dark:text-gray-500 animate-spin`} />
            </div>
          )}

          {!loading && (showClearButton || showToggleButton) && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
              {showClearButton && (
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={disabled}
                  className={`
                    text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200 hover:scale-110 transform
                    ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
                  `}
                  aria-label="Clear input"
                >
                  <X className={currentSize.icon} />
                </button>
              )}
              
              {showToggleButton && (
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  disabled={disabled}
                  className={`
                    text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200 hover:scale-110 transform
                    ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
                  `}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className={currentSize.icon} />
                  ) : (
                    <Eye className={currentSize.icon} />
                  )}
                </button>
              )}
            </div>
          )}
        </div>

        {(hasError || helperText) && (
          <p
            id={hasError ? `${inputId}-error` : `${inputId}-helper`}
            className={`mt-2 ${currentSize.helper} transition-colors duration-200
              ${hasError ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}
            `}
            role={hasError ? 'alert' : undefined}
          >
            {hasError ? errorMessage : helperText}
          </p>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';
