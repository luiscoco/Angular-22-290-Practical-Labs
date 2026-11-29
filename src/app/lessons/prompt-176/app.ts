import { Component, signal } from '@angular/core';

import { Toolbar, ToolbarWidget } from '@angular/aria/toolbar';

@Component({
  selector: 'app-prompt-176',
  standalone: true,
  imports: [Toolbar, ToolbarWidget],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly bold = signal(false);
  readonly italic = signal(false);
}
