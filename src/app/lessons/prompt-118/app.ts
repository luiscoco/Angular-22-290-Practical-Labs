import { HttpClient, HttpEventType } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-118',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly progress = signal(0);
  readonly result = signal('Choose a PNG or JPEG');
  upload(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const body = new FormData();
    body.append('file', file);
    this.progress.set(0);
    this.http.post('/api/uploads', body, { observe: 'events', reportProgress: true }).subscribe({
      next: (event) => {
        if (event.type === HttpEventType.UploadProgress)
          this.progress.set(Math.round((100 * event.loaded) / (event.total ?? file.size)));
        if (event.type === HttpEventType.Response) this.result.set('Backend accepted the image');
      },
      error: () => this.result.set('Backend rejected the upload'),
    });
  }
}
