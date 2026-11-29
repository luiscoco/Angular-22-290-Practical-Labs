# Prompt 177: Accordions

Build expandable FAQ panels with keyboard navigation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-177**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Accordion controls reveal correctly associated lazy panels.

![Application output](../../../../docs/screenshots/prompt-177.png)

## Concepts explained through this application

- **Trigger**: Toggle one panel.
- **Panel reference**: Connect content.
- **Lazy content**: Render on expansion.

Triggers explicitly reference their panels. The headless behavior supplies ARIA state and inert semantics; application CSS hides inactive panels visually.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { from } from 'rxjs';

import {
  AccordionGroup,
  AccordionTrigger,
  AccordionPanel,
  AccordionContent,
} from '@angular/aria/accordion';

@Component({
  selector: 'app-prompt-177',
  standalone: true,
  imports: [AccordionGroup, AccordionTrigger, AccordionPanel, AccordionContent],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Lazy accordion content</h2>
<div ngAccordionGroup>
  <h3><button ngAccordionTrigger [panel]="first">Signals lesson</button></h3>
  <div ngAccordionPanel #first="ngAccordionPanel">
    <ng-template ngAccordionContent><p>A Signal holds reactive state.</p></ng-template>
  </div>
  <h3><button ngAccordionTrigger [panel]="second">Routing lesson</button></h3>
  <div ngAccordionPanel #second="ngAccordionPanel">
    <ng-template ngAccordionContent><p>The router activates a view from a URL.</p></ng-template>
  </div>
</div>
```

### Component styles

```css
[inert] {
  display: none;
}
```

## Try it step by step

1. Expand each heading with Enter.
2. Navigate headings with arrow keys.
3. Inspect panel linkage and deferred content.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Connecting multiple triggers to the wrong panel reference.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/aria/accordion
