# Prompt 277: CanMatch and route fall-through

Choose between routes with the same path using a reactive feature flag.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-277.

## Expected behavior

The same variant URL displays Standard or Advanced according to the CanMatch guard.

![Application output](../../../../docs/screenshots/prompt-277.png)

## Concepts explained

- CanMatchFn
- Fall-through
- Feature selection

## Try it step by step

1. Open with the flag disabled.
2. Enable the flag and reopen.
3. Verify that false selects the next matching route instead of canceling navigation.

## How the code works

CanMatch is evaluated when Angular matches a navigation. A false result allows the router to try the next route with the same path. Changing the Signal alone does not rematch the currently active route: the button first leaves the variant child, then navigates to it again using the current flag.

## Working TypeScript

```typescript
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { variantEnabled } from './lesson.routes';
@Component({
  selector: 'app-prompt-277',
  imports: [RouterOutlet],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly enabled = variantEnabled;
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  async open() {
    await this.router.navigate(['./'], { relativeTo: this.route });
    await this.router.navigate(['variant'], { relativeTo: this.route });
  }
}
```

## Working template

```html
<h2>CanMatch feature selection</h2>
<label
  ><input type="checkbox" [checked]="enabled()" (change)="enabled.set(!enabled())" />Enable advanced
  variant</label
><button (click)="open()">Open selected variant</button><router-outlet />
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/guide/routing/route-guards

## Supporting implementation: lesson.routes.ts

[Open source](lesson.routes.ts)

```typescript
import { Component, signal } from '@angular/core';
import { Routes } from '@angular/router';
export const variantEnabled = signal(false);
@Component({ template: '<p>Advanced variant selected</p>' })
class Advanced {}
@Component({ template: '<p>Standard variant selected</p>' })
class Standard {}
export const routes: Routes = [
  { path: 'variant', canMatch: [() => variantEnabled()], component: Advanced },
  { path: 'variant', component: Standard },
];
```
