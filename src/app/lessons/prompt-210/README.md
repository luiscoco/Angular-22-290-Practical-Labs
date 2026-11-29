# Prompt 210: Security testing

Add automated tests for authorization, XSS defenses, redirects, and sensitive-data exposure.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-210**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The checked-in security tests verify sanitization, authorization, redirect handling and public configuration boundaries.

![Application output](../../../../docs/screenshots/prompt-210.png)

## Concepts explained through this application

- **Authorization test**: Probe the API.
- **XSS regression**: Inspect execution.
- **Redirect check**: Reject foreign targets.

The suite exercises protected browser sinks and server decisions. It does not infer security from a hidden button or a green checklist; pass/fail evidence comes from the test runner.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-210',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly checks = [
    'XSS event handlers removed',
    'Viewer deletion denied on the server',
    'Unapproved redirect stays local',
    'Public config excludes secrets',
  ];
}
```

### Working template

```html
<h2>Security regression suite</h2>
<ul>
  @for(check of checks;track check){
  <li>{{check}}</li>
  }
</ul>
<p>
  Run npm run test:security for real browser and API assertions. Open tests/security.spec.ts to
  inspect the attack inputs and assertions.
</p>
```

## Try it step by step

1. Run the security test command.
2. Inspect each attack input and expected rejection.
3. Introduce one controlled regression locally, confirm the relevant test fails, then restore the protection.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Testing only UI visibility while skipping direct API authorization.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://playwright.dev/docs/api-testing
- https://angular.dev/best-practices/security
