import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-208',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly status = signal('Select a PNG or JPEG under 6 MiB');
  upload(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 6 * 1024 * 1024) {
      this.status.set('Client rejected file type or size');
      return;
    }
    const data = new FormData();
    data.append('file', file);
    this.http.post('/api/uploads', data).subscribe({
      next: () => this.status.set('Server validated the file signature'),
      error: () => this.status.set('Server rejected content, signature or size'),
    });
  }
}
