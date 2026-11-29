# Prompt 094: Query parameters

Implement searchable, shareable catalog URLs.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-094**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Page advances in the URL without dropping the sort parameter.

![Application output](../../../../docs/screenshots/prompt-094.png)

## Concepts explained through this application

- **Query parameters**: Store shareable filter state.
- **Router navigation**: Update the address.
- **Merge handling**: Preserve unrelated query parameters.

Query parameters make view state shareable and reloadable. queryParamsHandling merge preserves unrelated state, while the parser normalizes missing/invalid page values.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, merge } from 'rxjs';
import { max } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-094',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly router = inject(Router);
  readonly page = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map((p) => Math.max(1, Number(p.get('page')) || 1))),
    { initialValue: 1 },
  );
  next() {
    this.router.navigate([], {
      queryParams: { page: this.page() + 1 },
      queryParamsHandling: 'merge',
    });
  }
}
```

### Working template

```html
<h2>URL-owned paging state</h2>
<button (click)="next()">Next page</button>
<p>Page: {{page()}}</p>
<a routerLink="/prompt-094" [queryParams]="{page:1,sort:'name'}">Reset page with sort</a>
```

## Try it step by step

1. Set page and sort through Reset.
2. Go to the next page.
3. Verify sort is preserved and a reloaded URL restores the page.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Keeping the displayed filter separate from the URL source of truth.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
