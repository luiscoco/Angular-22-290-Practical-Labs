import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-prompt-103',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly route = inject(ActivatedRoute);
  readonly metadata = this.route.snapshot.data;
  readonly title = toSignal(this.route.title, { initialValue: '' });
}
