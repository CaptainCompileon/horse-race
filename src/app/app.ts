import { Component } from '@angular/core';
import { Race } from './race/race';

@Component({
  selector: 'app-root',
  imports: [Race],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
