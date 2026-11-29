import { Component, ElementRef, afterNextRender, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-prompt-039',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  readonly measured = signal(0);
  constructor() {
    afterNextRender(() =>
      this.measured.set(Math.round(this.panel().nativeElement.getBoundingClientRect().width)),
    );
  }
}
