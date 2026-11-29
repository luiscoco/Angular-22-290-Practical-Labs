# Prompt 235: Zoneless modernization

Migrate a legacy Zone.js application to Signals, OnPush, and zoneless change detection.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-235**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The asynchronous operation renders its result through reactive notifications.

![Application output](../../../../docs/screenshots/prompt-235.png)

## Concepts explained through this application

- **Notification**: Tell Angular what changed.
- **Signals**: Express reactive state.
- **Migration**: Remove Zone dependencies.

Zoneless Angular schedules work from supported notifications such as Signal writes, input updates and bound events. Removing Zone.js requires auditing asynchronous mutation paths rather than merely changing a package.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-235',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly stale = 0;
  readonly corrected = signal(0);
  readonly result = signal('Ready');
  run() {
    setTimeout(() => {
      this.corrected.update((n) => n + 1);
      this.result.set('Timer notified the zoneless view through Signals');
    }, 250);
  }
}
```

### Working template

```html
<h2>Zoneless asynchronous update</h2>
<button (click)="run()">Run asynchronous update</button>
<p>Reactive count: {{corrected()}}</p>
<p role="status">{{result()}}</p>
<p>The application bootstraps without Zone.js. Inspect package.json and the bootstrap providers.</p>
```

## Try it step by step

1. Start the timer.
2. Observe the update without Zone.js.
3. Compare the legacy plain-field fixture with the actual Signal notification.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Updating a plain property in an external callback without a change notification.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: legacy.ts.txt](legacy.ts.txt)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/zoneless
