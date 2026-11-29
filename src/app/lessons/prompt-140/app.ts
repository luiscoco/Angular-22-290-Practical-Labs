import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-prompt-140',
  standalone: true,
  imports: [ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly form = new FormGroup({
    name: new FormControl('Ada', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('ada@example.com', {
      nonNullable: true,
      validators: [Validators.email],
    }),
  });
  readonly message = signal('');
  load() {
    this.http.get<{ name: string; email: string }>('/api/profile').subscribe((value) => {
      this.form.patchValue(value);
      this.form.markAsPristine();
      this.message.set('Loaded');
    });
  }
  save(fail = false) {
    if (this.form.invalid) return;
    this.http
      .put(fail ? '/api/error?status=500' : '/api/profile', this.form.getRawValue())
      .subscribe({
        next: () => {
          this.form.markAsPristine();
          this.message.set('Saved');
        },
        error: () => this.message.set('Save failed; edits remain unsaved'),
      });
  }
  reset() {
    this.form.reset();
    this.message.set('Reset');
  }
}
