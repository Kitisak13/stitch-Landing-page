import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseClasses = 'px-6 py-3 font-semibold transition-all duration-300 rounded-xl leading-none flex items-center justify-center';
  
  // Ambient shadow hover rule from spec: 40px blur, 6% opacity black/on_surface.
  const primaryClasses = 'bg-gradient-to-br from-primary to-primary-container text-white hover:shadow-[0_4px_40px_rgba(25,28,29,0.06)]';
  const secondaryClasses = 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest';
  
  const variantClasses = variant === 'primary' ? primaryClasses : secondaryClasses;

  return (
    <button className={`${baseClasses} ${variantClasses} ${className}`} {...props}>
      {children}
    </button>
  );
}
