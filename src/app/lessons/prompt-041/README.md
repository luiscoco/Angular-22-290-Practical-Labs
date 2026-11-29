# Prompt 041: Interpolation

Render reactive values and expressions in Angular templates.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-041**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The text updates reactively and markup characters remain visible as text.

![Application output](../../../../docs/screenshots/prompt-041.png)

## Concepts explained through this application

- **Interpolation**: Display a value with double braces.
- **Signal read**: Call the signal to obtain its value.
- **Expression**: Combine values in a template binding.

Interpolation converts the current value into displayed text. It does not interpret user strings as executable template or HTML.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-041',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly message = signal('<strong>Angular</strong>');
}
```

### Working template

```html
<h2>Safe interpolation</h2>
<label>Message <input [ngModel]="message()" (ngModelChange)="message.set($event)" /></label>
<p>{{message()}}</p>
```

## Try it step by step

1. Edit the message.
2. Type HTML-looking text and observe it displays literally.
3. Compare interpolation with deliberate HTML binding in prompt 201.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using {{ name }} instead of calling name().
- Putting assignments in interpolation expressions.
- Expecting interpolation to insert unsanitized HTML markup.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/binding
- https://angular.dev/guide/templates/expression-syntax
