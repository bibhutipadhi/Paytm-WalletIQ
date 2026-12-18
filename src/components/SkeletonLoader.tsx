import React from 'react';

interface SkeletonLoaderProps {
  className?: string;
  circles?: number;
  lines?: number;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  className = '',
  circles = 0,
  lines = 0
}) => {
  const skeletonClasses = `animate-pulse bg-slate-300 dark:bg-slate-700 rounded`;

  return (
    <div className={className}>
      {Array.from({ length: circles }).map((_, i) => (
        <div
          key={`circle-${i}`}
          className="w-8 h-8 rounded-full bg-slate-300 dark:bg-slate-700 animate-pulse mb-2"
        />
      ))}
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={`line-${i}`}
          className="h-4 bg-slate-300 dark:bg-slate-700 rounded mb-2"
          style={{ width: `${80 - (i * 5)}%` }}
        />
      ))}
    </div>
  );
};

export const WalletCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 rounded-2xl bg-slate-300" />
        <div>
          <div className="h-4 w-24 bg-slate-300 rounded mb-1.5" />
          <div className="h-3 w-16 bg-slate-300 rounded" />
        </div>
      </div>
      <div className="h-4 w-12 bg-slate-300 rounded" />
    </div>
    <div className="space-y-3">
      <div className="h-3 w-full bg-slate-300 rounded" />
      <div className="h-3 w-5/6 bg-slate-300 rounded" />
    </div>
  </div>
);

export const TransactionItemSkeleton: React.FC = () => (
  <div className="p-4 border-b border-slate-200 animate-pulse">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-slate-300" />
        <div className="space-y-1.5">
          <div className="h-4 w-32 bg-slate-300 rounded" />
          <div className="h-3 w-24 bg-slate-300 rounded" />
        </div>
      </div>
      <div className="h-4 w-12 bg-slate-300 rounded" />
    </div>
  </div>
);

export const ChatMessageSkeleton: React.FC = () => (
  <div className="flex items-start space-x-3 mb-4">
    <div className="w-8 h-8 rounded-xl bg-slate-600" />
    <div className="flex-1 space-y-1.5">
      <div className="h-3 w-16 bg-slate-600 rounded" />
      <div className="space-y-1">
        <div className="h-3 w-full max-w-[80%] bg-slate-600 rounded" />
        <div className="h-3 w-11/12 bg-slate-600 rounded" />
      </div>
    </div>
  </div>
);