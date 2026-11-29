# Prompt 023: CSS encapsulation

Compare Emulated, ShadowDom, and None view encapsulation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-023**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The parent, Emulated child and Shadow child demonstrate separate component styling boundaries.

![Application output](../../../../docs/screenshots/prompt-023.png)

## Concepts explained through this application

- **Emulated**: Angular rewrites component selectors.
- **ShadowDom**: Render inside a native shadow tree.
- **None**: Treat component styles as global CSS.

Emulated encapsulation rewrites selectors to scope component rules. ShadowDom creates a browser shadow root. The parent’s sample styling makes those different boundaries inspectable.

### Working TypeScript

This is the example component source.

```typescript
import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'emulated-sample',
  template: '<p class="sample">Emulated child</p>',
  styles: '.sample{color:purple;font-weight:bold}',
})
class EmulatedSample {}
@Component({
  selector: 'shadow-sample',
  encapsulation: ViewEncapsulation.ShadowDom,
  template: '<p class="sample">Shadow child</p>',
  styles: '.sample{color:green;font-weight:bold}',
})
class ShadowSample {}

@Component({
  selector: 'app-prompt-023',
  standalone: true,
  imports: [EmulatedSample, ShadowSample],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Encapsulation boundaries</h2>
<p class="sample">Parent sample</p>
<emulated-sample /><shadow-sample />
```

### Component styles

```css
.sample {
  color: #0369a1;
}
```

## Try it step by step

1. Compare the three text colors.
2. Inspect generated Emulated scoping attributes.
3. Inspect the ShadowRoot in browser Elements tools.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating style encapsulation as a security boundary.
- Assuming absolute isolation without checking inheritance.
- Selecting None unintentionally and leaking component styles.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/styling
- https://angular.dev/api/core/ViewEncapsulation
