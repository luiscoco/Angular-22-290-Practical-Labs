# Prompt 163: Material forms

Implement form fields, autocomplete, selects, date pickers, and validation messages.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-163**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each Material control updates its typed form value and the required city shows useful error feedback.

![Application output](../../../../docs/screenshots/prompt-163.png)

## Concepts explained through this application

- **Form field**: Label and feedback.
- **Autocomplete**: Suggest known values.
- **Date adapter**: Interpret dates.

MatFormField supplies labels and errors around real Reactive Forms controls. Autocomplete filters a source list, select owns a choice and the datepicker uses an explicit native date adapter.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, from, map, startWith } from 'rxjs';
import { form, required } from '@angular/forms/signals';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-prompt-163',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatSelectModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    DatePipe,
  ],
  providers: [provideNativeDateAdapter()],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly cities = ['Madrid', 'Malaga', 'Seville'];
  readonly city = new FormControl('', { nonNullable: true, validators: [Validators.required] });
  readonly level = new FormControl('beginner', { nonNullable: true });
  readonly start = new FormControl<Date | null>(null);
  readonly options = toSignal(
    this.city.valueChanges.pipe(
      startWith(''),
      map((query) =>
        this.cities.filter((city) => city.toLowerCase().startsWith(query.toLowerCase())),
      ),
    ),
    { initialValue: this.cities },
  );
}
```

### Working template

```html
<h2>Material form controls</h2>
<mat-form-field
  ><mat-label>City</mat-label
  ><input matInput [formControl]="city" [matAutocomplete]="auto" /><mat-autocomplete
    #auto="matAutocomplete"
    >@for(option of options();track option){<mat-option [value]="option">{{option}}</mat-option
    >}</mat-autocomplete
  >@if(city.hasError('required')){<mat-error>City is required</mat-error>}</mat-form-field
><mat-form-field
  ><mat-label>Level</mat-label
  ><mat-select [formControl]="level"
    ><mat-option value="beginner">Beginner</mat-option
    ><mat-option value="advanced">Advanced</mat-option></mat-select
  ></mat-form-field
><mat-form-field
  ><mat-label>Start date</mat-label
  ><input matInput [formControl]="start" [matDatepicker]="picker" /><mat-datepicker-toggle
    matIconSuffix
    [for]="picker" /><mat-datepicker #picker
/></mat-form-field>
<p>{{city.value}} / {{level.value}} / {{start.value | date}}</p>
```

### Component styles

```css
mat-form-field {
  display: block;
  max-width: 420px;
}
```

## Try it step by step

1. Type Ma and select a city suggestion.
2. Choose a level and a date.
3. Clear the city, blur and inspect validation feedback.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Adding a date picker without configuring a compatible date adapter.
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
