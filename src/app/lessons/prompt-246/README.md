# Prompt 246: Route resources setup

Enable preview router resources and bind a blocking resource value to a matching component input.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-246**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Navigation activates a view with a resolved, typed course value.

![Application output](../../../../docs/screenshots/prompt-246.png)

## Concepts explained through this application

- **Router feature**: Enable resource integration.
- **Blocking data**: Resolve before activation.
- **Input binding**: Deliver the resolved value.

The preview router resource owns its request and cancellation. Blocking resource values are unwrapped into matching component inputs only after readiness; the component receives Course, not Resource<Course>.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { required } from '@angular/forms/signals';

interface Course {
  id: string;
  name: string;
  role: string;
}

@Component({
  selector: 'app-prompt-246',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly course = input.required<Course>();
}
```

### Working template

```html
<h2>Blocking route resource</h2>
<p>{{course().name}}</p>
<a routerLink="/prompt-246/signals">Signals</a> | <a routerLink="/prompt-246/routing">Routing</a>
<p>The router waited for the blocking resource before activating this view.</p>
```

## Try it step by step

1. Navigate between resource-backed course IDs.
2. Throttle the API and inspect navigation timing.
3. Read withRouterResources and withComponentInputBinding in app.config.ts.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Declaring the blocking component input as Resource<T> instead of the resolved T value.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-246/:id", resources:ctx=>({course:resource({params:()=>ctx.params()['id'],loader:async({params:id,abortSignal})=>{const response=await fetch('/api/courses/'+encodeURIComponent(id),{signal:abortSignal});if(!response.ok)throw new Error('Course request failed');return response.json() as Promise<{id:string;name:string;role:string}>;}})}) }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/router/withRouterResources
- https://angular.dev/api/router/Route
