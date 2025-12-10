import React from 'react';

interface SkeletonCardProps {
  lines?: number;
  showAvatar?: boolean;
  className?: string;
}

const SkeletonCard: React.FC<SkeletonCardProps> = ({ 
  lines = 3, 
  showAvatar = true,
  className = ''
}) => {
  return (
    <div className={`bg-white rounded-xl shadow-md border border-secondary-200 p-6 ${className}`}>
      <div className="animate-pulse space-y-4">
        {showAvatar && (
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-secondary-200 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-secondary-200 rounded w-3/4"></div>
              <div className="h-3 bg-secondary-200 rounded w-1/2"></div>
            </div>
          </div>
        )}
        
        <div className="space-y-2">
          {Array.from({ length: lines }).map((_, index) => (
            <div 
              key={index}
              className={`h-3 bg-secondary-200 rounded ${
                index === 0 ? 'w-full' : 
                index === 1 ? 'w-5/6' : 
                'w-4/6'
              }`}
            ></div>
          ))}
        </div>
        
        <div className="flex space-x-2 pt-4">
          <div className="h-8 bg-secondary-200 rounded flex-1"></div>
          <div className="h-8 bg-secondary-200 rounded flex-1"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
