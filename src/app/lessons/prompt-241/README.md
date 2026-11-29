# Prompt 241: Reactive dynamic inputs

Bind a dynamically created component input with inputBinding() and verify that parent Signal updates reach the child.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-241**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The existing dynamic child displays subsequent parent Signal values.

![Application output](../../../../docs/screenshots/prompt-241.png)

## Concepts explained through this application

- **inputBinding**: Connect an input getter.
- **Signal**: Supply a reactive value.
- **Container**: Own the child view.

inputBinding connects a reactive getter to the input of a programmatically created component. Passing the Signal function preserves dependency tracking; passing a snapshot string would not.

### Working TypeScript

This is the example component source.

```typescript
import {
  Component,
  ViewContainerRef,
  createComponent,
  input,
  inputBinding,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { required } from '@angular/forms/signals';

@Component({ selector: 'dynamic-course-card', template: '<section><h3>{{title()}}</h3></section>' })
class CourseCard {
  readonly title = input.required<string>();
}

@Component({
  selector: 'app-prompt-241',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly title = signal('Reactive course');
  readonly slot = viewChild.required('slot', { read: ViewContainerRef });
  create() {
    this.slot().clear();
    this.slot().createComponent(CourseCard, { bindings: [inputBinding('title', this.title)] });
  }
}
```

### Working template

```html
<h2>Reactive dynamic input binding</h2>
<label>Parent title<input [ngModel]="title()" (ngModelChange)="title.set($event)" /></label
><button (click)="create()">Create bound card</button><ng-container #slot />
```

## Try it step by step

1. Create the dynamic card.
2. Edit the parent title without recreating the child.
3. Observe the child input update and inspect the binding getter.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Passing title() as a fixed value instead of passing a getter.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/inputBinding
- https://angular.dev/api/core/ViewContainerRef
