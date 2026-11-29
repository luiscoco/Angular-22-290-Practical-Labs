# Prompt 190: SSR reliability

Prevent hydration mismatches, browser API crashes, and cross-request state leaks.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-190**. Run `npm run api` in another terminal for examples that call `/api`.

## Server rendering setup

This lesson embeds the separate server-rendered application. Start it in another terminal:

```powershell
npm run ssr
```

Open the server page directly at **http://localhost:4202/prompt-190**.
See the [SSR setup and route guide](../../../../projects/ssr-lessons/README.md).

## What students should observe

The dedicated server project supplies real HTML and browser behavior for this rendering lesson.

![Application output](../../../../docs/screenshots/prompt-190.png)

## Concepts explained through this application

- **Determinism**: Match initial markup.
- **Browser hook**: Delay browser APIs.
- **Request scope**: Isolate private state.

Stable initial markup, browser-only render hooks and owned request state prevent common SSR failures. The iframe URL is a fixed trusted local application URL, not arbitrary user input. The actual server component and rendering configuration are included below and linked in this README.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, afterNextRender, inject, signal } from '@angular/core';

@Injectable()
class RequestState {
  readonly count = signal(0);
}

@Component({
  selector: 'app-prompt-190',
  standalone: true,
  imports: [],
  providers: [RequestState],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly owned = inject(RequestState);
  readonly width = signal<number | null>(null);
  constructor() {
    this.owned.count.set(1);
    afterNextRender(() => this.width.set(window.innerWidth));
  }
}
```

### Working template

```html
<h2>SSR reliability boundary</h2>
<p>Fresh owned state: {{owned.count()}}</p>
@if(width()===null){
<p>Browser measurement pending.</p>
}@else{
<p>Browser viewport: {{width()}}px</p>
}
```

[Actual server lesson source](../../../../projects/ssr-lessons/src/app/lessons/prompt-190/app.ts)

## Try it step by step

1. Start npm run ssr in another terminal; also run npm run api for the transfer-cache example.
2. Open the embedded page directly and compare View Source with the browser DOM.
3. Follow the server-specific experiment described below.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using random values, Date.now() or browser globals inconsistently during initial rendering.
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
