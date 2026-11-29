# Prompt 026: Dynamic components

Create components programmatically using ViewContainerRef.createComponent.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-026**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Exactly one numbered notice appears at a time and Clear removes it.

![Application output](../../../../docs/screenshots/prompt-026.png)

## Concepts explained through this application

- **View container**: Own a position in the view tree.
- **ComponentRef**: Access a created component instance.
- **setInput**: Set an input through Angular.

ViewContainerRef creates and owns a child view at the referenced location. setInput uses the component’s public input name. Clearing the container prevents notices accumulating.

### Working TypeScript

This is the example component source.

```typescript
import {
  Component,
  ViewContainerRef,
  createComponent,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { required } from '@angular/forms/signals';

@Component({ selector: 'dynamic-notice', template: '<section>{{message()}}</section>' })
class Notice {
  readonly message = input.required<string>();
}

@Component({
  selector: 'app-prompt-026',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly slot = viewChild.required('slot', { read: ViewContainerRef });
  readonly count = signal(0);
  show() {
    this.slot().clear();
    this.count.update((n) => n + 1);
    const ref = this.slot().createComponent(Notice);
    ref.setInput('message', 'Dynamic notice ' + this.count());
  }
  clear() {
    this.slot().clear();
  }
}
```

### Working template

```html
<h2>Dynamic view container</h2>
<button (click)="show()">Create notice</button><button (click)="clear()">Clear</button
><ng-container #slot />
```

## Try it step by step

1. Create a notice twice.
2. Observe that clear destroys the previous view.
3. Clear the container without creating a replacement.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reading a required view query before the view exists.
- Mutating input fields instead of using setInput or bindings.
- Keeping unwanted component views alive in the container.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/programmatic-rendering
- https://angular.dev/api/core/ViewContainerRef
