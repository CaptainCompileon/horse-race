# Horse Racing Game Enhancement Plan

## Overview
Implement four major features to enhance the horse racing game, with primary focus on creating a comprehensive horse customization system that transforms simple ant-like horses into detailed, customizable, funny-looking horses.

## User Preferences Summary
- **Horse customization**: Random automatic skins (primary) + user customization option + preset skins library
- **Customizable parts**: ALL (body shape/size, facial features, accessories, color patterns)
- **Song selection**: In race controls, changeable anytime
- **Name management**: Quick "Use last names" button + export/import

---

## Feature 1: Horse Appearance Customization System (HIGHEST PRIORITY)

### Current State
- Simple SVG: brown ellipse body + head, 4 leg rectangles, colored jockey
- 64x64 viewBox, looks like "ants" according to user
- Excellent galloping animation with staggered leg movement (KEEP THIS!)

### Target State
- Detailed, realistic but funny horse shapes
- Three customization modes: Auto-random (default), Preset skins, Manual customization
- Customizable: body shape/size, facial features (eyes, mane), accessories (saddle, gear), color patterns
- Support 30 horses at 60fps with OnPush change detection

### Implementation Steps

#### 1.1 Create Data Models
**File**: `/src/app/models/horse-appearance.model.ts` (NEW)

```typescript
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
  hasBlaze: boolean;
  expression: 'neutral' | 'happy' | 'focused' | 'silly' | 'fierce';
}

export interface AccessoriesConfig {
  saddleStyle: 'classic' | 'racing' | 'western' | 'ornate' | 'none';
  saddleColor: string;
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
  secondaryColor?: string;
  markings: MarkingConfig[];
}

export interface MarkingConfig {
  type: 'socks' | 'stockings' | 'star' | 'snip' | 'blaze' | 'spots';
  location: 'legs' | 'face' | 'body';
  color: string;
}

export interface PresetSkin {
  id: string;
  name: string;
  description: string;
  appearance: HorseAppearance;
}

export type CustomizationMode = 'auto-random' | 'manual' | 'preset';
```

#### 1.2 Update Horse Model
**File**: `/src/app/models/horse.model.ts`

Add `appearance: HorseAppearance` field to Horse interface.

#### 1.3 Create Appearance Service
**File**: `/src/app/services/horse-appearance.service.ts` (NEW)

```typescript
@Injectable({ providedIn: 'root' })
export class HorseAppearanceService {
  generateRandomAppearance(seed?: string): HorseAppearance;
  getPresetSkins(): PresetSkin[];
  getPresetSkin(id: string): PresetSkin | undefined;
  validateAppearance(appearance: HorseAppearance): boolean;
}
```

**Random generation weights**:
- Body shape: athletic 40%, muscular 25%, thin 20%, chubby 15%
- Size: medium 50%, large 30%, small 20%
- Colors: Natural horse colors (brown, black, chestnut, gray) 70%, vibrant/fantasy 30%
- Accessories: 80% saddle, 40% goggles, 60% bridle
- Patterns: solid 50%, spotted 20%, dappled 15%, other 15%

#### 1.4 Create Preset Skins Library
**File**: `/src/app/constants/preset-skins.ts` (NEW)

Define 15-20 preset skins:
- "Lightning Bolt" - white with yellow lightning, goggles, mohawk
- "Chubby Champion" - round body, happy expression, stars
- "Serious Racer" - muscular, determined, classic saddle
- "Party Pony" - gradient, wild mane, hearts
- "Sleepy Speedster" - sleepy eyes, flowing mane, purple dappled
- "Goofy Galloper" - silly expression, oversized goggles
- "Elegant Equine" - long neck, braided mane, ornate saddle
- "Tiny Titan" - small size, fierce expression, crown
- "Rainbow Runner" - gradient pattern, excited, stars
- "Classic Thoroughbred" - athletic, normal features
- (+ 5-10 more variations)

#### 1.5 Rewrite Horse SVG Component
**File**: `/src/app/race/horse/horse.html`

Transform from simple ellipses to modular SVG system:
- Expand viewBox from 64x64 to 80x80 for more detail
- Use `<path>` elements with Bezier curves for realistic horse body shape
- Separate rendering for: body, head, legs, face features, accessories, patterns
- Scale based on size (0.8x small, 1x medium, 1.2x large)
- Adjust proportions based on shape (thin = narrower, chubby = rounder)
- **KEEP existing leg animation CSS** (gallop keyframes with staggered delays)
- Use CSS filters for pattern overlays
- Limit to ~50 SVG elements per horse for performance

