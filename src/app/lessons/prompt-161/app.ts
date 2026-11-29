import { Component, signal } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-prompt-161',
  standalone: true,
  imports: [MatButtonModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly clicks = signal(0);
  readonly increment = (n: number) => n + 1;
}
