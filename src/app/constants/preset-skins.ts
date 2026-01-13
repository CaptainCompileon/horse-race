import { PresetSkin } from '../models/horse-appearance.model';

export const PRESET_SKINS: PresetSkin[] = [
  {
    id: 'lightning-bolt',
    name: 'Lightning Bolt',
    description: 'White speed demon with yellow lightning and mohawk mane',
    appearance: {
      body: {
        shape: 'athletic',
        size: 'medium',
        neckLength: 'medium',
        bodyColor: '#FFFFFF'
      },
      face: {
        eyeColor: '#4169E1',
        eyeSize: 'large',
        eyeStyle: 'excited',
        maneStyle: 'mohawk',
        maneColor: '#FFD700',
        hasBlaze: false,
        expression: 'fierce'
      },
      accessories: {
        saddleStyle: 'racing',
        saddleColor: '#FFD700',
        hasRacingNumber: true,
        numberPosition: 'side',
        hasGoggles: true,
        hasBridle: true,
        decorations: [
          { type: 'lightning', position: 'body' }
        ]
      },
      patterns: {
        pattern: 'solid',
        markings: []
      }
    }
  },
  {
    id: 'chubby-champion',
    name: 'Chubby Champion',
    description: 'Round and jolly with a happy demeanor and stars',
    appearance: {
      body: {
        shape: 'chubby',
        size: 'large',
        neckLength: 'short',
        bodyColor: '#FFB6C1'
      },
      face: {
        eyeColor: '#000000',
        eyeSize: 'large',
        eyeStyle: 'goofy',
        maneStyle: 'short',
        maneColor: '#FF1493',
        hasBlaze: true,
        expression: 'happy'
      },
      accessories: {
        saddleStyle: 'ornate',
        saddleColor: '#FFD700',
        hasRacingNumber: true,
        numberPosition: 'saddle',
        hasGoggles: false,
        hasBridle: true,
        decorations: [
          { type: 'stars', position: 'body' },
          { type: 'hearts', position: 'saddle' }
        ]
      },
      patterns: {
        pattern: 'solid',
        markings: [
          { type: 'socks', location: 'legs', color: '#FFFFFF' }
        ]
      }
    }
  },
  {
    id: 'serious-racer',
    name: 'Serious Racer',
    description: 'Muscular thoroughbred focused on winning',
    appearance: {
      body: {
        shape: 'muscular',
        size: 'large',
        neckLength: 'medium',
        bodyColor: '#654321'
      },
      face: {
        eyeColor: '#000000',
        eyeSize: 'medium',
        eyeStyle: 'determined',
        maneStyle: 'short',
        maneColor: '#000000',
        hasBlaze: false,
        expression: 'focused'
      },
      accessories: {
        saddleStyle: 'racing',
        saddleColor: '#C0C0C0',
        hasRacingNumber: true,
        numberPosition: 'center',
        hasGoggles: false,
        hasBridle: true,
        decorations: []
      },
      patterns: {
        pattern: 'dappled',
        secondaryColor: '#8B7355',
        markings: []
      }
    }
  },
  {
    id: 'party-pony',
    name: 'Party Pony',
    description: 'Gradient rainbow runner with wild mane and hearts',
    appearance: {
      body: {
        shape: 'athletic',
        size: 'medium',
        neckLength: 'medium',
        bodyColor: '#FF6B6B'
      },
      face: {
        eyeColor: '#32CD32',
        eyeSize: 'large',
        eyeStyle: 'excited',
        maneStyle: 'wild',
        maneColor: '#B39DDB',
        hasBlaze: true,
        expression: 'silly'
      },
      accessories: {
        saddleStyle: 'western',
        saddleColor: '#FFD93D',
        hasRacingNumber: true,
        numberPosition: 'side',
        hasGoggles: true,
        hasBridle: true,
        decorations: [
          { type: 'hearts', position: 'body' },
          { type: 'stars', position: 'head' }
        ]
      },
      patterns: {
        pattern: 'gradient',
        secondaryColor: '#4ECDC4',
        markings: []
      }
    }
  },
  {
    id: 'sleepy-speedster',
    name: 'Sleepy Speedster',
    description: 'Purple dappled racer who looks tired but runs fast',
    appearance: {
      body: {
        shape: 'thin',
        size: 'medium',
        neckLength: 'long',
        bodyColor: '#B39DDB'
      },
      face: {
        eyeColor: '#4169E1',
        eyeSize: 'small',
        eyeStyle: 'sleepy',
        maneStyle: 'flowing',
        maneColor: '#9575CD',
        hasBlaze: false,
        expression: 'neutral'
      },
      accessories: {
        saddleStyle: 'racing',
        saddleColor: '#7E57C2',
        hasRacingNumber: true,
        numberPosition: 'center',
        hasGoggles: false,
        hasBridle: true,
        decorations: []
      },
      patterns: {
        pattern: 'dappled',
        secondaryColor: '#9575CD',
        markings: [
          { type: 'star', location: 'face', color: '#FFFFFF' }
        ]
      }
    }
  },
  {
    id: 'goofy-galloper',
    name: 'Goofy Galloper',
    description: 'Silly expression, oversized goggles, and stripes',
    appearance: {
      body: {
        shape: 'athletic',
        size: 'small',
        neckLength: 'short',
        bodyColor: '#FFD93D'
      },
      face: {
        eyeColor: '#000000',
        eyeSize: 'large',
        eyeStyle: 'goofy',
        maneStyle: 'mohawk',
        maneColor: '#FF8A5B',
        hasBlaze: true,
        expression: 'silly'
      },
      accessories: {
        saddleStyle: 'classic',
        saddleColor: '#FF6B6B',
        hasRacingNumber: true,
        numberPosition: 'side',
        hasGoggles: true,
        hasBridle: true,
        decorations: [
          { type: 'stripes', position: 'body' }
        ]
      },
      patterns: {
        pattern: 'striped',
        secondaryColor: '#FF8A5B',
        markings: []
      }
    }
  },
  {
    id: 'elegant-equine',
    name: 'Elegant Equine',
    description: 'Long neck, braided mane, ornate saddle - pure class',
    appearance: {
      body: {
        shape: 'thin',
        size: 'medium',
        neckLength: 'long',
        bodyColor: '#FFFFFF'
      },
      face: {
        eyeColor: '#8B4513',
        eyeSize: 'medium',
        eyeStyle: 'normal',
        maneStyle: 'braided',
        maneColor: '#C0C0C0',
        hasBlaze: true,
        expression: 'neutral'
      },
      accessories: {
        saddleStyle: 'ornate',
        saddleColor: '#FFD700',
        hasRacingNumber: false,
        numberPosition: 'center',
        hasGoggles: false,
        hasBridle: true,
        decorations: [
          { type: 'crown', position: 'head' }
        ]
      },
      patterns: {
        pattern: 'solid',
        markings: [
          { type: 'stockings', location: 'legs', color: '#E0E0E0' }
        ]
      }
    }
  },
  {
    id: 'tiny-titan',
    name: 'Tiny Titan',
    description: 'Small but fierce with a crown and determined look',
    appearance: {
      body: {
        shape: 'muscular',
        size: 'small',
        neckLength: 'short',
        bodyColor: '#8B4513'
      },
      face: {
        eyeColor: '#FF4500',
        eyeSize: 'small',
        eyeStyle: 'determined',
        maneStyle: 'short',
        maneColor: '#000000',
        hasBlaze: false,
        expression: 'fierce'
      },
      accessories: {
        saddleStyle: 'racing',
        saddleColor: '#FFD700',
        hasRacingNumber: true,
        numberPosition: 'center',
        hasGoggles: true,
        hasBridle: true,
        decorations: [
          { type: 'crown', position: 'head' }
        ]
      },
      patterns: {
        pattern: 'solid',
        markings: []
      }
    }
  },
  {
    id: 'rainbow-runner',
    name: 'Rainbow Runner',
    description: 'Gradient pattern, excited energy, and stars everywhere',
    appearance: {
      body: {
        shape: 'athletic',
        size: 'medium',
        neckLength: 'medium',
        bodyColor: '#4ECDC4'
      },
      face: {
        eyeColor: '#FF1493',
        eyeSize: 'large',
        eyeStyle: 'excited',
        maneStyle: 'flowing',
        maneColor: '#FFD93D',
        hasBlaze: true,
        expression: 'happy'
      },
      accessories: {
        saddleStyle: 'racing',
        saddleColor: '#FF6B6B',
        hasRacingNumber: true,
        numberPosition: 'side',
        hasGoggles: true,
        hasBridle: true,
        decorations: [
          { type: 'stars', position: 'body' },
          { type: 'stars', position: 'head' }
        ]
      },
      patterns: {
        pattern: 'gradient',
        secondaryColor: '#B39DDB',
        markings: []
      }
    }
  },
  {
    id: 'classic-thoroughbred',
    name: 'Classic Thoroughbred',
    description: 'Traditional racing horse with perfect proportions',
    appearance: {
      body: {
        shape: 'athletic',
        size: 'medium',
        neckLength: 'medium',
        bodyColor: '#A0522D'
      },
      face: {
        eyeColor: '#000000',
        eyeSize: 'medium',
        eyeStyle: 'normal',
        maneStyle: 'short',
        maneColor: '#654321',
        hasBlaze: true,
        expression: 'focused'
      },
      accessories: {
        saddleStyle: 'racing',
        saddleColor: '#8B4513',
        hasRacingNumber: true,
        numberPosition: 'center',
        hasGoggles: false,
        hasBridle: true,
        decorations: []
      },
      patterns: {
        pattern: 'solid',
        markings: [
          { type: 'blaze', location: 'face', color: '#FFFFFF' },
          { type: 'socks', location: 'legs', color: '#FFFFFF' }
        ]
      }
    }
  },
  {
    id: 'spotted-sprinter',
    name: 'Spotted Sprinter',
    description: 'Dalmatian-style spots with playful attitude',
    appearance: {
      body: {
        shape: 'athletic',
        size: 'medium',
        neckLength: 'medium',
        bodyColor: '#FFFFFF'
      },
      face: {
        eyeColor: '#000000',
        eyeSize: 'medium',
        eyeStyle: 'excited',
        maneStyle: 'wild',
        maneColor: '#000000',
        hasBlaze: false,
        expression: 'happy'
      },
      accessories: {
        saddleStyle: 'racing',
        saddleColor: '#FF6B6B',
        hasRacingNumber: true,
        numberPosition: 'side',
        hasGoggles: true,
        hasBridle: true,
        decorations: []
      },
      patterns: {
        pattern: 'spotted',
        secondaryColor: '#000000',
        markings: [
          { type: 'spots', location: 'body', color: '#000000' }
        ]
      }
    }
  },
  {
    id: 'midnight-stallion',
    name: 'Midnight Stallion',
    description: 'Dark and mysterious with flowing mane',
    appearance: {
      body: {
        shape: 'muscular',
        size: 'large',
        neckLength: 'medium',
        bodyColor: '#2F2F2F'
      },
      face: {
        eyeColor: '#4169E1',
        eyeSize: 'medium',
        eyeStyle: 'determined',
        maneStyle: 'flowing',
        maneColor: '#000000',
        hasBlaze: false,
        expression: 'fierce'
      },
      accessories: {
        saddleStyle: 'classic',
        saddleColor: '#C0C0C0',
        hasRacingNumber: true,
        numberPosition: 'center',
        hasGoggles: false,
        hasBridle: true,
        decorations: []
      },
      patterns: {
        pattern: 'solid',
        markings: [
          { type: 'star', location: 'face', color: '#FFFFFF' }
        ]
      }
    }
  },
  {
    id: 'pinto-pals',
    name: 'Pinto Pal',
    description: 'Classic brown and white pinto pattern',
    appearance: {
      body: {
        shape: 'athletic',
        size: 'medium',
        neckLength: 'medium',
        bodyColor: '#8B4513'
      },
      face: {
        eyeColor: '#8B4513',
        eyeSize: 'medium',
        eyeStyle: 'normal',
        maneStyle: 'flowing',
        maneColor: '#FFFFFF',
        hasBlaze: true,
        expression: 'neutral'
      },
      accessories: {
        saddleStyle: 'western',
        saddleColor: '#654321',
        hasRacingNumber: true,
        numberPosition: 'saddle',
        hasGoggles: false,
        hasBridle: true,
        decorations: []
      },
      patterns: {
        pattern: 'pinto',
        secondaryColor: '#FFFFFF',
        markings: []
      }
    }
  },
  {
    id: 'copper-comet',
    name: 'Copper Comet',
    description: 'Bright copper color with racing stripes',
    appearance: {
      body: {
        shape: 'athletic',
        size: 'medium',
        neckLength: 'medium',
        bodyColor: '#D2691E'
      },
      face: {
        eyeColor: '#000000',
        eyeSize: 'medium',
        eyeStyle: 'determined',
        maneStyle: 'short',
        maneColor: '#8B4513',
        hasBlaze: false,
        expression: 'focused'
      },
      accessories: {
        saddleStyle: 'racing',
        saddleColor: '#FFD700',
        hasRacingNumber: true,
        numberPosition: 'side',
        hasGoggles: true,
        hasBridle: true,
        decorations: [
          { type: 'lightning', position: 'body' }
        ]
      },
      patterns: {
        pattern: 'solid',
        markings: [
          { type: 'blaze', location: 'face', color: '#FFFFFF' }
        ]
      }
    }
  },
  {
    id: 'mint-marvel',
    name: 'Mint Marvel',
    description: 'Cool mint green with pastel accessories',
    appearance: {
      body: {
        shape: 'thin',
        size: 'medium',
        neckLength: 'long',
        bodyColor: '#A8E6CF'
      },
      face: {
        eyeColor: '#32CD32',
        eyeSize: 'medium',
        eyeStyle: 'normal',
        maneStyle: 'braided',
        maneColor: '#81C784',
        hasBlaze: false,
        expression: 'neutral'
      },
      accessories: {
        saddleStyle: 'ornate',
        saddleColor: '#FFFFFF',
        hasRacingNumber: true,
        numberPosition: 'saddle',
        hasGoggles: false,
        hasBridle: true,
        decorations: [
          { type: 'hearts', position: 'saddle' }
        ]
      },
      patterns: {
        pattern: 'solid',
        markings: []
      }
    }
  },
  {
    id: 'golden-glory',
    name: 'Golden Glory',
    description: 'Luxurious gold with ornate decorations',
    appearance: {
      body: {
        shape: 'muscular',
        size: 'large',
        neckLength: 'medium',
        bodyColor: '#FFD700'
      },
      face: {
        eyeColor: '#8B4513',
        eyeSize: 'medium',
        eyeStyle: 'normal',
        maneStyle: 'flowing',
        maneColor: '#FFA500',
        hasBlaze: true,
        expression: 'neutral'
      },
      accessories: {
        saddleStyle: 'ornate',
        saddleColor: '#FFD700',
        hasRacingNumber: false,
        numberPosition: 'center',
        hasGoggles: false,
        hasBridle: true,
        decorations: [
          { type: 'crown', position: 'head' },
          { type: 'stars', position: 'body' }
        ]
      },
      patterns: {
        pattern: 'solid',
        markings: []
      }
    }
  },
  {
    id: 'steel-speedster',
    name: 'Steel Speedster',
    description: 'Sleek gray with modern racing gear',
    appearance: {
      body: {
        shape: 'athletic',
        size: 'medium',
        neckLength: 'medium',
        bodyColor: '#696969'
      },
      face: {
        eyeColor: '#4169E1',
        eyeSize: 'medium',
        eyeStyle: 'determined',
        maneStyle: 'short',
        maneColor: '#4A4A4A',
        hasBlaze: false,
        expression: 'focused'
      },
      accessories: {
        saddleStyle: 'racing',
        saddleColor: '#C0C0C0',
        hasRacingNumber: true,
        numberPosition: 'center',
        hasGoggles: true,
        hasBridle: true,
        decorations: []
      },
      patterns: {
        pattern: 'dappled',
        secondaryColor: '#A9A9A9',
        markings: []
      }
    }
  },
  {
    id: 'bubble-gum-blast',
    name: 'Bubble Gum Blast',
    description: 'Bright pink with hearts and wild personality',
    appearance: {
      body: {
        shape: 'chubby',
        size: 'medium',
        neckLength: 'short',
        bodyColor: '#F48FB1'
      },
      face: {
        eyeColor: '#000000',
        eyeSize: 'large',
        eyeStyle: 'goofy',
        maneStyle: 'wild',
        maneColor: '#FF1493',
        hasBlaze: true,
        expression: 'silly'
      },
      accessories: {
        saddleStyle: 'western',
        saddleColor: '#FFD700',
        hasRacingNumber: true,
        numberPosition: 'side',
        hasGoggles: true,
        hasBridle: true,
        decorations: [
          { type: 'hearts', position: 'body' },
          { type: 'hearts', position: 'head' }
        ]
      },
      patterns: {
        pattern: 'solid',
        markings: []
      }
    }
  },
  {
    id: 'forest-phantom',
    name: 'Forest Phantom',
    description: 'Deep green with mysterious vibe',
    appearance: {
      body: {
        shape: 'thin',
        size: 'medium',
        neckLength: 'long',
        bodyColor: '#2E7D32'
      },
      face: {
        eyeColor: '#32CD32',
        eyeSize: 'medium',
        eyeStyle: 'normal',
        maneStyle: 'flowing',
        maneColor: '#1B5E20',
        hasBlaze: false,
        expression: 'neutral'
      },
      accessories: {
        saddleStyle: 'classic',
        saddleColor: '#4CAF50',
        hasRacingNumber: true,
        numberPosition: 'center',
        hasGoggles: false,
        hasBridle: true,
        decorations: []
      },
      patterns: {
        pattern: 'gradient',
        secondaryColor: '#81C784',
        markings: []
      }
    }
  },
  {
    id: 'turbo-teal',
    name: 'Turbo Teal',
    description: 'Vibrant teal with racing number and goggles',
    appearance: {
      body: {
        shape: 'athletic',
        size: 'medium',
        neckLength: 'medium',
        bodyColor: '#4ECDC4'
      },
      face: {
        eyeColor: '#000000',
        eyeSize: 'medium',
        eyeStyle: 'excited',
        maneStyle: 'mohawk',
        maneColor: '#00BCD4',
        hasBlaze: false,
        expression: 'happy'
      },
      accessories: {
        saddleStyle: 'racing',
        saddleColor: '#FFFFFF',
        hasRacingNumber: true,
        numberPosition: 'side',
        hasGoggles: true,
        hasBridle: true,
        decorations: [
          { type: 'lightning', position: 'body' }
        ]
      },
      patterns: {
        pattern: 'solid',
        markings: [
          { type: 'socks', location: 'legs', color: '#FFFFFF' }
        ]
      }
    }
  }
];
