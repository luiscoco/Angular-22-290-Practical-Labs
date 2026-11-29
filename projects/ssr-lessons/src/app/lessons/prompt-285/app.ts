import { Component, Injectable, REQUEST, inject } from '@angular/core';
@Injectable()
class RequestTenant {
  private readonly request = inject(REQUEST);
  readonly tenant = this.request?.headers.get('X-Classroom-Tenant')?.slice(0, 40) ?? 'public';
}
@Component({
  selector: 'app-prompt-285',
  imports: [],
  providers: [RequestTenant],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = inject(RequestTenant);
}
