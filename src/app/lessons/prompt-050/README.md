# Prompt 050: Template safety

Enable strict template checking and fix unsafe bindings and expression errors.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-050**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The valid template handles absence and renders Ada after loading; a misspelled field is caught at build time.

![Application output](../../../../docs/screenshots/prompt-050.png)

## Concepts explained through this application

- **strictTemplates**: Enable Angular template type checking.
- **Typed state**: Infer the model shape from its value.
- **Diagnostics**: Fix the data or binding that is incorrect.

strictTemplates verifies property names and nullable access in the actual template. The @if alias establishes the presence of the user for its branch.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-050',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly user = signal<{ profile: { name: string } } | null>(null);
}
```

### Working template

```html
<h2>Strict template contract</h2>
<button (click)="user.set({profile:{name:'Ada'}})">Load user</button
><button (click)="user.set(null)">Clear</button>@if(user();as current){
<p>{{current.profile.name}}</p>
}@else{
<p>No loaded user</p>
}
```

## Try it step by step

1. Load and clear the user.
2. Inspect the @if alias narrowing.
3. Misspell profile.name temporarily and run the production build.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using $any to conceal an incorrect property name.
- Disabling strictTemplates to avoid understanding a diagnostic.
- Assuming successful parsing means every binding is type-correct.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/reference/configs/angular-compiler-options
- https://angular.dev/tools/cli/template-typecheck
