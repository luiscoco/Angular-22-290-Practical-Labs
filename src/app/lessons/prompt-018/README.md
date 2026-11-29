# Prompt 018: Typed events

Implement safe DOM and component event handling with explicit TypeScript types.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-018**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each click displays its offset coordinates with a typed event boundary.

![Application output](../../../../docs/screenshots/prompt-018.png)

## Concepts explained through this application

- **Event**: A base browser event type.
- **Target narrowing**: Check HTMLInputElement with instanceof.
- **Template reference**: Access a known input directly.

The Angular template passes a DOM MouseEvent to the typed handler. The handler extracts only the coordinate data the UI needs instead of propagating an untyped event object.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-prompt-018',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly position = signal({ x: 0, y: 0 });
  handle(event: MouseEvent) {
    this.position.set({ x: event.offsetX, y: event.offsetY });
  }
}
```

### Working template

```html
<h2>Typed DOM events</h2>
<button (click)="handle($event)">Click at different positions</button>
<pre>{{ position() | json }}</pre>
```

## Try it step by step

1. Click different parts of the button.
2. Inspect the MouseEvent parameter type.
3. Try calling a keyboard-only event property and let the compiler explain the mismatch.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using event: any and losing type checking.
- Reading event.target.value without a target guard.
- Casting every EventTarget to HTMLInputElement blindly.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/event-listeners
- https://angular.dev/guide/templates/variables
