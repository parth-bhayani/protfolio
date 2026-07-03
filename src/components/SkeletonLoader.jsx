import React from 'react';

export const SkeletonLoader = ({ type = 'card', count = 3 }) => {
  const renderSkeleton = (key) => {
    if (type === 'card') {
      return (
        <div key={key} className="glassmorphism rounded-2xl p-6 border border-gray-800 animate-pulse">
          <div className="w-full h-48 bg-gray-800/80 rounded-xl mb-4" />
          <div className="h-6 bg-gray-800/80 rounded w-2/3 mb-2" />
          <div className="h-4 bg-gray-800/80 rounded w-full mb-2" />
          <div className="h-4 bg-gray-800/80 rounded w-5/6 mb-4" />
          <div className="flex space-x-2">
            <div className="h-8 bg-gray-800/80 rounded w-16" />
            <div className="h-8 bg-gray-800/80 rounded w-16" />
          </div>
        </div>
      );
    }

    if (type === 'list') {
      return (
        <div key={key} className="flex space-x-4 items-center p-4 glassmorphism border border-gray-800/50 rounded-xl animate-pulse">
          <div className="w-12 h-12 bg-gray-800 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-800 rounded w-1/4" />
            <div className="h-3 bg-gray-800 rounded w-1/2" />
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className={type === 'card' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full' : 'space-y-4 w-full'}>
      {Array.from({ length: count }).map((_, index) => renderSkeleton(index))}
    </div>
  );
};
