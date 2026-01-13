import { Injectable, signal, inject } from '@angular/core';
import { Howl } from 'howler';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class SoundService {
  private readonly storage = inject(StorageService);

  readonly soundEnabled = signal<boolean>(true);
  readonly selectedGallopSound = signal<string | 'random'>('random');
  readonly availableGallopSounds = signal<string[]>([
    'gallop-loop-1',
    'gallop-loop-2',
    'gallop-loop-3',
    'gallop-loop-4',
    'gallop-loop-5',
    'gallop-loop-6'
  ]);

  private sounds: Map<string, Howl> = new Map();
  private currentGallopUrl: string | null = null;

  // Note: Sound files would need to be added to public/assets/sounds/
  // For now, we'll create placeholders that won't error
  private soundUrls = {
    raceStart: 'assets/sounds/race-race-start.mp3',
    gallop: 'assets/sounds/gallop-loop/gallop-loop-1.mp3',
    finish: 'assets/sounds/finish.mp3',
    crowd: 'assets/sounds/crowd-ambient.mp3'
  };

  constructor() {
    // Load saved gallop sound selection
    const savedSound = this.storage.getGallopSound();
    this.selectedGallopSound.set(savedSound);
  }

  toggleSound(): void {
    this.soundEnabled.update(enabled => !enabled);
    if (!this.soundEnabled()) {
      this.stopAll();
    }
  }

  playRaceStart(): void {
    this.play('raceStart');
  }

  playGallop(): void {
    const url = this.getSelectedGallopUrl();
    this.playWithCustomUrl('gallop', url, true);
  }

  /**
   * Set the selected gallop sound
   */
  setGallopSound(selection: string | 'random'): void {
    this.selectedGallopSound.set(selection);
    this.storage.saveGallopSound(selection);

    // If gallop is currently playing, restart with new selection
    if (this.sounds.has('gallop')) {
      this.stop('gallop');
      this.sounds.delete('gallop');
      this.currentGallopUrl = null;
      this.playGallop();
    }
  }

  /**
   * Get the URL for the selected or random gallop sound
   */
  private getSelectedGallopUrl(): string {
    const selection = this.selectedGallopSound();
    const baseUrl = 'assets/sounds/gallop-loop';

    if (selection === 'random') {
      const randomNum = Math.floor(Math.random() * this.availableGallopSounds().length) + 1;
      return `${baseUrl}/gallop-loop-${randomNum}.mp3`;
    } else {
      return `${baseUrl}/${selection}.mp3`;
    }
  }

  playFinish(): void {
    this.play('finish');
  }

  playCrowd(): void {
    this.play('crowd', true);
  }

  stopGallop(): void {
    this.stop('gallop');
  }

  stopCrowd(): void {
    this.stop('crowd');
  }

  stopAll(): void {
    this.sounds.forEach(sound => sound.stop());
  }

  /**
   * Play a sound with a custom URL (used for dynamic gallop selection)
   */
  private playWithCustomUrl(soundKey: string, url: string, loop: boolean = false): void {
    if (!this.soundEnabled()) return;

    // Check if URL changed, if so, clear the cached sound
    if (soundKey === 'gallop' && this.currentGallopUrl && this.currentGallopUrl !== url) {
      this.stop(soundKey);
      this.sounds.delete(soundKey);
    }

    let sound = this.sounds.get(soundKey);
    if (!sound) {
      this.currentGallopUrl = url;
      sound = new Howl({
        src: [url],
        loop,
        volume: 0.5,
        onloaderror: () => {
          // Silently fail if sound file doesn't exist
          console.debug(`Sound file not found: ${url}`);
        }
      });
      this.sounds.set(soundKey, sound);
    }

    sound.play();
  }

  private play(soundKey: string, loop: boolean = false): void {
    if (!this.soundEnabled()) return;

    let sound = this.sounds.get(soundKey);
    if (!sound) {
      const url = this.soundUrls[soundKey as keyof typeof this.soundUrls];
      if (!url) return;

      sound = new Howl({
        src: [url],
        loop,
        volume: 0.5,
        onloaderror: () => {
          // Silently fail if sound file doesn't exist
          console.debug(`Sound file not found: ${url}`);
        }
      });
      this.sounds.set(soundKey, sound);
    }

    sound.play();
  }

  private stop(soundKey: string): void {
    const sound = this.sounds.get(soundKey);
    if (sound) {
      sound.stop();
    }
  }
}
