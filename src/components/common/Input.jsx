import { cn } from '../../utils/helpers';

const Input = ({ 
  label, 
  error, 
  className = '',
  ...props 
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-dark-700 dark:text-dark-200 mb-2">
          {label}
        </label>
      )}
      <input
        className={cn(
          'w-full px-4 py-2 border border-dark-200 dark:border-dark-700',
          'bg-white dark:bg-dark-800',
          'text-dark-900 dark:text-dark-50',
          'placeholder-dark-400 dark:placeholder-dark-500',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
          'rounded-lg transition-all duration-200',
          error && 'border-red-500 focus:ring-red-500',
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
};

export default Input;
