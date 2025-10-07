import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { Player, PlayerStats, Achievement } from '../models/player.model';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  private playersSubject = new BehaviorSubject<Player[]>([]);
  private playerStatsSubject = new BehaviorSubject<PlayerStats[]>([]);

  constructor() {
    this.initializeMockData();
  }

  getPlayers(): Observable<Player[]> {
    return this.playersSubject.asObservable();
  }

  getPlayerById(id: string): Observable<Player | undefined> {
    return new Observable(observer => {
      this.playersSubject.subscribe(players => {
        const player = players.find(p => p.id === id);
        observer.next(player);
      });
    });
  }

  getPlayerStats(): Observable<PlayerStats[]> {
    return this.playerStatsSubject.asObservable();
  }

  getTopPlayers(limit: number = 10): Observable<Player[]> {
    return new Observable(observer => {
      this.playersSubject.subscribe(players => {
        const sortedPlayers = [...players]
          .sort((a, b) => b.totalPlayTime - a.totalPlayTime)
          .slice(0, limit);
        observer.next(sortedPlayers);
      });
    });
  }

  getActivePlayers(): Observable<Player[]> {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return new Observable(observer => {
      this.playersSubject.subscribe(players => {
        const activePlayers = players.filter(p => p.joinDate > oneDayAgo);
        observer.next(activePlayers);
      });
    });
  }

  private initializeMockData(): void {
    const mockPlayers: Player[] = [
      {
        id: 'player-1',
        username: 'GameMaster42',
        email: 'gamemaster@example.com',
        avatar: 'https://via.placeholder.com/50x50/FF6B6B/ffffff?text=GM',
        joinDate: new Date('2023-01-15'),
        totalPlayTime: 1250,
        gamesPlayed: 45,
        gamesCompleted: 38,
        favoriteGenre: 'RPG',
        level: 85,
        achievements: [
          {
            id: 'ach-1',
            title: 'Completionist',
            description: 'Complete 25 games',
            iconUrl: 'https://via.placeholder.com/30x30/FFD700/000000?text=🏆',
            earnedDate: new Date('2023-06-15'),
            rarity: 'Rare'
          }
        ],
        preferences: {
          favoriteGenres: ['RPG', 'Strategy'],
          preferredPlatforms: ['PC', 'PlayStation'],
          maxPrice: 60,
          playStyle: 'Hardcore',
          timeAvailable: 25
        }
      },
      {
        id: 'player-2',
        username: 'SpeedRunner',
        email: 'speedrunner@example.com',
        avatar: 'https://via.placeholder.com/50x50/4ECDC4/ffffff?text=SR',
        joinDate: new Date('2023-03-20'),
        totalPlayTime: 890,
        gamesPlayed: 32,
        gamesCompleted: 28,
        favoriteGenre: 'Platformer',
        level: 72,
        achievements: [
          {
            id: 'ach-2',
            title: 'Speed Demon',
            description: 'Complete a game in under 2 hours',
            iconUrl: 'https://via.placeholder.com/30x30/FF6347/ffffff?text=⚡',
            earnedDate: new Date('2023-08-10'),
            rarity: 'Epic'
          }
        ],
        preferences: {
          favoriteGenres: ['Platformer', 'Action'],
          preferredPlatforms: ['PC', 'Nintendo Switch'],
          maxPrice: 40,
          playStyle: 'Competitive',
          timeAvailable: 15
        }
      },
      {
        id: 'player-3',
        username: 'CasualGamer',
        email: 'casual@example.com',
        avatar: 'https://via.placeholder.com/50x50/45B7D1/ffffff?text=CG',
        joinDate: new Date('2023-07-01'),
        totalPlayTime: 320,
        gamesPlayed: 18,
        gamesCompleted: 12,
        favoriteGenre: 'Puzzle',
        level: 45,
        achievements: [
          {
            id: 'ach-3',
            title: 'First Steps',
            description: 'Complete your first game',
            iconUrl: 'https://via.placeholder.com/30x30/90EE90/000000?text=🌟',
            earnedDate: new Date('2023-07-15'),
            rarity: 'Common'
          }
        ],
        preferences: {
          favoriteGenres: ['Puzzle', 'Simulation'],
          preferredPlatforms: ['Mobile', 'PC'],
          maxPrice: 20,
          playStyle: 'Casual',
          timeAvailable: 8
        }
      }
    ];

    const mockStats: PlayerStats[] = [
      {
        playerId: 'player-1',
        totalPlayTime: 1250,
        gamesPlayed: 45,
        gamesCompleted: 38,
        averageSessionLength: 2.5,
        completionRate: 84,
        favoriteGame: 'The Witcher 3',
        mostPlayedGenre: 'RPG',
        lastActive: new Date()
      },
      {
        playerId: 'player-2',
        totalPlayTime: 890,
        gamesPlayed: 32,
        gamesCompleted: 28,
        averageSessionLength: 1.8,
        completionRate: 87,
        favoriteGame: 'Celeste',
        mostPlayedGenre: 'Platformer',
        lastActive: new Date()
      },
      {
        playerId: 'player-3',
        totalPlayTime: 320,
        gamesPlayed: 18,
        gamesCompleted: 12,
        averageSessionLength: 1.2,
        completionRate: 67,
        favoriteGame: 'Portal',
        mostPlayedGenre: 'Puzzle',
        lastActive: new Date()
      }
    ];

    this.playersSubject.next(mockPlayers);
    this.playerStatsSubject.next(mockStats);
  }
}
