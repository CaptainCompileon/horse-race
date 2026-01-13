import { Component, input, computed, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-race-timer',
  imports: [],
  templateUrl: './race-timer.html',
  styleUrl: './race-timer.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RaceTimer {
  readonly elapsedTime = input.required<number>();

  protected readonly formattedTime = computed(() => {
    const elapsed = this.elapsedTime();
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
    const milliseconds = elapsed % 1000;

    const mm = minutes.toString().padStart(2, '0');
    const ss = seconds.toString().padStart(2, '0');
    const mmm = milliseconds.toString().padStart(3, '0');

    return `${mm}:${ss}.${mmm}`;
  });
}
