# Prompt 242: Dynamic output listeners

Connect outputBinding() to a dynamically created component, handle its typed event, and verify cleanup on destruction.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-242**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each child event reaches the parent once and destruction removes the child action.

![Application output](../../../../docs/screenshots/prompt-242.png)

## Concepts explained through this application

- **outputBinding**: Register a listener.
- **Typed event**: Describe its payload.
- **Destruction**: Release the child view.

outputBinding installs a typed listener owned by the dynamic view. Clearing the container destroys the component and its listener instead of accumulating subscriptions.

### Working TypeScript

This is the example component source.

```typescript
import {
  Component,
  ViewContainerRef,
  createComponent,
  output,
  outputBinding,
  signal,
  viewChild,
} from '@angular/core';
import { JsonPipe } from '@angular/common';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'dynamic-save-card',
  template: '<button (click)="save()">Save dynamic course</button>',
})
class SaveCard {
  readonly saved = output<string>();
  save() {
    this.saved.emit('Saved course');
  }
}

@Component({
  selector: 'app-prompt-242',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly events = signal<string[]>([]);
  readonly slot = viewChild.required('slot', { read: ViewContainerRef });
  create() {
    this.slot().clear();
    this.slot().createComponent(SaveCard, {
      bindings: [
        outputBinding<string>('saved', (value) =>
          this.events.update((events) => [...events, value]),
        ),
      ],
    });
  }
  clear() {
    this.slot().clear();
  }
}
```

### Working template

```html
<h2>Typed dynamic output listener</h2>
<button (click)="create()">Create emitting card</button
><button (click)="clear()">Destroy emitting card</button><ng-container #slot />
<pre>{{events() | json}}</pre>
```

## Try it step by step

1. Create the card and emit a save.
2. Destroy it and verify the action disappears.
3. Recreate and ensure one event is handled per activation.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Listening to a nonexistent output alias and receiving no event.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/outputBinding
- https://angular.dev/guide/components/outputs
