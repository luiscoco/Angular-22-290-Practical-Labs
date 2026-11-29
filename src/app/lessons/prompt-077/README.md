# Prompt 077: Async injection

Lazy-load a reporting service using injectAsync().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-077**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The exporter module loads on demand and returns its message.

![Application output](../../../../docs/screenshots/prompt-077.png)

## Concepts explained through this application

- **injectAsync()**: Return a lazy service getter.
- **Dynamic import**: Split service code into a chunk.
- **Auto-provision**: Let DI construct the service after loading.

injectAsync creates a getter in the owning injection context. Calling the getter triggers the dynamic import and service resolution; awaiting injectAsync itself would not do that work.

### Working TypeScript

This is the example component source.

```typescript
import { Component, injectAsync, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-077',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly exporter = injectAsync(() => import('./exporter').then((m) => m.ReportExporter));
  readonly result = signal('Not loaded');
  async run() {
    try {
      const service = await this.exporter();
      this.result.set(service.export());
    } catch {
      this.result.set('Import failed');
    }
  }
}
```

### Working template

```html
<h2>Lazy service code</h2>
<button (click)="run()">Load exporter</button>
<p role="status">{{result()}}</p>
```

## Try it step by step

1. Open Network tooling before the first click.
2. Load the exporter and inspect its lazy chunk.
3. Click again and compare the cached module/service behavior.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Awaiting injectAsync itself instead of calling its returned getter.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: exporter.ts](exporter.ts)

### exporter.ts

```typescript
import { Injectable } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class ReportExporter {
  export() {
    return 'Report exporter loaded on demand';
  }
}
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/injectAsync
- https://angular.dev/best-practices/performance/lazy-loading-services
