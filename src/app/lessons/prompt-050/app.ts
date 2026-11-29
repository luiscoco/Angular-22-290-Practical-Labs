import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-050',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly user = signal<{ profile: { name: string } } | null>(null);
}
