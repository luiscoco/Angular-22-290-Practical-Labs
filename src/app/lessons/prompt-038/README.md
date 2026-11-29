# Prompt 038: Lifecycle hooks

Demonstrate initialization, changes, rendering, and destruction.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-038**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each mount records a new lifecycle sequence and each removal logs destruction.

![Application output](../../../../docs/screenshots/prompt-038.png)

## Concepts explained through this application

- **Input changes**: ngOnChanges observes bound changes.
- **View ready**: ngAfterViewInit runs after view creation.
- **Destruction**: ngOnDestroy releases owned resources.

Angular calls lifecycle hooks around a component instance. Recreating a conditional view constructs a fresh child; ngOnDestroy is the cleanup point for that destroyed instance.

### Working TypeScript

This is the example component source.

```typescript
import { Component, afterNextRender, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'lifecycle-child',
  template: '<pre>{{events() | json}}</pre>',
  imports: [JsonPipe],
})
class LifecycleChild {
  readonly events = signal(['constructor']);
  constructor() {
    afterNextRender(() => this.events.update((xs) => [...xs, 'afterNextRender']));
  }
  ngOnInit() {
    this.events.update((xs) => [...xs, 'ngOnInit']);
  }
  ngOnDestroy() {
    console.info('Prompt 38: child destroyed');
  }
}

@Component({
  selector: 'app-prompt-038',
  standalone: true,
  imports: [LifecycleChild],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly visible = signal(true);
}
```

### Working template

```html
<h2>Component lifetime</h2>
<button (click)="visible.set(!visible())">Mount / destroy child</button
>@if(visible()){<lifecycle-child />}
```

## Try it step by step

1. Observe constructor, ngOnInit and browser render callback order.
2. Destroy the child and inspect its console message.
3. Remount it and compare the fresh instance’s events.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Doing work in a hook that assumes an uncreated view.
- Mutating checked state in ngAfterViewInit.
- Leaving timers or subscriptions alive after destruction.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/lifecycle
