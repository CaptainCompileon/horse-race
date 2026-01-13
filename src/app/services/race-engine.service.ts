import { Injectable, signal, computed, inject } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';
import { Horse, RaceState, RaceConfig } from '../models/horse.model';
import { JOCKEY_COLORS } from '../constants/colors';
import { HorseAppearanceService } from './horse-appearance.service';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class RaceEngineService {
  private readonly appearanceService = inject(HorseAppearanceService);
  private readonly storageService = inject(StorageService);
  private readonly config: RaceConfig = {
    trackLength: 1000,
    finishLinePosition: 960,  // Finish detection at 96% of track
    maxPosition: 1020,         // Horses continue past finish to 102%
    updateInterval: 100,
    minSteps: 1,
    maxSteps: 6
  };

  private intervalId: number | null = null;

  readonly horses = signal<Horse[]>([]);
  readonly raceState = signal<RaceState>('setup');
  readonly raceStartTime = signal<number | null>(null);
  readonly raceEndTime = signal<number | null>(null);
  readonly elapsedTime = signal<number>(0);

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

  initializeRace(names: string[]): void {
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
  }

  replayRace(): void {
    const currentNames = this.horses().map(h => h.name);
    this.stopRaceLoop();
    this.initializeRace(currentNames);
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

    this.elapsedTime.set(Date.now() - startTime);

    const horses = this.horses();

    const updatedHorses = horses.map(horse => {
      // If finished, continue moving slowly to maxPosition
      if (horse.finishTime !== null) {
        if (horse.position < this.config.maxPosition) {
          const slowSteps = Math.floor(Math.random() * 2) + 1; // 1-2 steps
          return {
            ...horse,
            position: Math.min(horse.position + slowSteps, this.config.maxPosition)
          };
        }
        return horse; // Stopped at maxPosition
      }

      // Normal racing movement
      const steps = Math.floor(Math.random() * this.config.maxSteps) + this.config.minSteps;
      const newPosition = horse.position + steps;

      let finishTime: number | null = horse.finishTime;
      let rank: number | null = horse.rank;

      // Detect finish at finishLinePosition (not trackLength)
      if (newPosition >= this.config.finishLinePosition && finishTime === null) {
        finishTime = this.elapsedTime();
        rank = this.getNextRank();
      }

      // Allow position to exceed finish line up to maxPosition
      const cappedPosition = Math.min(newPosition, this.config.maxPosition);

      return {
        ...horse,
        position: cappedPosition,
        finishTime,
        rank
      };
    });

    this.horses.set(updatedHorses);

    // Race ends when all horses finished AND stopped at maxPosition
    const allFinished = updatedHorses.every(h => h.finishTime !== null);
    const allStopped = updatedHorses.every(h => h.position >= this.config.maxPosition);

    if (allFinished && allStopped) {
      this.finishRace();
    }
  }

  private getNextRank(): number {
    const finishedCount = this.horses().filter(h => h.finishTime !== null).length;
    return finishedCount + 1;
  }

  private finishRace(): void {
    this.stopRaceLoop();
    this.raceState.set('finished');
    this.raceEndTime.set(Date.now());
  }
}
