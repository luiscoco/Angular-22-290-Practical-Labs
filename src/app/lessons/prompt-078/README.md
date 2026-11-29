# Prompt 078: Injection context

Use runInInjectionContext() for reusable utility functions.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-078**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The later button handler resolves the service successfully through the captured owner.

![Application output](../../../../docs/screenshots/prompt-078.png)

## Concepts explained through this application

- **Context**: DI resolution is synchronous.
- **Captured injector**: Preserve the intended owner.
- **runInInjectionContext**: Resolve during a later synchronous callback.

inject must run in an active synchronous DI context. Capturing an Injector during construction lets a later callback enter that context explicitly.

### Working TypeScript

This is the example component source.

```typescript
import {
  Component,
  Injectable,
  Injector,
  inject,
  runInInjectionContext,
  signal,
} from '@angular/core';

@Injectable({ providedIn: 'root' })
class MessageService {
  readonly text = 'Resolved through the captured injector';
}

@Component({
  selector: 'app-prompt-078',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly owner = inject(Injector);
  readonly result = signal('Not resolved');
  resolve() {
    this.result.set(runInInjectionContext(this.owner, () => inject(MessageService).text));
  }
}
```

### Working template

```html
<h2>Explicit injection context</h2>
<button (click)="resolve()">Resolve in captured context</button>
<p>{{result()}}</p>
```

## Try it step by step

1. Resolve from the event handler.
2. Inspect the captured Injector.
3. Remove runInInjectionContext in a controlled change and observe why a plain event handler is not an injection context.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming an injection context survives across an await boundary.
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
