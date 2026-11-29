# Prompt 158: Persistence

Persist selected state to browser storage with SSR-safe initialization.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-158**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The theme survives a reload when storage is available and otherwise remains usable in memory.

![Application output](../../../../docs/screenshots/prompt-158.png)

## Concepts explained through this application

- **Browser hook**: Avoid server storage access.
- **Allowlist**: Persist selected state.
- **Recovery**: Handle unavailable storage.

The server uses a deterministic initial value. afterNextRender restores browser storage without accessing it on the server, and explicit writes avoid an initial effect overwriting stored preferences.

### Working TypeScript

This is the example component source.

```typescript
import { Component, afterNextRender, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-158',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly theme = signal<'light' | 'dark'>('light');
  readonly message = signal('');
  constructor() {
    afterNextRender(() => {
      try {
        const saved = localStorage.getItem('prompt158-theme');
        if (saved === 'dark') this.theme.set(saved);
      } catch {
        this.message.set('Storage unavailable; using in-memory state');
      }
    });
  }
  setTheme(value: 'light' | 'dark') {
    this.theme.set(value);
    try {
      localStorage.setItem('prompt158-theme', value);
      this.message.set('Preference stored');
    } catch {
      this.message.set('Preference remains in memory only');
    }
  }
}
```

### Working template

```html
<h2>SSR-safe preference persistence</h2>
<button (click)="setTheme('light')">Light</button><button (click)="setTheme('dark')">Dark</button>
<section [class.dark]="theme()">Current theme: {{theme()}}</section>
<p role="status">{{message()}}</p>
```

### Component styles

```css
.dark {
  background: #111827;
  color: white;
}
```

## Try it step by step

1. Choose dark and reload.
2. Inspect the allowlisted stored value.
3. Compare server-safe initialization with browser-only storage access.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Persisting access tokens or sensitive user data in localStorage.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals
- https://ngrx.io/guide/signals
