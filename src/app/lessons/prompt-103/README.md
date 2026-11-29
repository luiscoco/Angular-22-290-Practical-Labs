# Prompt 103: Route metadata

Build dynamic page titles and breadcrumbs using route data.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-103**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Static lesson metadata and the route title are visible and the document title matches.

![Application output](../../../../docs/screenshots/prompt-103.png)

## Concepts explained through this application

- **Title**: Set browser page titles.
- **Route data**: Store navigation metadata.
- **Breadcrumb**: Render activated-route metadata.

Route data carries feature metadata, while the route title participates in document-title updates. The snapshot is suitable here because the configured static metadata does not change during this component instance.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-prompt-103',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly route = inject(ActivatedRoute);
  readonly metadata = this.route.snapshot.data;
  readonly title = toSignal(this.route.title, { initialValue: '' });
}
```

### Working template

```html
<h2>Route metadata</h2>
<p>Route title: {{title()}}</p>
<pre>{{metadata | json}}</pre>
```

## Try it step by step

1. Inspect this route’s title and data properties.
2. Compare the browser tab title.
3. Discuss using static metadata for breadcrumbs without hard-coding labels in many components.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming data creates breadcrumb markup automatically.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-103", title:'Course metadata demonstration' }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
