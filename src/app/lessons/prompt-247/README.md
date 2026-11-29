# Prompt 247: Nonblocking route data

Use nonBlocking() to activate a route before data arrives and render loading, error and success states.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-247**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The route activates before data arrives and safely displays all request states.

![Application output](../../../../docs/screenshots/prompt-247.png)

## Concepts explained through this application

- **nonBlocking**: Activate before completion.
- **Resource input**: Expose loading state.
- **hasValue**: Guard value reads.

nonBlocking marks activation policy, not a different fetching mechanism. Input binding passes the Resource itself, allowing the active view to render its loading, error and value states.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Resource, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { required } from '@angular/forms/signals';

interface Course {
  id: string;
  name: string;
  role: string;
}

@Component({
  selector: 'app-prompt-247',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly course = input.required<Resource<Course | undefined>>();
}
```

### Working template

```html
<h2>Nonblocking route resource</h2>
@if(course().isLoading()){
<p role="status">Course is loading after activation...</p>
}@if(course().error()){
<p role="alert">The course could not load.</p>
}@if(course().hasValue()){
<p>{{course().value()?.name}}</p>
}<a routerLink="/prompt-247/signals">Successful request</a> |
<a routerLink="/prompt-247/error">Controlled failure</a>
```

## Try it step by step

1. Throttle and observe the already active loading view.
2. Open the failure ID and inspect recovery UI.
3. Return to the successful route.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reading value() before checking resource state.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-247/:id", resources:ctx=>({course:nonBlocking(resource({params:()=>ctx.params()['id'],loader:async({params:id,abortSignal})=>{const response=await fetch('/api/courses/'+encodeURIComponent(id)+'?delay=800',{signal:abortSignal});if(!response.ok)throw new Error('Course request failed');return response.json() as Promise<{id:string;name:string;role:string}>;}}))}) }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/router/nonBlocking
- https://angular.dev/api/core/Resource
