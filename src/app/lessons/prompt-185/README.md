# Prompt 185: Hydration

Enable client hydration and explain server-to-browser application reuse.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-185**. Run `npm run api` in another terminal for examples that call `/api`.

## Server rendering setup

This lesson embeds the separate server-rendered application. Start it in another terminal:

```powershell
npm run ssr
```

Open the server page directly at **http://localhost:4202/prompt-185**.
See the [SSR setup and route guide](../../../../projects/ssr-lessons/README.md).

## What students should observe

The dedicated server project supplies real HTML and browser behavior for this rendering lesson.

![Application output](../../../../docs/screenshots/prompt-185.png)

## Concepts explained through this application

- **Server DOM**: Show initial content.
- **Hydration**: Attach application behavior.
- **Consistency**: Match initial markup.

Client hydration attaches Angular behavior to compatible server-produced HTML. The iframe URL is a fixed trusted local application URL, not arbitrary user input. The actual server component and rendering configuration are included below and linked in this README.

### Working TypeScript

This is the example component source.

```typescript
import { Component, afterNextRender, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-185',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly phase = signal('Server-compatible initial content');
  readonly clicks = signal(0);
  readonly increment = (n: number) => n + 1;
  constructor() {
    afterNextRender(() => this.phase.set('Browser rendering and hydration completed'));
  }
}
```

### Working template

```html
<h2>Hydration demonstration</h2>
<section id="hydration-proof">
  <p>{{phase()}}</p>
  <button (click)="clicks.update(increment)">Clicks: {{clicks()}}</button>
</section>
```

[Actual server lesson source](../../../../projects/ssr-lessons/src/app/lessons/prompt-185/app.ts)

## Try it step by step

1. Start npm run ssr in another terminal; also run npm run api for the transfer-cache example.
2. Open the embedded page directly and compare View Source with the browser DOM.
3. Follow the server-specific experiment described below.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Changing server-produced DOM before hydration claims it.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/hydration
- https://angular.dev/guide/incremental-hydration
