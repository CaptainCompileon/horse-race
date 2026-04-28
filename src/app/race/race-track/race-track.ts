import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { Horse } from '../../models/horse.model';
import { HorseComponent } from '../horse/horse';

@Component({
  selector: 'app-race-track',
  imports: [HorseComponent],
  templateUrl: './race-track.html',
  styleUrl: './race-track.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RaceTrack {
  readonly horses = input.required<Horse[]>();
  readonly isRacing = input.required<boolean>();
  readonly trackLength = input.required<number>();
}
