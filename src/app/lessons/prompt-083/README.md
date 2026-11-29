# Prompt 083: Host directives

Compose and reuse behavior using hostDirectives.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-083**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Keyboard focus adds a visible composed focus ring.

![Application output](../../../../docs/screenshots/prompt-083.png)

## Concepts explained through this application

- **Host directive**: Compose existing behavior.
- **Exposed input**: Define the public binding name.
- **Static composition**: Configure behavior at compile time.

The host directive adds focus behavior to the component’s actual native button host. Native button semantics remain available.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Directive, signal } from '@angular/core';

@Directive({
  host: {
    '(focus)': 'focused.set(true)',
    '(blur)': 'focused.set(false)',
    '[class.focused]': 'focused()',
  },
})
class FocusRing {
  readonly focused = signal(false);
}
@Component({
  selector: 'button[courseAction]',
  hostDirectives: [FocusRing],
  template: '<ng-content/>',
  styles: ':host.focused{outline:4px solid #00a4dd;outline-offset:4px}',
})
class CourseAction {}

@Component({
  selector: 'app-prompt-083',
  standalone: true,
  imports: [CourseAction],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Composed host behavior</h2>
<button courseAction>Tab to this button</button>
```

## Try it step by step

1. Tab to the button.
2. Move focus away.
3. Inspect hostDirectives.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming every host-directive input is exposed automatically.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/directives/directive-composition-api
