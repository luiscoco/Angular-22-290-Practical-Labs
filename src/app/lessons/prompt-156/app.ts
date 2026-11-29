import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-prompt-156',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly liked = signal(false);
  readonly saving = signal(false);
  readonly fail = signal(false);
  readonly message = signal('');
  async toggle() {
    if (this.saving()) return;
    const before = this.liked();
    this.liked.set(!before);
    this.saving.set(true);
    try {
      await firstValueFrom(
        this.http.put(this.fail() ? '/api/error?status=500&delay=700' : '/api/like?delay=700', {
          liked: this.liked(),
        }),
      );
      this.message.set('Confirmed');
    } catch {
      this.liked.set(before);
      this.message.set('Rolled back after failure');
    } finally {
      this.saving.set(false);
    }
  }
}
