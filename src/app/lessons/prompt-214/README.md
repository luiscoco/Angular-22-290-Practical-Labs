# Prompt 214: HTTP testing

Test REST services and interceptors using Angular HTTP testing utilities.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-214**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The live UI loads actual tags and the unit test verifies the same request deterministically.

![Application output](../../../../docs/screenshots/prompt-214.png)

## Concepts explained through this application

- **Testing backend**: Intercept HTTP.
- **expectOne**: Match a request.
- **flush**: Supply a controlled response.

The runtime uses HttpClient normally. The test backend intercepts requests, checks their contract and supplies a controlled response; verify rejects forgotten outstanding calls.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prompt-214',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly tags = signal<string[]>([]);
  load() {
    this.http.get<string[]>('/api/tags').subscribe((value) => this.tags.set(value));
  }
}
```

### Working template

```html
<h2>HTTP testing without a real network</h2>
<button (click)="load()">Load real API tags</button>
<pre>{{tags() | json}}</pre>
```

## Try it step by step

1. Load tags against the classroom server.
2. Inspect the test replacement providers in order.
3. Read expectOne, flush and verify assertions.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reversing provider order and replacing the testing backend.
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
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { it, expect } from 'vitest';
import { Example } from './app';
it('requests and renders tags', async () => {
  TestBed.configureTestingModule({
    imports: [Example],
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Example);
  fixture.componentInstance.load();
  const http = TestBed.inject(HttpTestingController);
  const request = http.expectOne('/api/tags');
  expect(request.request.method).toBe('GET');
  request.flush(['Tested']);
  await fixture.whenStable();
  expect(fixture.nativeElement.textContent).toContain('Tested');
  http.verify();
});
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/testing
- https://vitest.dev/guide/
