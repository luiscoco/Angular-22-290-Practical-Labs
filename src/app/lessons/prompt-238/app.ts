import { JsonPipe } from '@angular/common';
import { Component, Injector, inject, signal } from '@angular/core';

import { declareExperimentalWebMcpTool } from '@angular/core';

@Component({
  selector: 'app-prompt-238',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly status = signal('Experiment not activated');
  readonly courses = signal(['Signals', 'Routing']);
  private readonly owner = inject(Injector);
  async activate() {
    if (!('modelContext' in navigator)) {
      this.status.set('Experimental WebMCP is unavailable in this browser');
      return;
    }
    try {
      await declareExperimentalWebMcpTool(
        {
          name: 'list_classroom_courses',
          description: 'Read the public classroom course names; no mutations or secrets.',
          inputSchema: { type: 'object', properties: {}, additionalProperties: false },
          execute: async () => JSON.stringify(this.courses()),
        },
        this.owner,
      );
      this.status.set(
        'Read-only experimental Angular tool registered until this view is destroyed',
      );
    } catch {
      this.status.set('Browser rejected the experimental registration');
    }
  }
}
