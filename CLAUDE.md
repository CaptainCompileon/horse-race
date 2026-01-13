# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a horse racing game built with Angular 21. Colleagues' names are entered, then computer-controlled horses race automatically with random movement to decide who will be the next moderator. The application uses standalone components, signals for state management, Tailwind CSS 4.x for styling, Howler.js for sound, and Vitest for testing.

## Common Commands

### Development
- `npm start` or `ng serve` - Start development server at http://localhost:4200
- `npm run watch` - Build with watch mode in development configuration

### Testing
- `npm test` or `ng test` - Run unit tests with Vitest

### Building
- `npm run build` - Production build (outputs to `dist/`)
- Build configurations: `production` (default) and `development`

### Code Generation
- `ng generate component <name>` - Generate new standalone component
- `ng generate --help` - List all available schematics

## Architecture

### Project Structure
- `src/app/app.ts` - Root component using signals
- `src/app/app.config.ts` - Application-level providers configuration
- `src/app/app.routes.ts` - Route definitions (currently empty)
- `src/styles.css` - Global styles with Tailwind CSS imports
- `public/` - Static assets

### Key Conventions
- Components use `.ts`, `.html`, and `.css` file extensions (not `.component.ts`)
- Root component is named `App` (not `AppComponent`)
- All components are standalone by default (Angular v21+)
- Signals are used for reactive state management

### TypeScript Configuration
- Strict mode enabled with additional checks:
  - `noImplicitOverride`
  - `noPropertyAccessFromIndexSignature`
  - `noImplicitReturns`
  - `noFallthroughCasesInSwitch`
- Angular compiler has strict templates and injection parameters enabled

### Styling
- Tailwind CSS 4.x is configured via PostCSS
- Global styles imported in `src/styles.css`
- Component-specific styles use relative paths

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

### Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `computed()` for derived state
- Set `changeDetection: ChangeDetectionStrategy.OnPush` in `@Component` decorator
- Prefer inline templates for small components
- Prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- When using external templates/styles, use paths relative to the component TS file.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like (`new Date()`) are available.
- Do not write arrow functions in templates (they are not supported).

## Services

- Design services around a single responsibility
- Use the `providedIn: 'root'` option for singleton services
- Use the `inject()` function instead of constructor injection

## Horse Racing Game Architecture

This application is a single-page horse racing game with three distinct phases managed by `RaceEngineService`.

### Application Flow

1. **Setup Phase** (`raceState === 'setup'`)
   - `SetupForm` component collects 2-30 participant names
   - Validates input and emits names array
   - Main `Race` component calls `RaceEngineService.initializeRace(names)`

2. **Race Phase** (`raceState === 'ready' | 'racing' | 'paused'`)
   - `RaceTrack` displays horses in horizontal lanes
   - Each horse moves randomly 1-6 steps every 100ms on a 1000-step track
   - `Leaderboard` shows top 5 horses sorted by position/finish time
   - `RaceTimer` displays elapsed time in MM:SS.mmm format
   - `RaceControls` provides Start/Pause/Resume/Clear buttons

3. **Results Phase** (`raceState === 'finished'`)
   - `Results` component shows podium and complete rankings
   - Winner is announced as the next moderator
   - Options to replay with same participants or start new race

### Core Services

**`RaceEngineService`** - Central state management using signals
- `horses` signal: Array of Horse objects with position, color, finishTime, rank
- `raceState` signal: Current phase of the race
- `elapsedTime` signal: Race timer in milliseconds
- `leaderboard` computed: Horses sorted by finish time or position
- Race loop runs via `setInterval` at 100ms intervals when racing
- Random movement: `Math.floor(Math.random() * 6) + 1` steps per tick
- Finish detection: `position >= 1000 && finishTime === null`

**`SoundService`** - Howler.js wrapper for audio
- Infrastructure ready but requires audio files in `public/assets/sounds/`
- Expected files: `race-start.mp3`, `gallop-loop.mp3`, `finish.mp3`, `crowd-ambient.mp3`
- Gracefully handles missing sound files

### Key Data Models

**`Horse` interface** (`src/app/models/horse.model.ts`)
```typescript
interface Horse {
  id: string;          // UUID
  name: string;        // Participant name
  color: string;       // From JOCKEY_COLORS array
  position: number;    // 0-1000 on track
  finishTime: number | null;  // Milliseconds elapsed when finished
  rank: number | null;        // Final placement (1st, 2nd, etc)
}
```

**`RaceState` type**: `'setup' | 'ready' | 'racing' | 'paused' | 'finished'`

### Component Hierarchy

```
App (root)
└── Race (smart component, manages race flow)
    ├── SetupForm (setup phase only)
    ├── RaceControls (race/results phase)
    ├── RaceTimer (race phase only)
    ├── RaceTrack (race phase only)
    │   └── HorseComponent (@for loop, one per horse)
    ├── Leaderboard (race phase only, sidebar)
    └── Results (results phase only)
```

### Visual Design

- **Track**: Green gradient background with horizontal lane dividers (70px per lane)
- **Horses**: SVG graphics with brown horse body and colored jockey overlay
- **Animations**: CSS keyframe galloping animation (0.4s loop) when racing
- **Colors**: 30 distinct vibrant colors from `JOCKEY_COLORS` array
- **Responsive**: Grid layout with sidebar on desktop, stacked on mobile

### Important Implementation Details

- **Lane System**: Each horse renders in its own lane to prevent overlap using CSS positioning
- **Position Binding**: `[style.left.%]="(horse().position / 1000) * 100"` for smooth movement
- **Performance**: OnPush change detection on all components, supports 30 horses at 60fps
- **Type Safety**: Explicit `number | null` types required for finish times and ranks
- **Race Duration**: Typically 30-60 seconds (1000 steps ÷ ~3.5 avg steps ÷ 10 ticks/sec)
