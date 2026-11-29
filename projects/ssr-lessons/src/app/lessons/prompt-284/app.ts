import { Component, REQUEST, RESPONSE_INIT, inject } from '@angular/core';

@Component({
  selector: 'app-prompt-284',
  imports: [],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly request = inject(REQUEST);
  private readonly response = inject(RESPONSE_INIT);
  readonly missing = this.request
    ? new URL(this.request.url).searchParams.get('missing') === '1'
    : false;
  constructor() {
    if (this.response) {
      this.response.status = this.missing ? 404 : 200;
      const headers = new Headers(this.response.headers);
      headers.set('X-Course-Lesson', '284');
      this.response.headers = headers;
    }
  }
}
