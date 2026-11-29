import { JsonPipe } from '@angular/common';
import { Component, VERSION, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-234',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly current = VERSION.full;
  readonly report = signal<unknown>(null);
  async inspect() {
    this.report.set(await (await fetch('/upgrade-report.json')).json());
  }
}
