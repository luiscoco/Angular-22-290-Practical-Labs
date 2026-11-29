# Prompt 237: Animation modernization

Replace legacy Angular animations with animate.enter and animate.leave.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-237**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The card enters and leaves with CSS animations while respecting reduced motion.

![Application output](../../../../docs/screenshots/prompt-237.png)

## Concepts explained through this application

- **Enter**: Apply insertion classes.
- **Leave**: Delay removal for animation.
- **Reduced motion**: Respect preferences.

animate.enter and animate.leave coordinate Angular view lifetime with CSS animation classes. Native CSS replaces the legacy animation DSL for this simple transition and includes a reduced-motion policy.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-237',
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
<h2>Native CSS enter and leave</h2>
<button (click)="visible.set(!visible())">Toggle animated card</button>@if(visible()){
<section animate.enter="entering" animate.leave="leaving">
  Angular owns this card lifecycle.
</section>
}
```

### Component styles

```css
.entering {
  animation: arrive 0.25s ease-out;
}
.leaving {
  animation: depart 0.2s ease-in;
}
@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes depart {
  to {
    opacity: 0;
    transform: translateY(-10px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .entering,
  .leaving {
    animation-duration: 1ms;
  }
}
```

## Try it step by step

1. Toggle the card into and out of the view.
2. Inspect the generated lifecycle classes.
3. Enable reduced motion and repeat.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mixing legacy animation triggers and new enter/leave behavior on the same component.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/animations
