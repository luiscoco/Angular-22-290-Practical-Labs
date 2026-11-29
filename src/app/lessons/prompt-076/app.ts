import { Component, InjectionToken, inject } from '@angular/core';

const ENV = new InjectionToken<{ apiUrl: string }>('ENV');
const API_URL = new InjectionToken<string>('API_URL');

@Component({
  selector: 'app-prompt-076',
  standalone: true,
  imports: [],
  providers: [
    { provide: ENV, useValue: { apiUrl: '/api' } },
    { provide: API_URL, useFactory: () => inject(ENV).apiUrl + '/products' },
  ],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly endpoint = inject(API_URL);
}
