import { Component, input, computed, ChangeDetectionStrategy } from '@angular/core';
import { Horse } from '../../models/horse.model';

@Component({
  selector: 'app-horse',
  imports: [],
  templateUrl: './horse.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HorseComponent {
  readonly horse = input.required<Horse>();
  readonly isRacing = input.required<boolean>();
  readonly trackLength = input.required<number>();

  protected readonly leftPosition = computed(() => {
    return (this.horse().position / this.trackLength()) * 100;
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
      case 'thin': return 17;
      case 'athletic': return 19;
      case 'muscular': return 20;
      case 'chubby': return 22;
      default: return 19;
    }
  });

  protected readonly bodyHeight = computed(() => {
    const shape = this.horse().appearance.body.shape;
    switch (shape) {
      case 'thin': return 11;
      case 'athletic': return 12;
      case 'muscular': return 13;
      case 'chubby': return 15;
      default: return 12;
    }
  });

  // Eye styling
  protected readonly eyeSize = computed(() => {
    const size = this.horse().appearance.face.eyeSize;
    return size === 'small' ? 3 : size === 'large' ? 4 : 3.5;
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
      case 'short': return 'M47,23 Q50,17 54,23 Q51,25 47,23';
      case 'flowing': return 'M45,23 Q51,13 58,18 Q56,27 50,29 Q46,28 45,23';
      case 'braided': return 'M46,22 L50,17 L54,22 L50,25 L54,29 L49,28 Z';
      case 'mohawk': return 'M46,21 Q49,13 52,21 Q55,13 58,21 L55,24 Q51,21 46,24 Z';
      case 'wild': return 'M44,24 Q48,14 51,22 Q54,12 58,21 Q58,28 52,29 Q47,30 44,24';
      default: return 'M47,23 Q50,17 54,23 Q51,25 47,23';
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
