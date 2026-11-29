# Prompt 225: Progressive Web Apps

Add installable PWA capabilities using Angular Service Worker.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-225**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The production build registers ngsw-worker.js and offers an actual update check.

![Application output](../../../../docs/screenshots/prompt-225.png)

## Concepts explained through this application

- **Manifest**: Describe installation.
- **Service worker**: Cache app assets.
- **HTTPS**: Enable production capabilities.

Angular Service Worker operates on the production asset manifest, not the development server. The example calls the real SwUpdate API and explains when an unavailable worker is expected.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, inject, signal } from '@angular/core';
import { from } from 'rxjs';

import { SwUpdate } from '@angular/service-worker';

@Component({
  selector: 'app-prompt-225',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly updates = inject(SwUpdate);
  readonly enabled = computed(() => this.updates.isEnabled);
  readonly status = signal('Run the production PWA server to register its worker');
  async check() {
    try {
      this.status.set(
        (await this.updates.checkForUpdate())
          ? 'Update available; reload when ready'
          : 'No update available',
      );
    } catch {
      this.status.set('Service worker unavailable in this development session');
    }
  }
}
```

### Working template

```html
<h2>Installable production PWA</h2>
<p>Worker enabled: {{enabled()}}</p>
<button (click)="check()">Check for application update</button>
<p role="status">{{status()}}</p>
<p>
  Run npm run build and npm run serve:pwa, then inspect the manifest and Service Workers panel on
  localhost:4400.
</p>
```

## Try it step by step

1. Build and run the production PWA server.
2. Inspect the installed manifest and worker.
3. Build a changed version and use the update check; reload at a safe point.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Testing only the development server and assuming production service-worker behavior.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/ecosystem/service-workers/getting-started
