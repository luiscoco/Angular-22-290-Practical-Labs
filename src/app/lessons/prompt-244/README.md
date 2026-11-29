# Prompt 244: Programmatic host directives

Apply a host directive while creating a component and bind directive configuration explicitly.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-244**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A dynamically applied directive reacts to parent configuration without component recreation.

![Application output](../../../../docs/screenshots/prompt-244.png)

## Concepts explained through this application

- **Directive**: Reuse host behavior.
- **directives option**: Attach behavior dynamically.
- **Binding**: Configure the directive input.

The directives creation option attaches a real host directive and its own binding configuration. The directive input is distinct from the component title input.

### Working TypeScript

This is the example component source.

```typescript
import {
  Component,
  Directive,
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
@Directive({
  selector: '[courseHighlight]',
  host: {
    '[style.background-color]': 'color()',
    style: 'display:block;padding:12px;border-radius:12px',
  },
})
class Highlight {
  readonly color = input('#e8ddff');
}

@Component({
  selector: 'app-prompt-244',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly color = signal('#e8ddff');
  readonly slot = viewChild.required('slot', { read: ViewContainerRef });
  create() {
    this.slot().clear();
    this.slot().createComponent(CourseCard, {
      bindings: [inputBinding('title', () => 'Host directive course')],
      directives: [{ type: Highlight, bindings: [inputBinding('color', this.color)] }],
    });
  }
}
```

### Working template

```html
<h2>Programmatic host directive</h2>
<label
  >Highlight color<input
    type="color"
    [ngModel]="color()"
    (ngModelChange)="color.set($event)" /></label
><button (click)="create()">Create decorated card</button><ng-container #slot />
```

## Try it step by step

1. Create the decorated component.
2. Change the color after creation.
3. Inspect the directive and its bound configuration on the component host.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming a directive input is automatically exposed as a component input.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/programmatic-rendering
- https://angular.dev/api/core/DirectiveWithBindings
