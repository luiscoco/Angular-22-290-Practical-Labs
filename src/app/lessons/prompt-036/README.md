# Prompt 036: View queries

Access child components and DOM references using viewChild() and viewChildren().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-036**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The button moves keyboard focus to the named input.

![Application output](../../../../docs/screenshots/prompt-036.png)

## Concepts explained through this application

- **viewChild()**: Query one matching view element.
- **required()**: Require a match after view creation.
- **viewChildren()**: Read a collection of matches.

viewChild exposes the current view reference through a Signal. ElementRef grants the narrowly needed focus operation after the element exists.

### Working TypeScript

This is the example component source.

```typescript
import { Component, ElementRef, viewChild } from '@angular/core';

@Component({
  selector: 'app-prompt-036',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly field = viewChild<ElementRef<HTMLInputElement>>('field');
  focus() {
    this.field()?.nativeElement.focus();
  }
}
```

### Working template

```html
<h2>Signal view query</h2>
<label>Name <input #field /></label><button (click)="focus()">Focus the input</button>
```

## Try it step by step

1. Click Focus.
2. Inspect the focused element in browser tooling.
3. Compare the optional query with a required query contract.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reading a required query in the constructor before creation.
- Expecting view queries to find projected content.
- Keeping a stale snapshot instead of reading the query signal.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/queries
