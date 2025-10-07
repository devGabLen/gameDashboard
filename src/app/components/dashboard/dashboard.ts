import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { GameService } from '../../services/game.service';
import { PlayerService } from '../../services/player.service';
import { ThemeService } from '../../services/theme.service';
import { DashboardStats, RealTimeMetric } from '../../models/dashboard.model';
import { StatsCardsComponent } from '../stats-cards/stats-cards';
import { ChartsComponent } from '../charts/charts';
import { PlayerListComponent } from '../player-list/player-list';
import { RecommendationsComponent } from '../recommendations/recommendations';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    StatsCardsComponent,
    ChartsComponent,
    PlayerListComponent,
    RecommendationsComponent,
    ThemeToggleComponent
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {
  dashboardStats: DashboardStats | null = null;
  realTimeMetrics: RealTimeMetric[] = [];
  loading = true;

  constructor(
    private dashboardService: DashboardService,
    private gameService: GameService,
    private playerService: PlayerService,
    private themeService: ThemeService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.dashboardService.getDashboardStats().subscribe(stats => {
      this.dashboardStats = stats;
      this.loading = false;
    });

    this.dashboardService.getRealTimeMetrics().subscribe(metrics => {
      this.realTimeMetrics = metrics;
    });
  }

  refreshData(): void {
    this.loading = true;
    setTimeout(() => {
      this.loadDashboardData();
    }, 1000);
  }
}
