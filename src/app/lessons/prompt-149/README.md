# Prompt 149: Custom Signal controls

Create a reusable component implementing FormValueControl.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-149**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Ratings update the parent model and stop accepting edits when locked.

![Application output](../../../../docs/screenshots/prompt-149.png)

## Concepts explained through this application

- **FormValueControl**: Define the value contract.
- **ModelSignal**: Synchronize the value.
- **Disabled**: Respect availability.

FormField bridges a custom FormValueControl’s model to the parent field. The schema-derived disabled state reaches the control’s disabled input; the control also guards user actions.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input, model, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { from, of } from 'rxjs';
import { FormField, FormValueControl, form } from '@angular/forms/signals';

import { disabled } from '@angular/forms/signals';
@Component({
  selector: 'signal-rating',
  template:
    '@for(n of [1,2,3,4,5];track n){<button type="button" [disabled]="disabled()" [attr.aria-pressed]="value()===n" (click)="choose(n)">{{n}} stars</button>}',
})
class SignalRating implements FormValueControl<number> {
  readonly value = model(0);
  readonly disabled = input(false);
  choose(n: number) {
    if (!this.disabled()) this.value.set(n);
  }
}

@Component({
  selector: 'app-prompt-149',
  standalone: true,
  imports: [SignalRating, FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ rating: 2, locked: false });
  readonly fields = form(this.data, (p) => {
    disabled(p.rating, ({ valueOf }) => valueOf(p.locked));
  });
}
```

### Working template

```html
<h2>Signal-native custom rating</h2>
<signal-rating [formField]="fields.rating" /><label
  ><input type="checkbox" [formField]="fields.locked" /> Lock rating</label
>
<pre>{{data() | json}}</pre>
```

## Try it step by step

1. Choose a rating.
2. Lock the control.
3. Inspect FormValueControl and its writable value model.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using a read-only input instead of the required writable value model.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/forms/signals/overview
- https://angular.dev/guide/forms/signals/validation
