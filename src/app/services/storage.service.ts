import { Injectable } from '@angular/core';
import { HorseAppearance, CustomizationMode } from '../models/horse-appearance.model';

export interface StoredRaceSettings {
  customizationMode: CustomizationMode;
  lastNames: string[];
  customAppearances: Record<string, HorseAppearance>; // name -> appearance
  selectedGallopSound: string | 'random';
}

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly STORAGE_KEY = 'horse-race-settings';

  /**
   * Save complete settings to localStorage
   */
  saveSettings(settings: StoredRaceSettings): void {
    try {
      const jsonString = JSON.stringify(settings);
      localStorage.setItem(this.STORAGE_KEY, jsonString);
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  }

  /**
   * Load complete settings from localStorage
   */
  loadSettings(): StoredRaceSettings | null {
    try {
      const jsonString = localStorage.getItem(this.STORAGE_KEY);
      if (!jsonString) {
        return null;
      }
      return JSON.parse(jsonString) as StoredRaceSettings;
    } catch (error) {
      console.error('Failed to load settings:', error);
      return null;
    }
  }

  /**
   * Save just the last used names
   */
  saveLastNames(names: string[]): void {
    const settings = this.loadSettings() || this.getDefaultSettings();
    settings.lastNames = names;
    this.saveSettings(settings);
  }

  /**
   * Get the last used names
   */
  getLastNames(): string[] | null {
    const settings = this.loadSettings();
    return settings?.lastNames && settings.lastNames.length > 0
      ? settings.lastNames
      : null;
  }

  /**
   * Save appearance for a specific participant name
   */
  saveAppearance(name: string, appearance: HorseAppearance): void {
    const settings = this.loadSettings() || this.getDefaultSettings();
    settings.customAppearances[name] = appearance;
    this.saveSettings(settings);
  }

  /**
   * Get saved appearance for a specific participant name
   */
  getAppearance(name: string): HorseAppearance | null {
    const settings = this.loadSettings();
    return settings?.customAppearances[name] || null;
  }

  /**
   * Save customization mode
   */
  saveCustomizationMode(mode: CustomizationMode): void {
    const settings = this.loadSettings() || this.getDefaultSettings();
    settings.customizationMode = mode;
    this.saveSettings(settings);
  }

  /**
   * Get saved customization mode
   */
  getCustomizationMode(): CustomizationMode {
    const settings = this.loadSettings();
    return settings?.customizationMode || 'auto-random';
  }

  /**
   * Save selected gallop sound
   */
  saveGallopSound(sound: string | 'random'): void {
    const settings = this.loadSettings() || this.getDefaultSettings();
    settings.selectedGallopSound = sound;
    this.saveSettings(settings);
  }

  /**
   * Get saved gallop sound selection
   */
  getGallopSound(): string | 'random' {
    const settings = this.loadSettings();
    return settings?.selectedGallopSound || 'random';
  }

  /**
   * Export settings as JSON string for download
   */
  exportSettings(): string {
    const settings = this.loadSettings() || this.getDefaultSettings();
    return JSON.stringify(settings, null, 2);
  }

  /**
   * Import settings from JSON string
   */
  importSettings(jsonString: string): StoredRaceSettings | null {
    try {
      const settings = JSON.parse(jsonString) as StoredRaceSettings;

      // Validate basic structure
      if (!settings || typeof settings !== 'object') {
        throw new Error('Invalid settings format');
      }

      // Ensure required fields exist with defaults
      const validatedSettings: StoredRaceSettings = {
        customizationMode: settings.customizationMode || 'auto-random',
        lastNames: Array.isArray(settings.lastNames) ? settings.lastNames : [],
        customAppearances: settings.customAppearances || {},
        selectedGallopSound: settings.selectedGallopSound || 'random'
      };

      this.saveSettings(validatedSettings);
      return validatedSettings;
    } catch (error) {
      console.error('Failed to import settings:', error);
      return null;
    }
  }

  /**
   * Export only names as JSON for download
   */
  exportNames(): string {
    const names = this.getLastNames() || [];
    return JSON.stringify({ names }, null, 2);
  }

  /**
   * Import only names from JSON
   */
  importNames(jsonString: string): string[] | null {
    try {
      const data = JSON.parse(jsonString);

      // Support both { names: [...] } and direct array formats
      const names = Array.isArray(data) ? data : data.names;

      if (!Array.isArray(names)) {
        throw new Error('Invalid names format');
      }

      // Filter out non-string values
      const validNames = names.filter(n => typeof n === 'string' && n.trim().length > 0);

      if (validNames.length > 0) {
        this.saveLastNames(validNames);
        return validNames;
      }

      return null;
    } catch (error) {
      console.error('Failed to import names:', error);
      return null;
    }
  }

  /**
   * Clear all stored settings
   */
  clearSettings(): void {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear settings:', error);
    }
  }

  /**
   * Get default settings structure
   */
  private getDefaultSettings(): StoredRaceSettings {
    return {
      customizationMode: 'auto-random',
      lastNames: [],
      customAppearances: {},
      selectedGallopSound: 'random'
    };
  }
}
