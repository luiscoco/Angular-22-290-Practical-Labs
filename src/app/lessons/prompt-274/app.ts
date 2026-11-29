import { Component, ElementRef, afterRenderEffect, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-274',
  imports: [FormsModule],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly width = signal(180);
  readonly measured = signal(0);
  readonly box = viewChild.required<ElementRef<HTMLElement>>('box');
  constructor() {
    afterRenderEffect({
      write: () => {
        const width = this.width();
        this.box().nativeElement.style.width = width + 'px';
        return width;
      },
      read: (writtenWidth) => {
        writtenWidth();
        this.measured.set(Math.round(this.box().nativeElement.getBoundingClientRect().width));
      },
    });
  }
}
