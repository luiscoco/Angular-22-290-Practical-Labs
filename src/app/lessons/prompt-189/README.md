# Prompt 189: SEO

Generate dynamic page titles, metadata, canonical URLs, and structured data.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-189**. Run `npm run api` in another terminal for examples that call `/api`.

## Server rendering setup

This lesson embeds the separate server-rendered application. Start it in another terminal:

```powershell
npm run ssr
```

Open the server page directly at **http://localhost:4202/prompt-189**.
See the [SSR setup and route guide](../../../../projects/ssr-lessons/README.md).

## What students should observe

The dedicated server project supplies real HTML and browser behavior for this rendering lesson.

![Application output](../../../../docs/screenshots/prompt-189.png)

## Concepts explained through this application

- **Title**: Identify a page.
- **Metadata**: Describe its content.
- **Canonical**: Declare a preferred URL.

Title, description, canonical URL and JSON-LD are written into the initial server document. The iframe URL is a fixed trusted local application URL, not arbitrary user input. The actual server component and rendering configuration are included below and linked in this README.

### Working TypeScript

This is the example component source.

```typescript
import { Component, DOCUMENT, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-prompt-189',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  ngOnInit() {
    this.title.setTitle('Signals course | Angular learning studio');
    this.meta.updateTag({
      name: 'description',
      content: 'A practical course about Angular Signals.',
    });
    const canonical = this.document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = 'https://example.edu/courses/signals';
    this.document.head.append(canonical);
    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: 'Angular Signals',
    }).replace(/</g, '\u003c');
    this.document.head.append(script);
  }
}
```

### Working template

```html
<h2>Server-generated SEO document</h2>
<p>View the initial HTML head to inspect title, description, canonical and structured data.</p>
```

[Actual server lesson source](../../../../projects/ssr-lessons/src/app/lessons/prompt-189/app.ts)

## Try it step by step

1. Start npm run ssr in another terminal; also run npm run api for the transfer-cache example.
2. Open the embedded page directly and compare View Source with the browser DOM.
3. Follow the server-specific experiment described below.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Building canonical URLs from an untrusted request Host header.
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
