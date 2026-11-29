# Prompt 182: Hybrid rendering

Configure routes for CSR, SSR, and prerendering with RenderMode.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-182**. Run `npm run api` in another terminal for examples that call `/api`.

## Server rendering setup

This lesson embeds the separate server-rendered application. Start it in another terminal:

```powershell
npm run ssr
```

Open the server page directly at **http://localhost:4202/prompt-182/server**.
See the [SSR setup and route guide](../../../../projects/ssr-lessons/README.md).

## What students should observe

The dedicated server project supplies real HTML and browser behavior for this rendering lesson.

![Application output](../../../../docs/screenshots/prompt-182.png)

## Concepts explained through this application

- **Client**: Render in the browser.
- **Server**: Render per request.
- **Prerender**: Generate at build time.

The server route configuration selects rendering mode, while the client router still selects components. The iframe URL is a fixed trusted local application URL, not arbitrary user input. The actual server component and rendering configuration are included below and linked in this README.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-prompt-182',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly mode = input('server');
}
```

### Working template

```html
<h2>Hybrid rendering mode: {{mode()}}</h2>
<nav>
  <a routerLink="/prompt-182/server">Server</a> | <a routerLink="/prompt-182/client">Client</a> |
  <a routerLink="/prompt-182/static">Prerendered</a>
</nav>
<p>Compare the initial document source for each strategy.</p>
```

[Actual server lesson source](../../../../projects/ssr-lessons/src/app/lessons/prompt-182/app.ts)

## Try it step by step

1. Start npm run ssr in another terminal; also run npm run api for the transfer-cache example.
2. Open the embedded page directly and compare View Source with the browser DOM.
3. Follow the server-specific experiment described below.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Confusing server rendering policies with client router component definitions.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/ssr
- https://angular.dev/guide/hydration
