# Prompt 112: CRUD operations

Implement product creation, retrieval, updates, and deletion.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-112**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

CRUD actions change the server-backed product list; unauthorized deletion is rejected.

![Application output](../../../../docs/screenshots/prompt-112.png)

## Concepts explained through this application

- **GET**: Retrieve data.
- **POST / PATCH**: Create or update data.
- **DELETE**: Remove a resource.

GET, POST, PATCH and DELETE express distinct API operations. Successful writes refresh the read model. Deletion is enforced by the classroom backend’s session/role check rather than button visibility alone.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Product {
  id: string;
  name: string;
  price: number;
}

@Component({
  selector: 'app-prompt-112',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly items = signal<Product[]>([]);
  readonly message = signal('');
  readonly name = signal('New course');
  load() {
    this.http.get<Product[]>('/api/products').subscribe((xs) => this.items.set(xs));
  }
  login() {
    this.http
      .post('/api/session', { role: 'instructor' })
      .subscribe(() => this.message.set('Local instructor session ready'));
  }
  add() {
    this.http
      .post<Product>('/api/products', { name: this.name(), price: 12, stock: 5 })
      .subscribe(() => this.load());
  }
  rename() {
    const first = this.items()[0];
    if (first)
      this.http
        .patch('/api/products/' + first.id, { name: first.name + ' updated' })
        .subscribe(() => this.load());
  }
  remove() {
    const first = this.items()[0];
    if (first)
      this.http.delete('/api/products/' + first.id).subscribe({
        next: () => this.load(),
        error: () => this.message.set('Use a local instructor session before deleting'),
      });
  }
}
```

### Working template

```html
<h2>REST product workflow</h2>
<button (click)="login()">Start local instructor session</button
><button (click)="load()">Read products</button
><input
  aria-label="New product name"
  [ngModel]="name()"
  (ngModelChange)="name.set($event)"
/><button (click)="add()">Create</button><button (click)="rename()">Rename first</button
><button (click)="remove()">Delete first</button>
<p role="status">{{message()}}</p>
<ul>
  @for(item of items();track item.id){
  <li>{{item.name}} — {{item.price}}</li>
  }
</ul>
```

## Try it step by step

1. Start the API and read products.
2. Create and rename an item.
3. Start the classroom instructor session, then delete an item.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Retrying mutations without an idempotency policy.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/making-requests
- https://angular.dev/guide/http/interceptors
