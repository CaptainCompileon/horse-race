# Horse Racing Game - Implementation Prompt

## Task
Implement a horse racing game in Angular 21 where colleagues' names are entered before the race, then computer-controlled horses race automatically with random movement to decide who will be the next moderator.

## Context
- **Framework**: Angular 21 with standalone components, signals, Tailwind CSS 4.x, Vitest
- **Visual Reference**: See `horse-race-image.png` in the project root for the desired aesthetic
- **Detailed Plan**: See `.claude/plans/quirky-stirring-elephant.md` for complete implementation specifications

## Core Requirements
1. **Setup Phase**: Form to enter 2-30 colleague names
2. **Race Phase**: Horses move randomly 1-3 steps every 100ms on 1000-step track
3. **Display**: Colorful toy horses with galloping animations, live leaderboard, timer
4. **Features**: Sound effects, pause/resume, race replay, final results with times

## Key Technical Details
- **Random Movement**: `Math.floor(Math.random() * 3) + 1` every 100ms
- **State Management**: Use signals with RaceEngineService
- **Animation**: CSS keyframes for galloping (0.4s loop)
- **Sound**: Howler.js for race start, gallop loop, finish, crowd ambiance
- **Performance**: Support 30 horses at 60fps with OnPush change detection

## Instructions
1. Read the detailed plan at `.claude/plans/quirky-stirring-elephant.md`
2. Review the reference image at `horse-race-image.png`
3. Follow the 8 implementation phases in order:
   - Phase 1: Foundation (models, services, colors)
   - Phase 2: Setup & Controls
   - Phase 3: Race Track & Horses
   - Phase 4: Leaderboard
   - Phase 5: Results & Replay
   - Phase 6: Sound & Polish
   - Phase 7: Responsive & Accessibility
   - Phase 8: Testing

## Quick Start
```bash
npm install howler uuid
npm install --save-dev @types/howler
```

## Component Architecture
```
src/app/
├── race/                          # Main feature
│   ├── race.ts/html/css          # Smart component
│   ├── setup-form/               # Name entry (2-30)
│   ├── race-track/               # Green field + lanes
│   ├── horse/                    # Individual horse + animation
│   ├── leaderboard/              # Live rankings
│   ├── race-timer/               # MM:SS.mmm format
│   ├── race-controls/            # Start/Pause/Resume
│   └── results/                  # Final leaderboard + replay
├── services/
│   ├── race-engine.service.ts    # Core state (signals)
│   └── sound.service.ts          # Howler.js wrapper
├── models/
│   └── horse.model.ts            # Horse, RaceState interfaces
└── constants/
    └── colors.ts                 # 30 vibrant jockey colors
```

## Critical Implementation Notes
- **Lane System**: Each horse must be in its own horizontal lane (70px tall) to prevent overlap
- **Horse Graphics**: Use simple SVG (provided in plan) or free assets from SVG Repo
- **Position Binding**: `[style.left.%]="(horse().position / 1000) * 100"`
- **Finish Detection**: `position >= 1000 && finishTime === null`
- **Race Duration**: ~30-60 seconds average (1000 steps ÷ 2 avg steps ÷ 10 ticks/sec)
- **Timer Format**: `MM:SS.mmm` (e.g., "00:08.234")
- **Colors**: Use JOCKEY_COLORS array for vibrant, distinct colors

## Success Criteria
- ✅ Smooth animations with 30 horses
- ✅ True random movement (independent per horse)
- ✅ Accessible (WCAG AA, keyboard controls)
- ✅ Sound effects at appropriate moments
- ✅ Race replay with same/new participants

## Additional Resources
- **Sound Files**: Freesound.org, Zapsplat.com, Mixkit.co
- **Search Terms**: "race start horn", "horse gallop loop", "victory fanfare", "crowd ambient"
- **SVG Resources**: SVG Repo, Heroicons, Lucide icons

---

**Start by reading the full plan file, then proceed with implementation phase by phase.**
