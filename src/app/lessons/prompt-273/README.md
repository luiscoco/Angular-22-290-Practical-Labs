# Prompt 273: Text and blob HTTP resources

Load non-JSON responses using httpResource.text() and httpResource.blob().

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-273.

## Expected behavior

The lesson shows plain text and downloads its Blob without attempting JSON parsing.

![Application output](../../../../docs/screenshots/prompt-273.png)

## Concepts explained

- Response types
- Resource URLs
- Blob cleanup

## Try it step by step

1. Read the text response.
2. Download the same response as a Blob.
3. Inspect the explicit object-URL cleanup.

## How the code works

The response type belongs in the resource API: text() reads strings and blob() reads binary data without JSON parsing. The effect waits for hasValue before creating an object URL. Its cleanup revokes the previous URL when the resource changes or the component is destroyed.

## Working TypeScript

```typescript
import { Component, effect, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

@Component({
  selector: 'app-prompt-273',
  imports: [],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly text = httpResource.text(() => '/lesson-assets/course-note.txt');
  readonly blob = httpResource.blob(() => '/lesson-assets/course-note.txt');
  readonly download = signal('');
  constructor() {
    effect((onCleanup) => {
      if (!this.blob.hasValue()) return;
      const url = URL.createObjectURL(this.blob.value());
      this.download.set(url);
      onCleanup(() => URL.revokeObjectURL(url));
    });
  }
}
```

## Working template

```html
<h2>Non-JSON HTTP resources</h2>
@if (text.hasValue()) {
<pre>{{ text.value() }}</pre>
} @if (blob.hasValue()) {
<p>Blob size: {{ blob.value().size }} bytes</p>
<a [href]="download()" download="course-note.txt">Download lesson note</a>
} @if (text.error() || blob.error()) {
<p role="alert">Lesson asset could not be loaded.</p>
}
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/guide/http/http-resource
