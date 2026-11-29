import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-018',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly position = signal({ x: 0, y: 0 });
  handle(event: MouseEvent) {
    this.position.set({ x: event.offsetX, y: event.offsetY });
  }
}
