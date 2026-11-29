# Prompt 240: Enterprise capstone

Build a production-oriented, multi-tenant Angular 22 SaaS dashboard with authentication, roles, Signal Forms, state management, real-time updates, accessibility, testing, and CI/CD.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-240**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Authorized tenant metrics and projects load, cross-tenant access fails, valid projects save through the server and live events update the dashboard.

![Application output](../../../../docs/screenshots/prompt-240.png)

## Concepts explained through this application

- **Tenant boundary**: Isolate every data path.
- **Feature state**: Scope owned data.
- **Quality gate**: Verify the entire workflow.

The capstone composes Signal Forms, reactive state, server-authorized tenant projects and real SSE updates. The server independently validates project names, tenant membership and instructor permissions. Local classroom data resets on API restart; production persistence and identity configuration are documented separately.

### Working TypeScript

This is the example component source.

```typescript
import { Component, DestroyRef, inject, model, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { FormField, form, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-240',
  standalone: true,
  imports: [FormField, FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly model = signal({ project: 'Accessible learning portal' });
  readonly fields = form(this.model, (path) => required(path.project));
  readonly tenant = signal('alpha');
  readonly data = signal<unknown>(null);
  readonly status = signal('Sign in to the classroom tenant');
  readonly events = signal<string[]>([]);
  private stream?: EventSource;
  constructor() {
    inject(DestroyRef).onDestroy(() => this.stream?.close());
  }
  login() {
    this.http.post('/api/session', { role: 'instructor' }).subscribe(() => {
      this.status.set('Instructor session ready');
      this.load();
    });
  }
  load() {
    this.http.get('/api/tenants/' + encodeURIComponent(this.tenant()) + '/dashboard').subscribe({
      next: (value) => this.data.set(value),
      error: (error) => {
        this.data.set(null);
        this.status.set('Tenant access denied: ' + error.status);
      },
    });
  }
  connect() {
    this.stream?.close();
    this.stream = new EventSource('/api/events');
    this.stream.onmessage = (event) =>
      this.events.update((values) => [event.data, ...values].slice(0, 5));
  }
  save() {
    if (this.fields().invalid()) return;
    this.http
      .post('/api/tenants/' + encodeURIComponent(this.tenant()) + '/projects', this.model())
      .subscribe({
        next: () => {
          this.status.set('Project saved on the tenant API');
          this.load();
        },
        error: (error) => this.status.set('Project save denied: ' + error.status),
      });
  }
}
```

### Working template

```html
<h2>Multi-tenant capstone dashboard</h2>
<button (click)="login()">Sign in as classroom instructor</button
><label
  >Tenant<select [ngModel]="tenant()" (ngModelChange)="tenant.set($event)">
    <option>alpha</option>
    <option>beta</option>
  </select></label
><button (click)="load()">Load tenant dashboard</button>
<pre>{{data() | json}}</pre>
<label>Project draft<input [formField]="fields.project" /></label
><button [disabled]="fields().invalid()" (click)="save()">Save tenant project</button
><button (click)="connect()">Connect real-time updates</button>
<ul>
  @for(event of events();track $index){
  <li>{{event}}</li>
  }
</ul>
<p role="status">{{status()}}</p>
```

## Try it step by step

1. Sign in and load permitted alpha.
2. Switch to beta and verify server-side membership denial.
3. Validate a project draft, connect the event stream, then review capstone tests and CI.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating a client tenant selector or tenant ID header as authorization.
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
- https://angular.dev/best-practices/security
