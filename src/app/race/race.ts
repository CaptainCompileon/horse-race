import { Component, inject, effect, ChangeDetectionStrategy, isDevMode } from '@angular/core';
import { RaceEngineService } from '../services/race-engine.service';
import { SoundService } from '../services/sound.service';
import { SetupForm } from './setup-form/setup-form';
import { RaceControls } from './race-controls/race-controls';
import { RaceTimer } from './race-timer/race-timer';
import { RaceTrack } from './race-track/race-track';
import { Leaderboard } from './leaderboard/leaderboard';
import { Results } from './results/results';

@Component({
  selector: 'app-race',
  imports: [
    SetupForm,
    RaceControls,
    RaceTimer,
    RaceTrack,
    Leaderboard,
    Results
  ],
  templateUrl: './race.html',
  styleUrl: './race.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Race {
  protected readonly isDevMode = isDevMode();
  protected readonly raceLengthOptions = [5, 15, 30, 60, 90];
  protected readonly raceEngine = inject(RaceEngineService);
  protected readonly soundService = inject(SoundService);

  constructor() {
    // Play sounds based on race state
    effect(() => {
      const state = this.raceEngine.raceState();

      if (state === 'racing') {
        this.soundService.playGallop();
      } else {
        this.soundService.stopGallop();
      }

      if (state === 'finished') {
        this.soundService.playFinish();
      }
    });
  }

  protected handleNamesSubmitted(names: string[]): void {
    this.raceEngine.initializeRace(names);
  }

  protected handleStart(): void {
    this.soundService.playRaceStart();
    setTimeout(() => {
      this.raceEngine.startRace();
    }, 500);
  }

  protected handlePause(): void {
    this.raceEngine.pauseRace();
  }

  protected handleResume(): void {
    this.raceEngine.resumeRace();
  }

  protected handleClear(): void {
    this.raceEngine.resetRace();
  }

  protected handleToggleSound(): void {
    this.soundService.toggleSound();
  }

  protected handleGallopSoundChange(selection: string | 'random'): void {
    this.soundService.setGallopSound(selection);
  }

  protected handleRaceLengthChange(seconds: number): void {
    this.raceEngine.setRaceLengthSeconds(seconds);
  }

  protected handleReplay(): void {
    this.raceEngine.replayRace();
  }

  protected handleNewRace(): void {
    this.raceEngine.resetRace();
  }
}
