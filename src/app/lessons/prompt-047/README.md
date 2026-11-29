# Prompt 047: Local variables

Simplify complex templates using @let.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-047**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Net, tax and total remain consistent after discount changes.

![Application output](../../../../docs/screenshots/prompt-047.png)

## Concepts explained through this application

- **@let**: Declare a local template value.
- **Reactive binding**: Re-evaluate when its dependencies change.
- **View scope**: Use in the current view and descendants.

@let defines a view-local expression that updates with its dependencies. It reduces repeated template expressions without introducing mutable component state.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-047',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly subtotal = signal(100);
  readonly discount = signal(15);
}
```

### Working template

```html
<h2>Local template calculation</h2>
<label
  >Discount
  <input type="number" [ngModel]="discount()" (ngModelChange)="discount.set($event)" /></label
>@let net=subtotal()-discount();
<p>Net: {{net}}</p>
<p>Tax: {{net*0.2}}</p>
<strong>Total: {{net*1.2}}</strong>
```

## Try it step by step

1. Change the discount.
2. Follow how one local net value is reused.
3. Move a complex or shared calculation to computed when it no longer belongs only to this view.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Trying to assign a new value to an @let variable.
- Using a variable outside its declaring view.
- Repeating a long expression instead of giving it a local name.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/variables
