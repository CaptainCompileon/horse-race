import { Injectable } from '@angular/core';
import {
  HorseAppearance,
  BodyConfig,
  FaceConfig,
  AccessoriesConfig,
  PatternConfig,
  PresetSkin
} from '../models/horse-appearance.model';
import { PRESET_SKINS } from '../constants/preset-skins';

@Injectable({ providedIn: 'root' })
export class HorseAppearanceService {
  // Natural horse colors
  private readonly naturalColors = [
    '#8B4513', // Saddle brown
    '#654321', // Dark brown
    '#A0522D', // Sienna
    '#D2691E', // Chocolate
    '#8B7355', // Burlywood4
    '#696969', // Dim gray
    '#4A4A4A', // Dark gray
    '#2F2F2F', // Almost black
  ];

  // Fantasy/vibrant colors
  private readonly fantasyColors = [
    '#FF6B6B', // Coral red
    '#4ECDC4', // Turquoise
    '#FFD93D', // Yellow
    '#A8E6CF', // Mint
    '#B39DDB', // Lavender
    '#FF8A5B', // Orange
    '#F48FB1', // Pink
    '#81C784', // Green
  ];

  // Mane and accessory colors
  private readonly decorativeColors = [
    '#000000', // Black
    '#8B4513', // Brown
    '#FFD700', // Gold
    '#FFFFFF', // White
    '#C0C0C0', // Silver
    '#FF1493', // Deep pink
    '#4169E1', // Royal blue
    '#32CD32', // Lime green
  ];

  /**
   * Generate a random horse appearance
   */
  generateRandomAppearance(seed?: string): HorseAppearance {
    // Use seed for deterministic randomness if provided
    const rng = seed ? this.seededRandom(seed) : Math.random;

    const useFantasyColor = rng() > 0.7; // 30% chance of fantasy color
    const bodyColor = this.pickRandom(
      useFantasyColor ? this.fantasyColors : this.naturalColors,
      rng
    );

    return {
      body: this.generateRandomBody(bodyColor, rng),
      face: this.generateRandomFace(rng),
      accessories: this.generateRandomAccessories(rng),
      patterns: this.generateRandomPattern(bodyColor, rng)
    };
  }

  /**
   * Get all preset skins
   */
  getPresetSkins(): PresetSkin[] {
    return PRESET_SKINS;
  }

  /**
   * Get a specific preset skin by ID
   */
  getPresetSkin(id: string): PresetSkin | undefined {
    return PRESET_SKINS.find(skin => skin.id === id);
  }

