# Prompt 233: Standalone migration

Migrate an Angular NgModule-based application to standalone architecture.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-233**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The migrated counter runs without an NgModule and the legacy source is available for comparison.

![Application output](../../../../docs/screenshots/prompt-233.png)

## Concepts explained through this application

- **Standalone imports**: Declare dependencies.
- **Migration modes**: Convert incrementally.
- **Bootstrap**: Remove obsolete module wiring.

Standalone components declare their template dependencies locally. A real migration must also preserve providers, routing and bootstrap behavior; removing an NgModule file alone is insufficient.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-233',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(0);
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>Standalone migration result</h2>
<button (click)="count.update(increment)">Standalone clicks: {{count()}}</button>
<p>
  This runnable component has explicit imports and no owning NgModule. Compare the supplied
  before/after fixture and run the official schematic in a copy of a legacy project.
</p>
```

## Try it step by step

1. Use the migrated standalone counter.
2. Compare declaration ownership in before.ts.txt and app.ts.
3. Apply the official migration to a separate legacy checkout and verify each phase.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Deleting a module without preserving its providers and initialization behavior.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: before.ts.txt](before.ts.txt)
- [Supporting file: migration.md](migration.md)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/reference/migrations/standalone
