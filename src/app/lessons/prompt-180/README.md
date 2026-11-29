# Prompt 180: Accessibility validation

Audit keyboard access, focus, labeling, contrast, and WCAG 2.2 compliance.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-180**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Students can compare an accessible action with a deliberately flawed version and inspect audit evidence.

![Application output](../../../../docs/screenshots/prompt-180.png)

## Concepts explained through this application

- **Keyboard audit**: Complete every task.
- **Accessible name**: Explain controls.
- **Contrast**: Keep content perceivable.

Automated checks can identify structural and contrast failures, but meaningful names and task usability also require human review. The intentional failure is isolated behind an explicit teaching toggle.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-180',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly broken = signal(false);
  readonly clicks = signal(0);
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>Accessibility audit playground</h2>
<button (click)="broken.set(!broken())">Demonstrate audit failure: {{broken()}}</button
>@if(broken()){<button
  aria-label=""
  style="color:#ddd;background:#fff"
  (click)="clicks.update(increment)"
>
  +</button
>}@else{<button aria-label="Add one course" (click)="clicks.update(increment)">Add course</button>}
<p role="status">Courses: {{clicks()}}</p>
<p>
  The default view is accessible. The deliberate failure mode demonstrates missing meaningful naming
  and low contrast.
</p>
```

## Try it step by step

1. Use the default action with the keyboard.
2. Enable the controlled failure and run an accessibility audit.
3. Restore the corrected mode and compare evidence.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating an automated accessibility score as a complete audit.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/best-practices/a11y
- https://www.w3.org/TR/WCAG22/
