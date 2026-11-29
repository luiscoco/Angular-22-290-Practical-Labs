# Prompt 224: Right-to-left support

Build an interface supporting both LTR and RTL languages.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-224**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The card direction and logical spacing mirror without duplicating CSS layouts.

![Application output](../../../../docs/screenshots/prompt-224.png)

## Concepts explained through this application

- **Direction**: Set LTR or RTL.
- **Logical CSS**: Follow writing direction.
- **Bidirectionality**: Notify CDK controls.

The dir attribute provides semantic direction while CSS logical properties mirror layout. Direction changes do not automatically supply translations; this small example provides explicit paired labels.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-224',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly rtl = signal(false);
  readonly direction = computed(() => (this.rtl() ? 'rtl' : 'ltr'));
}
```

### Working template

```html
<h2>Direction-aware course card</h2>
<button (click)="rtl.set(!rtl())">Use RTL: {{rtl()}}</button>
<section [dir]="direction()">
  <h3>{{rtl()?'دورة أنجولار':'Angular course'}}</h3>
  <label>{{rtl()?'اسم الطالب':'Student name'}}<input [value]="rtl()?'آدا':'Ada'" /></label>
  <div class="actions">
    <button>{{rtl()?'التالي':'Next'}}</button><span aria-hidden="true">{{rtl()?'←':'→'}}</span>
  </div>
</section>
```

### Component styles

```css
.actions {
  display: flex;
  gap: 12px;
  align-items: center;
}
section {
  border-inline-start: 5px solid #7c3aed;
  padding-inline: 24px;
}
input {
  margin-inline-start: 12px;
}
```

## Try it step by step

1. Switch direction.
2. Inspect logical border, margin and padding.
3. Navigate with the keyboard and review readable Arabic labels.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Replacing every left/right value blindly, including direction-neutral icons.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://material.angular.dev/cdk/bidi/overview
