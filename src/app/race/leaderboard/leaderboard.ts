import { Component, input, computed, ChangeDetectionStrategy } from '@angular/core';
import { Horse } from '../../models/horse.model';

@Component({
  selector: 'app-leaderboard',
  imports: [],
  templateUrl: './leaderboard.html',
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

  protected itemClasses(index: number, finished: boolean): string {
    const base = 'flex items-center gap-4 rounded-lg border-2 border-transparent bg-gray-50 p-3 transition';

    if (index === 0) {
      return `${base} bg-gradient-to-br from-amber-100 to-amber-200 border-amber-400 shadow-md`;
    }

    if (index === 1) {
      return `${base} bg-gradient-to-br from-gray-200 to-gray-300 border-gray-400`;
    }

    if (index === 2) {
      return `${base} bg-gradient-to-br from-orange-200 to-orange-300 border-orange-400`;
    }

    if (finished) {
      return `${base} bg-green-50 border-green-300`;
    }

    return base;
  }
}
