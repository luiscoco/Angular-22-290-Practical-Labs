# Prompt 101: Component input binding

Bind route parameters directly to component inputs using withComponentInputBinding().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-101**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The route ID and lessonTitle data appear through ordinary Signal inputs.

![Application output](../../../../docs/screenshots/prompt-101.png)

## Concepts explained through this application

- **Input binding**: Map route values to inputs.
- **Feature setup**: Enable router input binding.
- **Required input**: Declare the route contract.

The router feature binds matching route-state names to public component inputs. Path parameters and static route data can therefore reach a component without an ActivatedRoute subscription.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-101',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly id = input.required<string>();
  readonly lessonTitle = input('');
}
```

### Working template

```html
<h2>Router-to-input binding</h2>
<p>ID input: {{id()}}</p>
<p>Data input: {{lessonTitle()}}</p>
<a routerLink="/prompt-101/84">Bind ID 84</a>
```

## Try it step by step

1. Observe the ID and configured route data.
2. Navigate to ID 84.
3. Find withComponentInputBinding in the application router providers.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mismatching input and parameter names.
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
