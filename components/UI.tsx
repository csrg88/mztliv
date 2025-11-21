import React from 'react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'danger' }> = ({ 
  children, variant = 'primary', className = '', ...props 
}) => {
  const baseStyles = "px-4 py-2 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-secondary text-white hover:bg-blue-600",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    outline: "border-2 border-secondary text-secondary hover:bg-blue-50",
    danger: "bg-red-500 text-white hover:bg-red-600"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string }> = ({ label, className = '', ...props }) => (
  <div className="mb-3 w-full">
    {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <input 
      className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${className}`}
      {...props}
    />
  </div>
);

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string }> = ({ label, children, className = '', ...props }) => (
  <div className="mb-3 w-full">
    {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <select 
      className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${className}`}
      {...props}
    >
      {children}
    </select>
  </div>
);

export const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }> = ({ label, className = '', ...props }) => (
  <div className="mb-3 w-full">
    {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <textarea 
      className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${className}`}
      {...props}
    />
  </div>
);

export const StarRating: React.FC<{ rating: number; count?: number; size?: 'sm' | 'md' | 'lg', onRate?: (r: number) => void }> = ({ rating, count, size = 'sm', onRate }) => {
  const stars = [1, 2, 3, 4, 5];
  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-base',
    lg: 'text-xl'
  };

  return (
    <div className="flex items-center gap-1">
      {stars.map(star => (
        <i 
          key={star} 
          className={`fas fa-star ${sizeClasses[size]} ${star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'} ${onRate ? 'cursor-pointer hover:text-yellow-500' : ''}`}
          onClick={() => onRate && onRate(star)}
        ></i>
      ))}
      {count !== undefined && (
        <span className="text-gray-500 text-xs ml-1">({count})</span>
      )}
    </div>
  );
};