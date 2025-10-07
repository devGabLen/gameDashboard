export interface Game {
  id: string;
  title: string;
  genre: string;
  platform: string[];
  releaseDate: Date;
  rating: number;
  price: number;
  description: string;
  imageUrl: string;
  developer: string;
  publisher: string;
  tags: string[];
  playTime: number; // in hours
  completionRate: number; // percentage
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
}

export interface GameStats {
  gameId: string;
  totalPlayers: number;
  averagePlayTime: number;
  completionRate: number;
  rating: number;
  sales: number;
  revenue: number;
  downloads: number;
  lastUpdated: Date;
}

export interface GameRecommendation {
  gameId: string;
  score: number;
  reason: string;
  basedOn: string[];
}
