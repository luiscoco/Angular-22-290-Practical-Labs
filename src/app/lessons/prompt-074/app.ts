import { JsonPipe } from '@angular/common';
import { Component, InjectionToken, inject } from '@angular/core';

interface Configuration {
  apiUrl: string;
  featureEnabled: boolean;
}
const CONFIG = new InjectionToken<Configuration>('CONFIG');

@Component({
  selector: 'app-prompt-074',
  standalone: true,
  imports: [JsonPipe],
  providers: [{ provide: CONFIG, useValue: { apiUrl: '/api', featureEnabled: true } }],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly config = inject(CONFIG);
}
