# Prompt 202: HTML sanitization

Render dynamic HTML safely and explain the risks of bypassing sanitization.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-202**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Scripts and dangerous URL capabilities are removed or marked unsafe while allowed formatting remains.

![Application output](../../../../docs/screenshots/prompt-202.png)

## Concepts explained through this application

- **Context**: Select the correct sanitizer.
- **Sanitize**: Remove unsafe HTML.
- **Bypass**: Assert trust without cleaning.

sanitize returns a context-specific safe string. It does not establish that a URL is an approved business destination; application allowlists remain a separate concern.

### Working TypeScript

This is the example component source.

```typescript
import { Component, SecurityContext, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-prompt-202',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly html = signal(
    '<h3>Course notice</h3><script>alert(1)</script><a href="javascript:alert(1)">Unsafe link</a>',
  );
  private readonly sanitizer = inject(DomSanitizer);
  readonly cleaned = computed(
    () => this.sanitizer.sanitize(SecurityContext.HTML, this.html()) ?? '',
  );
}
```

### Working template

```html
<h2>Inspect sanitization</h2>
<textarea aria-label="HTML input" [ngModel]="html()" (ngModelChange)="html.set($event)"></textarea>
<pre>{{cleaned()}}</pre>
<div [innerHTML]="html()"></div>
```

## Try it step by step

1. Compare source and cleaned string.
2. Inspect the link URL.
3. Explain why bypassSecurityTrustHtml would disable this protection and is intentionally absent.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Calling a bypass API on user input to silence a sanitizer warning.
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
