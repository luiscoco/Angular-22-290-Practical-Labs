# Prompt 168: Virtual scrolling

Render large datasets efficiently using CDK virtual scrolling.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-168**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Ten thousand logical records use a small recyclable DOM window.

![Application output](../../../../docs/screenshots/prompt-168.png)

## Concepts explained through this application

- **Viewport**: Render a moving window.
- **itemSize**: Fixed row height.
- **TrackBy**: Preserve row identity.

Virtual scrolling renders a moving window while retaining a larger logical dataset. The fixed-size strategy requires the declared and actual row heights to agree.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { from } from 'rxjs';

import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-prompt-168',
  standalone: true,
  imports: [ScrollingModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly rows = Array.from({ length: 10000 }, (_, id) => ({ id, name: 'Row ' + id }));
  readonly trackId = (_: number, row: { id: number }) => row.id;
}
```

### Working template

```html
<h2>Virtualized data window</h2>
<p>Logical rows: {{rows.length}}</p>
<cdk-virtual-scroll-viewport itemSize="48" class="viewport"
  ><div *cdkVirtualFor="let row of rows;trackBy:trackId" class="row">
    {{row.name}}
  </div></cdk-virtual-scroll-viewport
>
```

### Component styles

```css
.viewport {
  height: 384px;
  background: white;
  border: 1px solid #bcc8df;
}
.row {
  height: 48px;
  padding: 12px;
  border-bottom: 1px solid #eee;
  box-sizing: border-box;
}
```

## Try it step by step

1. Scroll through the list.
2. Inspect how few row elements exist in the DOM.
3. Compare actual row height with itemSize.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Letting wrapped content change the height of fixed-size rows.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://material.angular.dev/components/categories
- https://material.angular.dev/cdk/categories
