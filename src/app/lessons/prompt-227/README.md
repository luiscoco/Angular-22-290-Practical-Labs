# Prompt 227: Offline synchronization

Queue offline edits in IndexedDB and reconcile them after reconnection.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-227**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Queued edits survive offline reloads and synchronize once when the API becomes reachable.

![Application output](../../../../docs/screenshots/prompt-227.png)

## Concepts explained through this application

- **Queue**: Persist pending mutations.
- **Idempotency**: Prevent duplicate writes.
- **Conflict**: Reconcile server versions.

IndexedDB preserves edits across reloads. Entries are removed only after server acknowledgment, and the server deduplicates Idempotency-Key values; rejection retains data for explicit reconciliation.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { from, of } from 'rxjs';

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
```

### Working template

```html
<h2>Durable offline edit queue</h2>
<label>Product name<input [ngModel]="name()" (ngModelChange)="name.set($event)" /></label
><button (click)="save()">Queue edit locally</button><button (click)="sync()">Synchronize</button>
<p role="status">{{status()}}</p>
<pre>{{pending() | json}}</pre>
```

## Try it step by step

1. Go offline and queue an edit.
2. Reload to verify IndexedDB persistence.
3. Reconnect and synchronize; retrying the same ID must not create duplicates.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming navigator.onLine proves the API is reachable.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: queue.ts](queue.ts)

### queue.ts

```typescript
export interface Edit {
  id: string;
  name: string;
  created: number;
}
export function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('angular-classroom-edits', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('edits', { keyPath: 'id' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export async function queueEdit(edit: Edit) {
  const db = await database();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction('edits', 'readwrite');
    tx.objectStore('edits').put(edit);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}
export async function edits(): Promise<Edit[]> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('edits');
    const request = tx.objectStore('edits').getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    tx.oncomplete = () => db.close();
  });
}
export async function removeEdit(id: string) {
  const db = await database();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction('edits', 'readwrite');
    tx.objectStore('edits').delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API
- https://www.rfc-editor.org/rfc/rfc9110.html
