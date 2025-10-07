import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game.service';
import { Game, GameRecommendation } from '../../models/game.model';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-recommendations',
  imports: [CommonModule],
  templateUrl: './recommendations.html',
  styleUrl: './recommendations.scss'
})
export class RecommendationsComponent implements OnInit {
  recommendations: GameRecommendation[] = [];
  games: Game[] = [];
  loading = true;

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    this.loadRecommendations();
  }

  private loadRecommendations(): void {
    // Mock player ID for recommendations
    const mockPlayerId = 'player-1';
    
    this.gameService.getRecommendations(mockPlayerId).subscribe(recommendations => {
      this.recommendations = recommendations;
      
      // Load game details for each recommendation
      const gameObservables = recommendations.map(rec => 
        this.gameService.getGameById(rec.gameId)
      );
      
      combineLatest(gameObservables).subscribe(games => {
        this.games = games.filter(game => game !== undefined) as Game[];
        this.loading = false;
      });
    });
  }

  getGameForRecommendation(recommendation: GameRecommendation): Game | undefined {
    return this.games.find(game => game.id === recommendation.gameId);
  }

  getScoreColor(score: number): string {
    if (score >= 0.9) return '#10B981'; // Green for high score
    if (score >= 0.7) return '#F59E0B'; // Orange for medium-high
    if (score >= 0.5) return '#EF4444'; // Red for medium
    return '#6B7280'; // Gray for low score
  }

  formatScore(score: number): string {
    return (score * 100).toFixed(0) + '%';
  }

  getReasonIcon(reason: string): string {
    if (reason.includes('genre')) return '🎯';
    if (reason.includes('similar')) return '🔗';
    if (reason.includes('trending')) return '📈';
    if (reason.includes('rating')) return '⭐';
    return '💡';
  }
}
