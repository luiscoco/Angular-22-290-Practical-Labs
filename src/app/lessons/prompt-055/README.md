# Prompt 055: Effects

Synchronize UI preferences using effect() and proper cleanup.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-055**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Changing the theme updates the named browser storage entry.

![Application output](../../../../docs/screenshots/prompt-055.png)

## Concepts explained through this application

- **effect()**: Run a reactive side effect.
- **Dependencies**: Signals read by the effect.
- **Cleanup**: Release resources when the owner is destroyed.

The effect synchronizes reactive state with a non-reactive browser API. The platform guard avoids accessing browser storage during server rendering. This teaching key is intentionally separate from real application preferences.

### Working TypeScript

This is the example component source.

```typescript
import { Component, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-prompt-055',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly theme = signal('light');
  readonly applied = signal('');
  constructor() {
    const browser = isPlatformBrowser(inject(PLATFORM_ID));
    effect(() => {
      const theme = this.theme();
      if (browser) {
        localStorage.setItem('prompt55-theme', theme);
        this.applied.set('Stored ' + theme);
      }
    });
  }
}
```

### Working template

```html
<h2>Effect for an external side effect</h2>
<button (click)="theme.set('dark')">Dark</button><button (click)="theme.set('light')">Light</button>
<p>State: {{theme()}}</p>
<p role="status">{{applied()}}</p>
```

## Try it step by step

1. Change theme.
2. Inspect the prompt55-theme key in browser storage.
3. Discuss why a pure derived value should use computed instead of effect.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using an effect merely to copy derived state.
- Accessing localStorage on the server.
- Creating a feedback loop by reading and writing the same state.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals/effect
- https://angular.dev/guide/ssr
