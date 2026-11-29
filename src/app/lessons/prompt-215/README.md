# Prompt 215: Router testing

Test navigation, resolvers, guards, and route parameters using RouterTestingHarness.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-215**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Query input changes in the application; a harness independently verifies path parameter binding.

![Application output](../../../../docs/screenshots/prompt-215.png)

## Concepts explained through this application

- **Harness**: Drive real routing.
- **Routes**: Define the test contract.
- **URL parameter**: Select content.

RouterTestingHarness activates real routes and component input binding in an isolated router. It avoids mocking ActivatedRoute into a shape the actual router never produces.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-prompt-215',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly id = input('signals');
}
```

### Working template

```html
<h2>Router harness target</h2>
<p>Course ID: {{id()}}</p>
<a [routerLink]="['/prompt-215']" [queryParams]="{id:'routing'}">Bind routing query input</a>
```

## Try it step by step

1. Use the link to change the bound input.
2. Read the isolated route in the harness test.
3. Change its path parameter and verify the rendered result.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mocking navigation away when route activation itself is under test.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: app.spec.ts](app.spec.ts)

### app.spec.ts

```typescript
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { it, expect } from 'vitest';
import { Example } from './app';
it('binds a route parameter into the component input', async () => {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: 'course/:id', component: Example }], withComponentInputBinding()),
    ],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/course/routing', Example);
  expect(harness.routeNativeElement?.textContent).toContain('Course ID: routing');
});
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/testing
- https://vitest.dev/guide/
