import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { RaceState } from '../../models/horse.model';

@Component({
  selector: 'app-race-controls',
  imports: [],
  templateUrl: './race-controls.html',
  styleUrl: './race-controls.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RaceControls {
  readonly raceState = input.required<RaceState>();
  readonly soundEnabled = input.required<boolean>();
  readonly selectedGallopSound = input.required<string | 'random'>();
  readonly availableGallopSounds = input.required<string[]>();

  readonly start = output<void>();
  readonly pause = output<void>();
  readonly resume = output<void>();
  readonly clear = output<void>();
  readonly toggleSound = output<void>();
  readonly gallopSoundChange = output<string | 'random'>();

  protected handleStart(): void {
    this.start.emit();
  }

  protected handlePause(): void {
    this.pause.emit();
  }

  protected handleResume(): void {
    this.resume.emit();
  }

  protected handleClear(): void {
    this.clear.emit();
  }

  protected handleToggleSound(): void {
    this.toggleSound.emit();
  }

  protected handleGallopSoundChange(value: string): void {
    this.gallopSoundChange.emit(value as string | 'random');
  }
}
