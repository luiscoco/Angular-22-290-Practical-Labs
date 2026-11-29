# Prompt 005: Angular configuration

Customize angular.json, build options, file replacements, and development configurations.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-005**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Development and production use different public environment values through the same import path.

![Application output](../../../../docs/screenshots/prompt-005.png)

## Concepts explained through this application

- **Target**: A named build or serve operation.
- **Configuration**: Override target defaults.
- **File replacement**: Select a file at build time.

The import path stays constant. The production target replaces environment.ts with environment.production.ts while building. These values are public browser configuration and must not contain secrets.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { from } from 'rxjs';

import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-prompt-005',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly config = environment;
}
```

### Working template

```html
<h2>Build configuration</h2>
<pre>{{ config | json }}</pre>
```

## Try it step by step

1. Run npm start and observe the development environment name.
2. Run npm run build and inspect the production fileReplacement in angular.json.
3. Serve the production build and compare the displayed environment.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Placing build-only options under the serve target.
- Editing the wrong project configuration.
- Putting passwords or confidential API keys in environment files.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/reference/configs/workspace-config
- https://angular.dev/tools/cli/environments
