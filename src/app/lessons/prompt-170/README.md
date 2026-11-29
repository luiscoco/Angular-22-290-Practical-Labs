# Prompt 170: Design system

Create configurable light/dark themes, typography, spacing, and reusable UI patterns.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-170**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The panel and Material controls follow theme preference while layout spacing changes through one token.

![Application output](../../../../docs/screenshots/prompt-170.png)

## Concepts explained through this application

- **Tokens**: Centralize design decisions.
- **Theme**: Switch coherent values.
- **Patterns**: Reuse interaction rules.

Shared theme configuration controls Material colors and typography while CSS variables define reusable application spacing. Logical grouping lets a theme variant apply to a feature without changing unrelated navigation.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { from } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-prompt-170',
  standalone: true,
  imports: [MatButtonModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly dark = signal(false);
  readonly spacious = signal(false);
}
```

### Working template

```html
<h2>Design tokens and theme variants</h2>
<button (click)="dark.set(!dark())">Toggle theme</button
><button (click)="spacious.set(!spacious())">Toggle spacing scale</button>
<div class="theme" [class.theme-dark]="dark()" [class.spacious]="spacious()">
  <section>
    <h3>Reusable course panel</h3>
    <p>Theme, typography and spacing come from shared decisions.</p>
    <button mat-flat-button>Primary action</button
    ><button mat-stroked-button>Secondary action</button>
  </section>
</div>
```

### Component styles

```css
.theme {
  --space: 12px;
  padding: var(--space);
  color-scheme: light;
}
.theme-dark {
  color-scheme: dark;
}
.theme section {
  padding: calc(var(--space) * 2);
  background: light-dark(#fff, #172033);
  color: light-dark(#14213f, #fff);
}
.spacious {
  --space: 20px;
}
```

## Try it step by step

1. Switch the local theme.
2. Change the spacing scale.
3. Inspect the global Material theme and local reusable tokens.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Defining theme colors without checking text and focus contrast.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://material.angular.dev/guide/theming
