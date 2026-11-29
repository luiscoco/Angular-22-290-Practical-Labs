# Prompt 161: Angular Material setup

Install Angular Material and configure a Material 3 theme.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-161**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Real Material buttons use the configured theme and retain working interaction.

![Application output](../../../../docs/screenshots/prompt-161.png)

## Concepts explained through this application

- **Schematic**: Install compatible packages.
- **Material 3**: Define a theme.
- **Global CSS**: Theme shared components.

The workspace installs Angular Material and emits a Material 3 theme globally. Components are imported explicitly into this standalone example; theming and behavior are separate responsibilities.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { from } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-prompt-161',
  standalone: true,
  imports: [MatButtonModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly clicks = signal(0);
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>Material 3 foundation</h2>
<button mat-flat-button (click)="clicks.update(increment)">Themed action</button
><button mat-stroked-button>Secondary action</button>
<p>Clicks: {{clicks()}}</p>
```

## Try it step by step

1. Use the themed action.
2. Inspect src/material-theme.scss.
3. Compare primary and secondary button variants.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Including multiple competing full theme definitions.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://material.angular.dev/guide/getting-started
- https://material.angular.dev/guide/theming
