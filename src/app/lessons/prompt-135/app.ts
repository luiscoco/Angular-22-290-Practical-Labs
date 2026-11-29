import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-135',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly order = new FormGroup({
    customer: new FormControl('Ada', { nonNullable: true }),
    shipping: new FormGroup({
      city: new FormControl('Madrid', { nonNullable: true }),
      postalCode: new FormControl('28001', { nonNullable: true }),
    }),
  });
  readonly snapshot = signal<unknown>(null);
}