**File**: `/src/app/race/horse/horse.ts`

Add computed signal for appearance-based styling, keep existing leftPosition and animationClass logic.

#### 1.6 Create Customizer UI Component
**Files**: `/src/app/race/horse-customizer/` (NEW directory)
- `horse-customizer.ts`
- `horse-customizer.html`
- `horse-customizer.css`

Modal dialog with three tabs:
1. **Auto Random**: Grid preview of all horses with "Regenerate All" button
2. **Preset Skins**: Gallery of preset thumbnails, click to apply to selected horse
3. **Manual Customize**: Horse list (left) + live preview (center) + controls (right)

Performance optimizations:
- OnPush change detection
- Virtual scrolling for 20+ horses
- Debounce preview updates (300ms)
- Pre-generated preset thumbnails

#### 1.7 Integrate with Setup Flow
**File**: `/src/app/race/setup-form/setup-form.html`

Add "Customize Horse Appearances" button after name submission, opens customizer modal.

**File**: `/src/app/race/race.ts`

Wire up customizer modal, pass horses array from RaceEngineService.

#### 1.8 Update Race Engine
**File**: `/src/app/services/race-engine.service.ts`

In `initializeRace()` method:
- Generate random appearance for each horse using HorseAppearanceService
- Try to load saved appearance from localStorage if name matches
- Assign appearance to horse object

---

## Feature 2: Song Selection Dropdown (Medium Priority)

### Current State
- `SoundService.playGallop()` uses `getRandomVariantUrl()` to select gallop-loop-1 through gallop-loop-6
- Random selection happens once per sound load
- No UI for user selection

### Target State
- Dropdown in race-controls component
- "Random 🎲" option (default) - recalculates on each race start
- List of available gallop sounds (gallop-loop-1 through gallop-loop-6)
- Changeable anytime, even during race

### Implementation Steps

#### 2.1 Update Sound Service
**File**: `/src/app/services/sound.service.ts`

Add signals:
```typescript
readonly selectedGallopSound = signal<string | 'random'>('random');
readonly availableGallopSounds = signal<string[]>([]);
```

Methods:
- `detectAvailableGallopSounds()` - Populate available sounds array (1-6)
- `getSelectedGallopUrl()` - Return selected URL or random from available
- `setGallopSound(selection)` - Update selection, restart if currently playing
- Modify `playGallop()` to use `getSelectedGallopUrl()`

**Fix**: Update `play()` method to accept custom URL and clear cached sound if URL changed.

#### 2.2 Add Dropdown to Race Controls
**File**: `/src/app/race/race-controls/race-controls.html`

Add `<select>` in controls-left section:
```html
<select
  class="sound-selector"
  [value]="selectedGallopSound()"
  (change)="handleGallopSoundChange($event.target.value)"
  [disabled]="!soundEnabled()"
>
  <option value="random">Random 🎲</option>
  <option value="...">Gallop Sound 1</option>
  <!-- ... -->
</select>
```

**File**: `/src/app/race/race-controls/race-controls.ts`

Add inputs for `selectedGallopSound` and `availableGallopSounds`, output for `gallopSoundChange`.

**File**: `/src/app/race/race-controls/race-controls.css`

Style dropdown to match existing button aesthetics.

#### 2.3 Wire Up in Race Component
**File**: `/src/app/race/race.ts`

Connect race-controls dropdown to SoundService via event handler.

---

## Feature 3: Save and Reuse Names (Medium Priority)

### Current State
- SetupForm validates 2-30 names via textarea
- No persistence between sessions
- No export/import functionality

### Target State
- Store last used names in localStorage
- "Use Last Names" button to quick reload
- Export/import functionality (JSON format)
- Interactive name editor (add/remove individual names)
- Preserve ability to paste bulk text

### Implementation Steps

#### 3.1 Create Storage Service
**File**: `/src/app/services/storage.service.ts` (NEW)

```typescript
@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly STORAGE_KEY = 'horse-race-settings';

  saveSettings(settings: StoredRaceSettings): void;
  loadSettings(): StoredRaceSettings | null;
  saveLastNames(names: string[]): void;
  getLastNames(): string[] | null;
  exportSettings(): string;
  importSettings(jsonString: string): StoredRaceSettings | null;
}

interface StoredRaceSettings {
  customizationMode: CustomizationMode;
  lastNames: string[];
  customAppearances: Record<string, HorseAppearance>; // name -> appearance
  selectedGallopSound: string | 'random';
}
```

