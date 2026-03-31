const Skeleton = ({ lines = 3, className = '' }) => {
  return (
    <div className={className}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 bg-gradient-to-r from-dark-200 via-dark-100 to-dark-200 dark:from-dark-700 dark:via-dark-600 dark:to-dark-700 rounded-lg mb-3 last:mb-0 animate-pulse"
          style={{
            width: `${90 + Math.random() * 10}%`,
          }}
        />
      ))}
    </div>
  );
};

export const SkeletonCard = () => (
  <div className="bg-white dark:bg-dark-800 rounded-lg p-6 border border-dark-200 dark:border-dark-700">
    <Skeleton lines={2} />
    <div className="mt-4 flex gap-2">
      <div className="h-6 bg-dark-200 dark:bg-dark-700 rounded-full flex-1 animate-pulse" />
      <div className="h-6 bg-dark-200 dark:bg-dark-700 rounded-full flex-1 animate-pulse" />
    </div>
  </div>
);

export const SkeletonBoard = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {Array.from({ length: 3 }).map((_, i) => (
      <div key={i}>
        <div className="h-8 bg-dark-200 dark:bg-dark-700 rounded mb-4 animate-pulse" />
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, j) => (
            <SkeletonCard key={j} />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default Skeleton;
