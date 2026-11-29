# Prompt 022: Component architecture

Compose a dashboard from header, sidebar, navigation, and content components.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-022**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each card updates the parent selection using its own title.

![Application output](../../../../docs/screenshots/prompt-022.png)

## Concepts explained through this application

- **Composition**: Build a page from child views.
- **Imports**: Make child components available.
- **Layout**: Arrange the rendered components with CSS.

The container owns selected-course state. The card accepts a title and emits a typed intention; it does not reach into the container or fetch unrelated data.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input, output, signal } from '@angular/core';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'course-card',
  template:
    '<section><h3>{{title()}}</h3><button (click)="selected.emit(title())">Choose course</button></section>',
})
class CourseCard {
  readonly title = input.required<string>();
  readonly selected = output<string>();
}

@Component({
  selector: 'app-prompt-022',
  standalone: true,
  imports: [CourseCard],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly chosen = signal('None');
  readonly courses = ['Signals', 'Routing'];
}
```

### Working template

```html
<h2>Container and presentation</h2>
@for(course of courses;track course){<course-card
  [title]="course"
  (selected)="chosen.set($event)"
/>}
<p>Selected: {{chosen()}}</p>
```

## Try it step by step

1. Choose each card.
2. Inspect the card’s inputs/output.
3. Compare the parent’s selection state with the stateless card.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using a child selector without importing its component.
- Putting all page behavior into one large component.
- Assuming component composition automatically creates CSS layout.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components
- https://angular.dev/guide/components/styling
