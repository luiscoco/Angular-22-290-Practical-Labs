# Prompt 249: Inherited route resources

Read an ancestor resource while configuring a child resource and avoid starting a request before its prerequisite exists.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-249**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The child derives role-specific data only after its ancestor resource is ready.

![Application output](../../../../docs/screenshots/prompt-249.png)

## Concepts explained through this application

- **Ancestor resource**: Supply prerequisite data.
- **chain**: Read a resolved dependency.
- **Reactive context**: Delay parent access.

The child reads ctx.resources() inside its reactive params callback. chain propagates readiness and failure from the typed ancestor resource, avoiding a premature request with missing prerequisite state.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { required } from '@angular/forms/signals';

interface Course {
  id: string;
  name: string;
  role: string;
}

@Component({
  selector: 'app-prompt-249',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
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
<h2>Inherited resource dependency</h2>
<p>Parent course: {{course().name}}</p>
<a routerLink="details">Load role-specific child details</a><router-outlet />
```

## Try it step by step

1. Open the details child.
2. Inspect the parent resource and chained child parameter.
3. Change the parent course ID in the URL and verify dependency ordering.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Calling ctx.resources() synchronously in the outer resources callback.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: details.ts](details.ts)

### details.ts

```typescript
import { Component, input } from '@angular/core';
@Component({
  selector: 'resource-role-details',
  template: '<section><h3>Dependent details</h3><p>{{details().message}}</p></section>',
})
export class Details {
  readonly details = input.required<{ message: string }>();
}
```

### Lesson route configuration

```typescript
{ path: "prompt-249/:id", resources:ctx=>({course:resource({params:()=>ctx.params()['id'],loader:async({params:id,abortSignal})=>{const response=await fetch('/api/courses/'+encodeURIComponent(id),{signal:abortSignal});if(!response.ok)throw new Error('Course request failed');return response.json() as Promise<{id:string;name:string;role:string}>;}})}),children:[{path:'details',loadComponent:()=>import('./lessons/prompt-249/details').then(m=>m.Details),resources:ctx=>({details:resource({params:({chain})=>chain(ctx.resources()['course'] as Resource<{role:string}>).role,loader:async({params:role})=>({message:'Prepared details for '+role})})})}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing/data-fetching-with-resources
- https://angular.dev/api/core/Resource
