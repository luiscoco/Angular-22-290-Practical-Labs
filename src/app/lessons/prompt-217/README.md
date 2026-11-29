# Prompt 217: Component harnesses

Test Angular Material and Angular Aria components with harness APIs.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-217**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The checkbox and application state stay synchronized and are verified through MatCheckboxHarness.

![Application output](../../../../docs/screenshots/prompt-217.png)

## Concepts explained through this application

- **Harness loader**: Find controls.
- **Stable API**: Avoid fragile selectors.
- **Await**: Complete each interaction.

Material harnesses interact through supported component contracts instead of fragile internal CSS selectors. The test also confirms that the public event updates application state.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { from } from 'rxjs';

import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-prompt-217',
  standalone: true,
  imports: [MatCheckboxModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly accepted = signal(false);
}
```

### Working template

```html
<h2>Harness-stable Material interaction</h2>
<mat-checkbox [checked]="accepted()" (change)="accepted.set($event.checked)"
  >Accept course terms</mat-checkbox
>
<p>Accepted: {{accepted()}}</p>
```

## Try it step by step

1. Toggle the real Material control.
2. Inspect the public harness test.
3. For headless Aria widgets use role/keyboard assertions; do not invent an unsupported Aria harness API.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Querying private Material CSS classes that may change between releases.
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
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { MatCheckboxHarness } from '@angular/material/checkbox/testing';
import { it, expect } from 'vitest';
import { Example } from './app';
it('checks the Material control through its public harness', async () => {
  TestBed.configureTestingModule({ imports: [Example] });
  const fixture = TestBed.createComponent(Example);
  await fixture.whenStable();
  const loader = TestbedHarnessEnvironment.loader(fixture);
  const checkbox = await loader.getHarness(
    MatCheckboxHarness.with({ label: 'Accept course terms' }),
  );
  await checkbox.check();
  expect(await checkbox.isChecked()).toBe(true);
  expect(fixture.componentInstance.accepted()).toBe(true);
});
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/testing/using-component-harnesses
- https://angular.dev/guide/aria/tree
