# Prompt 043: Event binding

Handle clicks, keyboard events, event objects, and event propagation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-043**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Click count and last keyboard key update independently.

![Application output](../../../../docs/screenshots/prompt-043.png)

## Concepts explained through this application

- **Event binding**: Parentheses register a listener.
- **Key modifier**: Filter a keyboard event by key.
- **Propagation**: stopPropagation prevents further bubbling.

Event bindings connect DOM interactions to state transitions. Explicit event types document which browser event properties a handler may safely use.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-043',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly clicks = signal(0);
  readonly key = signal('None');
  readonly increment = (n: number) => n + 1;
  onKey(event: KeyboardEvent) {
    this.key.set(event.key);
  }
}
```

### Working template

```html
<h2>Typed event handlers</h2>
<button (click)="clicks.update(increment)">Clicks: {{clicks()}}</button
><label>Type here <input (keydown)="onKey($event)" /></label>
<p>Last key: {{key()}}</p>
```

## Try it step by step

1. Click twice.
2. Type in the input.
3. Inspect the handler’s KeyboardEvent type and $event binding.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Expecting an inner click to stop bubbling automatically.
- Confusing preventDefault with stopPropagation.
- Typing every event as any.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/event-listeners
