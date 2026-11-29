# Prompt 039: Render callbacks

Use afterNextRender and afterEveryRender for browser-specific DOM work.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-039**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The initial browser-rendered panel width replaces the starting zero.

![Application output](../../../../docs/screenshots/prompt-039.png)

## Concepts explained through this application

- **afterNextRender**: Register work for the next render.
- **afterEveryRender**: Observe subsequent completed renders.
- **Browser-only work**: Callbacks are skipped during SSR.

afterNextRender schedules browser DOM work after Angular rendering. The example deliberately measures once; continuous resize tracking would require an observer and cleanup.

### Working TypeScript

This is the example component source.

```typescript
import { Component, ElementRef, afterNextRender, signal, viewChild } from '@angular/core';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-039',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  readonly measured = signal(0);
  constructor() {
    afterNextRender(() =>
      this.measured.set(Math.round(this.panel().nativeElement.getBoundingClientRect().width)),
    );
  }
}
```

### Working template

```html
<h2>Measure after rendering</h2>
<section #panel>Angular must render this panel before it can be measured.</section>
<p>Initial browser width: {{measured()}} px</p>
```

## Try it step by step

1. Observe the width after the initial browser render.
2. Inspect where the DOM read runs.
3. Reload at a different viewport width and compare the measurement.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Calling browser DOM APIs eagerly during server rendering.
- Registering render callbacks outside an injection context.
- Interleaving layout reads and writes unnecessarily.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/lifecycle
- https://angular.dev/guide/ssr
