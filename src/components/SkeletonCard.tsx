import React from 'react';

const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-[#262626] rounded-2xl shadow-lg overflow-hidden border border-[#2F2F2F] animate-pulse">
      <div className="w-full h-48 bg-[#2F2F2F]"></div>
      <div className="p-6">
        <div className="h-6 bg-[#2F2F2F] rounded w-3/4 mb-3"></div>
        <div className="h-4 bg-[#2F2F2F] rounded w-full mb-2"></div>
        <div className="h-4 bg-[#2F2F2F] rounded w-5/6 mb-4"></div>
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center">
            <div className="rounded-full bg-[#2F2F2F] w-8 h-8 mr-2"></div>
            <div className="h-4 bg-[#2F2F2F] rounded w-20"></div>
          </div>
          <div className="h-4 bg-[#2F2F2F] rounded w-16"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
