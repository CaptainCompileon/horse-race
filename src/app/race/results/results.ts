import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { Horse } from '../../models/horse.model';

@Component({
  selector: 'app-results',
  imports: [],
  templateUrl: './results.html',
  styleUrl: './results.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Results {
  readonly horses = input.required<Horse[]>();

  readonly replay = output<void>();
  readonly newRace = output<void>();

  protected handleReplay(): void {
    this.replay.emit();
  }

  protected handleNewRace(): void {
    this.newRace.emit();
  }

  protected formatTime(milliseconds: number | null): string {
    if (milliseconds === null) return 'DNF';

    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    const ms = milliseconds % 1000;

    const mm = minutes.toString().padStart(2, '0');
    const ss = seconds.toString().padStart(2, '0');
    const mmm = ms.toString().padStart(3, '0');

    return `${mm}:${ss}.${mmm}`;
  }

  protected getMedalEmoji(rank: number | null): string {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '';
  }
}
