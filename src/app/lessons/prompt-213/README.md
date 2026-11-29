# Prompt 213: Signal testing

Test writable Signals, computed values, and reactive state updates.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-213**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Quantity changes recompute the total and both levels are tested.

![Application output](../../../../docs/screenshots/prompt-213.png)

## Concepts explained through this application

- **Writable signal**: Update input state.
- **Computed**: Assert derived values.
- **Behavior**: Test externally useful results.

Writable state changes invalidate computed state. whenStable waits for scheduled rendering; reading total directly proves the derivation, while checking the DOM proves view synchronization.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-213',
  standalone: true,
  imports: [FormsModule, CurrencyPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly quantity = signal(2);
  readonly price = signal(12);
  readonly total = computed(() => this.quantity() * this.price());
}
```

### Working template

```html
<h2>Test derived Signal state</h2>
<label
  >Quantity<input type="number" [ngModel]="quantity()" (ngModelChange)="quantity.set($event)"
/></label>
<p>Total: {{total() | currency}}</p>
```

## Try it step by step

1. Change quantity.
2. Inspect the computed total.
3. Run the test and compare state versus DOM assertions.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Adding arbitrary sleeps to synchronous signal tests.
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
    expect(fixture.componentInstance.total()).toBe(24);
    fixture.componentInstance.quantity.set(3);
    await fixture.whenStable();
    expect(fixture.componentInstance.total()).toBe(36);
    expect(fixture.nativeElement.textContent).toContain('36.00');
  });
});
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/testing
- https://vitest.dev/guide/
