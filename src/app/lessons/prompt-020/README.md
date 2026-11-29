# Prompt 020: TypeScript architecture

Apply dependency inversion, composition, and discriminated unions to an Angular feature.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-020**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The injected reader supplies Book and Pen without the component constructing that implementation.

![Application output](../../../../docs/screenshots/prompt-020.png)

## Concepts explained through this application

- **Port interface**: Describe the behavior the UI needs.
- **InjectionToken**: A runtime key for an erased interface.
- **State union**: Represent valid UI states explicitly.

The injection token is the runtime identity for an erased TypeScript interface. A provider selects the implementation. The component depends on Reader behavior rather than a concrete HTTP class.

### Working TypeScript

This is the example component source.

```typescript
import { Component, InjectionToken, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, of } from 'rxjs';

interface Reader {
  list(): Observable<string[]>;
}
const READER = new InjectionToken<Reader>('READER');
const memoryReader: Reader = { list: () => of(['Book', 'Pen']) };

@Component({
  selector: 'app-prompt-020',
  standalone: true,
  imports: [JsonPipe],
  providers: [{ provide: READER, useValue: memoryReader }],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly reader = inject(READER);
  readonly items = toSignal(this.reader.list(), { initialValue: [] as string[] });
}
```

### Working template

```html
<h2>Contract-driven architecture</h2>
<p>Injected reader output: {{ items() | json }}</p>
```

## Try it step by step

1. Inspect the Reader contract and token.
2. Replace the memoryReader provider with another Reader implementation.
3. Confirm the consumer template remains unchanged.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Trying to inject an interface that is erased at runtime.
- Coupling a component to a concrete HTTP implementation.
- Adding abstractions that do not simplify the feature.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/di/defining-dependency-providers
- https://angular.dev/api/core/InjectionToken
