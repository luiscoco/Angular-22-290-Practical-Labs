# Prompt 015: Strict null checks

Handle optional values safely in components, services, and templates.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-015**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The label alternates between Book and Nothing selected safely.

![Application output](../../../../docs/screenshots/prompt-015.png)

## Concepts explained through this application

- **Narrowing**: Check absence before property access.
- **Optional chaining**: Read safely with ?. .
- **Nullish fallback**: Use ?? for null or undefined.

The nullable type represents a real UI state. Optional chaining and a fallback render both possibilities. A non-null assertion would suppress a compiler check without making a value exist.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-015',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly selected = signal<{ name: string } | null>(null);
}
```

### Working template

```html
<h2>Optional selection</h2>
<button (click)="selected.set({name:'Book'})">Select</button
><button (click)="selected.set(null)">Clear</button>
<p>{{ selected()?.name ?? 'Nothing selected' }}</p>
```

## Try it step by step

1. Observe the empty selection.
2. Select and clear.
3. Replace the guarded read with a non-null assertion and discuss why it hides a possible runtime absence.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using a non-null assertion as if it checked runtime data.
- Using OR fallback when zero or an empty string is valid.
- Reading asynchronous data before it exists.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://www.typescriptlang.org/tsconfig/strictNullChecks.html
- https://angular.dev/guide/templates/control-flow
