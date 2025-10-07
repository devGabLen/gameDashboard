import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { Game, GameStats, GameRecommendation } from '../models/game.model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private gamesSubject = new BehaviorSubject<Game[]>([]);
  private gameStatsSubject = new BehaviorSubject<GameStats[]>([]);

  constructor() {
    this.initializeMockData();
  }

  getGames(): Observable<Game[]> {
    return this.gamesSubject.asObservable();
  }

  getGameById(id: string): Observable<Game | undefined> {
    return new Observable(observer => {
      this.gamesSubject.subscribe(games => {
        const game = games.find(g => g.id === id);
        observer.next(game);
      });
    });
  }

  getGameStats(): Observable<GameStats[]> {
    return this.gameStatsSubject.asObservable();
  }

  getGameStatsById(gameId: string): Observable<GameStats | undefined> {
    return new Observable(observer => {
      this.gameStatsSubject.subscribe(stats => {
        const gameStats = stats.find(s => s.gameId === gameId);
        observer.next(gameStats);
      });
    });
  }

  getRecommendations(playerId: string): Observable<GameRecommendation[]> {
    // Mock recommendation logic
    return new Observable(observer => {
      const recommendations: GameRecommendation[] = [
        {
          gameId: 'game-1',
          score: 0.95,
          reason: 'Based on your love for RPG games',
          basedOn: ['genre_preference', 'play_time_pattern']
        },
        {
          gameId: 'game-3',
          score: 0.87,
          reason: 'Similar to games you completed recently',
          basedOn: ['completion_history', 'rating_similarity']
        }
      ];
      observer.next(recommendations);
    });
  }

  private initializeMockData(): void {
    const mockGames: Game[] = [
      {
        id: 'game-1',
        title: 'Cyberpunk 2077',
        genre: 'RPG',
        platform: ['PC', 'PlayStation', 'Xbox'],
        releaseDate: new Date('2020-12-10'),
        rating: 4.2,
        price: 59.99,
        description: 'An open-world, action-adventure story set in Night City',
        imageUrl: 'https://via.placeholder.com/300x200/0066cc/ffffff?text=Cyberpunk+2077',
        developer: 'CD Projekt Red',
        publisher: 'CD Projekt',
        tags: ['RPG', 'Open World', 'Futuristic'],
        playTime: 45,
        completionRate: 68,
        difficulty: 'Medium'
      },
      {
        id: 'game-2',
        title: 'The Witcher 3',
        genre: 'RPG',
        platform: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
        releaseDate: new Date('2015-05-19'),
        rating: 4.8,
        price: 39.99,
        description: 'A story-driven open world RPG set in a fantasy universe',
        imageUrl: 'https://via.placeholder.com/300x200/8B4513/ffffff?text=The+Witcher+3',
        developer: 'CD Projekt Red',
        publisher: 'CD Projekt',
        tags: ['RPG', 'Fantasy', 'Open World'],
        playTime: 120,
        completionRate: 85,
        difficulty: 'Medium'
      },
      {
        id: 'game-3',
        title: 'Call of Duty: Modern Warfare',
        genre: 'FPS',
        platform: ['PC', 'PlayStation', 'Xbox'],
        releaseDate: new Date('2019-10-25'),
        rating: 4.1,
        price: 59.99,
        description: 'The ultimate online playground with classic multiplayer',
        imageUrl: 'https://via.placeholder.com/300x200/2F4F4F/ffffff?text=COD+MW',
        developer: 'Infinity Ward',
        publisher: 'Activision',
        tags: ['FPS', 'Multiplayer', 'Military'],
        playTime: 25,
        completionRate: 45,
        difficulty: 'Medium'
      }
    ];

    const mockStats: GameStats[] = [
      {
        gameId: 'game-1',
        totalPlayers: 1500000,
        averagePlayTime: 42,
        completionRate: 68,
        rating: 4.2,
        sales: 1300000,
        revenue: 78000000,
        downloads: 1500000,
        lastUpdated: new Date()
      },
      {
        gameId: 'game-2',
        totalPlayers: 5000000,
        averagePlayTime: 95,
        completionRate: 85,
        rating: 4.8,
        sales: 4500000,
        revenue: 180000000,
        downloads: 5000000,
        lastUpdated: new Date()
      },
      {
        gameId: 'game-3',
        totalPlayers: 8000000,
        averagePlayTime: 28,
        completionRate: 45,
        rating: 4.1,
        sales: 7500000,
        revenue: 450000000,
        downloads: 8000000,
        lastUpdated: new Date()
      }
    ];

    this.gamesSubject.next(mockGames);
    this.gameStatsSubject.next(mockStats);
  }
}
