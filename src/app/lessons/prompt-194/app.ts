import { JsonPipe } from '@angular/common';
import { Component, injectAsync, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-194',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly exporter = injectAsync(() =>
    import('./exporter').then((module) => module.ReportExporter),
  );
  readonly measurements = signal<string[]>([]);
  async run() {
    const start = performance.now();
    const service = await this.exporter();
    const count = service.export();
    this.measurements.update((values) => [
      ...values,
      'Processed ' + count + ' rows in ' + (performance.now() - start).toFixed(2) + ' ms',
    ]);
  }
}
