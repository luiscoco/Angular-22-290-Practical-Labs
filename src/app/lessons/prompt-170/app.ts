import { Component, signal } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-prompt-170',
  standalone: true,
  imports: [MatButtonModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly dark = signal(false);
  readonly spacious = signal(false);
}
