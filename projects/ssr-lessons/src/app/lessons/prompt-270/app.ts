import { Component, afterNextRender, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-270',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly message = signal('Server and client agree on this structure');
  constructor() {
    afterNextRender(() => this.message.set('Hydrated safely through Angular state'));
  }
}
