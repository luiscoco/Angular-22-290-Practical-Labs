# Prompt 089: Template outlets

Build a configurable table using dynamically supplied templates.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-089**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The outlet’s level changes without duplicating its card template.

![Application output](../../../../docs/screenshots/prompt-089.png)

## Concepts explained through this application

- **Template input**: Let a parent choose cell rendering.
- **Context**: Pass the current row to a template.
- **Outlet**: Instantiate the provided cell view.

NgTemplateOutlet instantiates reusable view fragments with separate context values. $implicit supplies the unnamed let binding.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-089',
  standalone: true,
  imports: [FormsModule, NgTemplateOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly level = signal('beginner');
}
```

### Working template

```html
<h2>Named template context</h2>
<ng-template #card let-title let-level="level"
  ><section>
    <h3>{{title}}</h3>
    <p>{{level}}</p>
  </section></ng-template
><ng-container
  [ngTemplateOutlet]="card"
  [ngTemplateOutletContext]="{$implicit:'Signals',level:level()}"
/><select [ngModel]="level()" (ngModelChange)="level.set($event)">
  <option>beginner</option>
  <option>advanced</option>
</select>
```

## Try it step by step

1. Inspect implicit and named context.
2. Change the level.
3. Create another outlet with a different context.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mismatching the context property and template let binding.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/directives
- https://angular.dev/guide/templates/pipes
