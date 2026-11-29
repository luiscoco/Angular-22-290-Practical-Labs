# Prompt 230: CI/CD and monitoring

Implement automated builds, tests, deployment checks, source-map management, and production error reporting.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-230**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A real telemetry request is sent and the server acknowledges the sanitized envelope.

![Application output](../../../../docs/screenshots/prompt-230.png)

## Concepts explained through this application

- **Build once**: Promote a known artifact.
- **Errors**: Capture safe diagnostics.
- **Source maps**: Upload privately.

The shared monitoring service sends an allowlisted diagnostic envelope rather than serializing arbitrary Error objects or user state. CI builds and tests before packaging; uploading maps to a private provider requires its configured credentials.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { from } from 'rxjs';

import { CourseMonitor } from '../../monitoring';

@Component({
  selector: 'app-prompt-230',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly monitor = inject(CourseMonitor);
  report() {
    this.monitor.record(new Error('Controlled student diagnostic'));
  }
}
```

### Working template

```html
<h2>Redacted production diagnostics</h2>
<button (click)="report()">Report controlled diagnostic</button>
<p>Recorded locally: {{monitor.count()}}</p>
<p>
  Inspect the POST /api/telemetry payload. It contains a sanitized category and message, without
  tokens, cookies or form contents.
</p>
```

## Try it step by step

1. Report the controlled diagnostic.
2. Inspect the redacted request.
3. Read CI quality checks, private source-map handling and release probes in the deployment guide.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Publishing sensitive source maps or sending raw user data in error payloads.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/best-practices/error-handling
- https://angular.dev/reference/configs/workspace-config
