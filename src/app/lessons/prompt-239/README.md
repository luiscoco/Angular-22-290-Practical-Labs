# Prompt 239: Full-stack application

Build an Angular 22 inventory management application connected to a .NET 11 REST API with authentication, CRUD, filtering, pagination, and tests.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-239**. Run `npm run api` in another terminal for examples that call `/api`.

## Inventory API setup

Install the .NET 11 SDK and start the backend in another terminal:

```powershell
npm run api:dotnet
```

The Angular development proxy forwards `/inventory` to port 4401. Follow the
[backend guide](../../../../backend/README.md), then use **Connect classroom manager session**
in the application. Verify the integrated workflow with `npm run test:inventory:e2e`.

## What students should observe

Authenticated Angular actions operate on the .NET inventory API rather than an in-browser imitation.

![Application output](../../../../docs/screenshots/prompt-239.png)

## Concepts explained through this application

- **API contract**: Type paginated data.
- **Resource**: React to page changes.
- **Server**: Own authentication and validation.

This example calls a separate real ASP.NET API through the development proxy. The backend validates requests and permissions, persists data to its local JSON store and supplies paged query results. Classroom identity is explicitly local; production OIDC configuration is separate.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prompt-239',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly query = signal('');
  readonly page = signal(1);
  readonly name = signal('New inventory item');
  readonly result = signal<{ items: { id: string; name: string; stock: number }[]; total: number }>(
    { items: [], total: 0 },
  );
  readonly status = signal('Start npm run api:dotnet before connecting');
  login() {
    this.http.post('/inventory/session', { role: 'manager' }).subscribe({
      next: () => {
        this.status.set('Authenticated .NET session');
        this.load();
      },
      error: () => this.status.set('Start the .NET 11 backend on port 4401'),
    });
  }
  load() {
    this.http
      .get<{ items: { id: string; name: string; stock: number }[]; total: number }>(
        '/inventory/products',
        { params: { q: this.query(), page: this.page(), size: 5 } },
      )
      .subscribe({
        next: (value) => this.result.set(value),
        error: (error) => this.status.set('Inventory request failed: ' + error.status),
      });
  }
  create() {
    this.http
      .post('/inventory/products', { name: this.name(), stock: 10 })
      .subscribe(() => this.load());
  }
  remove(id: string) {
    this.http.delete('/inventory/products/' + id).subscribe(() => this.load());
  }
  next() {
    this.page.update((n) => n + 1);
    this.load();
  }
  restock(item: { id: string; name: string; stock: number }) {
    this.http
      .put('/inventory/products/' + item.id, { name: item.name, stock: item.stock + 1 })
      .subscribe(() => this.load());
  }
}
```

### Working template

```html
<h2>Angular + .NET inventory application</h2>
<button (click)="login()">Connect classroom manager session</button
><label>Search inventory<input [ngModel]="query()" (ngModelChange)="query.set($event)" /></label
><button (click)="load()">Load inventory</button
><label>New item<input [ngModel]="name()" (ngModelChange)="name.set($event)" /></label
><button (click)="create()">Create inventory item</button>
<p role="status">{{status()}}</p>
<table>
  <thead>
    <tr>
      <th>Item</th>
      <th>Stock</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    @for(item of result().items;track item.id){
    <tr>
      <td>{{item.name}}</td>
      <td>{{item.stock}}</td>
      <td>
        <button (click)="restock(item)">Restock {{item.name}}</button
        ><button (click)="remove(item.id)">Delete {{item.name}}</button>
      </td>
    </tr>
    }
  </tbody>
</table>
<p>Total: {{result().total}}; page {{page()}}</p>
<button (click)="next()">Next inventory page</button>
```

## Try it step by step

1. Run the .NET 11 API using the [backend README](../../../../backend/README.md).
2. Connect the local manager session and inspect the HttpOnly cookie.
3. Create, search, paginate and delete inventory, then run backend and browser contract tests.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Trusting TypeScript interfaces as runtime validation of API JSON.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/http-resource
- https://learn.microsoft.com/aspnet/core/web-api/
