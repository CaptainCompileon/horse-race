export interface HorseAppearance {
  body: BodyConfig;
  face: FaceConfig;
  accessories: AccessoriesConfig;
  patterns: PatternConfig;
}

export interface BodyConfig {
  shape: 'thin' | 'athletic' | 'muscular' | 'chubby';
  size: 'small' | 'medium' | 'large';
  neckLength: 'short' | 'medium' | 'long';
  bodyColor: string;
}

export interface FaceConfig {
  eyeColor: string;
  eyeSize: 'small' | 'medium' | 'large';
  eyeStyle: 'normal' | 'determined' | 'sleepy' | 'excited' | 'goofy';
  maneStyle: 'short' | 'flowing' | 'braided' | 'mohawk' | 'wild';
  maneColor: string;
  hasBlaze: boolean; // White stripe on face
  expression: 'neutral' | 'happy' | 'focused' | 'silly' | 'fierce';
}

export interface AccessoriesConfig {
  saddleStyle: 'classic' | 'racing' | 'western' | 'ornate' | 'none';
  saddleColor: string; // Uses jockey color by default
  hasRacingNumber: boolean;
  numberPosition: 'center' | 'side' | 'saddle';
  hasGoggles: boolean;
  hasBridle: boolean;
  decorations: DecorationItem[];
}

export interface DecorationItem {
  type: 'stars' | 'stripes' | 'hearts' | 'lightning' | 'crown';
  position: 'body' | 'saddle' | 'head';
}

export interface PatternConfig {
  pattern: 'solid' | 'spotted' | 'dappled' | 'striped' | 'gradient' | 'pinto';
  secondaryColor?: string; // For patterns that need two colors
  markings: MarkingConfig[];
}

export interface MarkingConfig {
  type: 'socks' | 'stockings' | 'star' | 'snip' | 'blaze' | 'spots';
  location: 'legs' | 'face' | 'body';
  color: string; // Usually white
}

export interface PresetSkin {
  id: string;
  name: string;
  description: string;
  appearance: HorseAppearance;
}

export type CustomizationMode = 'auto-random' | 'manual' | 'preset';
