import { Component, Injectable, afterNextRender, inject, signal } from '@angular/core';

@Injectable()
class RequestState {
  readonly count = signal(0);
}

@Component({
  selector: 'app-prompt-190',
  standalone: true,
  imports: [],
  providers: [RequestState],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly owned = inject(RequestState);
  readonly width = signal<number | null>(null);
  constructor() {
    this.owned.count.set(1);
    afterNextRender(() => this.width.set(window.innerWidth));
  }
}
