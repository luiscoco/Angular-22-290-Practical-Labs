# Prompt 006: TypeScript configuration

Configure strict typing, path aliases, and Angular compiler options.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-006**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Null renders No value; Angular renders ANGULAR; the safe implementation builds under strict checking.

![Application output](../../../../docs/screenshots/prompt-006.png)

## Concepts explained through this application

- **strict**: Enable TypeScript safety checks.
- **strictTemplates**: Check Angular template types.
- **paths**: Map an import alias to source files.

The signal’s union type models an absent value. Optional chaining and nullish coalescing produce a defined string for the template. Strict compilation rejects the unsafe alternative before the app ships.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-006',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly value = signal<string | null>(null);
  readonly safe = computed(() => this.value()?.toUpperCase() ?? 'No value');
}
```

### Working template

```html
<h2>Strict TypeScript boundary</h2>
<p>{{ safe() }}</p>
<button (click)="value.set('Angular')">Set a string</button>
<button (click)="value.set(null)">Set null</button>
```

## Try it step by step

1. Inspect strict and strictTemplates in the workspace tsconfig files.
2. Switch between null and a string.
3. Replace the safe read with an unsafe nullable method call and run npm run build; then undo the change.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using any to silence a real model error.
- Disabling strict checking instead of handling missing data.
- Configuring an alias differently in build and test tools.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/reference/configs/angular-compiler-options
- https://www.typescriptlang.org/tsconfig/paths.html
