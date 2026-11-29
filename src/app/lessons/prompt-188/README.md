# Prompt 188: HTTP transfer cache

Reuse safe server-fetched HTTP responses on the browser.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-188**. Run `npm run api` in another terminal for examples that call `/api`.

## Server rendering setup

This lesson embeds the separate server-rendered application. Start it in another terminal:

```powershell
npm run ssr
```

Open the server page directly at **http://localhost:4202/prompt-188**.
See the [SSR setup and route guide](../../../../projects/ssr-lessons/README.md).

## What students should observe

The dedicated server project supplies real HTML and browser behavior for this rendering lesson.

![Application output](../../../../docs/screenshots/prompt-188.png)

## Concepts explained through this application

- **Transfer cache**: Reuse SSR responses.
- **Filter**: Allow public requests.
- **Privacy**: Exclude user-specific data.

Safe server-fetched data can be reused during browser hydration without an immediate duplicate request. The iframe URL is a fixed trusted local application URL, not arbitrary user input. The actual server component and rendering configuration are included below and linked in this README.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';

@Component({
  selector: 'app-prompt-188',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly catalog = httpResource<{ id: string; name: string }[]>(
    () => 'http://localhost:4300/api/public/catalog',
  );
}
```

### Working template

```html
<h2>Transferred public catalog</h2>
@if(catalog.error()){
<p role="alert">Start the local API before loading this server page.</p>
}@if(catalog.hasValue()){@for(item of catalog.value();track item.id){
<p>{{item.name}}</p>
}}
<p>Inspect the browser Network panel: hydration should reuse the safe server response.</p>
```

[Actual server lesson source](../../../../projects/ssr-lessons/src/app/lessons/prompt-188/app.ts)

## Try it step by step

1. Start npm run ssr in another terminal; also run npm run api for the transfer-cache example.
2. Open the embedded page directly and compare View Source with the browser DOM.
3. Follow the server-specific experiment described below.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Putting private response data into shared HTML or public caches.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/platform-browser/withHttpTransferCacheOptions
