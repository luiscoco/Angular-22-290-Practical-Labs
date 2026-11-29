# Prompt 044: Conditional rendering

Build conditional views using @if, @else if, and @else.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-044**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Exactly the matching idle, loading or ready branch is present.

![Application output](../../../../docs/screenshots/prompt-044.png)

## Concepts explained through this application

- **@if**: Render the first matching condition.
- **@else if**: Check another condition.
- **@else**: Render when earlier conditions do not match.

@if creates the matching view and removes the previous branch. Its condition reads a Signal, so state changes notify the template.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-044',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = signal<'idle' | 'loading' | 'ready'>('idle');
}
```

### Working template

```html
<h2>Conditional views</h2>
<button (click)="state.set('loading')">Loading</button
><button (click)="state.set('ready')">Ready</button
><button (click)="state.set('idle')">Reset</button>@if(state()==='loading'){
<p role="status">Loading courses...</p>
}@else if(state()==='ready'){
<section>Courses are ready.</section>
}@else{
<p>Choose a state.</p>
}
```

## Try it step by step

1. Activate each state.
2. Inspect which elements exist in the DOM.
3. Compare structural creation with merely hiding an existing element.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Forgetting a block closing brace.
- Using separate independent conditions for mutually exclusive views.
- Assuming a hidden branch remains in the DOM.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/control-flow
