import { Component } from '@angular/core';
import { Race } from './race/race';

@Component({
  selector: 'app-root',
  imports: [Race],
  templateUrl: './app.html',
  host: {
    class: 'block min-h-screen w-full'
  }
})
export class App {}
