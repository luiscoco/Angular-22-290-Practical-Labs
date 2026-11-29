import { Component, injectAsync, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-077',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly exporter = injectAsync(() => import('./exporter').then((m) => m.ReportExporter));
  readonly result = signal('Not loaded');
  async run() {
    try {
      const service = await this.exporter();
      this.result.set(service.export());
    } catch {
      this.result.set('Import failed');
    }
  }
}
