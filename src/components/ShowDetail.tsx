import React from "react";
import { TVShow, Episode } from "@/types/tvShowType";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { BackButton } from "./BackButton";

interface ShowDetailsProps {
  show: TVShow;
  episodes: Episode[];
}

interface SeasonAccordionProps {
  season: number;
  episodes: Episode[];
}

const SeasonAccordion: React.FC<SeasonAccordionProps> = ({
  season,
  episodes,
}) => {
  return (
    <details className="border border-gray-700 rounded-xl overflow-hidden mb-3 group">
      {/* Season Header */}
      <summary className="flex items-center justify-between px-5 py-4 bg-gray-800 hover:bg-gray-750 transition-colors duration-200 text-left cursor-pointer">
        <span className="font-semibold text-white group-hover:text-orange-400 transition-colors">
          Season {season}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 bg-gray-700 rounded-full px-2 py-0.5">
            {episodes.length} {episodes.length === 1 ? "episode" : "episodes"}
          </span>
          <svg
            className="w-4 h-4 text-gray-400 transition-transform duration-300 group-open:rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </summary>

      {/* Episodes List */}
      <div className="divide-y divide-gray-700/50">
        {episodes.map((ep) => (
          <div
            key={ep.id}
            className="flex items-center gap-3 px-5 py-3 bg-gray-900/60 hover:bg-gray-800/60 transition-colors"
          >
            <span className="shrink-0 text-xs font-mono text-orange-400 bg-orange-500/10 rounded px-1.5 py-0.5 w-8 text-center">
              {ep.number}
            </span>
            <span className="text-sm text-gray-200 leading-snug">
              {ep.name}
            </span>
          </div>
        ))}
      </div>
    </details>
  );
};

const RatingBadge: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex items-center gap-1.5">
    <svg
      className="w-4 h-4 text-yellow-400 fill-yellow-400"
      viewBox="0 0 24 24"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
    <span className="text-white font-bold text-sm">{rating.toFixed(1)}</span>
    <span className="text-gray-400 text-xs">/ 10</span>
  </div>
);

export default function ShowDetails({ show, episodes }: ShowDetailsProps) {
  // Group episodes by season
  const episodesBySeason = episodes.reduce<Record<number, Episode[]>>(
    (acc, ep) => {
      if (!acc[ep.season]) acc[ep.season] = [];
      acc[ep.season].push(ep);
      return acc;
    },
    {}
  );

  const seasons = Object.keys(episodesBySeason)
    .map(Number)
    .sort((a, b) => a - b);

  return (
    <div>
      {/* Back button */}
      <BackButton />

      {/* Show Info */}
      <div className="flex flex-col md:flex-row gap-8 mb-10">
        {/* Poster */}
        <div className="w-full md:w-56 lg:w-64 shrink-0">
          <div className="relative aspect-2/3 rounded-xl overflow-hidden bg-gray-800 shadow-2xl shadow-black/50 border border-gray-700/50">
            <ImageWithFallback
              src={show.image?.original || show.image?.medium}
              alt={show.name}
              width={256}
              height={360}
              fill
              className="rounded-xl"
            />
          </div>
        </div>

        {/* Meta */}
        <div className="flex-1">
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight">
            {show.name}
          </h1>

          <div className="flex flex-wrap gap-3 mb-4">
            {show.rating?.average && (
              <RatingBadge rating={show.rating.average} />
            )}
            {show.language && (
              <span className="text-xs text-gray-300 bg-gray-700 rounded-full px-3 py-1">
                {show.language}
              </span>
            )}
            {show.network?.name && (
              <span className="text-xs text-gray-300 bg-gray-700 rounded-full px-3 py-1">
                📡 {show.network.name}
              </span>
            )}
          </div>

          {show.summary && (
            <div className="mt-3">
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Summary
              </h2>
              <div
                className="text-gray-300 text-sm leading-relaxed prose prose-sm prose-invert max-w-none [&_p]:mb-2 [&_b]:text-white [&_em]:text-gray-200"
                dangerouslySetInnerHTML={{ __html: show.summary }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Episode Guide */}
      <div className="mt-6">
        <h2 className="text-xl font-bold text-white mb-5">
          Episode Guide
          {episodes.length > 0 && (
            <span className="ml-2 text-sm font-normal text-gray-400">
              ({episodes.length} episodes across {seasons.length} season
              {seasons.length !== 1 ? "s" : ""})
            </span>
          )}
        </h2>

        {episodes.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No episodes found for this show.
          </div>
        ) : (
          seasons.map((season) => (
            <SeasonAccordion
              key={season}
              season={season}
              episodes={episodesBySeason[season]}
            />
          ))
        )}
      </div>
    </div>
  );
}