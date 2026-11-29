import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { map, startWith } from 'rxjs';

import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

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
