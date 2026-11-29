# Prompt 208: File security

Create an upload workflow with client checks and mandatory backend validation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-208**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Valid images are acknowledged; invalid file signatures fail on the backend.

![Application output](../../../../docs/screenshots/prompt-208.png)

## Concepts explained through this application

- **Client check**: Improve upload feedback.
- **Server validation**: Establish trust.
- **Storage**: Isolate uploaded content.

The accept attribute and client checks guide users. The server independently checks byte size and PNG/JPEG signatures, so spoofing a filename cannot authorize arbitrary content.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prompt-208',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly status = signal('Select a PNG or JPEG under 6 MiB');
  upload(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 6 * 1024 * 1024) {
      this.status.set('Client rejected file type or size');
      return;
    }
    const data = new FormData();
    data.append('file', file);
    this.http.post('/api/uploads', data).subscribe({
      next: () => this.status.set('Server validated the file signature'),
      error: () => this.status.set('Server rejected content, signature or size'),
    });
  }
}
```

### Working template

```html
<h2>Layered upload validation</h2>
<label
  >Upload course image<input type="file" accept="image/png,image/jpeg" (change)="upload($event)"
/></label>
<p role="status">{{status()}}</p>
```

## Try it step by step

1. Upload a valid small PNG.
2. Rename a text file to .png and try it.
3. Inspect backend magic-byte validation; client MIME values are untrusted.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Trusting the file.type value or original filename as security evidence.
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
- https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
