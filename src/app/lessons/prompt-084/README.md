# Prompt 084: Structural directives

Build a custom permission directive using TemplateRef and ViewContainerRef.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-084**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Content exists only when the flag is enabled.

![Application output](../../../../docs/screenshots/prompt-084.png)

## Concepts explained through this application

- **TemplateRef**: Describe deferred view content.
- **ViewContainerRef**: Create or clear embedded views.
- **Permission state**: Control UI visibility.

The structural directive receives a TemplateRef and controls embedded view creation through ViewContainerRef. Star syntax desugars into a template.

### Working TypeScript

This is the example component source.

```typescript
import {
  Component,
  Directive,
  TemplateRef,
  ViewContainerRef,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

@Directive({ selector: '[courseIf]' })
class CourseIf {
  readonly template = inject(TemplateRef<unknown>);
  readonly container = inject(ViewContainerRef);
  readonly courseIf = input(false);
  constructor() {
    effect(() => {
      this.container.clear();
      if (this.courseIf()) this.container.createEmbeddedView(this.template);
    });
  }
}

@Component({
  selector: 'app-prompt-084',
  standalone: true,
  imports: [CourseIf],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly allowed = signal(false);
}
```

### Working template

```html
<h2>Custom structural view</h2>
<button (click)="allowed.set(!allowed())">Toggle</button>
<section *courseIf="allowed()">Conditional teaching content</section>
```

## Try it step by step

1. Toggle the flag.
2. Inspect created and removed DOM.
3. Compare this educational implementation with preferred built-in @if.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating hidden UI as server-side authorization.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/directives/structural-directives
