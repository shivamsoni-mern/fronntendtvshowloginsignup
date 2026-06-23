"use client";
import React from "react";
import Link from "next/link";
import { TVShow } from "@/types/tvShowType";
import { ImageWithFallback } from "./ImageWithFallback";
import { cn } from "@/lib/utils";

interface ShowCardProps {
  show: TVShow;
  className?: string;
}

const ShowCard: React.FC<ShowCardProps> = ({ show, className }) => {
  return (
    <Link href={`/show/${show.id}`} className="block group">
      <div
        className={cn(
          "bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-all duration-300",
          "group-hover:shadow-orange-500/20 group-hover:shadow-2xl group-hover:-translate-y-1",
          "border border-gray-700/50 group-hover:border-orange-500/50",
          className
        )}
      >
        {/* Poster */}
        <div className="relative aspect-[2/3] w-full bg-gray-900 overflow-hidden">
          <ImageWithFallback
            src={show.image?.medium}
            alt={show.name}
            width={210}
            height={295}
            fill
            className="transition-transform duration-500 group-hover:scale-105"
          />
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60" />
        </div>

        {/* Info */}
        <div className="p-3">
          <h3
            className="text-white font-semibold text-sm leading-tight line-clamp-2 group-hover:text-orange-400 transition-colors duration-200"
            title={show.name}
          >
            {show.name}
          </h3>
          {show.language && (
            <span className="inline-block mt-1.5 text-xs text-gray-400 bg-gray-700/60 rounded-full px-2 py-0.5">
              {show.language}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export { ShowCard };