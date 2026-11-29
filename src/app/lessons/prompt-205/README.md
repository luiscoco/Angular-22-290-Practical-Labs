# Prompt 205: Authorization

Implement permission-aware UI and route guards backed by server-side authorization.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-205**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The viewer receives HTTP 403 even when calling the action directly; an instructor can delete.

![Application output](../../../../docs/screenshots/prompt-205.png)

## Concepts explained through this application

- **UI permission**: Guide the user.
- **Guard**: Control navigation.
- **Server policy**: Enforce access.

Hiding a button improves usability but provides no security boundary. The classroom server checks the role from its session before deletion; changing browser state does not bypass that check.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-prompt-205',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly role = signal('viewer');
  readonly result = signal('Choose a server role');
  login() {
    this.http
      .post('/api/session', { role: this.role() })
      .subscribe(() => this.result.set('Server session set to ' + this.role()));
  }
  remove() {
    this.http
      .post<{ id: string }>('/api/products', { name: 'Permission exercise', price: 1 })
      .pipe(switchMap((item) => this.http.delete('/api/products/' + item.id)))
      .subscribe({
        next: () => this.result.set('Server authorized deletion'),
        error: (error) => this.result.set('Server denied: ' + error.status),
      });
  }
}
```

### Working template

```html
<h2>UI permissions and server authority</h2>
<label
  >Classroom role<select [ngModel]="role()" (ngModelChange)="role.set($event)">
    <option>viewer</option>
    <option>instructor</option>
  </select></label
><button (click)="login()">Set classroom session</button>@if(role()==='instructor'){<button
  (click)="remove()"
>
  Authorized UI action</button
>}<button (click)="remove()">Attempt direct API deletion</button>
<p role="status">{{result()}}</p>
```

## Try it step by step

1. Sign in as viewer and attempt direct deletion.
2. Inspect the server 403.
3. Switch to instructor and retry.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating a hidden button or client guard as a security boundary.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing/route-guards
