# Prompt 288: DI resolution modifiers

Compare self, skipSelf and optional lookup across a real component hierarchy.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-288.

## Expected behavior

The child reads its local value with self, the parent value with skipSelf, and null for an optional missing token.

![Application output](../../../../docs/screenshots/prompt-288.png)

## Concepts explained

- self
- skipSelf
- optional

## Try it step by step

1. Compare the child and parent token values.
2. Inspect the absent optional token.
3. Remove optional in a deliberate local experiment and inspect the provider error.

## How the code works

The child and parent provide different values for the same token. self restricts lookup to the current injector; skipSelf starts lookup from an ancestor. The absent optional token returns null instead of throwing. These modifiers control resolution boundaries and are independent from TypeScript optional property syntax.

## Working TypeScript

```typescript
import { Component, InjectionToken, inject } from '@angular/core';
const OWNER = new InjectionToken<string>('OWNER');
const MISSING = new InjectionToken<string>('MISSING');
@Component({
  selector: 'lookup-child',
  providers: [{ provide: OWNER, useValue: 'child' }],
  template:
    '<p>Self: {{self}}</p><p>Parent: {{parent}}</p><p>Optional missing: {{missing === null ? "null" : missing}}</p>',
})
class LookupChild {
  readonly self = inject(OWNER, { self: true });
  readonly parent = inject(OWNER, { skipSelf: true });
  readonly missing = inject(MISSING, { optional: true });
}
@Component({
  selector: 'lookup-parent',
  providers: [{ provide: OWNER, useValue: 'parent' }],
  imports: [LookupChild],
  template: '<lookup-child/>',
})
class LookupParent {}
@Component({
  selector: 'app-prompt-288',
  imports: [LookupParent],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

## Working template

```html
<h2>Provider lookup boundaries</h2>
<lookup-parent />
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/guide/di/hierarchical-dependency-injection
