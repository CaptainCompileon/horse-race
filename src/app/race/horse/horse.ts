import { Component, input, computed, ChangeDetectionStrategy } from '@angular/core';
import { Horse } from '../../models/horse.model';

@Component({
  selector: 'app-horse',
  imports: [],
  templateUrl: './horse.html',
  styleUrl: './horse.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HorseComponent {
  readonly horse = input.required<Horse>();
  readonly isRacing = input.required<boolean>();
  readonly trackLength = input.required<number>();

  protected readonly leftPosition = computed(() => {
    return (this.horse().position / this.trackLength()) * 100;
  });

  protected readonly animationClass = computed(() => {
    return this.isRacing() ? 'galloping' : '';
  });

  // Size scaling
  protected readonly sizeScale = computed(() => {
    const size = this.horse().appearance.body.size;
    return size === 'small' ? 0.8 : size === 'large' ? 1.2 : 1;
  });

  // Body shape proportions
  protected readonly bodyWidth = computed(() => {
    const shape = this.horse().appearance.body.shape;
    switch (shape) {
      case 'thin': return 14;
      case 'athletic': return 16;
      case 'muscular': return 18;
      case 'chubby': return 20;
      default: return 16;
    }
  });

  protected readonly bodyHeight = computed(() => {
    const shape = this.horse().appearance.body.shape;
    switch (shape) {
      case 'thin': return 10;
      case 'athletic': return 12;
      case 'muscular': return 14;
      case 'chubby': return 14;
      default: return 12;
    }
  });

  protected readonly neckLength = computed(() => {
    const length = this.horse().appearance.body.neckLength;
    return length === 'short' ? 8 : length === 'long' ? 14 : 11;
  });

  // Eye styling
  protected readonly eyeSize = computed(() => {
    const size = this.horse().appearance.face.eyeSize;
    return size === 'small' ? 1.5 : size === 'large' ? 2.5 : 2;
  });

  protected readonly eyeStyle = computed(() => {
    return this.horse().appearance.face.eyeStyle;
  });

  // Pattern rendering
  protected readonly hasPattern = computed(() => {
    return this.horse().appearance.patterns.pattern !== 'solid';
  });

  protected readonly patternId = computed(() => {
    return `pattern-${this.horse().id}`;
  });

  // Accessory visibility
  protected readonly showSaddle = computed(() => {
    return this.horse().appearance.accessories.saddleStyle !== 'none';
  });

  protected readonly showGoggles = computed(() => {
    return this.horse().appearance.accessories.hasGoggles;
  });

  protected readonly showBridle = computed(() => {
    return this.horse().appearance.accessories.hasBridle;
  });

  // Mane path based on style
  protected readonly manePath = computed(() => {
    const style = this.horse().appearance.face.maneStyle;
    switch (style) {
      case 'short': return 'M48,20 Q50,18 52,20 Q50,22 48,20';
      case 'flowing': return 'M48,20 Q52,15 54,18 Q52,22 50,25 Q48,23 48,20';
      case 'braided': return 'M48,20 L50,18 L52,20 L50,22 L48,24';
      case 'mohawk': return 'M48,15 Q50,12 52,15 L52,20 Q50,18 48,20 Z';
      case 'wild': return 'M46,20 Q48,14 50,18 Q52,13 54,19 Q53,22 50,24 Q48,22 46,20';
      default: return 'M48,20 Q50,18 52,20';
    }
  });

  // Expression offset for face
  protected readonly expressionTransform = computed(() => {
    const expression = this.horse().appearance.face.expression;
    switch (expression) {
      case 'happy': return 'translate(0, -1)';
      case 'silly': return 'translate(1, 0) rotate(5)';
      case 'fierce': return 'translate(0, 0) scale(1.1)';
      default: return 'translate(0, 0)';
    }
  });
}
