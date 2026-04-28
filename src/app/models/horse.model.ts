import { HorseAppearance } from './horse-appearance.model';

export interface Horse {
  id: string;
  name: string;
  color: string;
  coatColor: string;
  position: number;
  finishTime: number | null;
  rank: number | null;
  appearance: HorseAppearance;
}

export type RaceState = 'setup' | 'ready' | 'racing' | 'paused' | 'finished';

export interface RaceConfig {
  trackLength: number;
  finishLinePosition: number;  // When horse crosses finish line
  updateInterval: number;
  minSteps: number;
  maxSteps: number;
}
