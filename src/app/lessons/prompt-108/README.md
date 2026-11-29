# Prompt 108: Platform navigation

Experiment with Angular 22's browser Navigation API integration.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-108**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The browser capability and opt-in state are visible; compatible opt-in sessions use the real router feature.

![Application output](../../../../docs/screenshots/prompt-108.png)

## Concepts explained through this application

- **Platform navigation**: Use a browser integration.
- **Router feature**: Opt into the behavior.
- **Experiment**: Verify browser compatibility.

app.config.ts enables withExperimentalPlatformNavigation only when the URL opts in and the browser exposes the Navigation API. Unsupported browsers keep the ordinary router. This feature remains explicitly experimental.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-108',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly supported = typeof window !== 'undefined' && 'navigation' in window;
  readonly enabled =
    typeof window !== 'undefined' &&
    new URL(window.location.href).searchParams.get('platformNavigation') === '1';
}
```

### Working template

```html
<h2>Experimental browser Navigation API</h2>
<p>Browser support detected: {{supported}}</p>
<p>Opt-in flag requested: {{enabled}}</p>
<a href="/prompt-108?platformNavigation=1">Reload with experimental router integration</a>
<p>Use browser Back and Forward after navigating to another lesson.</p>
```

## Try it step by step

1. Check support in the current browser.
2. Use the opt-in reload link in a compatible browser.
3. Navigate and compare browser back/forward behavior.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming experimental integration has universal support.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/router/withExperimentalPlatformNavigation
