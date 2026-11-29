import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval, map } from 'rxjs';

@Component({
  selector: 'app-prompt-087',
  standalone: true,
  imports: [AsyncPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly ticks = interval(500).pipe(map((n) => 'Emission ' + n));
}
