import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../services/player.service';
import { Player } from '../../models/player.model';

@Component({
  selector: 'app-player-list',
  imports: [CommonModule],
  templateUrl: './player-list.html',
  styleUrl: './player-list.scss'
})
export class PlayerListComponent implements OnInit {
  topPlayers: Player[] = [];
  loading = true;

  constructor(private playerService: PlayerService) {}

  ngOnInit(): void {
    this.loadTopPlayers();
  }

  private loadTopPlayers(): void {
    this.playerService.getTopPlayers(5).subscribe(players => {
      this.topPlayers = players;
      this.loading = false;
    });
  }

  formatPlayTime(hours: number): string {
    if (hours >= 1000) {
      return (hours / 1000).toFixed(1) + 'K hours';
    }
    return Math.floor(hours) + ' hours';
  }

  getLevelColor(level: number): string {
    if (level >= 80) return '#EF4444'; // Red for high level
    if (level >= 60) return '#F59E0B'; // Orange for medium-high
    if (level >= 40) return '#10B981'; // Green for medium
    return '#6B7280'; // Gray for low level
  }

  getRankIcon(index: number): string {
    switch (index) {
      case 0: return '🥇';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return '🏅';
    }
  }
}
