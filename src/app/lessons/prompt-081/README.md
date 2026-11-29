# Prompt 081: Attribute directives

Build a reusable highlight directive with configurable colors.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-081**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The selected color changes the section background.

![Application output](../../../../docs/screenshots/prompt-081.png)

## Concepts explained through this application

- **Attribute directive**: Attach behavior to an element.
- **Input alias**: Bind through the directive name.
- **Host binding**: Style the host reactively.

The directive augments its host using a Signal input and a host style binding. It does not replace the element.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Directive, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Directive({
  selector: '[courseHighlight]',
  host: { '[style.backgroundColor]': 'courseHighlight()' },
})
class Highlight {
  readonly courseHighlight = input('#fef3c7');
}

@Component({
  selector: 'app-prompt-081',
  standalone: true,
  imports: [Highlight, FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly color = signal('#fef3c7');
}
```

### Working template

```html
<h2>Attribute directive</h2>
<select [ngModel]="color()" (ngModelChange)="color.set($event)">
  <option value="#fef3c7">Yellow</option>
  <option value="#dcfce7">Green</option>
</select>
<section [courseHighlight]="color()">The existing host receives behavior.</section>
```

## Try it step by step

1. Change color.
2. Inspect the section style.
3. Compare a directive with a component view.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Forgetting to import the directive.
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
