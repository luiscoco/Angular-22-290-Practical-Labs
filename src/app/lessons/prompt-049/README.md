# Prompt 049: Modern expressions

Demonstrate Angular 22 spread/rest syntax and short arrow functions in templates.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-049**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The filtered list and spread example update after the source array changes.

![Application output](../../../../docs/screenshots/prompt-049.png)

## Concepts explained through this application

- **Spread**: Expand arrays or object properties.
- **Rest parameters**: Collect arguments in a TypeScript method.
- **Short arrows**: Keep inline callbacks concise.

Angular 22 template expressions include short arrow functions and spread syntax. The displayed array pipeline is deliberately small; it remains an expression rather than an unrestricted JavaScript program.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-prompt-049',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly prices = signal([5, 15, 25]);
}
```

### Working template

```html
<h2>Angular 22 expressions</h2>
<p>All: {{prices() | json}}</p>
<p>Under 20: {{prices().filter(price => price < 20) | json}}</p>
<p>With extra item: {{[...prices(), 35] | json}}</p>
<button (click)="prices.set([2,8,30])">Replace prices</button>
```

## Try it step by step

1. Compare filtered and spread results.
2. Replace the input list.
3. Discuss why expensive repeated expressions should move to computed.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Writing a long or side-effectful callback in a binding.
- Confusing spread at a call site with a rest parameter.
- Assuming a class binding supplies its CSS styling.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/expression-syntax
- https://blog.angular.dev/announcing-angular-v22-c52bb83a4664
