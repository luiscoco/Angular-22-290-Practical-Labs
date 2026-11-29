# Prompt 080: DI architecture

Build a pluggable notification system with interchangeable implementations.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-080**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The feature renders the data source selected by its providers.

![Application output](../../../../docs/screenshots/prompt-080.png)

## Concepts explained through this application

- **Port**: Describe required behavior.
- **Token**: Connect a contract to DI.
- **Composition**: Select an implementation at the boundary.

A feature service depends on a contract selected at its composition boundary. Provider scope and interfaces express ownership while the view remains independent of a particular transport.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, InjectionToken, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, of } from 'rxjs';

interface DataSource {
  list(): Observable<string[]>;
}
const DATA_SOURCE = new InjectionToken<DataSource>('DATA_SOURCE');
@Injectable()
class FeatureService {
  readonly source = inject(DATA_SOURCE);
  load() {
    return this.source.list();
  }
}

@Component({
  selector: 'app-prompt-080',
  standalone: true,
  imports: [JsonPipe],
  providers: [
    FeatureService,
    { provide: DATA_SOURCE, useValue: { list: () => of(['Feature-owned', 'Contract-driven']) } },
  ],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly feature = inject(FeatureService);
  readonly items = toSignal(this.feature.load(), { initialValue: [] as string[] });
}
```

### Working template

```html
<h2>Feature composition boundary</h2>
<pre>{{items() | json}}</pre>
```

## Try it step by step

1. Trace component to feature service to data source token.
2. Swap the provided data source.
3. Keep the component unchanged and verify its output follows the new implementation.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Making a domain consumer construct its own infrastructure dependency.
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
