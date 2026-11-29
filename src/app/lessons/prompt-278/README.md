# Prompt 278: Navigation error recovery

Recover from resolver failures with withNavigationErrorHandler and RedirectCommand.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-278.

## Expected behavior

A resolver throws and the application navigates to the recovery child route.

![Application output](../../../../docs/screenshots/prompt-278.png)

## Concepts explained

- Navigation errors
- RedirectCommand
- Error boundaries

## Try it step by step

1. Activate the failing resolver.
2. Observe the recovery URL.
3. Compare this navigation-stage handler with prompt 254 view error boundaries.

## How the code works

A resolver fails before the route component activates. The root navigation error handler recognizes only this lesson URL and returns RedirectCommand for its recovery route. A view error boundary handles failures during component creation or rendering, so it is not a substitute for this navigation-stage handler.

## Working TypeScript

```typescript
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-prompt-278',
  imports: [RouterLink, RouterOutlet],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

## Working template

```html
<h2>Resolver failure recovery</h2>
<a routerLink="broken">Open failing resolver</a><router-outlet />
<p>This failure happens before route activation; view error boundaries handle a different stage.</p>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/api/router/withNavigationErrorHandler

## Supporting implementation: lesson.routes.ts

[Open source](lesson.routes.ts)

```typescript
import { Component } from '@angular/core';
import { Routes } from '@angular/router';
@Component({ template: '<p>Resolver content</p>' })
class Content {}
@Component({ template: '<p role="status">Navigation recovered from resolver failure</p>' })
class Recovered {}
export const routes: Routes = [
  {
    path: 'broken',
    component: Content,
    resolve: {
      data: () => {
        throw new Error('Controlled resolver failure');
      },
    },
  },
  { path: 'recovered', component: Recovered },
];
```

## Supporting implementation: navigation-recovery.ts

[Open source](../../navigation-recovery.ts)

```typescript
import { inject } from '@angular/core';
import { NavigationError, RedirectCommand, Router } from '@angular/router';
export function recoverLessonNavigation(failure: NavigationError) {
  if (failure.url.startsWith('/prompt-278/'))
    return new RedirectCommand(inject(Router).parseUrl('/prompt-278/recovered'));
  return undefined;
}
```