#### 3.2 Enhance Setup Form
**File**: `/src/app/race/setup-form/setup-form.html`

Add quick actions row:
- "Use Last Names" button (disabled if no saved names)
- "Export Names" button (exports to JSON file)
- "Import Names" button (file picker for JSON import)

Add editor mode toggle:
- Default: Textarea (bulk paste mode)
- Alternative: Interactive list editor (add/remove individual names)
- Toggle button to switch between modes

Interactive editor:
```html
<div class="name-list-editor">
  @for (name of namesList(); track $index) {
    <div class="name-item">
      <input [(value)]="name" />
      <button (click)="removeNameAtIndex($index)">×</button>
    </div>
  }
  <button (click)="addEmptyName()">+ Add Name</button>
</div>
```

**File**: `/src/app/race/setup-form/setup-form.ts`

Add signals:
- `editorMode: signal<'textarea' | 'list'>('textarea')`
- `namesList: signal<string[]>([])`
- `hasLastNames: computed(() => storage.getLastNames() !== null)`

Methods:
- `handleLoadLastNames()` - Load from storage
- `handleExport()` - Create JSON blob and download
- `handleImport(event)` - Parse JSON file and load names
- `toggleEditorMode()` - Switch between textarea and list
- `updateNameAtIndex()`, `removeNameAtIndex()`, `addEmptyName()`

On submit: `storage.saveLastNames(names)` to persist.

#### 3.3 Integrate with Race Engine
**File**: `/src/app/services/race-engine.service.ts`

In `initializeRace()`:
- Check StorageService for saved appearance by name
- Use saved appearance if exists, otherwise generate random

---

## Feature 4: Fix Finish Line Behavior (High Priority)

### Current State (line 142 in race-engine.service.ts)
```typescript
if (newPosition >= this.config.trackLength && finishTime === null) {
  finishTime = this.elapsedTime();
  rank = this.getNextRank();
}
```
- Finish detection at position 1000 (100% of track)
- Position capped at 1000: `Math.min(horse.position + steps, this.config.trackLength)`
- Visual finish line CSS: `right: 40px`
- Horses stop exactly at finish line, don't cross it

### Target State
- Finish detection when horse reaches **first point** of finish line (~96% of track)
- Horses continue past finish line (~102% of track) then stop
- Keep finished horses visible on screen

### Math
- Track length: 1000 units
- Visual finish line at `right: 40px` ≈ 96% of track width
- **Finish line position**: 960 units (trigger finish)
- **Max position**: 1020 units (stop moving)

### Implementation Steps

#### 4.1 Update Race Config
**File**: `/src/app/models/horse.model.ts`

```typescript
export interface RaceConfig {
  trackLength: number;         // 1000
  finishLinePosition: number;  // 960 (NEW)
  maxPosition: number;         // 1020 (NEW)
  updateInterval: number;
  minSteps: number;
  maxSteps: number;
}
```

#### 4.2 Update Race Engine Logic
**File**: `/src/app/services/race-engine.service.ts`

Initialize config:
```typescript
private readonly config: RaceConfig = {
  trackLength: 1000,
  finishLinePosition: 960,
  maxPosition: 1020,
  updateInterval: 100,
  minSteps: 1,
  maxSteps: 6
};
```

Update `updateRace()` method:
```typescript
const updatedHorses = horses.map(horse => {
  // If finished, continue moving slowly to maxPosition
  if (horse.finishTime !== null) {
    if (horse.position < this.config.maxPosition) {
      const slowSteps = Math.floor(Math.random() * 2) + 1;
      return {
        ...horse,
        position: Math.min(horse.position + slowSteps, this.config.maxPosition)
      };
    }
    return horse; // Stopped
  }

  // Normal racing
  const steps = Math.floor(Math.random() * this.config.maxSteps) + this.config.minSteps;
  const newPosition = horse.position + steps;

  let finishTime = horse.finishTime;
  let rank = horse.rank;

  // NEW: Detect finish at finishLinePosition (not trackLength)
  if (newPosition >= this.config.finishLinePosition && finishTime === null) {
    finishTime = this.elapsedTime();
    rank = this.getNextRank();
  }

  // Allow position to exceed finish line up to maxPosition
  const cappedPosition = Math.min(newPosition, this.config.maxPosition);

  return { ...horse, position: cappedPosition, finishTime, rank };
});
```

