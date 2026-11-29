# Prompt 070: Resource architecture

Compare resource(), httpResource(), and HttpClient for different data workflows.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-070**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Saving adds a tag and refreshes the displayed list with separate saving/error state.

![Application output](../../../../docs/screenshots/prompt-070.png)

## Concepts explained through this application

- **resource()**: General asynchronous retrieval.
- **httpResource()**: Reactive HTTP retrieval.
- **HttpClient**: Explicit requests and mutation workflows.

A resource owns reactive read state. The explicit HttpClient mutation runs once per save action; a confirmed success refreshes the read model.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, httpResource } from '@angular/common/http';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-prompt-070',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly tags = httpResource<string[]>(() => '/api/tags');
  readonly name = signal('Forms');
  readonly saving = signal(false);
  readonly error = signal('');
  save() {
    this.saving.set(true);
    this.error.set('');
    this.http
      .post('/api/tags', { name: this.name() })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({ next: () => this.tags.reload(), error: () => this.error.set('Save failed') });
  }
}
```

### Working template

```html
<h2>Reads and mutations have different ownership</h2>
<input aria-label="New tag" [ngModel]="name()" (ngModelChange)="name.set($event)" /><button
  [disabled]="saving()"
  (click)="save()"
>
  Save tag</button
>@if(error()){
<p role="alert">{{error()}}</p>
}@if(tags.hasValue()){
<pre>{{tags.value() | json}}</pre>
}
```

## Try it step by step

1. Start the API.
2. Save a tag.
3. Inspect the POST followed by a refreshed GET.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Putting mutations inside automatically repeated resource loaders.
- Forgetting to subscribe to a mutation Observable.
- Choosing an abstraction without considering cancellation and state.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals/resource
- https://angular.dev/guide/http/http-resource
