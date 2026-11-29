import { Component } from '@angular/core';

import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-prompt-168',
  standalone: true,
  imports: [ScrollingModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly rows = Array.from({ length: 10000 }, (_, id) => ({ id, name: 'Row ' + id }));
  readonly trackId = (_: number, row: { id: number }) => row.id;
}
