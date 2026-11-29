import { Component, effect, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

@Component({
  selector: 'app-prompt-273',
  imports: [],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly text = httpResource.text(() => '/lesson-assets/course-note.txt');
  readonly blob = httpResource.blob(() => '/lesson-assets/course-note.txt');
  readonly download = signal('');
  constructor() {
    effect((onCleanup) => {
      if (!this.blob.hasValue()) return;
      const url = URL.createObjectURL(this.blob.value());
      this.download.set(url);
      onCleanup(() => URL.revokeObjectURL(url));
    });
  }
}
