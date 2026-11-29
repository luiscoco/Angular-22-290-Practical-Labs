import { JsonPipe } from '@angular/common';
import { HttpClient, httpResource } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-prompt-070',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly tags = httpResource<string[]>(() => '/api/tags');
  readonly name = signal('Forms');
  readonly saving = signal(false);
  readonly error = signal('');
  save() {
    this.saving.set(true);
    this.error.set('');
    this.http
      .post('/api/tags', { name: this.name() })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({ next: () => this.tags.reload(), error: () => this.error.set('Save failed') });
  }
}
