# Prompt 024: Host styling

Demonstrate :host, :host-context, and reusable component CSS variables.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-024**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The card switches between a light and dark theme when its ancestor class changes.

![Application output](../../../../docs/screenshots/prompt-024.png)

## Concepts explained through this application

- **:host**: Select the component host.
- **:host-context**: Match an ancestor context.
- **CSS variables**: Theme values with fallbacks.

:host styles the custom element. Angular’s Emulated :host-context support matches the ancestor theme and changes inherited CSS custom properties.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'theme-card',
  template: 'Theme follows my ancestor.',
  styles:
    ':host{display:block;padding:24px;background:var(--card-bg,#fff);color:var(--card-fg,#111);border-radius:10px}:host-context(.dark){--card-bg:#111827;--card-fg:#fff}',
})
class ThemeCard {}

@Component({
  selector: 'app-prompt-024',
  standalone: true,
  imports: [ThemeCard],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly dark = signal(false);
}
```

### Working template

```html
<h2>Host theme variables</h2>
<button (click)="dark.set(!dark())">Toggle theme</button>
<div [class.dark]="dark()"><theme-card /></div>
```

## Try it step by step

1. Toggle the ancestor theme.
2. Inspect --card-bg and --card-fg on the host.
3. Change a CSS variable fallback.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Styling an inner element instead of the host.
- Overriding the same variable inline can defeat theme CSS.
- Native :host-context support differs; Angular compiles it in Emulated mode.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/styling
- https://angular.dev/guide/components/host-elements
