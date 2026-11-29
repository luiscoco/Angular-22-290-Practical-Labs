import { Component, afterNextRender, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-158',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly theme = signal<'light' | 'dark'>('light');
  readonly message = signal('');
  constructor() {
    afterNextRender(() => {
      try {
        const saved = localStorage.getItem('prompt158-theme');
        if (saved === 'dark') this.theme.set(saved);
      } catch {
        this.message.set('Storage unavailable; using in-memory state');
      }
    });
  }
  setTheme(value: 'light' | 'dark') {
    this.theme.set(value);
    try {
      localStorage.setItem('prompt158-theme', value);
      this.message.set('Preference stored');
    } catch {
      this.message.set('Preference remains in memory only');
    }
  }
}