  /**
   * Validate an appearance object
   */
  validateAppearance(appearance: HorseAppearance): boolean {
    try {
      // Check required fields exist
      if (!appearance.body || !appearance.face || !appearance.accessories || !appearance.patterns) {
        return false;
      }

      // Validate body
      const validShapes = ['thin', 'athletic', 'muscular', 'chubby'];
      const validSizes = ['small', 'medium', 'large'];
      const validNeckLengths = ['short', 'medium', 'long'];

      if (!validShapes.includes(appearance.body.shape) ||
          !validSizes.includes(appearance.body.size) ||
          !validNeckLengths.includes(appearance.body.neckLength)) {
        return false;
      }

      // Validate pattern
      const validPatterns = ['solid', 'spotted', 'dappled', 'striped', 'gradient', 'pinto'];
      if (!validPatterns.includes(appearance.patterns.pattern)) {
        return false;
      }

      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Generate random body configuration
   */
  private generateRandomBody(bodyColor: string, rng: () => number): BodyConfig {
    const shapes: BodyConfig['shape'][] = ['thin', 'athletic', 'muscular', 'chubby'];
    const sizes: BodyConfig['size'][] = ['small', 'medium', 'large'];
    const neckLengths: BodyConfig['neckLength'][] = ['short', 'medium', 'long'];

    // Weight distribution for shapes
    const shapeWeights = [0.2, 0.4, 0.25, 0.15]; // athletic most common
    const shape = this.weightedRandom(shapes, shapeWeights, rng);

    // Weight distribution for sizes
    const sizeWeights = [0.2, 0.5, 0.3]; // medium most common
    const size = this.weightedRandom(sizes, sizeWeights, rng);

    return {
      shape,
      size,
      neckLength: this.pickRandom(neckLengths, rng),
      bodyColor
    };
  }

  /**
   * Generate random face configuration
   */
  private generateRandomFace(rng: () => number): FaceConfig {
    const eyeSizes: FaceConfig['eyeSize'][] = ['small', 'medium', 'large'];
    const eyeStyles: FaceConfig['eyeStyle'][] = ['normal', 'determined', 'sleepy', 'excited', 'goofy'];
    const maneStyles: FaceConfig['maneStyle'][] = ['short', 'flowing', 'braided', 'mohawk', 'wild'];
    const expressions: FaceConfig['expression'][] = ['neutral', 'happy', 'focused', 'silly', 'fierce'];

    return {
      eyeColor: this.pickRandom(['#000000', '#8B4513', '#4169E1', '#32CD32'], rng),
      eyeSize: this.pickRandom(eyeSizes, rng),
      eyeStyle: this.pickRandom(eyeStyles, rng),
      maneStyle: this.pickRandom(maneStyles, rng),
      maneColor: this.pickRandom(this.decorativeColors, rng),
      hasBlaze: rng() > 0.6, // 40% chance
      expression: this.pickRandom(expressions, rng)
    };
  }

  /**
   * Generate random accessories configuration
   */
  private generateRandomAccessories(rng: () => number): AccessoriesConfig {
    const saddleStyles: AccessoriesConfig['saddleStyle'][] = ['classic', 'racing', 'western', 'ornate', 'none'];
    const saddleWeights = [0.25, 0.3, 0.15, 0.1, 0.2]; // Racing most common, none least
    const saddleStyle = this.weightedRandom(saddleStyles, saddleWeights, rng);

    const numberPositions: AccessoriesConfig['numberPosition'][] = ['center', 'side', 'saddle'];

    const decorations = [];
    const numDecorations = rng() > 0.7 ? (rng() > 0.5 ? 2 : 1) : 0; // 30% chance of decorations

    if (numDecorations > 0) {
      const decorationTypes = ['stars', 'stripes', 'hearts', 'lightning', 'crown'] as const;
      const positions = ['body', 'saddle', 'head'] as const;

      for (let i = 0; i < numDecorations; i++) {
        decorations.push({
          type: this.pickRandom(decorationTypes, rng),
          position: this.pickRandom(positions, rng)
        });
      }
    }

    return {
      saddleStyle,
      saddleColor: this.pickRandom(this.decorativeColors, rng),
      hasRacingNumber: rng() > 0.3, // 70% chance
      numberPosition: this.pickRandom(numberPositions, rng),
      hasGoggles: rng() > 0.6, // 40% chance
      hasBridle: rng() > 0.4, // 60% chance
      decorations
    };
  }

  /**
   * Generate random pattern configuration
   */
  private generateRandomPattern(bodyColor: string, rng: () => number): PatternConfig {
    const patterns: PatternConfig['pattern'][] = ['solid', 'spotted', 'dappled', 'striped', 'gradient', 'pinto'];
    const patternWeights = [0.5, 0.2, 0.15, 0.05, 0.05, 0.05]; // Solid most common
    const pattern = this.weightedRandom(patterns, patternWeights, rng);

    const markings = [];
    const numMarkings = rng() > 0.5 ? (rng() > 0.5 ? 2 : 1) : 0; // 50% chance of markings

    if (numMarkings > 0) {
      const markingTypes = ['socks', 'stockings', 'star', 'snip', 'blaze', 'spots'] as const;
      const locations = ['legs', 'face', 'body'] as const;

      for (let i = 0; i < numMarkings; i++) {
        markings.push({
          type: this.pickRandom(markingTypes, rng),
          location: this.pickRandom(locations, rng),
          color: '#FFFFFF' // Usually white
        });
      }
    }

    // Generate secondary color for non-solid patterns
    let secondaryColor: string | undefined;
    if (pattern !== 'solid') {
      // Use a lighter/darker version or complementary color
      const colors = [...this.naturalColors, ...this.fantasyColors].filter(c => c !== bodyColor);
      secondaryColor = this.pickRandom(colors, rng);
    }

    return {
      pattern,
      secondaryColor,
      markings
    };
  }

  /**
   * Pick a random element from an array
   */
  private pickRandom<T>(array: readonly T[], rng: () => number = Math.random): T {
    return array[Math.floor(rng() * array.length)];
  }

  /**
   * Pick a random element with weighted probabilities
   */
  private weightedRandom<T>(array: readonly T[], weights: number[], rng: () => number = Math.random): T {
    const totalWeight = weights.reduce((sum, w) => sum + w, 0);
    let random = rng() * totalWeight;

    for (let i = 0; i < array.length; i++) {
      random -= weights[i];
      if (random <= 0) {
        return array[i];
      }
    }

    return array[array.length - 1];
  }

  /**
   * Create a seeded random number generator for deterministic results
   */
  private seededRandom(seed: string): () => number {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      const char = seed.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }

    // Simple LCG (Linear Congruential Generator)
    let state = Math.abs(hash);
    return () => {
      state = (state * 1664525 + 1013904223) % 2147483648;
      return state / 2147483648;
    };
  }
}
