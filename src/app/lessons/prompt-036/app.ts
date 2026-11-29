import { Component, ElementRef, viewChild } from '@angular/core';

@Component({
  selector: 'app-prompt-036',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly field = viewChild<ElementRef<HTMLInputElement>>('field');
  focus() {
    this.field()?.nativeElement.focus();
  }
}
