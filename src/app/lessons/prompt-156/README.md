# Prompt 156: Optimistic updates

Apply immediate UI updates with rollback after API failures.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-156**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Successful writes confirm the optimistic state; failed writes restore its prior value.

![Application output](../../../../docs/screenshots/prompt-156.png)

## Concepts explained through this application

- **Optimistic write**: Update immediately.
- **Snapshot**: Remember prior state.
- **Rollback**: Recover from failure.

The view updates optimistically and retains a snapshot for recovery. The example serializes mutations through saving so an old failure cannot roll back a newer successful edit.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { delay, firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-prompt-156',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly liked = signal(false);
  readonly saving = signal(false);
  readonly fail = signal(false);
  readonly message = signal('');
  async toggle() {
    if (this.saving()) return;
    const before = this.liked();
    this.liked.set(!before);
    this.saving.set(true);
    try {
      await firstValueFrom(
        this.http.put(this.fail() ? '/api/error?status=500&delay=700' : '/api/like?delay=700', {
          liked: this.liked(),
        }),
      );
      this.message.set('Confirmed');
    } catch {
      this.liked.set(before);
      this.message.set('Rolled back after failure');
    } finally {
      this.saving.set(false);
    }
  }
}
```

### Working template

```html
<h2>Optimistic mutation with rollback</h2>
<label
  ><input type="checkbox" [ngModel]="fail()" (ngModelChange)="fail.set($event)" /> Fail the next
  save</label
><button [disabled]="saving()" (click)="toggle()">{{liked()?'Unlike':'Like'}}</button>
<p>Liked: {{liked()}}; Saving: {{saving()}}</p>
<p role="status">{{message()}}</p>
```

## Try it step by step

1. Start the API and like the item.
2. Enable failure and toggle again.
3. Observe the immediate change followed by rollback.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Rolling back an old request over a newer successful edit.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals
- https://ngrx.io/guide/signals
