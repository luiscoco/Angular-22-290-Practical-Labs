# Prompt 075: Provider scopes

Demonstrate application, route, component, and local service scopes.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-075**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The two local counters are independent.

![Application output](../../../../docs/screenshots/prompt-075.png)

## Concepts explained through this application

- **Root scope**: Share an app-level instance.
- **Component scope**: Create a subtree-specific instance.
- **Lifetime**: Follow the owning injector.

Each ScopedCounter element creates its own provider instance. Provider placement determines state ownership and lifetime, not just a service’s class name.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, inject, signal } from '@angular/core';

@Injectable()
class ScopedCount {
  readonly value = signal(0);
}
@Component({
  selector: 'scoped-counter',
  providers: [ScopedCount],
  template:
    '<section><button (click)="count.value.update(increment)">Local count: {{count.value()}}</button></section>',
})
class ScopedCounter {
  readonly count = inject(ScopedCount);
  readonly increment = (n: number) => n + 1;
}

@Component({
  selector: 'app-prompt-075',
  standalone: true,
  imports: [ScopedCounter],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Independent component scopes</h2>
<scoped-counter /><scoped-counter />
```

## Try it step by step

1. Increment the first instance.
2. Verify the second stays unchanged.
3. Move the provider to a common ancestor in a controlled exercise and compare sharing.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming a component provider is the same instance as the root provider.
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
