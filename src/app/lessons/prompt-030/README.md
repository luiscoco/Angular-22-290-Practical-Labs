# Prompt 030: Responsive components

Build a mobile-first dashboard using CSS Grid, Flexbox, and container queries.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-030**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The card grid changes from three columns to two and then one as available width decreases.

![Application output](../../../../docs/screenshots/prompt-030.png)

## Concepts explained through this application

- **Grid**: Arrange the outer set of cards.
- **Flexbox**: Align content within each card.
- **Container query**: React to an ancestor container size.

CSS Grid and media queries adapt presentation without duplicating component state. The same DOM content remains readable at each width.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-030',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly items = ['Components', 'Signals', 'Routing'];
}
```

### Working template

```html
<h2>Responsive course cards</h2>
<div class="grid">
  @for(item of items;track item){
  <section>
    <h3>{{item}}</h3>
    <p>Resize this browser to change the layout.</p>
  </section>
  }
</div>
```

### Component styles

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
@media (max-width: 1000px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 650px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
```

## Try it step by step

1. View the cards on a wide screen.
2. Resize through the media-query breakpoints.
3. Check keyboard navigation and text wrapping at 200% zoom.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using @container without establishing a query container.
- Expecting a container to query its own size for self-styling.
- Testing only full-screen viewport width.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/styling
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries
