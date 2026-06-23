import axios from "axios";
import config from "@/utils/config";
import { TVShow, SearchResult, Episode } from "@/types/tvShowType";

const tvMazeClient = axios.create({
  baseURL: config.TVMAZE_API_URL,
});

export const getAllShows = async (): Promise<TVShow[]> => {
  try {
    const response = await tvMazeClient.get("/shows");
    return response.data || [];
  } catch (error) {
    console.error("Error fetching all shows:", error);
    return [];
  }
};

export const searchShows = async (query: string): Promise<SearchResult[]> => {
  if (!query.trim()) return [];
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
