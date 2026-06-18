import React from 'react';

const CARD_HEIGHTS = [
  'h-64',
  'h-72',
  'h-56',
  'h-64',
  'h-80',
  'h-72',
];

export function DashboardSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-6 md:grid-cols-2"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      {CARD_HEIGHTS.map((height, index) => (
        <div
          key={index}
          className={`${height} animate-pulse rounded-card bg-neutral-200`}
        >
          <div className="p-6">
            <div className="mb-4 h-5 w-1/3 rounded bg-neutral-300" />
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-neutral-300" />
              <div className="h-4 w-5/6 rounded bg-neutral-300" />
              <div className="h-4 w-2/3 rounded bg-neutral-300" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
