# Prompt 085: Built-in pipes

Demonstrate DatePipe, CurrencyPipe, DecimalPipe, JsonPipe, and AsyncPipe.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-085**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Currency, decimal and date formatting render through their imported pipes.

![Application output](../../../../docs/screenshots/prompt-085.png)

## Concepts explained through this application

- **Formatting pipe**: Transform a display value.
- **JsonPipe**: Inspect data during development.
- **AsyncPipe**: Subscribe and release Observable values.

Pipes transform presentation while preserving source data. The UTC date makes the example deterministic across local time zones.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-085',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, DatePipe, DecimalPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly price = signal(1234.5);
  readonly date = new Date(Date.UTC(2026, 0, 15));
}
```

### Working template

```html
<h2>Formatting pipes</h2>
<label>Price <input type="number" [ngModel]="price()" (ngModelChange)="price.set($event)" /></label>
<p>{{price() | currency:'EUR'}}</p>
<p>{{price() | number:'1.2-2'}}</p>
<p>{{date | date:'longDate':'UTC'}}</p>
```

## Try it step by step

1. Change the number.
2. Inspect explicit standalone pipe imports.
3. Compare formatting with the unchanged source value.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Forgetting standalone pipe imports or assuming formatting validates data.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/directives
- https://angular.dev/guide/templates/pipes
