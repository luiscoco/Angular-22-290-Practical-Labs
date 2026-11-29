import { Component, signal } from '@angular/core';

import { MenuBar, MenuItem } from '@angular/aria/menu';

@Component({
  selector: 'app-prompt-175',
  standalone: true,
  imports: [MenuBar, MenuItem],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly action = signal('No action');
}
