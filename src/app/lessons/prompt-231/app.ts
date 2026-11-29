import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-231',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly config = {
    servers: {
      'angular-cli': { type: 'stdio', command: 'npx', args: ['-y', '@angular/cli@22.3.0', 'mcp'] },
    },
  };
  readonly copied = signal(false);
  async copy() {
    await navigator.clipboard.writeText(JSON.stringify(this.config, null, 2));
    this.copied.set(true);
  }
}
