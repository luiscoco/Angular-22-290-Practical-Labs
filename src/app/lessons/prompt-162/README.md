# Prompt 162: Application shell

Build a responsive dashboard with Material toolbar, sidenav, and navigation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-162**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The dashboard changes navigation mode with viewport width and displays the selected section.

![Application output](../../../../docs/screenshots/prompt-162.png)

## Concepts explained through this application

- **Toolbar**: Expose global actions.
- **Sidenav**: Organize navigation.
- **Breakpoint**: Adapt to viewport width.

BreakpointObserver supplies responsive state. MatSidenav uses a persistent side mode on wide screens and an overlay on narrow screens. RouterLink preserves real navigation semantics for the menu.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { from, map } from 'rxjs';
import { max } from '@angular/forms/signals';

import { BreakpointObserver } from '@angular/cdk/layout';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-prompt-162',
  standalone: true,
  imports: [MatToolbarModule, MatSidenavModule, MatListModule, MatButtonModule, RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly narrow = toSignal(
    inject(BreakpointObserver)
      .observe('(max-width:700px)')
      .pipe(map((result) => result.matches)),
    { initialValue: true },
  );
  readonly section = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map((params) => params.get('section') ?? 'overview')),
    { initialValue: 'overview' },
  );
}
```

### Working template

```html
<h2>Responsive Material dashboard shell</h2>
<mat-toolbar><button mat-button (click)="nav.toggle()">Menu</button>Course dashboard</mat-toolbar
><mat-sidenav-container class="shell"
  ><mat-sidenav #nav [mode]="narrow()?'over':'side'" [opened]="!narrow()"
    ><mat-nav-list
      ><a mat-list-item [routerLink]="[]" [queryParams]="{section:'overview'}">Overview</a
      ><a mat-list-item [routerLink]="[]" [queryParams]="{section:'courses'}"
        >Courses</a
      ></mat-nav-list
    ></mat-sidenav
  ><mat-sidenav-content
    ><section>
      <h3>{{section()}}</h3>
      <p>Viewport mode: {{narrow()?'overlay':'persistent'}}</p>
    </section></mat-sidenav-content
  ></mat-sidenav-container
>
```

### Component styles

```css
.shell {
  height: 330px;
}
mat-sidenav {
  width: 180px;
}
mat-sidenav-content {
  padding: 12px;
}
```

## Try it step by step

1. Resize through 700px.
2. Open the narrow-screen overlay.
3. Navigate the menu and inspect URL-owned section state.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using an overlay drawer without checking keyboard focus behavior.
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
