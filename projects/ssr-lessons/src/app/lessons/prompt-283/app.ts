import { Component, REQUEST, REQUEST_CONTEXT, inject } from '@angular/core';

@Component({
  selector: 'app-prompt-283',
  imports: [],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly request = inject(REQUEST);
  readonly context = inject(REQUEST_CONTEXT) as { course?: string; requestId?: string } | null;
  readonly url = this.request?.url ?? 'Browser or build: no request';
  readonly course = this.context?.course ?? 'No server context';
  readonly requestId = this.context?.requestId ?? 'none';
}
