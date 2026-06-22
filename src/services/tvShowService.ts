import axios from "axios";
import { TVShow, SearchResult, Episode } from "@/lib/types";

const TVMAZE_API_BASE_URL = process.env.NEXT_PUBLIC_TVMAZE_API_URL || "https://api.tvmaze.com";

const tvMazeClient = axios.create({
  baseURL: TVMAZE_API_BASE_URL,
});

export const getDefaultShows = async (searchTerm: string = "girls"): Promise<SearchResult[]> => {
  try {
    const response = await tvMazeClient.get("/search/shows", {
      params: { q: searchTerm },
    });
    return response.data || [];
  } catch (error) {
    console.error("Error fetching default shows:", error);
    return [];
  }
};

export const searchShows = async (query: string): Promise<SearchResult[]> => {
  if (!query.trim()) {
    return [];
  }

  try {
    const response = await tvMazeClient.get("/search/shows", {
      params: { q: query },
    });
    return response.data || [];
  } catch (error) {
    console.error("Error searching shows:", error);
    return [];
  }
};

export const getShowDetails = async (showId: number): Promise<TVShow | null> => {
  try {
    const response = await tvMazeClient.get(`/shows/${showId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching show details:", error);
    return null;
  }
};

export const getShowEpisodes = async (showId: number): Promise<Episode[]> => {
  try {
    const response = await tvMazeClient.get(`/shows/${showId}/episodes`);
    return response.data || [];
  } catch (error) {
    console.error("Error fetching episodes:", error);
    return [];
  }
};
