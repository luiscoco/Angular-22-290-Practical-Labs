# Prompt 166: Notifications

Create a centralized notification service using Material SnackBar.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-166**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The two service methods display real Material snackbars with different lifetime policies.

![Application output](../../../../docs/screenshots/prompt-166.png)

## Concepts explained through this application

- **Notification service**: Centralize feedback.
- **SnackBar**: Announce a brief message.
- **Action**: Offer optional recovery.

A shared notification service gives common actions consistent wording and duration. A snackbar is transient feedback, so it should not be the only place a critical error is recoverable.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, inject } from '@angular/core';
import { from, retry } from 'rxjs';

import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
@Injectable({ providedIn: 'root' })
class Notifications {
  readonly snack = inject(MatSnackBar);
  saved() {
    this.snack.open('Course saved', 'Dismiss', { duration: 4000 });
  }
  failed() {
    this.snack.open('Save failed. Please retry.', 'Dismiss');
  }
}

@Component({
  selector: 'app-prompt-166',
  standalone: true,
  imports: [MatSnackBarModule, MatButtonModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly notifications = inject(Notifications);
}
```

### Working template

```html
<h2>Centralized feedback</h2>
<button mat-flat-button (click)="notifications.saved()">Notify success</button
><button mat-stroked-button (click)="notifications.failed()">Notify failure</button>
<p>Critical errors should also remain available in page content.</p>
```

## Try it step by step

1. Trigger success and let it close.
2. Trigger failure and dismiss it with the keyboard.
3. Inspect the centralized service policy.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using a brief snackbar as the only record of a critical failure.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://material.angular.dev/components/categories
- https://material.angular.dev/cdk/categories
