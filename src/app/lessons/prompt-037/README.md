# Prompt 037: Content queries

Use contentChild() and contentChildren() with projected content.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-037**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The card reports the projected heading after browser rendering.

![Application output](../../../../docs/screenshots/prompt-037.png)

## Concepts explained through this application

- **contentChild()**: Find one projected child.
- **contentChildren()**: Read matching projected children.
- **Content versus view**: Projection belongs to the parent template.

Content queries inspect content supplied to a component. The browser render callback reads the heading after rendering; it is not a reactive subscription to arbitrary native DOM text mutations.

### Working TypeScript

This is the example component source.

```typescript
import { Component, ElementRef, afterNextRender, contentChild, signal } from '@angular/core';

@Component({
  selector: 'queried-card',
  template: '<section><ng-content/><p>Queried title: {{title()}}</p></section>',
})
class QueriedCard {
  readonly heading = contentChild<ElementRef<HTMLElement>>('heading');
  readonly title = signal('Waiting');
  constructor() {
    afterNextRender(() =>
      this.title.set(this.heading()?.nativeElement.textContent ?? 'No heading'),
    );
  }
}

@Component({
  selector: 'app-prompt-037',
  standalone: true,
  imports: [QueriedCard],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Content query</h2>
<queried-card
  ><h3 #heading>Projected course title</h3>
  <p>Projected body</p></queried-card
>
```

## Try it step by step

1. Compare the projected heading with the queried label.
2. Change the heading text in the parent.
3. Inspect the contentChild query, which searches projected rather than internal content.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using viewChild to search projected content.
- Assuming an optional content child always exists.
- Trying to write to the read-only query result signal.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/queries
- https://angular.dev/guide/components/content-projection
