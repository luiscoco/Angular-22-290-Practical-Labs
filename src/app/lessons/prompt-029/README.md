# Prompt 029: Component animations

Implement enter and leave animations using animate.enter and animate.leave.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-029**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The panel enters and leaves smoothly, with near-immediate motion for reduced-motion users.

![Application output](../../../../docs/screenshots/prompt-029.png)

## Concepts explained through this application

- **animate.enter**: Apply classes when an element enters.
- **animate.leave**: Animate before removing an element.
- **CSS keyframes**: Define the actual visual transition.

Angular applies the enter class during insertion and waits for the leave animation before removing content. CSS owns the motion, including the reduced-motion preference.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-029',
  standalone: true,
  imports: [],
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
<h2>Enter and leave motion</h2>
<button (click)="visible.set(!visible())">Toggle content</button>@if(visible()){
<section animate.enter="enter" animate.leave="leave">Animated learning panel</section>
}
```

### Component styles

```css
.enter {
  animation: fade 200ms ease-out;
}
.leave {
  animation: fade 200ms ease-in reverse;
}
@keyframes fade {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .enter,
  .leave {
    animation-duration: 1ms;
  }
}
```

## Try it step by step

1. Toggle the panel in and out.
2. Inspect the temporary animation classes.
3. Emulate reduced motion in browser tooling.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Naming an animation without defining its keyframes.
- Mixing legacy animation triggers with these APIs in one component.
- Ignoring prefers-reduced-motion in production UI.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/animations
- https://angular.dev/guide/templates/expression-syntax
