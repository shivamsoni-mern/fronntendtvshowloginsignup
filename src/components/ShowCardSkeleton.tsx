import React from "react";
import { cn } from "@/lib/utils";

interface ShowCardSkeletonProps {
  className?: string;
}

const ShowCardSkeleton: React.FC<ShowCardSkeletonProps> = ({ className }) => {
  return (
    <div
      className={cn(
        "bg-gray-800 rounded-xl overflow-hidden border border-gray-700/50",
        className
      )}
    >
      {/* Poster skeleton */}
      <div className="aspect-[2/3] w-full bg-gray-700 animate-pulse" />
      {/* Info skeleton */}
      <div className="p-3 space-y-2">
        <div className="h-4 bg-gray-700 rounded animate-pulse w-4/5" />
        <div className="h-3 bg-gray-700 rounded animate-pulse w-2/5" />
      </div>
    </div>
  );
};

const ShowGridSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5">
      {Array.from({ length: 18 }).map((_, i) => (
        <ShowCardSkeleton key={i} />
      ))}
    </div>
  );
};

export { ShowCardSkeleton, ShowGridSkeleton };