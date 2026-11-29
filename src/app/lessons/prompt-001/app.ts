import { Component, VERSION, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-001',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  version = VERSION.full;
  ready = signal(false);
}
