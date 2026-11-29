# Prompt 032: Input transformations

Transform and validate incoming component inputs.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-032**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The first meter is false/3 and the second is true/7.

![Application output](../../../../docs/screenshots/prompt-032.png)

## Concepts explained through this application

- **Transform**: Convert values as an input is set.
- **numberAttribute**: Accept numeric attribute-style values.
- **Validation**: Check business rules separately.

Transforms normalize accepted external values at the input boundary. booleanAttribute handles the literal false string deliberately; numberAttribute converts numeric strings to numbers.

### Working TypeScript

This is the example component source.

```typescript
import { Component, booleanAttribute, input, numberAttribute } from '@angular/core';

@Component({
  selector: 'transformed-meter',
  template: '<section>Enabled: {{enabled()}}; Count: {{count()}}</section>',
})
class TransformedMeter {
  readonly enabled = input(false, { transform: booleanAttribute });
  readonly count = input(0, { transform: numberAttribute });
}

@Component({
  selector: 'app-prompt-032',
  standalone: true,
  imports: [TransformedMeter],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Input transformations</h2>
<transformed-meter enabled="false" count="3" /><transformed-meter enabled count="7" />
```

## Try it step by step

1. Compare the two transformed inputs.
2. Change the count attribute to a different numeric string.
3. Compare enabled="false" with a present empty enabled attribute.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using a transform with external mutable dependencies.
- Assuming conversion guarantees a valid business value.
- Ignoring NaN when an attribute is not numeric.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/inputs
- https://angular.dev/guide/components/lifecycle
