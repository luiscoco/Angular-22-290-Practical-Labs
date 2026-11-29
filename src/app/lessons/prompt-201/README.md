# Prompt 201: Cross-site scripting

Demonstrate Angular's XSS protections with safe and unsafe rendering examples.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-201**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The text view shows the payload characters; the HTML view displays bold text without executing an event handler.

![Application output](../../../../docs/screenshots/prompt-201.png)

## Concepts explained through this application

- **Interpolation**: Render plain text.
- **HTML binding**: Apply sanitization.
- **Unsafe sinks**: Avoid direct DOM injection.

Interpolation escapes markup. The innerHTML binding uses the HTML security context and removes executable content. The deliberately malicious input remains confined to Angular-protected sinks.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-201',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly payload = signal('<img src=x onerror=alert(1)><b>Hello student</b>');
}
```

### Working template

```html
<h2>Angular XSS defenses</h2>
<label
  >Untrusted text<textarea [ngModel]="payload()" (ngModelChange)="payload.set($event)"></textarea>
</label>
<h3>Interpolation treats it as text</h3>
<p>{{payload()}}</p>
<h3>Sanitized HTML binding</h3>
<div [innerHTML]="payload()"></div>
```

## Try it step by step

1. Read the literal payload in the text view.
2. Inspect the sanitized DOM: the event handler is removed.
3. Try a script tag; never add a bypass to make the payload execute.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Writing untrusted content through nativeElement.innerHTML.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/best-practices/security
- https://angular.dev/guide/http/making-requests
