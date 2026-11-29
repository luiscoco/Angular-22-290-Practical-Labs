# Prompt 027: Template composition

Demonstrate ng-template, ng-container, and ngTemplateOutlet.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-027**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

One reusable template renders a greeting for each person.

![Application output](../../../../docs/screenshots/prompt-027.png)

## Concepts explained through this application

- **ng-template**: Declare content without rendering it.
- **ng-container**: Host a directive without a DOM wrapper.
- **NgTemplateOutlet**: Render a fragment with context.

An ng-template declares a reusable view fragment. NgTemplateOutlet creates instances with separate contexts; $implicit maps to the unnamed let binding.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-prompt-027',
  standalone: true,
  imports: [NgTemplateOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly people = ['Ada', 'Grace'];
}
```

### Working template

```html
<h2>Reusable template context</h2>
<ng-template #greeting let-name><p>Hello, {{name}}!</p></ng-template>@for(person of people;track
person){<ng-container
  [ngTemplateOutlet]="greeting"
  [ngTemplateOutletContext]="{$implicit:person}"
/>}
```

## Try it step by step

1. Inspect let-name and $implicit.
2. Add another person.
3. Change the shared greeting template once.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Expecting ng-template to render without an outlet.
- Forgetting to import NgTemplateOutlet.
- Using a context key that does not match the let binding.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/ng-template
- https://angular.dev/api/common/NgTemplateOutlet
