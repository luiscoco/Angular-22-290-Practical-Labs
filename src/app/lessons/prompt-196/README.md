# Prompt 196: Change detection

Profile default OnPush behavior, zoneless reactivity, and expensive templates.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-196**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The deliberately incorrect mutation reveals a stale child; immutable replacement synchronizes both views.

![Application output](../../../../docs/screenshots/prompt-196.png)

## Concepts explained through this application

- **OnPush**: Default strategy in v22.
- **Signal read**: Notify the view.
- **Profiler**: Locate expensive rendering.

An in-place object mutation does not create a new Signal value or child input identity. The parent event is a notification, but the OnPush child can remain stale until a meaningful input update reaches it.

### Working TypeScript

This is the example component source.

```typescript
import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'onpush-student',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<section>Child read: {{student().name}}</section>',
})
class OnPushStudent {
  readonly student = input.required<{ name: string }>();
}

@Component({
  selector: 'app-prompt-196',
  standalone: true,
  imports: [OnPushStudent],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly student = signal({ name: 'Ada' });
  mutate() {
    this.student().name = 'Grace';
  }
  replace() {
    this.student.update((value) => ({ ...value, name: 'Grace' }));
  }
  reset() {
    this.student.set({ name: 'Ada' });
  }
}
```

### Working template

```html
<h2>OnPush reference boundary</h2>
<button (click)="mutate()">Mutate object in place</button
><button (click)="replace()">Replace object immutably</button
><button (click)="reset()">Reset</button>
<p>Parent read: {{student().name}}</p>
<onpush-student [student]="student()" />
```

## Try it step by step

1. Reset and mutate in place.
2. Compare the parent event-driven view with the child’s unchanged input reference.
3. Use immutable replacement and inspect a DevTools profile.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming every asynchronous plain-field mutation notifies zoneless Angular.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/zoneless
- https://angular.dev/guide/components/advanced-configuration
