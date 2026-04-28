import { Component, input, computed, ChangeDetectionStrategy } from '@angular/core';
import { Horse } from '../../models/horse.model';

@Component({
  selector: 'app-leaderboard',
  imports: [],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Leaderboard {
  readonly horses = input.required<Horse[]>();
  readonly finishLinePosition = input.required<number>();

  protected readonly topHorses = computed(() => {
    return this.horses().slice(0, 5);
  });

  protected formatTime(milliseconds: number | null): string {
    if (milliseconds === null) return '--:--:---';

    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    const ms = milliseconds % 1000;

    const mm = minutes.toString().padStart(2, '0');
    const ss = seconds.toString().padStart(2, '0');
    const mmm = ms.toString().padStart(3, '0');

    return `${mm}:${ss}.${mmm}`;
  }

  protected getProgress(position: number): number {
    return Math.min((position / this.finishLinePosition()) * 100, 100);
  }
}
