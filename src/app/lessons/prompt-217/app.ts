import { Component, signal } from '@angular/core';

import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-prompt-217',
  standalone: true,
  imports: [MatCheckboxModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly accepted = signal(false);
}