Update race end condition:
```typescript
// Race ends when all horses finished AND stopped moving
const allStopped = updatedHorses.every(h =>
  h.position >= this.config.maxPosition || h.finishTime === null
);

if (allStopped && updatedHorses.every(h => h.finishTime !== null)) {
  this.finishRace();
}
```

**No CSS changes needed**: `[style.left.%]="(position/1000)*100"` will naturally allow positions > 100%.

---

## Implementation Order

### Phase 1: Quick Wins (Features 3 & 4)
1. **Storage Service** - No dependencies, foundation for others
2. **Fix Finish Line Behavior** - Simple math change, high priority, no dependencies
3. **Save/Reuse Names** - Uses storage service, improves UX immediately

**Time estimate**: 3-4 hours
**Testing**: Verify name persistence, finish line accuracy, horses visible past finish

### Phase 2: Sound Enhancement (Feature 2)
4. **Song Selection Dropdown** - Independent feature, uses existing sound service

**Time estimate**: 2-3 hours
**Testing**: Switch songs during race, verify random selection on race start

### Phase 3: Horse Customization (Feature 1 - HIGHEST PRIORITY)
5. **Data models** - Appearance interfaces and types
6. **Appearance service** - Random generation + preset skins library
7. **Preset skins** - 15-20 pre-designed horses
8. **Improved horse SVG** - Rewrite with modular components
9. **Customizer UI** - Modal with three modes
10. **Integration** - Wire everything together

**Time estimate**: 10-12 hours
**Testing**: 30 custom horses at 60fps, all three modes, save/load appearances

**Total estimated time**: 15-19 hours

---

## Performance Targets

### Horse Customization
- 30 horses initial render: < 100ms
- Race loop iteration with 30 custom horses: < 50ms
- Customizer modal open: < 200ms
- Preset thumbnail generation: < 50ms each
- Memory: < 5MB localStorage

### Strategies
- OnPush change detection everywhere
- Computed signals for derived data
- SVG optimization: max 50 elements per horse
- Virtual scrolling in customizer for 20+ horses
- Debounce appearance preview updates (300ms)
- Pre-compute static SVG paths at initialization
- Reuse `<use>` elements for repeated patterns

---

## Critical Files Summary

### New Files (9)
```
src/app/models/horse-appearance.model.ts
src/app/services/horse-appearance.service.ts
src/app/services/storage.service.ts
src/app/constants/preset-skins.ts
src/app/race/horse-customizer/horse-customizer.ts
src/app/race/horse-customizer/horse-customizer.html
src/app/race/horse-customizer/horse-customizer.css
```

### Modified Files (12)
```
src/app/models/horse.model.ts                    (add appearance, update RaceConfig)
src/app/services/race-engine.service.ts          (finish logic, appearance integration)
src/app/services/sound.service.ts                (song selection, fix getRandomVariantUrl)
src/app/race/horse/horse.html                    (modular SVG system)
src/app/race/horse/horse.css                     (size variations, keep animations)
src/app/race/horse/horse.ts                      (appearance rendering logic)
src/app/race/setup-form/setup-form.ts            (name editor, import/export)
src/app/race/setup-form/setup-form.html          (interactive UI)
src/app/race/setup-form/setup-form.css           (new UI styling)
src/app/race/race-controls/race-controls.ts      (sound dropdown)
src/app/race/race-controls/race-controls.html    (dropdown HTML)
src/app/race/race.ts                             (wire up features)
```

---

## Key Architectural Decisions

1. **Appearance System**: Modular design with separate body/face/accessories/patterns interfaces for independent customization
2. **Three Modes**: Auto-random (default/zero friction), presets (fun/easy), manual (full control)
3. **Deterministic Random**: Use name as seed for consistent appearances across replays
4. **Storage by Name**: Map name → appearance so same person always gets their custom horse
5. **Signal-Based**: All state uses Angular signals for reactive updates
6. **Performance First**: OnPush detection, computed signals, SVG optimization, max 50 elements per horse
7. **Preserve Workflow**: Dual input modes (textarea + interactive) for different user preferences

---

## Success Criteria

✅ Horses look significantly more detailed and horse-like (not ant-like)
✅ Three customization modes work seamlessly (auto-random, preset, manual)
✅ All parts customizable (body, face, accessories, patterns)
✅ 30 custom horses render at 60fps
✅ Song selection dropdown works during race
✅ Names persist and reload from localStorage
✅ Export/import names functionality
✅ Horses finish at visual finish line and continue past it
✅ Finished horses remain visible on screen
✅ All animations preserved (especially leg galloping)
✅ Maintains OnPush detection and signal-based architecture
