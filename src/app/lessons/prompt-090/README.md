# Prompt 090: Angular Elements

Package a standalone Angular component as a reusable custom element.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-090**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

course-greeting displays the supplied student name.

![Application output](../../../../docs/screenshots/prompt-090.png)

## Concepts explained through this application

- **Custom element**: A browser-standard component host.
- **Injector**: Supply Angular dependencies.
- **Registration**: Define a unique dash-case tag.

Angular Elements adapts a component to the browser Custom Elements API so it can be consumed through element attributes outside a normal Angular template.

### Working TypeScript

This is the example component source.

```typescript
import { Component, ElementRef, Injector, inject, input, viewChild } from '@angular/core';
import { from } from 'rxjs';
import { required } from '@angular/forms/signals';

import { createCustomElement } from '@angular/elements';
@Component({ selector: 'element-greeting', template: '<section>Hello, {{name()}}!</section>' })
class ElementGreeting {
  readonly name = input('student');
}

@Component({
  selector: 'app-prompt-090',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  readonly injector = inject(Injector);
  register() {
    if (!customElements.get('course-greeting'))
      customElements.define(
        'course-greeting',
        createCustomElement(ElementGreeting, { injector: this.injector }),
      );
    const element = document.createElement('course-greeting');
    element.setAttribute('name', 'Udemy student');
    this.host().nativeElement.replaceChildren(element);
  }
}
```

### Working template

```html
<h2>Angular custom element</h2>
<button (click)="register()">Register and mount</button>
<div #host></div>
```

## Try it step by step

1. Mount the custom element.
2. Inspect its name attribute.
3. Compare browser custom-element consumption with an Angular template binding.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Registering the same custom-element name twice.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/elements
