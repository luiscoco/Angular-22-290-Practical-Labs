# Prompt 200: Core Web Vitals

Measure and optimize LCP, INP, CLS, and production bundle budgets.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-200**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Supported browser metrics become available according to their lifecycle, and controlled problems can change INP or CLS.

![Application output](../../../../docs/screenshots/prompt-200.png)

## Concepts explained through this application

- **LCP**: Main content loading.
- **INP**: Interaction responsiveness.
- **CLS**: Visual stability.

The web-vitals library measures real browser performance entries. The root service observes one document lifetime, not a new metric session for every SPA route. The two diagnostic buttons intentionally create issues to make their effects observable.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, afterNextRender, inject, signal } from '@angular/core';
import { from } from 'rxjs';

import { onLCP, onINP, onCLS } from 'web-vitals';
@Injectable({ providedIn: 'root' })
class Vitals {
  readonly lcp = signal<number | null>(null);
  readonly inp = signal<number | null>(null);
  readonly cls = signal<number | null>(null);
  constructor() {
    afterNextRender(() => {
      onLCP((metric) => this.lcp.set(metric.value), { reportAllChanges: true });
      onINP((metric) => this.inp.set(metric.value), { reportAllChanges: true });
      onCLS((metric) => this.cls.set(metric.value), { reportAllChanges: true });
    });
  }
}

@Component({
  selector: 'app-prompt-200',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly metrics = inject(Vitals);
  readonly clicks = signal(0);
  readonly banner = signal(false);
  slowInteraction() {
    const end = performance.now() + 100;
    while (performance.now() < end) {}
    this.clicks.update((n) => n + 1);
  }
  lateShift() {
    setTimeout(() => this.banner.set(true), 700);
  }
}
```

### Working template

```html
<h2>Observe real Core Web Vitals</h2>
<button (click)="slowInteraction()">Simulate a slow interaction</button
><button (click)="lateShift()">Schedule an unreserved insertion</button>@if(banner()){
<section style="height:110px">A deliberately late layout insertion</section>
}
<p>Interactions: {{clicks()}}</p>
<p>LCP (ms): {{metrics.lcp()??'Pending'}}</p>
<p>INP (ms): {{metrics.inp()??'Pending'}}</p>
<p>CLS (unitless): {{metrics.cls()??'Pending'}}</p>
```

## Try it step by step

1. Use a production-like browser session.
2. Trigger the intentionally slow interaction and delayed insertion.
3. Compare document-level browser metrics with the build budgets in angular.json.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating a small JavaScript bundle as proof of good Core Web Vitals.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/tools/cli/build
- https://web.dev/articles/vitals
