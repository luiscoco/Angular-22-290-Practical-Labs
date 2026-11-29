import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-224',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly rtl = signal(false);
  readonly direction = computed(() => (this.rtl() ? 'rtl' : 'ltr'));
}
