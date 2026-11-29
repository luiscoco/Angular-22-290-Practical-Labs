import { Component, signal } from '@angular/core';

@Component({
  selector: 'theme-card',
  template: 'Theme follows my ancestor.',
  styles:
    ':host{display:block;padding:24px;background:var(--card-bg,#fff);color:var(--card-fg,#111);border-radius:10px}:host-context(.dark){--card-bg:#111827;--card-fg:#fff}',
})
class ThemeCard {}

@Component({
  selector: 'app-prompt-024',
  standalone: true,
  imports: [ThemeCard],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly dark = signal(false);
}
