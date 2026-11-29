import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-044',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = signal<'idle' | 'loading' | 'ready'>('idle');
}
