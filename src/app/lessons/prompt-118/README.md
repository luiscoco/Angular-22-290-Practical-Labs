# Prompt 118: File uploads

Implement multipart uploads with progress indicators and cancellation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-118**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A real upload reports progress and a server acceptance or rejection result.

![Application output](../../../../docs/screenshots/prompt-118.png)

## Concepts explained through this application

- **FormData**: Send multipart content.
- **Event stream**: Observe progress.
- **Cancellation**: Unsubscribe from active work.

The workspace uses withXhr for upload-progress events. FormData lets the browser choose multipart boundaries; the backend independently checks the actual file signature.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpEventType } from '@angular/common/http';

@Component({
  selector: 'app-prompt-118',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly progress = signal(0);
  readonly result = signal('Choose a PNG or JPEG');
  upload(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const body = new FormData();
    body.append('file', file);
    this.progress.set(0);
    this.http.post('/api/uploads', body, { observe: 'events', reportProgress: true }).subscribe({
      next: (event) => {
        if (event.type === HttpEventType.UploadProgress)
          this.progress.set(Math.round((100 * event.loaded) / (event.total ?? file.size)));
        if (event.type === HttpEventType.Response) this.result.set('Backend accepted the image');
      },
      error: () => this.result.set('Backend rejected the upload'),
    });
  }
}
```

### Working template

```html
<h2>Upload progress</h2>
<label
  >PNG or JPEG <input type="file" accept="image/png,image/jpeg" (change)="upload($event)" /></label
><progress max="100" [value]="progress()"></progress>
<p>{{progress()}}% — {{result()}}</p>
```

## Try it step by step

1. Upload a valid image while the API is running.
2. Inspect multipart form data and progress.
3. Send a text file renamed as an image and observe server signature rejection.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Setting multipart Content-Type manually and breaking its boundary.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/making-requests
- https://angular.dev/guide/http/interceptors
