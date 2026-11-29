# Prompt 211: Vitest basics

Create unit tests for Angular components and services.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-211**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A click increases the counter and a Vitest regression test verifies the result.

![Application output](../../../../docs/screenshots/prompt-211.png)

## Concepts explained through this application

- **Vitest**: Run specifications.
- **Arrange**: Create a known input.
- **Assert**: Check observable behavior.

The unit test mounts the actual standalone component, invokes its public behavior and checks both state and rendered output. It does not assert a copy of the implementation.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-211',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(0);
  increment() {
    this.count.update((n) => n + 1);
  }
}
```

### Working template

```html
<h2>Test a counter contract</h2>
<button (click)="increment()">Increment</button>
<p role="status">Count: {{count()}}</p>
```

## Try it step by step

1. Increment the real counter.
2. Run npm test -- --watch=false.
3. Read the arrange/action/assert sequence in app.spec.ts.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Counting executed tests without checking meaningful assertions.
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
import { describe, it, expect } from 'vitest';
import { Example } from './app';

describe('lesson behavior', () => {
  it('satisfies the documented contract', async () => {
    TestBed.configureTestingModule({ imports: [Example] });
    const fixture = TestBed.createComponent(Example);
    await fixture.whenStable();
    fixture.componentInstance.increment();
    await fixture.whenStable();
    expect(fixture.componentInstance.count()).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Count: 1');
  });
});
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/testing
- https://vitest.dev/guide/
