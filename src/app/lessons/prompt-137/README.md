# Prompt 137: Reactive form events

React to changes using valueChanges and status updates.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-137**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Typing, touching and resetting produce visible event categories.

![Application output](../../../../docs/screenshots/prompt-137.png)

## Concepts explained through this application

- **valueChanges**: Observe model updates.
- **statusChanges**: Observe validation changes.
- **Lifetime**: End subscriptions with the component.

The unified events stream exposes value and control-state changes through typed event classes. The view uses a Signal bridge to render the bounded event log.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { from, map, scan } from 'rxjs';

import {
  ValueChangeEvent,
  StatusChangeEvent,
  TouchedChangeEvent,
  PristineChangeEvent,
} from '@angular/forms';

@Component({
  selector: 'app-prompt-137',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly profile = new FormGroup({ name: new FormControl('', { nonNullable: true }) });
  readonly events = toSignal(
    this.profile.events.pipe(
      map((event) =>
        event instanceof ValueChangeEvent
          ? 'value'
          : event instanceof StatusChangeEvent
            ? 'status'
            : event instanceof TouchedChangeEvent
              ? 'touched'
              : event instanceof PristineChangeEvent
                ? 'pristine'
                : 'other',
      ),
      scan((events: string[], event) => [...events.slice(-9), event], [] as string[]),
    ),
    { initialValue: [] },
  );
}
```

### Working template

```html
<h2>Unified form events</h2>
<form [formGroup]="profile">
  <label>Name <input formControlName="name" /></label
  ><button type="button" (click)="profile.reset()">Reset</button>
</form>
<pre>{{events() | json}}</pre>
```

## Try it step by step

1. Type into the field.
2. Blur it.
3. Reset and compare event categories.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Creating unmanaged subscriptions every time a value changes.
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
