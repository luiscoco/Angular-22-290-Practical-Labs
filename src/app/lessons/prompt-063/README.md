# Prompt 063: Resource cancellation

Cancel obsolete requests using AbortSignal.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-063**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Rapid switching cancels an old request and renders the latest course.

![Application output](../../../../docs/screenshots/prompt-063.png)

## Concepts explained through this application

- **AbortSignal**: A cancellation request for the loader.
- **fetch option**: Pass the signal to the network API.
- **Request lifetime**: Follow resource parameter changes.

Changing params supersedes a loader. Forwarding abortSignal to fetch lets the browser cancel obsolete work instead of merely ignoring its eventual result.

### Working TypeScript

This is the example component source.

```typescript
import { Component, resource, signal } from '@angular/core';
import { delay } from 'rxjs';

@Component({
  selector: 'app-prompt-063',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly id = signal('signals');
  readonly cancelled = signal(0);
  readonly course = resource({
    params: () => this.id(),
    loader: async ({ params: id, abortSignal }) => {
      abortSignal.addEventListener('abort', () => this.cancelled.update((n) => n + 1), {
        once: true,
      });
      const response = await fetch('/api/courses/' + id + '?delay=1500', { signal: abortSignal });
      if (!response.ok) throw new Error('Course failed');
      return response.json() as Promise<{ title: string }>;
    },
  });
}
```

### Working template

```html
<h2>Cancel superseded work</h2>
<button (click)="id.set('signals')">Signals</button
><button (click)="id.set('routing')">Routing</button>
<p>Selected: {{id()}}; cancellations: {{cancelled()}}</p>
@if(course.isLoading()){
<p>Loading selected course...</p>
}@if(course.hasValue()){
<p>{{course.value().title}}</p>
}
```

## Try it step by step

1. Start the API.
2. Switch course before the 1.5-second request finishes.
3. Inspect aborted requests and verify the latest selection wins.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Ignoring the supplied abortSignal.
- Assuming a Promise alone is cancellable.
- Treating an obsolete response as the current result.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals/resource
- https://angular.dev/guide/http/http-resource
