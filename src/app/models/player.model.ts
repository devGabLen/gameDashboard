export interface Player {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  joinDate: Date;
  totalPlayTime: number;
  gamesPlayed: number;
  gamesCompleted: number;
  favoriteGenre: string;
  level: number;
  achievements: Achievement[];
  preferences: PlayerPreferences;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconUrl: string;
  earnedDate: Date;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
}

export interface PlayerPreferences {
  favoriteGenres: string[];
  preferredPlatforms: string[];
  maxPrice: number;
  playStyle: 'Casual' | 'Competitive' | 'Hardcore';
  timeAvailable: number; // hours per week
}

export interface PlayerStats {
  playerId: string;
  totalPlayTime: number;
  gamesPlayed: number;
  gamesCompleted: number;
  averageSessionLength: number;
  completionRate: number;
  favoriteGame: string;
  mostPlayedGenre: string;
  lastActive: Date;
}
