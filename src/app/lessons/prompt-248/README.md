# Prompt 248: Reactive route resource parameters

Track one route parameter in a resource and verify unrelated query changes do not refetch data.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-248**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Only a change to the tracked course ID starts a fresh request.

![Application output](../../../../docs/screenshots/prompt-248.png)

## Concepts explained through this application

- **Parameter signal**: Read one scalar.
- **Dependency precision**: Avoid unrelated refetches.
- **Cancellation**: Abort superseded work.

The params getter returns the scalar ID rather than the entire parameter/query object. Equality of that dependency prevents unrelated URL state from invalidating the resource.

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
  selector: 'app-prompt-248',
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
<h2>Selective reactive route parameters</h2>
<p>{{course().name}}</p>
<a [routerLink]="[]" [queryParams]="{panel:'notes'}">Change unrelated panel query</a> |
<a routerLink="/prompt-248/routing">Change tracked course ID</a>
<p>Inspect Network: changing only panel does not refetch the course.</p>
```

## Try it step by step

1. Record the initial course request.
2. Change only panel and confirm no new request.
3. Change the ID and confirm one new course request.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Returning ctx.params() as a new parameter object when only the id matters.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-248/:id", resources:ctx=>({course:resource({params:()=>ctx.params()['id'],loader:async({params:id,abortSignal})=>{const response=await fetch('/api/courses/'+encodeURIComponent(id),{signal:abortSignal});if(!response.ok)throw new Error('Course request failed');return response.json() as Promise<{id:string;name:string;role:string}>;}})}) }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/router/ResourceContext
- https://angular.dev/guide/signals/resource
