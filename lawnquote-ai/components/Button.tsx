"use client";

import { forwardRef } from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

const variantClass = {
  primary:
    'bg-lime-500 text-white hover:bg-lime-600 focus-visible:ring-lime-500',
  secondary:
    'bg-white text-gray-900 ring-1 ring-gray-200 hover:ring-gray-300 focus-visible:ring-gray-400',
  ghost: 'bg-transparent text-gray-700 hover:text-gray-900 focus-visible:ring-lime-500',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', ...props }, ref) => (
    <button
      ref={ref}
      className={`inline-flex h-11 items-center justify-center rounded-md px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${variantClass[variant]} ${className}`}
      {...props}
    />
  ),
);

Button.displayName = 'Button';
