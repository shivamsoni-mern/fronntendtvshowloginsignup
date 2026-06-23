export interface TVShow {
  id: number;
  name: string;
  language: string;
  image?: {
    medium: string;
    original: string;
  };
  summary?: string;
  rating?: {
    average: number;
  };
  network?: {
    name: string;
  };
}

export interface Episode {
  id: number;
  name: string;
  number: number;
  season: number;
  summary?: string;
}

export interface SearchResult {
  score: number;
  show: TVShow;
}
