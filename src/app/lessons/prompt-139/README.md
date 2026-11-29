# Prompt 139: Custom form controls

Build a reusable rating control implementing ControlValueAccessor.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-139**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Parent and custom rating synchronize in both directions and honor disabled state.

![Application output](../../../../docs/screenshots/prompt-139.png)

## Concepts explained through this application

- **Value accessor**: Bridge forms and a custom control.
- **writeValue**: Accept model updates without emitting.
- **Callbacks**: Report user changes and touched state.

ControlValueAccessor bridges Angular control writes and user changes. writeValue never calls the registered change callback; that callback belongs to user interaction.

### Working TypeScript

This is the example component source.

```typescript
import { Component, forwardRef, signal } from '@angular/core';
import {
  ControlValueAccessor,
  FormControl,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';

@Component({
  selector: 'legacy-rating',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LegacyRating), multi: true },
  ],
  template:
    '@for(n of [1,2,3,4,5];track n){<button type="button" [disabled]="disabled()" [attr.aria-pressed]="value()===n" (click)="choose(n)">{{n}} stars</button>}',
})
class LegacyRating implements ControlValueAccessor {
  readonly value = signal(0);
  readonly disabled = signal(false);
  private changed: (value: number) => void = () => {};
  private touched: () => void = () => {};
  writeValue(value: number) {
    this.value.set(value ?? 0);
  }
  registerOnChange(fn: (value: number) => void) {
    this.changed = fn;
  }
  registerOnTouched(fn: () => void) {
    this.touched = fn;
  }
  setDisabledState(value: boolean) {
    this.disabled.set(value);
  }
  choose(value: number) {
    if (this.disabled()) return;
    this.value.set(value);
    this.changed(value);
    this.touched();
  }
}

@Component({
  selector: 'app-prompt-139',
  standalone: true,
  imports: [LegacyRating, ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly rating = new FormControl(2, { nonNullable: true });
  readonly value = toSignal(this.rating.valueChanges, { initialValue: 2 });
}
```

### Working template

```html
<h2>ControlValueAccessor rating</h2>
<legacy-rating [formControl]="rating" />
<p>Parent value: {{value()}}</p>
<button (click)="rating.setValue(5)">Set 5 from parent</button
><button (click)="rating.disabled?rating.enable():rating.disable()">Toggle disabled</button>
```

## Try it step by step

1. Choose a rating through the control.
2. Set 5 programmatically.
3. Disable and verify user input stops.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Calling the registered change callback inside writeValue().
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/forms/reactive-forms
- https://angular.dev/guide/forms/form-validation
