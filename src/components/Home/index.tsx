"use client";
import React, { useState, useEffect, useCallback } from "react";
import { TVShow, SearchResult } from "@/types/tvShowType";
import {  searchShows } from "@/services/tvShowService";
import { ShowCard } from "@/components/ShowCard";
import { ShowGridSkeleton } from "@/components/ShowCardSkeleton";
import { Input } from "@/components/ui/Input";
import { useDebounce } from "@/hooks/useDebounce";

type ViewMode = "listing" | "search";
interface Props{
  response:any
}

export const HomePage: React.FC<Props>=({response})=> {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("listing");
  const [isLoadingListing, setIsLoadingListing] = useState(false);
  const [isLoadingSearch, setIsLoadingSearch] = useState(false);
  const [listingError, setListingError] = useState<string | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(searchQuery, 400);


  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setViewMode("listing");
      setSearchResults([]);
      setSearchError(null);
      return;
    }

    const runSearch = async () => {
      setViewMode("search");
      setIsLoadingSearch(true);
      setSearchError(null);
      try {
        const results = await searchShows(debouncedQuery);
        setSearchResults(results);
      } catch {
        setSearchError("Search failed. Please try again.");
        setSearchResults([]);
      } finally {
        setIsLoadingSearch(false);
      }
    };

    runSearch();
  }, [debouncedQuery]);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
    },
    []
  );

  const isLoading =
    viewMode === "listing" ? isLoadingListing : isLoadingSearch;
  const error = viewMode === "listing" ? listingError : searchError;

  const showsToDisplay: TVShow[] =
    viewMode === "search"
      ? searchResults.map((r) => r.show)
      : response;

  return (
    <div>

      <div className="mb-8">
        <div className="relative max-w-xl">
          <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <Input
            type="text"
            placeholder="Search TV shows..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="pl-10 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:ring-orange-500 focus:border-orange-500 rounded-xl h-11"
          />
          {isLoadingSearch && (
            <div className="absolute inset-y-0 right-3.5 flex items-center">
              <div className="w-4 h-4 border-2 border-gray-500 border-t-orange-500 rounded-full animate-spin" />
            </div>
          )}
        </div>
      </div>


      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-xl font-bold text-white">
          {viewMode === "search"
            ? `Search results for "${debouncedQuery}"`
            : "Popular Shows"}
        </h2>
        {!isLoading && !error && (
          <span className="text-sm text-gray-400">
            ({showsToDisplay.length} shows)
          </span>
        )}
      </div>

      {/* Loading State */}
      {isLoading && <ShowGridSkeleton />}

      {/* Error State */}
      {!isLoading && error && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-5xl mb-4">⚠️</div>
          <p className="text-gray-300 text-lg mb-2">Something went wrong</p>
          <p className="text-gray-500 text-sm">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && showsToDisplay.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-white text-xl font-semibold mb-2">
            No TV shows found
          </p>
          <p className="text-gray-400 text-sm max-w-sm">
            No TV shows found matching your search. Try another title!
          </p>
        </div>
      )}

      {/* Shows Grid */}
      {!isLoading && !error && showsToDisplay.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5">
          {response?.map((show:any) => (
            <ShowCard key={show.id} show={show} />
          ))}
        </div>
      )}
    </div>
  );
}