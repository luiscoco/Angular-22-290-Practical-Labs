import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, effect, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-055',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly theme = signal('light');
  readonly applied = signal('');
  constructor() {
    const browser = isPlatformBrowser(inject(PLATFORM_ID));
    effect(() => {
      const theme = this.theme();
      if (browser) {
        localStorage.setItem('prompt55-theme', theme);
        this.applied.set('Stored ' + theme);
      }
    });
  }
}
