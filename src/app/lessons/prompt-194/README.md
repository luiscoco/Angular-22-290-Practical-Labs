# Prompt 194: Lazy services

Measure the effect of dynamically importing expensive services using injectAsync().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-194**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The first access loads the exporter chunk and every run records its measured completion time.

![Application output](../../../../docs/screenshots/prompt-194.png)

## Concepts explained through this application

- **injectAsync**: Create a lazy getter.
- **Import**: Delay service code.
- **Measurement**: Compare first and later calls.

injectAsync returns a lazy getter for a dynamically imported service. The measurement includes both first-load overhead and the service operation; repeated access reuses the module/service according to injector scope.

### Working TypeScript

This is the example component source.

```typescript
import { Component, injectAsync, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-prompt-194',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly exporter = injectAsync(() =>
    import('./exporter').then((module) => module.ReportExporter),
  );
  readonly measurements = signal<string[]>([]);
  async run() {
    const start = performance.now();
    const service = await this.exporter();
    const count = service.export();
    this.measurements.update((values) => [
      ...values,
      'Processed ' + count + ' rows in ' + (performance.now() - start).toFixed(2) + ' ms',
    ]);
  }
}
```

### Working template

```html
<h2>Measure lazy service access</h2>
<button (click)="run()">Load and run exporter</button>
<pre>{{measurements() | json}}</pre>
```

## Try it step by step

1. Record Network on the first click.
2. Run the exporter again.
3. Compare actual cold/warm durations rather than assuming a fixed improvement.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Importing ReportExporter eagerly elsewhere and defeating the split.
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
    return Array.from({ length: 20000 }, (_, i) => 20000 - i).sort((a, b) => a - b).length;
  }
}
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/injectAsync
