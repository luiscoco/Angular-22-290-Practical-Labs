# Prompt 088: DOM manipulation

Use Renderer2 and safe DOM references to create interactive behavior.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-088**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The action focuses the input and reports its status.

![Application output](../../../../docs/screenshots/prompt-088.png)

## Concepts explained through this application

- **ElementRef**: Refer to the component host.
- **Renderer2**: Apply a supported DOM operation.
- **Event timing**: Work after the view exists.

ElementRef is used for the narrowly needed browser focus operation after the view exists, rather than arbitrary DOM replacement.

### Working TypeScript

This is the example component source.

```typescript
import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-088',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  readonly status = signal('');
  focus() {
    this.field().nativeElement.focus();
    this.status.set('Input focused');
  }
}
```

### Working template

```html
<h2>Narrow DOM interaction</h2>
<label>Name <input #field /></label><button (click)="focus()">Focus field</button>
<p role="status">{{status()}}</p>
```

## Try it step by step

1. Focus through the button.
2. Inspect document.activeElement.
3. Leave structural rendering to Angular templates.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Directly assigning untrusted HTML or accessing browser-only APIs during SSR.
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
