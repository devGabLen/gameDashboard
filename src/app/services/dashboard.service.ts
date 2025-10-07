import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, interval } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { DashboardStats, RealTimeMetric, ChartData, TimeSeriesData } from '../models/dashboard.model';
import { GameService } from './game.service';
import { PlayerService } from './player.service';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private dashboardStatsSubject = new BehaviorSubject<DashboardStats>(this.getInitialStats());
  private realTimeMetricsSubject = new BehaviorSubject<RealTimeMetric[]>([]);

  constructor(
    private gameService: GameService,
    private playerService: PlayerService
  ) {
    this.initializeRealTimeMetrics();
    this.startRealTimeUpdates();
  }

  getDashboardStats(): Observable<DashboardStats> {
    return this.dashboardStatsSubject.asObservable();
  }

  getRealTimeMetrics(): Observable<RealTimeMetric[]> {
    return this.realTimeMetricsSubject.asObservable();
  }

  getRevenueChartData(): Observable<ChartData> {
    return new Observable(observer => {
      // Mock revenue data over time
      const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      const data = [120000, 150000, 180000, 165000, 200000, 185000];
      
      const chartData: ChartData = {
        labels,
        datasets: [{
          label: 'Revenue ($)',
          data,
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 2,
          fill: true
        }]
      };
      
      observer.next(chartData);
    });
  }

  getPlayerActivityChartData(): Observable<ChartData> {
    return new Observable(observer => {
      // Mock player activity data
      const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const activeUsers = [1200, 1350, 1180, 1450, 1600, 1800, 1500];
      const newUsers = [45, 52, 38, 67, 89, 95, 78];
      
      const chartData: ChartData = {
        labels,
        datasets: [
          {
            label: 'Active Users',
            data: activeUsers,
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 2
          },
          {
            label: 'New Users',
            data: newUsers,
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 2
          }
        ]
      };
      
      observer.next(chartData);
    });
  }

  getGameGenreDistribution(): Observable<ChartData> {
    return new Observable(observer => {
      const labels = ['RPG', 'FPS', 'Strategy', 'Puzzle', 'Sports', 'Racing'];
      const data = [35, 25, 15, 12, 8, 5];
      
      const chartData: ChartData = {
        labels,
        datasets: [{
          label: 'Games by Genre (%)',
          data,
          backgroundColor: [
            'rgba(255, 99, 132, 0.8)',
            'rgba(54, 162, 235, 0.8)',
            'rgba(255, 205, 86, 0.8)',
            'rgba(75, 192, 192, 0.8)',
            'rgba(153, 102, 255, 0.8)',
            'rgba(255, 159, 64, 0.8)'
          ],
          borderWidth: 1
        }]
      };
      
      observer.next(chartData);
    });
  }

  getTimeSeriesData(): Observable<TimeSeriesData[]> {
    return new Observable(observer => {
      const now = new Date();
      const data: TimeSeriesData[] = [];
      
      for (let i = 23; i >= 0; i--) {
        const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
        const value = Math.floor(Math.random() * 1000) + 500;
        data.push({
          timestamp,
          value,
          label: `${timestamp.getHours()}:00`
        });
      }
      
      observer.next(data);
    });
  }

  private getInitialStats(): DashboardStats {
    return {
      totalGames: 156,
      totalPlayers: 125000,
      totalRevenue: 1850000,
      averageRating: 4.3,
      activeUsers: 8500,
      newUsersToday: 245,
      topPerformingGame: 'The Witcher 3',
      trendingGenre: 'RPG'
    };
  }

  private initializeRealTimeMetrics(): void {
    const metrics: RealTimeMetric[] = [
      {
        id: 'active-users',
        name: 'Active Users',
        value: 8500,
        unit: 'users',
        change: 12.5,
        trend: 'up',
        lastUpdated: new Date()
      },
      {
        id: 'revenue-today',
        name: 'Revenue Today',
        value: 45600,
        unit: '$',
        change: 8.3,
        trend: 'up',
        lastUpdated: new Date()
      },
      {
        id: 'new-downloads',
        name: 'New Downloads',
        value: 1240,
        unit: 'downloads',
        change: -2.1,
        trend: 'down',
        lastUpdated: new Date()
      },
      {
        id: 'avg-session',
        name: 'Avg Session',
        value: 28,
        unit: 'min',
        change: 0.5,
        trend: 'stable',
        lastUpdated: new Date()
      }
    ];

    this.realTimeMetricsSubject.next(metrics);
  }

  private startRealTimeUpdates(): void {
    // Update metrics every 30 seconds
    interval(30000).subscribe(() => {
      const currentMetrics = this.realTimeMetricsSubject.value;
      const updatedMetrics = currentMetrics.map(metric => ({
        ...metric,
        value: this.generateRandomVariation(metric.value, 0.05), // 5% variation
        lastUpdated: new Date()
      }));
      
      this.realTimeMetricsSubject.next(updatedMetrics);
    });
  }

  private generateRandomVariation(baseValue: number, variation: number): number {
    const variationAmount = baseValue * variation;
    const randomChange = (Math.random() - 0.5) * 2 * variationAmount;
    return Math.max(0, Math.floor(baseValue + randomChange));
  }
}
