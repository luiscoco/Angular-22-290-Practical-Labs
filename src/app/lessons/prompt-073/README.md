# Prompt 073: Dependency injection

Use inject() for constructor-free service injection.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-073**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The report follows changes to its injected inventory dependency.

![Application output](../../../../docs/screenshots/prompt-073.png)

## Concepts explained through this application

- **inject()**: Resolve a dependency.
- **Injection context**: Required during resolution.
- **Type inference**: The token determines the result type.

DI constructs a service graph. A component asks for a report service, which depends on inventory; the component does not manually assemble the chain.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, computed, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
class Inventory {
  readonly count = signal(3);
  add() {
    this.count.update((n) => n + 1);
  }
}
@Injectable({ providedIn: 'root' })
class ReportService {
  readonly inventory = inject(Inventory);
  summary() {
    return 'Inventory contains ' + this.inventory.count() + ' items';
  }
}

@Component({
  selector: 'app-prompt-073',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly report = inject(ReportService);
  readonly summary = computed(() => this.report.summary());
}
```

### Working template

```html
<h2>Dependency chain</h2>
<p>{{summary()}}</p>
<button (click)="report.inventory.add()">Increase inventory</button>
```

## Try it step by step

1. Inspect ReportService’s dependency.
2. Increase inventory.
3. Follow the injection graph in DevTools.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Calling inject() later in an ordinary event callback.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/di/defining-dependency-providers
- https://angular.dev/guide/di/dependency-injection-context
