export interface DashboardStats {
  totalGames: number;
  totalPlayers: number;
  totalRevenue: number;
  averageRating: number;
  activeUsers: number;
  newUsersToday: number;
  topPerformingGame: string;
  trendingGenre: string;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
  fill?: boolean;
}

export interface TimeSeriesData {
  timestamp: Date;
  value: number;
  label?: string;
}

export interface RealTimeMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number; // percentage change
  trend: 'up' | 'down' | 'stable';
  lastUpdated: Date;
}

export interface FilterOptions {
  dateRange: {
    start: Date;
    end: Date;
  };
  genres: string[];
  platforms: string[];
  priceRange: {
    min: number;
    max: number;
  };
}
