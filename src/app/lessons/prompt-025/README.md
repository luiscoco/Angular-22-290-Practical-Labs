# Prompt 025: Content projection

Build a reusable card using ng-content and multiple projection slots.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-025**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The title, body and action render in distinct card locations.

![Application output](../../../../docs/screenshots/prompt-025.png)

## Concepts explained through this application

- **Projection**: Insert parent-supplied child content.
- **select**: Match children to named slots.
- **Fallback**: Show default content when a slot is empty.

The receiving card controls layout while the declaring parent owns projected content. Selectors route title and actions to named slots; the unselected content goes to the default slot.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'projected-card',
  template:
    '<section><header><ng-content select="[card-title]"/></header><div><ng-content/></div><footer><ng-content select="[card-actions]"/></footer></section>',
})
class ProjectedCard {}

@Component({
  selector: 'app-prompt-025',
  standalone: true,
  imports: [ProjectedCard],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Multi-slot projection</h2>
<projected-card
  ><h3 card-title>Signals course</h3>
  <p>Learn reactive state.</p>
  <button card-actions>Enroll</button></projected-card
>
```

## Try it step by step

1. Inspect the title/body/action slot selectors.
2. Move another element into the card.
3. Add card-actions to an element and observe its placement.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Trying to add or remove ng-content slots dynamically.
- Expecting unmatched children to appear without a default slot.
- Confusing projected content with a component input value.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/content-projection
