import { Injectable, signal, computed, inject, isDevMode } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';
import { Horse, RaceState, RaceConfig } from '../models/horse.model';
import { HORSE_COAT_COLORS, JOCKEY_COLORS } from '../constants/colors';
import { HorseAppearanceService } from './horse-appearance.service';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class RaceEngineService {
  private readonly devMode = isDevMode();
  private readonly appearanceService = inject(HorseAppearanceService);
  private readonly storageService = inject(StorageService);
  private readonly defaultFinishLinePosition = 960;
  private readonly config: RaceConfig = {
    trackLength: 1000,
    finishLinePosition: 960,
    updateInterval: 100,
    minSteps: 1,
    maxSteps: 6
  };

  private intervalId: number | null = null;
  private currentRaceLengthSeconds: number | undefined = this.devMode ? 30 : undefined;

  readonly horses = signal<Horse[]>([]);
  readonly raceState = signal<RaceState>('setup');
  readonly raceStartTime = signal<number | null>(null);
  readonly raceEndTime = signal<number | null>(null);
  readonly elapsedTime = signal<number>(0);
  readonly trackLength = signal<number>(this.config.trackLength);
  readonly finishLinePosition = signal<number>(this.config.finishLinePosition);
  readonly selectedRaceLengthSeconds = signal<number>(this.currentRaceLengthSeconds ?? 30);

  readonly isSetup = computed(() => this.raceState() === 'setup');
  readonly isReady = computed(() => this.raceState() === 'ready');
  readonly isRacing = computed(() => this.raceState() === 'racing');
  readonly isPaused = computed(() => this.raceState() === 'paused');
  readonly isFinished = computed(() => this.raceState() === 'finished');

  readonly leaderboard = computed(() => {
    return [...this.horses()].sort((a, b) => {
      if (a.finishTime !== null && b.finishTime !== null) {
        return a.finishTime - b.finishTime;
      }
      if (a.finishTime !== null) return -1;
      if (b.finishTime !== null) return 1;
      return b.position - a.position;
    });
  });

  readonly finishedHorses = computed(() =>
    this.horses().filter(h => h.finishTime !== null).length
  );

  initializeRace(names: string[], raceLengthSeconds?: number): void {
    const selectedRaceLengthSeconds = raceLengthSeconds ?? this.currentRaceLengthSeconds;
    this.currentRaceLengthSeconds = selectedRaceLengthSeconds;

    const finishLinePosition = selectedRaceLengthSeconds === undefined
      ? this.defaultFinishLinePosition
      : this.getFinishLinePositionForDuration(selectedRaceLengthSeconds);

    this.finishLinePosition.set(finishLinePosition);
    this.trackLength.set(Math.ceil(finishLinePosition / 0.96));

    const horses: Horse[] = names.map((name, index) => {
      // Try to load saved appearance, otherwise generate random
      const savedAppearance = this.storageService.getAppearance(name);
      const appearance = savedAppearance || this.appearanceService.generateRandomAppearance(name);

      // If no saved appearance, save the generated one
      if (!savedAppearance) {
        this.storageService.saveAppearance(name, appearance);
      }

      return {
        id: uuidv4(),
        name,
        color: JOCKEY_COLORS[index % JOCKEY_COLORS.length],
        coatColor: HORSE_COAT_COLORS[index % HORSE_COAT_COLORS.length],
        position: 0,
        finishTime: null,
        rank: null,
        appearance
      };
    });

    this.horses.set(horses);
    this.raceState.set('ready');
    this.raceStartTime.set(null);
    this.raceEndTime.set(null);
    this.elapsedTime.set(0);
  }

  startRace(): void {
    if (this.raceState() !== 'ready' && this.raceState() !== 'paused') {
      return;
    }

    if (this.raceState() === 'ready') {
      this.raceStartTime.set(Date.now());
    }

    this.raceState.set('racing');
    this.startRaceLoop();
  }

  pauseRace(): void {
    if (this.raceState() !== 'racing') {
      return;
    }

    this.raceState.set('paused');
    this.stopRaceLoop();
  }

  resumeRace(): void {
    if (this.raceState() !== 'paused') {
      return;
    }

    this.startRace();
  }

  resetRace(): void {
    this.stopRaceLoop();
    this.horses.set([]);
    this.raceState.set('setup');
    this.raceStartTime.set(null);
    this.raceEndTime.set(null);
    this.elapsedTime.set(0);
    this.currentRaceLengthSeconds = this.devMode ? this.selectedRaceLengthSeconds() : undefined;
  }

  setRaceLengthSeconds(seconds: number): void {
    if (!this.devMode || !Number.isInteger(seconds) || seconds < 1) {
      return;
    }

    this.selectedRaceLengthSeconds.set(seconds);
    this.currentRaceLengthSeconds = seconds;

    if (this.raceState() === 'ready') {
      this.finishLinePosition.set(this.getFinishLinePositionForDuration(seconds));
      this.trackLength.set(Math.ceil(this.finishLinePosition() / 0.96));
    }
  }

  replayRace(): void {
    const currentNames = this.horses().map(h => h.name);
    const currentRaceLengthSeconds = this.currentRaceLengthSeconds;
    this.stopRaceLoop();
    this.initializeRace(currentNames, currentRaceLengthSeconds);
  }

  private startRaceLoop(): void {
    this.intervalId = window.setInterval(() => {
      this.updateRace();
    }, this.config.updateInterval);
  }

  private stopRaceLoop(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private updateRace(): void {
    const startTime = this.raceStartTime();
    if (startTime === null) return;

    const elapsedTime = Date.now() - startTime;
    this.elapsedTime.set(elapsedTime);

    const horses = this.horses();
    const finishLinePosition = this.finishLinePosition();
    const finishedCount = horses.filter(horse => horse.finishTime !== null).length;
    let nextRank = finishedCount + 1;

    const updatedHorses = horses.map(horse => {
      // Finished horses stay at finish line
      if (horse.finishTime !== null) {
        return {
          ...horse,
          position: Math.min(horse.position, finishLinePosition - 10)
        };
      }

      // Normal racing movement
      const steps = Math.floor(Math.random() * this.config.maxSteps) + this.config.minSteps;
      const newPosition = horse.position + steps;

      let finishTime: number | null = horse.finishTime;
      let rank: number | null = horse.rank;

      // Detect finish at finishLinePosition
      if (newPosition >= finishLinePosition && finishTime === null) {
        finishTime = elapsedTime;
        rank = nextRank;
        nextRank += 1;
      }

      const cappedPosition = Math.min(newPosition, finishLinePosition);

      return {
        ...horse,
        position: cappedPosition,
        finishTime,
        rank
      };
    });

    this.horses.set(updatedHorses);

    // Race ends as soon as the last horse finishes
    const allFinished = updatedHorses.every(h => h.finishTime !== null);

    if (allFinished) {
      this.finishRace();
    }
  }

  private finishRace(): void {
    this.stopRaceLoop();
    this.raceState.set('finished');
    this.raceEndTime.set(Date.now());
  }

  private getFinishLinePositionForDuration(seconds: number): number {
    const averageStep = this.config.minSteps + ((this.config.maxSteps - 1) / 2);
    const ticksPerSecond = 1000 / this.config.updateInterval;

    return Math.max(1, Math.round(seconds * ticksPerSecond * averageStep));
  }
}
