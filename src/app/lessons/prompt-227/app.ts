import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Edit, edits, queueEdit, removeEdit } from './queue';

@Component({
  selector: 'app-prompt-227',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly name = signal('Offline student item');
  readonly pending = signal<Edit[]>([]);
  readonly status = signal('Ready');
  constructor() {
    void this.refresh();
  }
  async refresh() {
    this.pending.set(await edits());
  }
  async save() {
    await queueEdit({ id: crypto.randomUUID(), name: this.name(), created: Date.now() });
    await this.refresh();
  }
  async sync() {
    this.status.set('Synchronizing');
    for (const edit of await edits()) {
      try {
        const response = await fetch('/api/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Idempotency-Key': edit.id },
          body: JSON.stringify(edit),
        });
        if (!response.ok) {
          this.status.set('Server rejected update; retained for reconciliation');
          return;
        }
        await removeEdit(edit.id);
      } catch {
        this.status.set('Offline; pending updates retained');
        return;
      }
    }
    await this.refresh();
    this.status.set('All queued edits acknowledged');
  }
}
