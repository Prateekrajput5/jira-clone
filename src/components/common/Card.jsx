import { cn } from '../../utils/helpers';

const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <div
      className={cn(
        'bg-white dark:bg-dark-800',
        'rounded-lg p-6',
        'border border-dark-200 dark:border-dark-700',
        'shadow-md',
        hover && 'hover:shadow-lg transition-shadow duration-200 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
