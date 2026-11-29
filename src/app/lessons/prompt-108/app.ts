import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-108',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly supported = typeof window !== 'undefined' && 'navigation' in window;
  readonly enabled =
    typeof window !== 'undefined' &&
    new URL(window.location.href).searchParams.get('platformNavigation') === '1';
}
