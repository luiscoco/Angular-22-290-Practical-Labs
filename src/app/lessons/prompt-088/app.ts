import { Component, ElementRef, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-prompt-088',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  readonly status = signal('');
  focus() {
    this.field().nativeElement.focus();
    this.status.set('Input focused');
  }
}
